/**
 * Synthetic side-view pose sequences for tests. A stick figure with fixed segment lengths is
 * posed from joint angles over time, then projected to normalised image coordinates the way
 * MediaPipe would report them (x and y in 0..1, y down, 33 landmarks).
 *
 * The figure is NOT real data and proves nothing about accuracy on video. It exists so the
 * geometry, rep, gate and metric code can be checked against poses whose angles are known.
 *
 * Model: lengths are in frame heights at `scale: 1`. "Forward" is the way the lifter faces.
 * Every option is independent of the others unless its doc says otherwise.
 */
import type { Joint, PoseFrame, PoseSequence, Side } from "../types";
import { LANDMARK } from "../geometry";

/** Segment lengths of the figure, in frame heights at `scale: 1`. */
export const SYNTH_BODY = {
  shank: 0.22,
  thigh: 0.22,
  torso: 0.26,
  upperArm: 0.15,
  /** Elbow to the hand's contact with the floor, which is why it is as long as the upper arm. */
  forearm: 0.15,
  /** Heel to toe. */
  foot: 0.13,
  /** Horizontal distance from heel to ankle. */
  heelToAnkle: 0.03,
  ankleHeight: 0.04,
  neck: 0.1,
  /** Left-to-right shoulder width: 0.8 of the torso, so a 45 degree yaw reads about 0.57. */
  shoulderWidth: 0.208,
  hipWidth: 0.14,
} as const;

/** Standing shoulder-to-ankle length of the figure at `scale: 1` (frame heights). */
export const SYNTH_BODY_LENGTH = SYNTH_BODY.shank + SYNTH_BODY.thigh + SYNTH_BODY.torso;

export type VisibilitySpec = number | Partial<Record<Joint, number>>;

/** Options shared by all three generators. */
export interface SynthCommonOptions {
  /** Number of complete reps. Default 3. 0 gives a figure standing (or holding the top) still. */
  reps?: number;
  /** Seconds per rep, descent plus ascent, excluding pauses. Default 3. */
  repSeconds?: number;
  /** Share of `repSeconds` spent going down. Default 0.5. */
  descentFraction?: number;
  /** Seconds held at the bottom of each rep. Default 0. */
  bottomPauseSeconds?: number;
  /** Seconds held at the top between reps. Default 0.6. */
  restSeconds?: number;
  /** Seconds held at the top before the first rep. Default 0.6. */
  leadSeconds?: number;
  /** Seconds held at the top after the last rep. Default 0.6. */
  tailSeconds?: number;
  /**
   * Depth of each rep as a share of the full movement (1 = reaches the configured bottom,
   * 0.5 = turns around half way). Indexed by rep; missing entries are 1.
   */
  repDepth?: number[];
  /**
   * Adds the descent of one more rep after the last complete one and stops the clip at its
   * bottom (no ascent, no tail): a half rep that must not be counted. Default false.
   */
  endAtBottom?: boolean;
  /** Sampling rate. Default 15. */
  fps?: number;
  /** videoWidth / videoHeight. Default 9/16 for squat and hinge, 16/9 for the push-up. */
  aspect?: number;
  /**
   * Body size multiplier. At 1 the standing shoulder-to-ankle length is 0.70 of the frame
   * height. 0.25 gives the "too small" case (0.175). The figure scales about its floor contact.
   */
  scale?: number;
  /** +1 the lifter faces image-right (default), -1 image-left. */
  facing?: 1 | -1;
  /** Which MediaPipe side is nearer the camera and gets `nearVisibility`. Default "left". */
  nearSide?: Side;
  /**
   * Rotation of the lifter about the vertical axis, in degrees. 0 is a true profile (left and
   * right landmarks coincide). At 45 the shoulders separate by about 0.57 of the torso length
   * and sagittal angles are foreshortened, as they would be on an oblique camera.
   */
  yawDeg?: number;
  /**
   * Rotation of the whole image about the frame centre (a tilted phone), degrees. Positive
   * turns the picture clockwise on screen. Default 0.
   */
  cameraRollDeg?: number;
  /** Moves the whole figure sideways, in frame widths (0.5 pushes it half out of frame). Default 0. */
  offsetX?: number;
  /** Moves the whole figure down, in frame heights. Default 0. */
  offsetY?: number;
  /** Image y of the floor, 0..1. Default 0.92 for squat and hinge, 0.7 for the push-up. */
  floorY?: number;
  /**
   * Shifts every far-side landmark down by this many frame heights, as a camera placed high and
   * off to one side would. Used to break the push-up view test. Default 0.
   */
  farSideYOffset?: number;
  /**
   * Independent per-landmark jitter: each coordinate gets a uniform offset in +/- `noise` frame
   * heights. 0.01 is the "+/-1% of frame height" case. Default 0.
   */
  noise?: number;
  /**
   * Camera shake: every landmark of a frame is moved together by a uniform offset in
   * +/- `shake` frame heights on each axis, new each frame. Default 0.
   */
  shake?: number;
  /** Seed for `noise` and `shake`, so sequences are repeatable. Default 1. */
  seed?: number;
  /** Visibility of near-side landmarks: one number, or per joint (others stay 1). Default 1. */
  nearVisibility?: VisibilitySpec;
  /** Visibility of far-side landmarks: one number, or per joint (others stay 0.7). Default 0.7. */
  farVisibility?: VisibilitySpec;
  /** Frame index ranges [start, end) where no pose is found (`found: false`, `pts: []`). */
  notFound?: [number, number][];
}

export interface SynthSquatOptions extends SynthCommonOptions {
  /**
   * Thigh angle above horizontal at the bottom, degrees. 0 = thigh level (parallel), 35 = a
   * shallow squat, negative = hip below the knee. Default 0. With the default shin lean, 39 is
   * the shallowest squat `segmentReps` still counts; from 40 up the hip moves less than 15% of
   * body length and no reps are found.
   */
  bottomThighDeg?: number;
  /** Trunk lean from vertical at the bottom, degrees forward. Default 30. */
  bottomTrunkLeanDeg?: number;
  /** Shin lean from vertical at the bottom, degrees forward. Default 30. */
  bottomShinLeanDeg?: number;
  /**
   * Hips-rise-first: the trunk tips this many degrees further forward than its bottom value,
   * peaking 30% of the way up while the legs extend. The measured `ascentTrunkChange` is this
   * amount to within about 2 degrees. Default 0 (hips and shoulders rise together).
   */
  hipsRiseFirstDeg?: number;
  /**
   * Heel lift at the bottom as a share of foot length (the `heelRise` metric). The foot turns
   * about the pinned toe, so the ankle rises with the heel. Default 0 (ankle pinned).
   */
  heelRise?: number;
}

export interface SynthHingeOptions extends SynthCommonOptions {
  /** Trunk lean from vertical at the bottom, degrees forward. Default 70. */
  bottomTrunkLeanDeg?: number;
  /** Knee flexion (180 minus the hip-knee-ankle angle) at the bottom, degrees. Default 20. */
  bottomKneeFlexionDeg?: number;
  /**
   * Shin lean from vertical at the bottom, degrees forward. Default 5, or 40% of the knee
   * flexion when that is larger (so a deep knee bend keeps the hips over the feet and in frame).
   */
  bottomShinLeanDeg?: number;
  /**
   * Shoulder-hip-knee angle at the top, degrees. 180 = standing fully upright (default); 150 =
   * the trunk still 30 degrees forward at the top. Legs are straight at the top.
   */
  lockoutHipAngleDeg?: number;
  /**
   * Trunk lean backward of vertical at the top, degrees. Default 0. Use it with
   * `lockoutHipAngleDeg: 180`: both set the trunk angle at the top, so they add up
   * (top trunk lean = (180 - lockout) - leanBack, forward positive).
   */
  leanBackTopDeg?: number;
}

export interface SynthPushUpOptions extends SynthCommonOptions {
  /**
   * Hips dropped below the shoulder-ankle line: 180 minus the shoulder-hip-ankle angle, degrees,
   * held through the whole rep. Default 0 (straight body).
   */
  sagDeg?: number;
  /** Hips raised above the shoulder-ankle line, same measure. Default 0. Net of `sagDeg`. */
  pikeDeg?: number;
  /**
   * `depthRatio` at the bottom: (elbow y minus shoulder y) / upper-arm length. 0 = shoulder
   * down at elbow height (default), 0.6 = a shallow rep. If the body would reach the floor first, the rep stops there.
   */
  bottomDepthRatio?: number;
  /** Shoulder-elbow-wrist angle at the top, degrees. 175 = locked out (default), 130 = soft. */
  topElbowAngleDeg?: number;
}

interface P2 {
  /** Forward of the anchor (the way the lifter faces). */
  f: number;
  /** Height above the floor. */
  h: number;
}

type Pose = Record<Joint, P2> & { nose: P2 };

interface Phase {
  /** 0 at the top, 1 at the configured bottom. */
  p: number;
  /** Progress through the ascent, 0..1; -1 when not ascending. */
  ascent: number;
}

const RAD = Math.PI / 180;
const add = (a: P2, f: number, h: number): P2 => ({ f: a.f + f, h: a.h + h });

/** Small seeded PRNG so noisy fixtures are repeatable. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function timeline(o: SynthCommonOptions): { total: number; at: (t: number) => Phase } {
  const reps = Math.max(0, Math.floor(o.reps ?? 3));
  const repS = o.repSeconds ?? 3;
  const down = repS * (o.descentFraction ?? 0.5);
  const up = repS - down;
  const pause = o.bottomPauseSeconds ?? 0;
  const rest = o.restSeconds ?? 0.6;
  const lead = o.leadSeconds ?? 0.6;
  const tail = o.tailSeconds ?? 0.6;
  const cycle = down + pause + up;
  const extra = o.endAtBottom ? 1 : 0;
  const total = o.endAtBottom
    ? lead + reps * (cycle + rest) + down
    : lead + reps * cycle + Math.max(0, reps - 1) * rest + tail;
  const at = (t: number): Phase => {
    for (let r = 0; r < reps + extra; r++) {
      const t0 = lead + r * (cycle + rest);
      const depth = o.repDepth?.[r] ?? 1;
      if (t < t0) break;
      if (t <= t0 + down) {
        const s = down > 0 ? (t - t0) / down : 1;
        return { p: (depth * (1 - Math.cos(Math.PI * s))) / 2, ascent: -1 };
      }
      if (r >= reps) return { p: depth, ascent: -1 };
      if (t <= t0 + down + pause) return { p: depth, ascent: -1 };
      if (t <= t0 + cycle) {
        const u = up > 0 ? (t - t0 - down - pause) / up : 1;
        return { p: (depth * (1 + Math.cos(Math.PI * u))) / 2, ascent: u };
      }
    }
    return { p: 0, ascent: -1 };
  };
  return { total, at };
}

function visibilityOf(spec: VisibilitySpec | undefined, joint: Joint, fallback: number): number {
  if (spec === undefined) return fallback;
  if (typeof spec === "number") return spec;
  return spec[joint] ?? fallback;
}

const HAND_COPIES: Record<Side, number[]> = { left: [17, 19, 21], right: [18, 20, 22] };
const JOINT_LIST: Joint[] = ["shoulder", "elbow", "wrist", "hip", "knee", "ankle", "heel", "toe"];

function halfWidth(joint: Joint): number {
  return joint === "shoulder" || joint === "elbow" || joint === "wrist"
    ? SYNTH_BODY.shoulderWidth / 2
    : SYNTH_BODY.hipWidth / 2;
}

function render(
  o: SynthCommonOptions,
  defaults: { aspect: number; floorY: number; anchorForward: number },
  poseAt: (phase: Phase) => Pose,
): PoseSequence {
  const fps = o.fps ?? 15;
  const aspect = o.aspect ?? defaults.aspect;
  const scale = o.scale ?? 1;
  const facing = o.facing ?? 1;
  const nearSide: Side = o.nearSide ?? "left";
  const farSide: Side = nearSide === "left" ? "right" : "left";
  const yaw = (o.yawDeg ?? 0) * RAD;
  const roll = (o.cameraRollDeg ?? 0) * RAD;
  const floorY = o.floorY ?? defaults.floorY;
  const noise = o.noise ?? 0;
  const shake = o.shake ?? 0;
  const rand = mulberry32(o.seed ?? 1);
  const jitter = (amp: number) => (amp > 0 ? (rand() * 2 - 1) * amp : 0);
  // Keeps the figure roughly centred whichever way it faces.
  const anchorX = 0.5 * aspect - facing * defaults.anchorForward * scale;
  const { total, at } = timeline(o);
  const count = Math.round(total * fps) + 1;
  const frames: PoseFrame[] = [];

  for (let i = 0; i < count; i++) {
    const t = i / fps;
    if (o.notFound?.some(([a, b]) => i >= a && i < b)) {
      frames.push({ t, found: false, pts: [] });
      continue;
    }
    const pose = poseAt(at(t));
    const shakeX = jitter(shake);
    const shakeY = jitter(shake);
    // World point (forward, height, lateral) -> image point in frame-height units -> normalised.
    const project = (pt: P2, lateral: number, far: boolean): { x: number; y: number } => {
      let x = anchorX + facing * (pt.f * Math.cos(yaw) + lateral * Math.sin(yaw)) * scale;
      let y = floorY - pt.h * scale + (far ? (o.farSideYOffset ?? 0) : 0);
      if (roll !== 0) {
        const cx = x - 0.5 * aspect;
        const cy = y - 0.5;
        x = 0.5 * aspect + cx * Math.cos(roll) - cy * Math.sin(roll);
        y = 0.5 + cx * Math.sin(roll) + cy * Math.cos(roll);
      }
      x += (o.offsetX ?? 0) * aspect + shakeX + jitter(noise);
      y += (o.offsetY ?? 0) + shakeY + jitter(noise);
      return { x: x / aspect, y };
    };
    const pts: PoseFrame["pts"] = new Array(33);
    const nose = project(pose.nose, 0, false);
    for (let k = 0; k <= 10; k++) pts[k] = { ...nose, v: 1 }; // face landmarks copy the nose
    for (const [side, far] of [
      [nearSide, false],
      [farSide, true],
    ] as const) {
      for (const joint of JOINT_LIST) {
        const lateral = (far ? -1 : 1) * halfWidth(joint);
        const v = far
          ? visibilityOf(o.farVisibility, joint, 0.7)
          : visibilityOf(o.nearVisibility, joint, 1);
        pts[LANDMARK[side][joint]] = { ...project(pose[joint], lateral, far), v };
      }
      // Finger landmarks copy the wrist.
      for (const k of HAND_COPIES[side]) pts[k] = { ...pts[LANDMARK[side].wrist] };
    }
    frames.push({ t, found: true, pts });
  }
  return { frames, aspect, fps };
}

/** Foot turned about the pinned toe by a heel lift of `rise` foot lengths. */
function standingFoot(rise: number): { ankle: P2; heel: P2; toe: P2 } {
  const B = SYNTH_BODY;
  const toe: P2 = { f: B.foot - B.heelToAnkle, h: 0 };
  const alpha = Math.asin(Math.max(0, Math.min(1, rise)));
  const turn = (df: number, dh: number): P2 => ({
    f: toe.f + df * Math.cos(alpha) + dh * Math.sin(alpha),
    h: toe.h - df * Math.sin(alpha) + dh * Math.cos(alpha),
  });
  return { toe, heel: turn(-B.foot, 0), ankle: turn(-(B.foot - B.heelToAnkle), B.ankleHeight) };
}

/** Leg and trunk chain from the ankle. All angles in degrees, forward positive. */
function uprightChain(
  foot: { ankle: P2; heel: P2; toe: P2 },
  shinLean: number,
  thighBack: number,
  trunkLean: number,
  arms: "front" | "hang",
): Pose {
  const B = SYNTH_BODY;
  const knee = add(foot.ankle, B.shank * Math.sin(shinLean * RAD), B.shank * Math.cos(shinLean * RAD));
  const hip = add(knee, -B.thigh * Math.sin(thighBack * RAD), B.thigh * Math.cos(thighBack * RAD));
  const tf = Math.sin(trunkLean * RAD);
  const th = Math.cos(trunkLean * RAD);
  const shoulder = add(hip, B.torso * tf, B.torso * th);
  const elbow =
    arms === "front" ? add(shoulder, B.upperArm * 0.5, -B.upperArm * 0.866) : add(shoulder, 0, -B.upperArm);
  const wrist =
    arms === "front" ? add(elbow, B.forearm * 0.866, B.forearm * 0.5) : add(elbow, 0, -B.forearm);
  return { ...foot, knee, hip, shoulder, elbow, wrist, nose: add(shoulder, B.neck * tf, B.neck * th) };
}

/**
 * A squat seen from the side. Standing: shin, thigh and trunk vertical. Bottom: the configured
 * thigh, shin and trunk angles. The ankle is pinned (the toe is pinned when `heelRise` > 0).
 *
 * @example synthSquat({ bottomThighDeg: 0 })                 // clean profile squat to parallel
 * @example synthSquat({ bottomThighDeg: 35 })                // shallow (see the option's note)
 * @example synthSquat({ bottomTrunkLeanDeg: 65 })            // forward torso lean
 * @example synthSquat({ hipsRiseFirstDeg: 25 })              // hips rise first
 * @example synthSquat({ yawDeg: 45 })                        // oblique camera: side-on gate fails
 * @example synthSquat({ scale: 0.25 })                       // too small in the frame
 */
export function synthSquat(opts: SynthSquatOptions = {}): PoseSequence {
  const thighBottom = opts.bottomThighDeg ?? 0;
  const trunkBottom = opts.bottomTrunkLeanDeg ?? 30;
  const shinBottom = opts.bottomShinLeanDeg ?? 30;
  const extra = opts.hipsRiseFirstDeg ?? 0;
  const heelRise = opts.heelRise ?? 0;
  const PEAK = 0.3; // share of the ascent where the extra trunk tip peaks
  return render(opts, { aspect: 9 / 16, floorY: 0.92, anchorForward: 0.05 }, ({ p, ascent }) => {
    let trunk = p * trunkBottom;
    if (extra !== 0 && ascent >= 0 && ascent < 2 * PEAK) {
      // The base trunk angle has already started to fall by the peak; add that back so the
      // peak sits `extra` degrees above the bottom value.
      const depth = ascent > 0 ? p / ((1 + Math.cos(Math.PI * ascent)) / 2) : p;
      const fallen = depth * trunkBottom * (1 - (1 + Math.cos(Math.PI * PEAK)) / 2);
      trunk += (extra + fallen) * Math.sin((Math.PI * ascent) / (2 * PEAK)) ** 2;
    }
    // Thigh angle above horizontal goes 90 (standing) -> bottom; "back from vertical" is 90 - that.
    const thighAboveHorizontal = 90 + p * (thighBottom - 90);
    return uprightChain(standingFoot(p * heelRise), p * shinBottom, 90 - thighAboveHorizontal, trunk, "front");
  });
}

/**
 * A hip hinge (deadlift, Romanian deadlift) seen from the side: ankle pinned, arms hanging.
 * Top: legs straight, trunk set by `lockoutHipAngleDeg` and `leanBackTopDeg`. Bottom: the
 * configured trunk lean and knee bend.
 *
 * @example synthHinge({ bottomKneeFlexionDeg: 80 })   // knees bend a lot
 * @example synthHinge({ lockoutHipAngleDeg: 150 })    // does not stand fully upright
 * @example synthHinge({ leanBackTopDeg: 25 })         // leans back at the top
 */
export function synthHinge(opts: SynthHingeOptions = {}): PoseSequence {
  const trunkBottom = opts.bottomTrunkLeanDeg ?? 70;
  const kneeBottom = opts.bottomKneeFlexionDeg ?? 20;
  const shinBottom = opts.bottomShinLeanDeg ?? Math.max(5, 0.4 * kneeBottom);
  const trunkTop = 180 - (opts.lockoutHipAngleDeg ?? 180) - (opts.leanBackTopDeg ?? 0);
  const foot = standingFoot(0);
  return render(opts, { aspect: 9 / 16, floorY: 0.92, anchorForward: 0.08 }, ({ p }) => {
    const shin = p * shinBottom;
    const knee = p * kneeBottom;
    // With the shin leaning forward by `shin`, a knee flexed by `knee` tilts the thigh back by knee - shin.
    return uprightChain(foot, shin, knee - shin, trunkTop + p * (trunkBottom - trunkTop), "hang");
  });
}

/** Point at distance `ra` from a and `rb` from b, on the side given by `sign` of the a->b normal. */
function apex(a: P2, b: P2, ra: number, rb: number, sign: 1 | -1): P2 {
  const d = Math.hypot(b.f - a.f, b.h - a.h);
  const uf = (b.f - a.f) / d;
  const uh = (b.h - a.h) / d;
  const along = Math.min(ra, (ra * ra - rb * rb + d * d) / (2 * d));
  const off = Math.sqrt(Math.max(0, ra * ra - along * along));
  // Normal (-uh, uf) points up when a->b points forward.
  return { f: a.f + along * uf - sign * off * uh, h: a.h + along * uh + sign * off * uf };
}

/**
 * A push-up seen from the side. Toes and hands are pinned to the floor; the body turns about
 * the ankle as the shoulders come down. The hand sits straight under the shoulder at the top
 * and the arms move in the picture plane (no elbow flare).
 *
 * @example synthPushUp({ sagDeg: 30 })              // hips sag
 * @example synthPushUp({ pikeDeg: 30 })             // hips piked
 * @example synthPushUp({ bottomDepthRatio: 0.6 })   // shallow
 * @example synthPushUp({ topElbowAngleDeg: 125 })   // arms not straightened at the top
 */
export function synthPushUp(opts: SynthPushUpOptions = {}): PoseSequence {
  const B = SYNTH_BODY;
  const leg = B.shank + B.thigh;
  const bend = ((opts.sagDeg ?? 0) - (opts.pikeDeg ?? 0)) * RAD; // positive = sag
  const depthBottom = opts.bottomDepthRatio ?? 0;
  const elbowTop = (opts.topElbowAngleDeg ?? 175) * RAD;
  // Toes down, sole facing back: ankle and heel sit above the pinned toe.
  const toe: P2 = { f: 0, h: 0 };
  const ankle: P2 = { f: B.ankleHeight, h: B.foot - B.heelToAnkle };
  const heel: P2 = { f: 0, h: B.foot };
  // Shoulder-to-ankle distance for the chosen hip angle.
  const span = Math.sqrt(leg * leg + B.torso * B.torso + 2 * leg * B.torso * Math.cos(Math.abs(bend)));
  const shoulderAt = (phi: number): P2 => add(ankle, span * Math.cos(phi), span * Math.sin(phi));
  // Top: hand on the floor straight under the shoulder, arm bent to the requested elbow angle.
  const reach = Math.sqrt(
    B.upperArm ** 2 + B.forearm ** 2 - 2 * B.upperArm * B.forearm * Math.cos(elbowTop),
  );
  const phiTop = Math.asin(Math.max(-1, Math.min(1, (reach - ankle.h) / span)));
  const wrist: P2 = { f: shoulderAt(phiTop).f, h: 0 };
  // The elbow bends back toward the feet.
  const elbowAt = (shoulder: P2): P2 => apex(shoulder, wrist, B.upperArm, B.forearm, -1);
  const depthAt = (phi: number): number => {
    const s = shoulderAt(phi);
    return (s.h - elbowAt(s).h) / B.upperArm;
  };
  // Bottom: lower the body until the depth ratio is the requested one (scan, then bisect).
  const phiFloor = Math.asin(Math.max(-1, (0.02 - ankle.h) / span));
  let phiBottom = phiTop;
  if (depthAt(phiTop) > depthBottom) {
    const STEPS = 400;
    let hi = phiTop;
    let lo = phiFloor;
    for (let k = 1; k <= STEPS; k++) {
      const phi = phiTop + ((phiFloor - phiTop) * k) / STEPS;
      if (depthAt(phi) <= depthBottom) {
        lo = phi;
        break;
      }
      hi = phi;
    }
    for (let k = 0; k < 40; k++) {
      const mid = (lo + hi) / 2;
      if (depthAt(mid) > depthBottom) hi = mid;
      else lo = mid;
    }
    phiBottom = (lo + hi) / 2;
  }

  return render(opts, { aspect: 16 / 9, floorY: 0.7, anchorForward: 0.38 }, ({ p }) => {
    const shoulder = shoulderAt(phiTop + p * (phiBottom - phiTop));
    const hip = bend === 0 ? add(ankle, (shoulder.f - ankle.f) * (leg / span), (shoulder.h - ankle.h) * (leg / span)) : apex(ankle, shoulder, leg, B.torso, bend > 0 ? -1 : 1);
    const knee = add(ankle, ((hip.f - ankle.f) * B.shank) / leg, ((hip.h - ankle.h) * B.shank) / leg);
    const nf = (shoulder.f - hip.f) / B.torso;
    const nh = (shoulder.h - hip.h) / B.torso;
    return {
      toe,
      ankle,
      heel,
      knee,
      hip,
      shoulder,
      elbow: elbowAt(shoulder),
      wrist,
      nose: add(shoulder, B.neck * nf, B.neck * nh),
    };
  });
}
