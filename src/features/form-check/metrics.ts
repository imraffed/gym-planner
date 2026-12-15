/**
 * Per-rep and per-set measurements. Pure: no React, no browser APIs.
 *
 * A value that cannot be measured is null, never 0 and never a guess. Every metric key of the
 * family is always present in `values` (null when unmeasurable) and in `visibility` (0 when
 * unmeasurable), so a reader can never mistake a missing key for a visible landmark.
 */
import {
  angleAboveHorizontal,
  angleAt,
  angleFromVertical,
  dist,
  frameIndexAt,
  median,
  percentile,
  signedTrunkLeanAt,
  trunkLeanAt,
} from "./geometry";
import { hingeFacing, repTopIndex } from "./reps";
import type { Family, Joint, Pt, Rep, RepMetrics, SetMetrics, Track } from "./types";

export const SQUAT_REP_KEYS = [
  "thighAngle",
  "kneeFlexion",
  "trunkLean",
  "shinLean",
  "trunkMinusShin",
  "ascentTrunkChange",
  "heelRise",
  "repDuration",
  "descentS",
  "ascentS",
] as const;
export const HINGE_REP_KEYS = ["trunkLeanBottom", "kneeFlexionBottom", "hipAngleTop", "leanBackTop", "repDuration"] as const;
export const PUSH_UP_REP_KEYS = [
  "bodyLineTop",
  "bodyLineBottom",
  "hipSagDeg",
  "hipPikeDeg",
  "depthRatio",
  "elbowAngleTop",
  "repDuration",
] as const;
export const REP_KEYS: Record<Family, readonly string[]> = {
  squat: SQUAT_REP_KEYS,
  hinge: HINGE_REP_KEYS,
  push_up: PUSH_UP_REP_KEYS,
};
export const SET_KEYS: Record<Family, readonly string[]> = {
  squat: ["depthSpread", "depthRange", "repDurationMedian"],
  hinge: ["repDurationMedian"],
  push_up: ["repDurationMedian"],
};

/** The landmark that drives rep timing, used for the visibility of the duration metrics. */
const SIGNAL_JOINTS: Record<Family, Joint[]> = {
  squat: ["hip"],
  hinge: ["hip", "shoulder"],
  push_up: ["shoulder"],
};

type Use = [Joint, number | null];

/** Collects values and the lowest raw visibility of the landmarks behind each of them. */
class Recorder {
  values: Record<string, number | null> = {};
  visibility: Record<string, number> = {};
  constructor(
    private track: Track,
    keys: readonly string[],
  ) {
    for (const key of keys) {
      this.values[key] = null;
      this.visibility[key] = 0;
    }
  }
  /** Lowest raw visibility over the (joint, frame) pairs; 0 if any frame is unknown. */
  vis(uses: Use[]): number {
    let low = 1;
    for (const [joint, frame] of uses) {
      const v = frame === null ? 0 : this.track.vis[joint][frame];
      low = Math.min(low, typeof v === "number" && Number.isFinite(v) ? v : 0);
    }
    return uses.length > 0 ? low : 0;
  }
  set(key: string, value: number | null, uses: Use[]): void {
    const ok = value !== null && Number.isFinite(value);
    this.values[key] = ok ? value : null;
    this.visibility[key] = ok ? this.vis(uses) : 0;
  }
}

function pt(track: Track, joint: Joint, i: number | null): Pt | null {
  return i === null ? null : (track.pts[joint][i] ?? null);
}

function recordTiming(rec: Recorder, family: Family, rep: Rep, frames: number[]): void {
  const uses: Use[] = SIGNAL_JOINTS[family].flatMap((j) => frames.map((f): Use => [j, f]));
  rec.set("repDuration", rep.endT - rep.startT, uses);
  if (family === "squat") {
    rec.set("descentS", rep.bottomT - rep.startT, uses);
    rec.set("ascentS", rep.endT - rep.bottomT, uses);
  }
}

interface StandingFoot {
  heelY: number;
  footLength: number;
  /** Lowest raw heel/toe visibility over the frames used. */
  visibility: number;
}

/** Share of frames (those with the highest hip) taken as "standing" for the heel reference. */
export const STANDING_FOOT_SHARE = 0.2;

/**
 * Standing heel height and foot length: medians over the frames with the highest hip, so one
 * bad foot frame cannot shift the reference. Null when the foot is not seen while standing.
 */
function standingFoot(track: Track): StandingFoot | null {
  const frames: { i: number; hipY: number }[] = [];
  for (let i = 0; i < track.t.length; i++) {
    const hip = track.pts.hip[i];
    if (hip && track.pts.heel[i] && track.pts.toe[i]) frames.push({ i, hipY: hip.y });
  }
  if (frames.length === 0) return null;
  frames.sort((a, b) => a.hipY - b.hipY);
  const used = frames.slice(0, Math.max(1, Math.ceil(frames.length * STANDING_FOOT_SHARE)));
  const heelY = median(used.map((f) => (track.pts.heel[f.i] as Pt).y));
  const footLength = median(used.map((f) => dist(track.pts.heel[f.i] as Pt, track.pts.toe[f.i] as Pt)));
  if (!Number.isFinite(heelY) || !(footLength > 0)) return null;
  const visibility = Math.min(...used.map((f) => Math.min(track.vis.heel[f.i], track.vis.toe[f.i])));
  return { heelY, footLength, visibility };
}

function squatRep(rec: Recorder, track: Track, reps: Rep[], i: number, standing: StandingFoot | null): void {
  const rep = reps[i];
  const b = frameIndexAt(track, rep.bottomT);
  const start = frameIndexAt(track, rep.startT);
  const end = frameIndexAt(track, rep.endT);
  const hip = pt(track, "hip", b);
  const knee = pt(track, "knee", b);
  const ankle = pt(track, "ankle", b);

  if (hip && knee) rec.set("thighAngle", angleAboveHorizontal(knee, hip), [["hip", b], ["knee", b]]);
  if (hip && knee && ankle) {
    rec.set("kneeFlexion", 180 - angleAt(hip, knee, ankle), [["hip", b], ["knee", b], ["ankle", b]]);
  }
  const trunk = trunkLeanAt(track, b);
  rec.set("trunkLean", trunk, [["hip", b], ["shoulder", b]]);
  const shin = knee && ankle ? angleFromVertical(ankle, knee) : null;
  rec.set("shinLean", shin, [["knee", b], ["ankle", b]]);
  if (trunk !== null && shin !== null) {
    rec.set("trunkMinusShin", trunk - shin, [["hip", b], ["shoulder", b], ["knee", b], ["ankle", b]]);
  }

  // Most trunk lean in the first half of the way up, against the lean at the bottom.
  if (trunk !== null) {
    const half = frameIndexAt(track, rep.bottomT + (rep.endT - rep.bottomT) / 2);
    let peak = trunk;
    let peakAt = b;
    let complete = true;
    for (let f = b; f <= half; f++) {
      const lean = trunkLeanAt(track, f);
      if (lean === null) {
        complete = false; // a hole in the window could hide the peak: no value rather than a low one
        break;
      }
      if (lean > peak) {
        peak = lean;
        peakAt = f;
      }
    }
    if (complete) {
      rec.set("ascentTrunkChange", peak - trunk, [["hip", b], ["shoulder", b], ["hip", peakAt], ["shoulder", peakAt]]);
    }
  }

  // Heel lift against the standing heel, in foot lengths.
  if (standing && pt(track, "heel", b)) {
    let best = -Infinity;
    let bestAt = b;
    for (let f = start; f <= end; f++) {
      const heel = pt(track, "heel", f);
      if (!heel) continue;
      const rise = standing.heelY - heel.y;
      if (rise > best) {
        best = rise;
        bestAt = f;
      }
    }
    if (Number.isFinite(best)) {
      rec.set("heelRise", best / standing.footLength, [["heel", bestAt]]);
      rec.visibility.heelRise = Math.min(rec.visibility.heelRise, standing.visibility);
    }
  }
  recordTiming(rec, "squat", rep, [start, b, end]);
}

function hingeRep(rec: Recorder, track: Track, reps: Rep[], i: number): void {
  const rep = reps[i];
  const b = frameIndexAt(track, rep.bottomT);
  rec.set("trunkLeanBottom", trunkLeanAt(track, b), [["hip", b], ["shoulder", b]]);
  const hip = pt(track, "hip", b);
  const knee = pt(track, "knee", b);
  const ankle = pt(track, "ankle", b);
  if (hip && knee && ankle) {
    rec.set("kneeFlexionBottom", 180 - angleAt(hip, knee, ankle), [["hip", b], ["knee", b], ["ankle", b]]);
  }

  const facing = hingeFacing(track);
  const top = repTopIndex("hinge", track, reps, i);
  const shoulderTop = pt(track, "shoulder", top);
  const hipTop = pt(track, "hip", top);
  const kneeTop = pt(track, "knee", top);
  if (top !== null && shoulderTop && hipTop && kneeTop) {
    let angle = angleAt(shoulderTop, hipTop, kneeTop);
    // The interior angle cannot tell bending forward from leaning back. A trunk behind the
    // thigh line is past lockout, so it reads as 180; leaning back is reported by leanBackTop.
    const cross =
      (hipTop.x - kneeTop.x) * (shoulderTop.y - hipTop.y) - (hipTop.y - kneeTop.y) * (shoulderTop.x - hipTop.x);
    if (facing !== 0 && cross * facing < 0) angle = 180;
    rec.set("hipAngleTop", angle, [["shoulder", top], ["hip", top], ["knee", top]]);
  }
  if (top !== null) {
    const signed = facing === 0 ? null : signedTrunkLeanAt(track, top); // no facing, no direction
    rec.set("leanBackTop", signed === null ? null : Math.max(0, -signed), [["shoulder", top], ["hip", top]]);
  }
  recordTiming(rec, "hinge", rep, [frameIndexAt(track, rep.startT), b, frameIndexAt(track, rep.endT)]);
}

function bodyLine(track: Track, i: number | null): number | null {
  const shoulder = pt(track, "shoulder", i);
  const hip = pt(track, "hip", i);
  const ankle = pt(track, "ankle", i);
  if (!shoulder || !hip || !ankle) return null;
  const angle = angleAt(shoulder, hip, ankle);
  return Number.isFinite(angle) ? angle : null;
}

function pushUpRep(rec: Recorder, track: Track, reps: Rep[], i: number, upperArm: number | null): void {
  const rep = reps[i];
  const b = frameIndexAt(track, rep.bottomT);
  const top = repTopIndex("push_up", track, reps, i);
  const line: Joint[] = ["shoulder", "hip", "ankle"];

  rec.set("bodyLineTop", bodyLine(track, top), line.map((j): Use => [j, top]));
  const bottomLine = bodyLine(track, b);
  const usesBottom = line.map((j): Use => [j, b]);
  rec.set("bodyLineBottom", bottomLine, usesBottom);

  const shoulder = pt(track, "shoulder", b);
  const hip = pt(track, "hip", b);
  const ankle = pt(track, "ankle", b);
  if (bottomLine !== null && shoulder && hip && ankle && Math.abs(ankle.x - shoulder.x) > 1e-9) {
    // Which side of the shoulder-ankle line the hip is on: larger image y = lower = sag.
    const lineY = shoulder.y + ((ankle.y - shoulder.y) * (hip.x - shoulder.x)) / (ankle.x - shoulder.x);
    const bend = 180 - bottomLine;
    rec.set("hipSagDeg", hip.y > lineY ? bend : 0, usesBottom);
    rec.set("hipPikeDeg", hip.y < lineY ? bend : 0, usesBottom);
  }

  const elbow = pt(track, "elbow", b);
  if (shoulder && elbow && upperArm !== null && upperArm > 0) {
    rec.set("depthRatio", (elbow.y - shoulder.y) / upperArm, [["shoulder", b], ["elbow", b]]);
  }

  const s = pt(track, "shoulder", top);
  const e = pt(track, "elbow", top);
  const w = pt(track, "wrist", top);
  if (s && e && w) rec.set("elbowAngleTop", angleAt(s, e, w), [["shoulder", top], ["elbow", top], ["wrist", top]]);

  recordTiming(rec, "push_up", rep, [frameIndexAt(track, rep.startT), b, frameIndexAt(track, rep.endT)]);
}

/** Share of frames used for the upper-arm length; see `upperArmLength`. */
export const UPPER_ARM_PERCENTILE = 90;

/**
 * Upper-arm length: the 90th percentile of the shoulder-to-elbow distance over the clip. The
 * arm looks shorter whenever the elbow points toward or away from the camera, so the longest
 * readings are the closest to its real length; the 90th percentile ignores stray spikes.
 */
function upperArmLength(track: Track): number | null {
  const lengths: number[] = [];
  for (let i = 0; i < track.t.length; i++) {
    const s = track.pts.shoulder[i];
    const e = track.pts.elbow[i];
    if (s && e) lengths.push(dist(s, e));
  }
  const value = percentile(lengths, UPPER_ARM_PERCENTILE);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function numbers(reps: RepMetrics[], key: string): number[] {
  return reps.map((r) => r.values[key]).filter((v): v is number => v !== null && Number.isFinite(v));
}

/** Measures every rep, then the set. `reps` must come from `segmentReps(family, track)`. */
export function computeMetrics(family: Family, track: Track, reps: Rep[]): SetMetrics {
  const upperArm = family === "push_up" ? upperArmLength(track) : null;
  const standing = family === "squat" ? standingFoot(track) : null;
  const perRep: RepMetrics[] = reps.map((rep, i) => {
    const rec = new Recorder(track, REP_KEYS[family]);
    if (family === "squat") squatRep(rec, track, reps, i, standing);
    else if (family === "hinge") hingeRep(rec, track, reps, i);
    else pushUpRep(rec, track, reps, i, upperArm);
    return { repIndex: rep.index, bottomT: rep.bottomT, values: rec.values, visibility: rec.visibility };
  });

  const set: Record<string, number | null> = {};
  for (const key of SET_KEYS[family]) set[key] = null;
  const durations = numbers(perRep, "repDuration");
  if (durations.length > 0) set.repDurationMedian = median(durations);
  if (family === "squat") {
    const depths = numbers(perRep, "thighAngle");
    if (depths.length >= 2) {
      const mean = depths.reduce((s, x) => s + x, 0) / depths.length;
      // Sample standard deviation (n - 1): the reps are a sample of how the lifter squats.
      set.depthSpread = Math.sqrt(depths.reduce((s, x) => s + (x - mean) ** 2, 0) / (depths.length - 1));
      set.depthRange = Math.max(...depths) - Math.min(...depths);
    }
  }
  return { reps: perRep, set };
}
