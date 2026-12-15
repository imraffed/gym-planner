import { describe, expect, it } from "vitest";
import {
  LANDMARK,
  angleAboveHorizontal,
  angleAt,
  angleFromVertical,
  buildTrack,
  dist,
  frameIndexAt,
  interpolateGaps,
  median,
  medianFilter,
  movingAverage,
  percentile,
  pickNearSide,
  signedTrunkLeanAt,
  trunkLeanAt,
} from "./geometry";
import { synthSquat } from "./__fixtures__/synth";
import type { Joint, PoseFrame, PoseSequence, Side } from "./types";

type Placed = Partial<Record<Joint, [number, number]>>;

/** A hand-placed frame: every landmark at the centre unless given. Not produced by synth. */
function frame(t: number, left: Placed, right: Placed = left, v = 1): PoseFrame {
  const pts = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, v }));
  for (const [side, placed] of [["left", left], ["right", right]] as [Side, Placed][]) {
    for (const [joint, xy] of Object.entries(placed) as [Joint, [number, number]][]) {
      pts[LANDMARK[side][joint]] = { x: xy[0], y: xy[1], v };
    }
  }
  return { t, found: true, pts };
}

function still(left: Placed, aspect = 1, n = 12): PoseSequence {
  return { frames: Array.from({ length: n }, (_, i) => frame(i / 15, left)), aspect, fps: 15 };
}

describe("angles", () => {
  it("gives known angles for known triangles", () => {
    expect(angleAt({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(90, 6);
    expect(angleAt({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 1 })).toBeCloseTo(45, 6);
    expect(angleAt({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 2, y: 0 })).toBeCloseTo(180, 6);
    expect(angleAt({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0.5, y: Math.sqrt(3) / 2 })).toBeCloseTo(60, 6);
    expect(angleAt({ x: 3, y: 0 }, { x: 0, y: 0 }, { x: 5, y: 0 })).toBeCloseTo(0, 6);
  });

  it("returns NaN, not 0, for a degenerate angle", () => {
    expect(angleAt({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 1 })).toBeNaN();
    expect(angleFromVertical({ x: 1, y: 1 }, { x: 1, y: 1 })).toBeNaN();
    expect(angleAboveHorizontal({ x: 1, y: 1 }, { x: 1, y: 1 })).toBeNaN();
  });

  it("measures from vertical with image y pointing down", () => {
    expect(angleFromVertical({ x: 0, y: 1 }, { x: 0, y: 0 })).toBeCloseTo(0, 6); // straight above
    expect(angleFromVertical({ x: 0, y: 0 }, { x: 1, y: 0 })).toBeCloseTo(90, 6);
    expect(angleFromVertical({ x: 0, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(180, 6); // straight below
    expect(angleFromVertical({ x: 0, y: 0 }, { x: -1, y: -1 })).toBeCloseTo(45, 6); // unsigned
  });

  it("measures above horizontal: positive when the target is higher on screen", () => {
    expect(angleAboveHorizontal({ x: 0, y: 0 }, { x: 1, y: 0 })).toBeCloseTo(0, 6);
    expect(angleAboveHorizontal({ x: 0, y: 0 }, { x: 1, y: -1 })).toBeCloseTo(45, 6);
    expect(angleAboveHorizontal({ x: 0, y: 0 }, { x: -1, y: -1 })).toBeCloseTo(45, 6);
    expect(angleAboveHorizontal({ x: 0, y: 0 }, { x: 1, y: 1 })).toBeCloseTo(-45, 6);
    expect(angleAboveHorizontal({ x: 0, y: 0 }, { x: 0, y: -1 })).toBeCloseTo(90, 6);
  });

  it("dist is Euclidean", () => {
    expect(dist({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });
});

describe("statistics", () => {
  it("median and percentile", () => {
    expect(median([])).toBeNaN();
    expect(percentile([], 50)).toBeNaN();
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 3])).toBe(2.5);
    expect(percentile([0, 10], 25)).toBeCloseTo(2.5, 9);
    expect(percentile([5, 1, 3], 0)).toBe(1);
    expect(percentile([5, 1, 3], 100)).toBe(5);
    expect(percentile(Array.from({ length: 101 }, (_, i) => i), 95)).toBeCloseTo(95, 9);
  });
});

describe("smoothing", () => {
  it("median filter removes a single-sample spike", () => {
    const out = medianFilter([1, 1, 1, 9, 1, 1, 1]);
    expect(out).toEqual([1, 1, 1, 1, 1, 1, 1]);
  });

  it("median filter keeps nulls null and ignores them in the window", () => {
    expect(medianFilter([2, null, 2, 8, 2])).toEqual([2, null, 2, 2, 2]);
  });

  it("moving average of width 3", () => {
    expect(movingAverage([0, 3, 6, 9])).toEqual([1.5, 3, 6, 7.5]);
    expect(movingAverage([0, null, 6])).toEqual([0, null, 6]);
  });

  it("interpolates interior gaps of up to 3 samples only", () => {
    expect(interpolateGaps([0, null, null, null, 4])).toEqual([0, 1, 2, 3, 4]);
    expect(interpolateGaps([0, null, null, null, null, 5])).toEqual([0, null, null, null, null, 5]);
    expect(interpolateGaps([null, 1, null, 3, null])).toEqual([null, 1, 2, 3, null]);
    expect(interpolateGaps([0, null, 2], 0)).toEqual([0, null, 2]);
  });
});

describe("pickNearSide", () => {
  it("picks the side whose hip, knee and ankle are more visible", () => {
    expect(pickNearSide(synthSquat({ nearSide: "right" }).frames)).toBe("right");
    expect(pickNearSide(synthSquat({ nearSide: "left" }).frames)).toBe("left");
  });

  it("ignores upper-body visibility", () => {
    const seq = synthSquat({ nearSide: "right", farVisibility: { shoulder: 1, elbow: 1, wrist: 1 }, nearVisibility: { shoulder: 0.6 } });
    expect(pickNearSide(seq.frames)).toBe("right");
  });

  it("is left on a tie and when nothing was found", () => {
    expect(pickNearSide(synthSquat({ nearSide: "right", farVisibility: 1 }).frames)).toBe("left");
    expect(pickNearSide([])).toBe("left");
    expect(pickNearSide([{ t: 0, found: false, pts: [] }])).toBe("left");
  });
});

describe("buildTrack", () => {
  it("corrects for aspect ratio before any angle", () => {
    // Hip 0.1 of the frame HEIGHT to the side of and above the knee: 45 degrees at any aspect.
    for (const aspect of [9 / 16, 1, 16 / 9]) {
      const track = buildTrack(still({ knee: [0.5, 0.6], hip: [0.5 - 0.1 / aspect, 0.5] }, aspect), "left");
      const knee = track.pts.knee[5]!;
      const hip = track.pts.hip[5]!;
      expect(angleAboveHorizontal(knee, hip)).toBeCloseTo(45, 6);
      expect(dist(knee, hip)).toBeCloseTo(Math.SQRT2 * 0.1, 9);
      expect(track.aspect).toBe(aspect);
    }
  });

  it("reads the same pose identically in portrait and landscape", () => {
    const at = (aspect: number) => {
      const track = buildTrack(synthSquat({ aspect, scale: 0.5, reps: 1 }));
      const i = Math.round(track.t.length / 2);
      return angleAboveHorizontal(track.pts.knee[i]!, track.pts.hip[i]!);
    };
    expect(at(9 / 16)).toBeCloseTo(at(16 / 9), 6);
  });

  it("smoothing removes a single-frame landmark spike", () => {
    const seq = still({ knee: [0.4, 0.6] }, 1, 15);
    seq.frames[7].pts[LANDMARK.left.knee] = { x: 0.9, y: 0.1, v: 1 };
    const track = buildTrack(seq, "left");
    for (let i = 0; i < 15; i++) {
      expect(track.pts.knee[i]!.x).toBeCloseTo(0.4, 9);
      expect(track.pts.knee[i]!.y).toBeCloseTo(0.6, 9);
    }
  });

  it("drops low-visibility landmarks, bridges short gaps and leaves long ones null", () => {
    const seq = still({ knee: [0.4, 0.6] }, 1, 20);
    for (const i of [3, 4, 5]) seq.frames[i].pts[LANDMARK.left.knee].v = 0.49;
    for (const i of [10, 11, 12, 13]) seq.frames[i].pts[LANDMARK.left.knee].v = 0.2;
    const track = buildTrack(seq, "left");
    expect(track.pts.knee[4]).not.toBeNull();
    expect(track.pts.knee[4]!.x).toBeCloseTo(0.4, 9);
    for (const i of [10, 11, 12, 13]) expect(track.pts.knee[i]).toBeNull();
    expect(track.pts.knee[14]).not.toBeNull();
    expect(track.vis.knee[4]).toBe(0.49); // raw visibility is kept even where the point was bridged
    expect(track.vis.knee[0]).toBe(1);
  });

  it("frames with no pose give null points and visibility 0", () => {
    const seq = synthSquat({ notFound: [[0, 6]] });
    const track = buildTrack(seq);
    expect(track.pts.hip[2]).toBeNull();
    expect(track.vis.hip[2]).toBe(0);
    expect(track.pts.hip[10]).not.toBeNull();
    expect(track.t.length).toBe(seq.frames.length);
  });

  it("non-finite coordinates are treated as missing", () => {
    const seq = still({ knee: [0.4, 0.6] });
    for (const f of seq.frames) f.pts[LANDMARK.left.knee].x = NaN;
    const track = buildTrack(seq, "left");
    expect(track.pts.knee.every((p) => p === null)).toBe(true);
  });

  it("uses only the requested side", () => {
    const seq: PoseSequence = {
      frames: Array.from({ length: 10 }, (_, i) => frame(i / 15, { hip: [0.2, 0.2] }, { hip: [0.8, 0.8] })),
      aspect: 1,
      fps: 15,
    };
    expect(buildTrack(seq, "left").pts.hip[3]!.x).toBeCloseTo(0.2, 9);
    expect(buildTrack(seq, "right").pts.hip[3]!.x).toBeCloseTo(0.8, 9);
    expect(buildTrack(seq, "right").side).toBe("right");
  });

  it("sets facing from the foot, and 0 when the foot says nothing", () => {
    expect(buildTrack(synthSquat({ facing: 1 })).facing).toBe(1);
    expect(buildTrack(synthSquat({ facing: -1 })).facing).toBe(-1);
    expect(buildTrack(still({ heel: [0.5, 0.9], toe: [0.5, 0.8] }), "left").facing).toBe(0);
    expect(buildTrack(still({ heel: [0.5, 0.9], toe: [0.6, 0.9] }, 1), "left").facing).toBe(1);
    const noFoot = synthSquat({ nearVisibility: { heel: 0.1, toe: 0.1 } });
    expect(buildTrack(noFoot).facing).toBe(0);
  });
});

describe("trunk lean", () => {
  const facingRight: Placed = { heel: [0.45, 0.9], toe: [0.55, 0.9], hip: [0.5, 0.5] };
  const facingLeft: Placed = { heel: [0.55, 0.9], toe: [0.45, 0.9], hip: [0.5, 0.5] };

  it("is unsigned from vertical", () => {
    const track = buildTrack(still({ ...facingRight, shoulder: [0.6, 0.4] }), "left");
    expect(trunkLeanAt(track, 3)).toBeCloseTo(45, 6);
    const back = buildTrack(still({ ...facingRight, shoulder: [0.4, 0.4] }), "left");
    expect(trunkLeanAt(back, 3)).toBeCloseTo(45, 6);
  });

  it("signed lean is positive toward the way the lifter faces, for both facings", () => {
    expect(signedTrunkLeanAt(buildTrack(still({ ...facingRight, shoulder: [0.6, 0.4] }), "left"), 3)).toBeCloseTo(45, 6);
    expect(signedTrunkLeanAt(buildTrack(still({ ...facingRight, shoulder: [0.4, 0.4] }), "left"), 3)).toBeCloseTo(-45, 6);
    expect(signedTrunkLeanAt(buildTrack(still({ ...facingLeft, shoulder: [0.4, 0.4] }), "left"), 3)).toBeCloseTo(45, 6);
    expect(signedTrunkLeanAt(buildTrack(still({ ...facingLeft, shoulder: [0.6, 0.4] }), "left"), 3)).toBeCloseTo(-45, 6);
  });

  it("is null when a joint is missing, and signed lean is null when facing is unknown", () => {
    const track = buildTrack(still({ hip: [0.5, 0.5], shoulder: [0.6, 0.4], heel: [0.5, 0.9], toe: [0.5, 0.8] }), "left");
    expect(track.facing).toBe(0);
    expect(trunkLeanAt(track, 3)).toBeCloseTo(45, 6);
    expect(signedTrunkLeanAt(track, 3)).toBeNull();
    const seq = still({ ...facingRight, shoulder: [0.6, 0.4] });
    for (const f of seq.frames) f.pts[LANDMARK.left.shoulder].v = 0.1;
    expect(trunkLeanAt(buildTrack(seq, "left"), 3)).toBeNull();
  });
});

describe("frameIndexAt", () => {
  it("finds the nearest frame", () => {
    const track = buildTrack(still({}, 1, 10), "left");
    expect(frameIndexAt(track, 0)).toBe(0);
    expect(frameIndexAt(track, 3 / 15 + 0.01)).toBe(3);
    expect(frameIndexAt(track, 99)).toBe(9);
    expect(frameIndexAt(track, -5)).toBe(0);
  });
});
