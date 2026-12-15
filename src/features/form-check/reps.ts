/**
 * Rep segmentation: a hysteresis state machine on one driving signal per family.
 * Pure: no React, no browser APIs.
 */
import { dist, frameIndexAt, median, percentile, signedTrunkLeanAt, trunkLeanAt } from "./geometry";
import type { Family, Rep, RepResult, Track } from "./types";

/**
 * Minimum 95th-minus-5th percentile swing: body lengths for squat and push-up, degrees for hinge.
 * The brief's squat value was 0.15, but a squat that stops with the thigh 50 degrees above level
 * only moves the hip about 0.11 body lengths, so the shallow squats the depth check exists for
 * were being reported as "no reps found". 0.06 still sits far above standing sway.
 */
export const MIN_SWING: Record<Family, number> = { squat: 0.06, hinge: 25, push_up: 0.08 };
/** Hysteresis levels as a share of the 5th..95th percentile range. */
export const ENTER_DOWN_LEVEL = 0.7;
export const COMPLETE_LEVEL = 0.3;
/**
 * Level used to time the movement (not given by the brief): a rep starts at the last frame
 * before it, and ends at the first frame after it, that is at or under this level and where
 * the signal has stopped moving toward the top.
 */
export const REP_EDGE_LEVEL = 0.05;
export const MIN_REP_SECONDS = 0.6;
/** Body length is the median of this longest share of the per-frame shoulder-to-ankle lengths. */
export const BODY_LENGTH_TOP_SHARE = 0.2;

/**
 * Near-side shoulder-to-ankle distance in frame-height units: the median over the frames where
 * it is longest, so it reads the same for a standing or a horizontal body. Null when it cannot
 * be measured.
 */
export function bodyLength(track: Track): number | null {
  const lengths: number[] = [];
  for (let i = 0; i < track.t.length; i++) {
    const shoulder = track.pts.shoulder[i];
    const ankle = track.pts.ankle[i];
    if (!shoulder || !ankle) continue;
    const d = dist(shoulder, ankle);
    if (Number.isFinite(d)) lengths.push(d);
  }
  if (lengths.length === 0) return null;
  lengths.sort((a, b) => b - a);
  const top = lengths.slice(0, Math.max(1, Math.ceil(lengths.length * BODY_LENGTH_TOP_SHARE)));
  const value = median(top);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/**
 * The facing to trust for a hinge. The foot landmarks set `track.facing`, and they are the least
 * reliable ones; if they disagree with the way the trunk bends at its largest lean, the facing
 * is treated as unknown (0) rather than letting a wrong sign turn bottoms into tops.
 */
export function hingeFacing(track: Track): 1 | -1 | 0 {
  if (track.facing === 0) return 0;
  let best = -Infinity;
  let direction = 0;
  for (let i = 0; i < track.t.length; i++) {
    const lean = trunkLeanAt(track, i);
    const hip = track.pts.hip[i];
    const shoulder = track.pts.shoulder[i];
    if (lean === null || !hip || !shoulder || lean <= best) continue;
    best = lean;
    direction = Math.sign(shoulder.x - hip.x);
  }
  return direction * track.facing > 0 ? track.facing : 0;
}

/**
 * The driving signal, one value per frame; larger = deeper into the rep.
 * squat: near-side hip y; push_up: near-side shoulder y (frame heights); hinge: trunk lean (deg).
 * The hinge lean is signed (backward negative) when `hingeFacing` is known, so that leaning back
 * at the top reads as further from the bottom rather than as bending forward again.
 */
export function repSignal(family: Family, track: Track): (number | null)[] {
  const facing = family === "hinge" ? hingeFacing(track) : 0;
  return track.t.map((_, i) => {
    if (family === "hinge") return facing === 0 ? trunkLeanAt(track, i) : signedTrunkLeanAt(track, i);
    const p = family === "squat" ? track.pts.hip[i] : track.pts.shoulder[i];
    return p ? p.y : null;
  });
}

function argExtreme(signal: (number | null)[], from: number, to: number, want: "min" | "max"): number | null {
  let best: number | null = null;
  let bestV = want === "min" ? Infinity : -Infinity;
  for (let i = Math.max(0, from); i <= Math.min(signal.length - 1, to); i++) {
    const v = signal[i];
    if (v === null) continue;
    if (want === "min" ? v < bestV : v > bestV) {
      bestV = v;
      best = i;
    }
  }
  return best;
}

/**
 * Frame index of the top of rep `i` (standing tall / arms straight): where the driving signal is
 * smallest between this rep's bottom and the next rep's bottom (or the end of the clip).
 * `rep.startT` and `rep.endT` only time the movement; with noise they can sit a little short of the top.
 * Null when the top was not seen: the signal is missing, or the clip ends while the lifter is
 * still on the way up (the minimum is the last sample and still above the edge level). A top
 * is never borrowed from before the rep or from another rep.
 */
export function repTopIndex(family: Family, track: Track, reps: Rep[], i: number): number | null {
  const signal = repSignal(family, track);
  const rep = reps[i];
  if (!rep) return null;
  const bottom = frameIndexAt(track, rep.bottomT);
  const isLast = i + 1 >= reps.length;
  const next = isLast ? signal.length - 1 : frameIndexAt(track, reps[i + 1].bottomT);
  const top = argExtreme(signal, bottom, next, "min");
  if (top === null || !isLast) return top;
  let lastSample = signal.length - 1;
  while (lastSample > 0 && signal[lastSample] === null) lastSample--;
  if (top < lastSample) return top;
  const present = signal.filter((v): v is number => v !== null);
  const lo = percentile(present, 5);
  const hi = percentile(present, 95);
  return (signal[top] as number) <= lo + REP_EDGE_LEVEL * (hi - lo) ? top : null;
}

/**
 * Frame index of the top just before rep `i` (between the previous bottom, or the start of the
 * clip, and this rep's bottom). Used as the standing reference for heel rise.
 */
export function repTopBeforeIndex(family: Family, track: Track, reps: Rep[], i: number): number | null {
  const signal = repSignal(family, track);
  const rep = reps[i];
  if (!rep) return null;
  const bottom = frameIndexAt(track, rep.bottomT);
  const prev = i > 0 ? frameIndexAt(track, reps[i - 1].bottomT) : 0;
  return argExtreme(signal, prev, bottom, "min");
}

/**
 * Counts reps. With `lo`/`hi` the 5th/95th percentiles of the signal: a rep starts when the
 * signal passes lo + 0.7 (hi - lo) coming from the top, and completes when it returns past
 * lo + 0.3 (hi - lo). A clip that ends at the bottom does not count that half rep. A squat or
 * push-up clip that starts part-way down does not count it either; a hinge clip does, because
 * a deadlift starts bent over. Below the family's minimum swing there are no reps at all.
 */
export function segmentReps(family: Family, track: Track): RepResult {
  const minSwing = MIN_SWING[family];
  const length = bodyLength(track);
  const signal = repSignal(family, track);
  const present = signal.filter((v): v is number => v !== null);
  const none = (swing: number): RepResult => ({ reps: [], swing, minSwing, bodyLength: length });
  if (present.length < 2) return none(0);

  const lo = percentile(present, 5);
  const hi = percentile(present, 95);
  const range = hi - lo;
  // Squat and push-up swings are expressed in body lengths; without a body length nothing is counted.
  const unit = family === "hinge" ? 1 : length;
  if (unit === null) return none(0);
  const swing = range / unit;
  // Checked before the state machine: the percentiles of pure noise would otherwise make reps.
  if (!Number.isFinite(swing) || swing < minSwing) return none(Number.isFinite(swing) ? swing : 0);

  const enter = lo + ENTER_DOWN_LEVEL * range;
  const complete = lo + COMPLETE_LEVEL * range;
  const edge = lo + REP_EDGE_LEVEL * range;

  const reps: Rep[] = [];
  let state: "unknown" | "up" | "down" = "unknown";
  let downAt = 0;
  let lastEnd = 0;
  for (let i = 0; i < signal.length; i++) {
    const v = signal[i];
    if (v === null) continue;
    if (state === "unknown" && family === "hinge" && v >= complete) {
      // A deadlift starts bent over with the bar on the floor: that first lift is a rep.
      state = "down";
      downAt = i;
      continue;
    }
    if (state !== "down") {
      if (v < complete) state = "up";
      else if (state === "up" && v > enter) {
        state = "down";
        downAt = i;
      }
      continue;
    }
    if (v >= complete) continue;
    // Rep complete at frame i. Walk outwards to where the movement began and ended.
    const bottom = argExtreme(signal, downAt, i, "max") ?? downAt;
    // Back to the edge level, then on while the signal is still falling toward the top.
    let start = downAt;
    while (start > lastEnd) {
      const s = signal[start];
      const before = signal[start - 1];
      if (s !== null && s <= edge && (before === null || before >= s)) break;
      start--;
    }
    if (signal[start] === null) start = Math.min(downAt, start + 1);
    let end = i;
    while (end < signal.length - 1) {
      const s = signal[end];
      const after = signal[end + 1];
      if (s === null || after === null) break;
      // Stop at the top (under the edge level and no longer rising), or if the lifter goes
      // down again without getting there.
      if ((s <= edge && after >= s) || after >= complete) break;
      end++;
    }
    if (signal[end] === null) end = Math.max(i, end - 1);
    const startT = track.t[start];
    const endT = track.t[end];
    if (endT - startT >= MIN_REP_SECONDS) {
      reps.push({ index: reps.length, startT, bottomT: track.t[bottom], endT });
    }
    lastEnd = end;
    state = "up";
  }
  return { reps, swing, minSwing, bodyLength: length };
}
