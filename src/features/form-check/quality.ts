/**
 * Quality gates: is this clip something the analysis can be trusted on at all?
 * Pure: no React, no browser APIs.
 *
 * Every gate is written so that a value that cannot be computed (NaN, nothing to measure) FAILS.
 * `side_on`, `big_enough` and `reps_found` are blocking: there is no way past them.
 */
import { LANDMARK, MIN_LANDMARK_VISIBILITY, angleAboveHorizontal, dist, median } from "./geometry";
import { bodyLength, repTopIndex } from "./reps";
import type {
  Confidence,
  Family,
  GateResult,
  Joint,
  PoseFrame,
  PoseSequence,
  Pt,
  QualityResult,
  RepResult,
  Side,
  Track,
} from "./types";

/** Shoulder separation over torso length above which the view is not a usable profile. */
export const SIDE_ON_MAX_RATIO = 0.4;
/** Up to this ratio the profile is clean; above it findings are capped at medium confidence. */
export const SIDE_ON_CLEAN_RATIO = 0.25;
/** Body length as a share of the frame's longer side (squat, hinge) or width (push-up). */
export const MIN_BODY_SHARE = 0.35;
export const MIN_FOUND_SHARE = 0.9;
export const MIN_IN_FRAME_SHARE = 0.9;
export const FRAME_MARGIN = 0.02;
export const MIN_NEAR_VISIBILITY = 0.7;
/** Median ankle movement between consecutive standing frames, in frame heights. */
export const MAX_CAMERA_MOVE = 0.01;
/** "Standing frames" are this share of frames with the highest hip. */
export const STANDING_SHARE = 0.2;
/** Fewer usable standing frames than this and the side-on ratio counts as not measurable. */
export const MIN_STANDING_FRAMES = 5;
/** Fewer consecutive standing-frame pairs than this and camera movement is not measurable. */
export const MIN_STILL_PAIRS = 3;
/**
 * Push-up view test: shoulder-ankle line within this many degrees of horizontal at the top.
 * The brief's starting value was 25; the one real profile clip (hands on handles) reads 29-32
 * at the top, because straight arms lift the shoulders that far above the ankles.
 */
export const PUSHUP_MAX_TILT_DEG = 40;
const MESSAGES = {
  person_found:
    "We lost track of you in parts of the video. Make sure nothing blocks the camera and only one person is in view.",
  in_frame: "Part of your body left the frame. Move the phone back until head and feet both fit.",
  big_enough: "You're too small in the frame. Move the phone closer, about 2-3 m away.",
  side_on:
    "This looks filmed from an angle. Put the phone directly to your side so it sees you in profile; from other angles depth can't be measured.",
  near_side_visible:
    "Your legs aren't clearly visible. Check lighting and that a rack or bench isn't in the way.",
  reps_found: "We couldn't find a full repetition. Film at least two complete reps.",
  camera_still: "The camera moved. Prop the phone against something stable.",
} as const;

/** Raw landmark, aspect-corrected (one unit = frame height). Null when missing or under 0.5 visibility. */
function rawPoint(frame: PoseFrame, aspect: number, side: Side, joint: Joint): Pt | null {
  if (!frame.found) return null;
  const p = frame.pts[LANDMARK[side][joint]];
  if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.v)) return null;
  if (p.v < MIN_LANDMARK_VISIBILITY) return null;
  return { x: p.x * aspect, y: p.y };
}

const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

interface Torso {
  index: number;
  leftShoulder: Pt;
  rightShoulder: Pt;
  hipMid: Pt;
  torsoLength: number;
}

/** Frames where both shoulders and both hips can be read from the raw landmarks. */
function torsoFrames(seq: PoseSequence): Torso[] {
  const out: Torso[] = [];
  seq.frames.forEach((frame, index) => {
    const ls = rawPoint(frame, seq.aspect, "left", "shoulder");
    const rs = rawPoint(frame, seq.aspect, "right", "shoulder");
    const lh = rawPoint(frame, seq.aspect, "left", "hip");
    const rh = rawPoint(frame, seq.aspect, "right", "hip");
    if (!ls || !rs || !lh || !rh) return;
    const hipMid = mid(lh, rh);
    const torsoLength = dist(mid(ls, rs), hipMid);
    if (!(torsoLength > 0)) return;
    out.push({ index, leftShoulder: ls, rightShoulder: rs, hipMid, torsoLength });
  });
  return out;
}

/** The share of items with the highest hip (smallest image y). */
function highest<T>(items: T[], hipY: (item: T) => number): T[] {
  const n = Math.ceil(items.length * STANDING_SHARE);
  return [...items].sort((a, b) => hipY(a) - hipY(b)).slice(0, n);
}

/** Squat and hinge: median shoulder separation over torso length in standing frames. NaN if unmeasurable. */
function shoulderRatio(seq: PoseSequence): number {
  const standing = highest(torsoFrames(seq), (f) => f.hipMid.y);
  if (standing.length < MIN_STANDING_FRAMES) return NaN;
  return median(standing.map((f) => Math.abs(f.leftShoulder.x - f.rightShoulder.x) / f.torsoLength));
}

/**
 * Push-up view test at the top of each rep: the near-side shoulder-ankle line must be close to
 * horizontal, and the left and right shoulders must sit close together (full 2D distance over
 * torso length, the same measure and limits as the squat). Returns the worst shoulder ratio and
 * whether every rep passed. NaN / false when nothing could be measured.
 * Tested on one real profile clip only.
 */
function pushUpView(seq: PoseSequence, track: Track, reps: RepResult): { value: number; ok: boolean } {
  if (reps.reps.length === 0) return { value: NaN, ok: false };
  const torso = torsoFrames(seq);
  let worst = 0;
  let ok = true;
  let checked = 0;
  for (let i = 0; i < reps.reps.length; i++) {
    const top = repTopIndex("push_up", track, reps.reps, i);
    if (top === null) continue; // the clip ended before this rep's top; judge the others
    checked++;
    const shoulder = track.pts.shoulder[top];
    const ankle = track.pts.ankle[top];
    if (!shoulder || !ankle) return { value: NaN, ok: false };
    const tilt = Math.abs(angleAboveHorizontal(ankle, shoulder));
    const near = torso.filter((f) => Math.abs(f.index - top) <= 2);
    const ratio = median(near.map((f) => dist(f.leftShoulder, f.rightShoulder) / f.torsoLength));
    if (!Number.isFinite(tilt) || !Number.isFinite(ratio)) return { value: NaN, ok: false };
    if (tilt > PUSHUP_MAX_TILT_DEG || ratio > SIDE_ON_MAX_RATIO) ok = false;
    worst = Math.max(worst, ratio);
  }
  if (checked === 0) return { value: NaN, ok: false };
  return { value: worst, ok };
}

/** Median ankle movement between consecutive frames while standing, in frame heights. NaN if unmeasurable. */
function cameraMovement(seq: PoseSequence, side: Side): number {
  const far: Side = side === "left" ? "right" : "left";
  const withHip: { index: number; y: number }[] = [];
  seq.frames.forEach((frame, index) => {
    const hip = rawPoint(frame, seq.aspect, side, "hip");
    if (hip) withHip.push({ index, y: hip.y });
  });
  const standing = new Set(highest(withHip, (f) => f.y).map((f) => f.index));
  const ankle = (frame: PoseFrame, useBoth: boolean): Pt | null => {
    const nearAnkle = rawPoint(frame, seq.aspect, side, "ankle");
    if (!useBoth || !nearAnkle) return nearAnkle;
    const farAnkle = rawPoint(frame, seq.aspect, far, "ankle");
    return farAnkle ? mid(nearAnkle, farAnkle) : null;
  };
  const moves: number[] = [];
  for (let i = 0; i + 1 < seq.frames.length; i++) {
    if (!standing.has(i)) continue;
    // Ankle midpoint when both ankles are readable in both frames, else the near ankle in both.
    const both = ankle(seq.frames[i], true) !== null && ankle(seq.frames[i + 1], true) !== null;
    const a = ankle(seq.frames[i], both);
    const b = ankle(seq.frames[i + 1], both);
    if (a && b) moves.push(dist(a, b));
  }
  // Smoothed tracks would hide shake, so this reads consecutive raw frames only.
  return moves.length >= MIN_STILL_PAIRS ? median(moves) : NaN;
}

function gate(
  id: GateResult["id"],
  label: string,
  passed: boolean,
  value: number,
  blocking: boolean,
): GateResult {
  return { id, label, passed, message: MESSAGES[id], value, blocking };
}

/** Runs all seven gates. `track` and `reps` must come from the same `seq` and `family`. */
export function assessQuality(family: Family, seq: PoseSequence, track: Track, reps: RepResult): QualityResult {
  const total = seq.frames.length;
  const found = seq.frames.filter((f) => f.found);
  const side = track.side;

  const foundShare = total > 0 ? found.length / total : NaN;

  const inside = (p: Pt | null): boolean => {
    if (!p) return false; // a landmark that cannot be read counts as out of frame
    const x = p.x / seq.aspect;
    return x >= FRAME_MARGIN && x <= 1 - FRAME_MARGIN && p.y >= FRAME_MARGIN && p.y <= 1 - FRAME_MARGIN;
  };
  const inFrameCount = found.filter((f) =>
    (["shoulder", "hip", "knee", "ankle"] as const).every((j) => inside(rawPoint(f, seq.aspect, side, j))),
  ).length;
  const inFrameShare = found.length > 0 ? inFrameCount / found.length : NaN;

  const length = bodyLength(track);
  const frameSide = family === "push_up" ? seq.aspect : Math.max(1, seq.aspect);
  const bodyShare = length !== null && frameSide > 0 ? length / frameSide : NaN;

  let sideValue: number;
  let sidePassed: boolean;
  let confidenceCap: Confidence = "high";
  if (family === "push_up") {
    const view = pushUpView(seq, track, reps);
    sideValue = view.value;
    sidePassed = view.ok && Number.isFinite(view.value);
    if (sidePassed && view.value > SIDE_ON_CLEAN_RATIO) confidenceCap = "medium";
  } else {
    sideValue = shoulderRatio(seq);
    sidePassed = Number.isFinite(sideValue) && sideValue <= SIDE_ON_MAX_RATIO;
    if (sidePassed && sideValue > SIDE_ON_CLEAN_RATIO) confidenceCap = "medium";
  }

  let visSum = 0;
  for (const f of found) {
    for (const j of ["hip", "knee", "ankle"] as const) {
      const v = f.pts[LANDMARK[side][j]]?.v;
      visSum += typeof v === "number" && Number.isFinite(v) ? v : 0;
    }
  }
  const nearVisibility = found.length > 0 ? visSum / (found.length * 3) : NaN;

  const movement = cameraMovement(seq, side);

  const gates: GateResult[] = [
    gate("person_found", "Person in view throughout", Number.isFinite(foundShare) && foundShare >= MIN_FOUND_SHARE, foundShare, false),
    gate("in_frame", "Whole body in frame", Number.isFinite(inFrameShare) && inFrameShare >= MIN_IN_FRAME_SHARE, inFrameShare, false),
    gate("big_enough", "Close enough to the camera", Number.isFinite(bodyShare) && bodyShare >= MIN_BODY_SHARE, bodyShare, true),
    gate("side_on", "Filmed from the side", sidePassed, sideValue, true),
    gate("near_side_visible", "Legs clearly visible", Number.isFinite(nearVisibility) && nearVisibility >= MIN_NEAR_VISIBILITY, nearVisibility, false),
    gate("reps_found", "At least one full rep", reps.reps.length >= 1, reps.reps.length, true),
    gate("camera_still", "Camera held still", Number.isFinite(movement) && movement < MAX_CAMERA_MOVE, movement, false),
  ];
  const failed = gates.filter((g) => !g.passed);
  return {
    gates,
    passed: failed.length === 0,
    canBypass: failed.length > 0 && failed.every((g) => !g.blocking),
    confidenceCap,
  };
}
