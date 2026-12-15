/**
 * 2D geometry and signal smoothing for the form check. Pure: no React, no browser APIs.
 * Only x, y and visibility of the normalised image landmarks are read; z and world landmarks
 * are never used (they were badly wrong in the spike).
 */
import type { Joint, PoseFrame, PoseSequence, Pt, Side, Track } from "./types";

/** MediaPipe Pose landmark indices. Odd numbers are the left side. */
export const LANDMARK: Record<Side, Record<Joint, number>> = {
  left: { shoulder: 11, elbow: 13, wrist: 15, hip: 23, knee: 25, ankle: 27, heel: 29, toe: 31 },
  right: { shoulder: 12, elbow: 14, wrist: 16, hip: 24, knee: 26, ankle: 28, heel: 30, toe: 32 },
};

export const JOINTS: Joint[] = ["shoulder", "elbow", "wrist", "hip", "knee", "ankle", "heel", "toe"];

/** A landmark under this visibility is treated as missing. */
export const MIN_LANDMARK_VISIBILITY = 0.5;

const DEG = 180 / Math.PI;

/** Interior angle at b in degrees, 0..180. NaN when a or c coincides with b. */
export function angleAt(a: Pt, b: Pt, c: Pt): number {
  const ux = a.x - b.x;
  const uy = a.y - b.y;
  const vx = c.x - b.x;
  const vy = c.y - b.y;
  const lu = Math.hypot(ux, uy);
  const lv = Math.hypot(vx, vy);
  if (!(lu > 0) || !(lv > 0)) return NaN;
  const cos = Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (lu * lv)));
  return Math.acos(cos) * DEG;
}

/** 0 when `to` is straight above `from` (image y is down), 90 when level, 180 straight below. */
export function angleFromVertical(from: Pt, to: Pt): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (!(Math.hypot(dx, dy) > 0)) return NaN;
  return Math.atan2(Math.abs(dx), -dy) * DEG;
}

/** -90..90. Positive when `to` is higher on screen than `from`; 0 when level. */
export function angleAboveHorizontal(from: Pt, to: Pt): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (!(Math.hypot(dx, dy) > 0)) return NaN;
  return Math.atan2(-dy, Math.abs(dx)) * DEG;
}

export function dist(a: Pt, b: Pt): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Median of the values; NaN for an empty list. */
export function median(values: number[]): number {
  return percentile(values, 50);
}

/** p in 0..100, linear interpolation between order statistics. NaN for an empty list. */
export function percentile(values: number[], p: number): number {
  if (values.length === 0) return NaN;
  const sorted = [...values].sort((a, b) => a - b);
  const pos = (Math.max(0, Math.min(100, p)) / 100) * (sorted.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

function windowed(
  values: (number | null)[],
  width: number,
  reduce: (window: number[]) => number,
): (number | null)[] {
  const half = Math.floor(Math.max(1, width) / 2);
  return values.map((v, i) => {
    if (v === null) return null; // a missing sample stays missing: smoothing never invents data
    const window: number[] = [];
    for (let j = Math.max(0, i - half); j <= Math.min(values.length - 1, i + half); j++) {
      const w = values[j];
      if (w !== null) window.push(w);
    }
    return reduce(window);
  });
}

/** Sliding median over the non-null neighbours. Nulls stay null; the window shrinks at the ends. */
export function medianFilter(values: (number | null)[], width = 5): (number | null)[] {
  return windowed(values, width, median);
}

/** Sliding mean over the non-null neighbours. Nulls stay null; the window shrinks at the ends. */
export function movingAverage(values: (number | null)[], width = 3): (number | null)[] {
  return windowed(values, width, (w) => w.reduce((s, x) => s + x, 0) / w.length);
}

/**
 * Fills interior runs of nulls up to `maxGap` long by linear interpolation. Longer runs, and
 * runs touching either end, are left null (they split the series).
 */
export function interpolateGaps(values: (number | null)[], maxGap = 3): (number | null)[] {
  const out = [...values];
  let i = 0;
  while (i < out.length) {
    if (out[i] !== null) {
      i++;
      continue;
    }
    let j = i;
    while (j < out.length && out[j] === null) j++;
    const before = i > 0 ? out[i - 1] : null;
    const after = j < out.length ? out[j] : null;
    if (before !== null && after !== null && j - i <= maxGap) {
      for (let k = i; k < j; k++) {
        out[k] = before + ((after - before) * (k - i + 1)) / (j - i + 1);
      }
    }
    i = j;
  }
  return out;
}

function landmarkVisibility(frame: PoseFrame, index: number): number {
  if (!frame.found) return 0;
  const p = frame.pts[index];
  if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.v)) return 0;
  return p.v;
}

/**
 * The side with the higher mean visibility of hip + knee + ankle over the found frames.
 * "left" on a tie or when there is nothing to compare.
 */
export function pickNearSide(frames: PoseFrame[]): Side {
  let left = 0;
  let right = 0;
  for (const frame of frames) {
    if (!frame.found) continue;
    for (const joint of ["hip", "knee", "ankle"] as const) {
      left += landmarkVisibility(frame, LANDMARK.left[joint]);
      right += landmarkVisibility(frame, LANDMARK.right[joint]);
    }
  }
  return right > left ? "right" : "left";
}

/**
 * Near-side track: aspect-correct x, drop landmarks under 0.5 visibility, interpolate gaps of up
 * to 3 samples, then median 5 and mean 3 on each coordinate.
 */
export function buildTrack(seq: PoseSequence, side: Side = pickNearSide(seq.frames)): Track {
  const aspect = seq.aspect;
  const pts = {} as Record<Joint, (Pt | null)[]>;
  const vis = {} as Record<Joint, number[]>;
  for (const joint of JOINTS) {
    const index = LANDMARK[side][joint];
    const v = seq.frames.map((f) => landmarkVisibility(f, index));
    const usable = v.map((x) => x >= MIN_LANDMARK_VISIBILITY);
    const rawX = seq.frames.map((f, i) => (usable[i] ? f.pts[index].x * aspect : null));
    const rawY = seq.frames.map((f, i) => (usable[i] ? f.pts[index].y : null));
    const xs = movingAverage(medianFilter(interpolateGaps(rawX)));
    const ys = movingAverage(medianFilter(interpolateGaps(rawY)));
    pts[joint] = xs.map((x, i) => {
      const y = ys[i];
      return x !== null && y !== null && Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
    });
    vis[joint] = v;
  }
  return { side, aspect, t: seq.frames.map((f) => f.t), pts, vis, facing: facingOf(pts) };
}

/** Facing from the foot: toe ahead of heel. 0 when the foot is not clearly horizontal. */
function facingOf(pts: Record<Joint, (Pt | null)[]>): 1 | -1 | 0 {
  const dx: number[] = [];
  const len: number[] = [];
  for (let i = 0; i < pts.heel.length; i++) {
    const heel = pts.heel[i];
    const toe = pts.toe[i];
    if (!heel || !toe) continue;
    dx.push(toe.x - heel.x);
    len.push(dist(heel, toe));
  }
  if (dx.length === 0) return 0;
  const d = median(dx);
  const l = median(len);
  // A foot seen end-on or pointing down (push-up) says nothing reliable about facing.
  if (!(l > 0) || Math.abs(d) < FACING_MIN_FOOT_SHARE * l) return 0;
  return d > 0 ? 1 : -1;
}

/** Horizontal heel-to-toe offset needed, as a share of foot length, before facing is trusted. */
export const FACING_MIN_FOOT_SHARE = 0.25;

function finiteOrNull(v: number): number | null {
  return Number.isFinite(v) ? v : null;
}

/** Hip-to-shoulder segment from vertical, unsigned, degrees. Null when either joint is missing. */
export function trunkLeanAt(track: Track, i: number): number | null {
  const hip = track.pts.hip[i];
  const shoulder = track.pts.shoulder[i];
  if (!hip || !shoulder) return null;
  return finiteOrNull(angleFromVertical(hip, shoulder));
}

/** Trunk lean, positive = forward (toward `track.facing`), negative = backward. Null if facing is 0. */
export function signedTrunkLeanAt(track: Track, i: number): number | null {
  if (track.facing === 0) return null;
  const lean = trunkLeanAt(track, i);
  const hip = track.pts.hip[i];
  const shoulder = track.pts.shoulder[i];
  if (lean === null || !hip || !shoulder) return null;
  return (shoulder.x - hip.x) * track.facing >= 0 ? lean : -lean;
}

/** Index of the frame nearest to time t. 0 for an empty track. */
export function frameIndexAt(track: Track, t: number): number {
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < track.t.length; i++) {
    const d = Math.abs(track.t[i] - t);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}
