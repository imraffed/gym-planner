import { describe, expect, it } from "vitest";
import { buildTrack } from "./geometry";
import { MIN_SWING, bodyLength, repSignal, repTopBeforeIndex, repTopIndex, segmentReps } from "./reps";
import { SYNTH_BODY_LENGTH, synthHinge, synthPushUp, synthSquat } from "./__fixtures__/synth";
import type { Family, PoseSequence } from "./types";

const count = (family: Family, seq: PoseSequence) => segmentReps(family, buildTrack(seq)).reps.length;

describe("bodyLength", () => {
  it("is the standing shoulder-to-ankle length in frame heights, at any aspect", () => {
    expect(bodyLength(buildTrack(synthSquat()))).toBeCloseTo(SYNTH_BODY_LENGTH, 2);
    expect(bodyLength(buildTrack(synthSquat({ aspect: 16 / 9 })))).toBeCloseTo(SYNTH_BODY_LENGTH, 2);
    expect(bodyLength(buildTrack(synthSquat({ scale: 0.5 })))).toBeCloseTo(SYNTH_BODY_LENGTH / 2, 2);
  });

  it("works for a horizontal body", () => {
    expect(bodyLength(buildTrack(synthPushUp()))).toBeCloseTo(SYNTH_BODY_LENGTH, 2);
  });

  it("is null when shoulder or ankle is never seen", () => {
    expect(bodyLength(buildTrack(synthSquat({ nearVisibility: { ankle: 0.2 } })))).toBeNull();
    expect(bodyLength(buildTrack({ frames: [], aspect: 1, fps: 15 }))).toBeNull();
  });
});

describe("segmentReps: counts", () => {
  for (const n of [0, 1, 3, 10]) {
    it(`counts exactly ${n} squat reps`, () => {
      expect(count("squat", synthSquat({ reps: n }))).toBe(n);
    });
    it(`counts exactly ${n} hinge reps`, () => {
      expect(count("hinge", synthHinge({ reps: n }))).toBe(n);
    });
    it(`counts exactly ${n} push-up reps`, () => {
      expect(count("push_up", synthPushUp({ reps: n }))).toBe(n);
    });
  }

  it("counts the same whichever way the lifter faces and whichever side is near", () => {
    expect(count("squat", synthSquat({ facing: -1, nearSide: "right" }))).toBe(3);
    expect(count("hinge", synthHinge({ facing: -1, nearSide: "right" }))).toBe(3);
    expect(count("push_up", synthPushUp({ facing: -1, nearSide: "right" }))).toBe(3);
  });

  it("noise of +/-1% of frame height adds no reps", () => {
    for (const seed of [1, 2, 3]) {
      for (const n of [0, 1, 3, 10]) {
        expect(count("squat", synthSquat({ reps: n, noise: 0.01, seed }))).toBe(n);
        expect(count("hinge", synthHinge({ reps: n, noise: 0.01, seed }))).toBe(n);
        expect(count("push_up", synthPushUp({ reps: n, noise: 0.01, seed }))).toBe(n);
      }
    }
  });

  it("a figure standing still with noise has no reps, for a long clip too", () => {
    const res = segmentReps("squat", buildTrack(synthSquat({ reps: 0, noise: 0.01, tailSeconds: 20 })));
    expect(res.reps).toEqual([]);
    expect(res.swing).toBeLessThan(res.minSwing);
  });
});

describe("segmentReps: half reps", () => {
  it("does not count a clip that ends at the bottom", () => {
    expect(count("squat", synthSquat({ reps: 2, endAtBottom: true }))).toBe(2);
    expect(count("squat", synthSquat({ reps: 0, endAtBottom: true }))).toBe(0);
    expect(count("hinge", synthHinge({ reps: 2, endAtBottom: true }))).toBe(2);
    expect(count("push_up", synthPushUp({ reps: 2, endAtBottom: true }))).toBe(2);
  });

  it("does not count a clip that starts at the bottom", () => {
    const seq = synthSquat({ reps: 3 });
    const track = buildTrack(seq);
    const first = segmentReps("squat", track).reps[0];
    const from = seq.frames.findIndex((f) => f.t >= first.bottomT);
    const cut: PoseSequence = { ...seq, frames: seq.frames.slice(from) };
    expect(count("squat", cut)).toBe(2);
  });

  it("hinge only: a clip that starts bent over counts that first lift (a deadlift starts on the floor)", () => {
    const seq = synthHinge({ reps: 3 });
    const first = segmentReps("hinge", buildTrack(seq)).reps[0];
    const from = seq.frames.findIndex((f) => f.t >= first.bottomT);
    const cut: PoseSequence = { ...seq, frames: seq.frames.slice(from) };
    const res = segmentReps("hinge", buildTrack(cut));
    expect(res.reps.length).toBe(3);
    expect(res.reps[0].startT).toBeCloseTo(cut.frames[0].t, 6);
    // The same cut on a push-up does not count the first half.
    const pu = synthPushUp({ reps: 3 });
    const puFirst = segmentReps("push_up", buildTrack(pu)).reps[0];
    const puCut: PoseSequence = { ...pu, frames: pu.frames.filter((f) => f.t >= puFirst.bottomT) };
    expect(count("push_up", puCut)).toBe(2);
  });

  it("does not count a half-depth dip between full reps", () => {
    expect(count("squat", synthSquat({ reps: 3, repDepth: [1, 0.5, 1] }))).toBe(2);
    expect(count("hinge", synthHinge({ reps: 3, repDepth: [1, 0.5, 1] }))).toBe(2);
    expect(count("push_up", synthPushUp({ reps: 3, repDepth: [1, 0.5, 1] }))).toBe(2);
  });
});

describe("segmentReps: minimum swing and duration", () => {
  it("reports the swing and the family's minimum", () => {
    const squat = segmentReps("squat", buildTrack(synthSquat()));
    expect(squat.minSwing).toBe(0.06);
    expect(squat.swing).toBeGreaterThan(0.3); // body lengths
    expect(squat.bodyLength).toBeCloseTo(SYNTH_BODY_LENGTH, 2);
    const hinge = segmentReps("hinge", buildTrack(synthHinge()));
    expect(hinge.minSwing).toBe(25);
    expect(hinge.swing).toBeGreaterThan(60); // degrees
    expect(segmentReps("push_up", buildTrack(synthPushUp())).minSwing).toBe(0.08);
    expect(MIN_SWING).toEqual({ squat: 0.06, hinge: 25, push_up: 0.08 });
  });

  it("finds no reps under the minimum swing", () => {
    const tiny = segmentReps("squat", buildTrack(synthSquat({ repDepth: [0.1, 0.1, 0.1] })));
    expect(tiny.reps).toEqual([]);
    expect(tiny.swing).toBeLessThan(0.06);
    const hinge = segmentReps("hinge", buildTrack(synthHinge({ bottomTrunkLeanDeg: 20 })));
    expect(hinge.reps).toEqual([]);
    expect(hinge.swing).toBeLessThan(25);
    expect(count("push_up", synthPushUp({ repDepth: [0.1, 0.1, 0.1] }))).toBe(0);
  });

  it("a quarter squat (thigh 50 degrees above level) is still counted, so its depth can be judged", () => {
    // Hip travel is about 11% of body length: under the brief's 15%, over this build's 6%.
    const res = segmentReps("squat", buildTrack(synthSquat({ bottomThighDeg: 50 })));
    expect(res.reps).toHaveLength(3);
    expect(res.swing).toBeGreaterThan(0.08);
    expect(res.swing).toBeLessThan(0.15);
  });

  it("the squat is segmented on hip height, the hinge on trunk lean", () => {
    // A hinge moves the hip very little: on hip height it has no reps, on trunk lean it has 3.
    const track = buildTrack(synthHinge({ bottomKneeFlexionDeg: 5, bottomShinLeanDeg: 0 }));
    expect(segmentReps("squat", track).reps.length).toBe(0);
    expect(segmentReps("hinge", track).reps.length).toBe(3);
  });

  it("discards reps shorter than 0.6 s", () => {
    expect(count("squat", synthSquat({ repSeconds: 0.4, restSeconds: 0.6, fps: 30 }))).toBe(0);
    expect(count("squat", synthSquat({ repSeconds: 1, restSeconds: 0.6, fps: 30 }))).toBe(3);
  });

  it("has no reps without a body length or without a signal", () => {
    expect(count("squat", synthSquat({ nearVisibility: { shoulder: 0.1 } }))).toBe(0);
    expect(count("squat", synthSquat({ nearVisibility: { hip: 0.1 } }))).toBe(0);
    expect(count("squat", { frames: [], aspect: 1, fps: 15 })).toBe(0);
    const res = segmentReps("squat", buildTrack(synthSquat({ notFound: [[0, 10_000]] })));
    expect(res).toMatchObject({ reps: [], swing: 0, bodyLength: null });
  });
});

describe("segmentReps: timing", () => {
  it("puts bottomT at the deepest point and start/end around the movement", () => {
    // lead 0.6 s, 3 s reps, 0.6 s rest: bottoms at 2.1, 5.7, 9.3.
    const { reps } = segmentReps("squat", buildTrack(synthSquat()));
    expect(reps.map((r) => r.index)).toEqual([0, 1, 2]);
    [2.1, 5.7, 9.3].forEach((bottom, i) => {
      expect(Math.abs(reps[i].bottomT - bottom)).toBeLessThanOrEqual(0.07);
      expect(Math.abs(reps[i].startT - (bottom - 1.5))).toBeLessThanOrEqual(0.15);
      expect(Math.abs(reps[i].endT - (bottom + 1.5))).toBeLessThanOrEqual(0.15);
      expect(reps[i].startT).toBeLessThan(reps[i].bottomT);
      expect(reps[i].bottomT).toBeLessThan(reps[i].endT);
    });
    expect(reps[0].endT).toBeLessThanOrEqual(reps[1].startT);
  });

  it("a pause at the bottom still gives one rep each, with the pause inside it", () => {
    const { reps } = segmentReps("squat", buildTrack(synthSquat({ bottomPauseSeconds: 2 })));
    expect(reps.length).toBe(3);
    expect(reps[0].endT - reps[0].startT).toBeGreaterThan(4.7);
    expect(reps[0].endT - reps[0].startT).toBeLessThan(5.3);
  });

  it("hinge bottomT is the frame of most trunk lean", () => {
    const { reps } = segmentReps("hinge", buildTrack(synthHinge()));
    expect(Math.abs(reps[0].bottomT - 2.1)).toBeLessThanOrEqual(0.07);
  });
});

describe("repSignal and the top of a rep", () => {
  it("is larger when deeper, for every family", () => {
    const cases: [Family, PoseSequence][] = [
      ["squat", synthSquat({ reps: 1 })],
      ["hinge", synthHinge({ reps: 1 })],
      ["push_up", synthPushUp({ reps: 1 })],
    ];
    for (const [family, seq] of cases) {
      const signal = repSignal(family, buildTrack(seq));
      const bottom = signal[Math.round(2.1 * 15)] as number;
      expect(bottom).toBeGreaterThan(signal[0] as number);
      expect(signal.length).toBe(seq.frames.length);
    }
  });

  it("is null where the driving landmark is missing", () => {
    const signal = repSignal("squat", buildTrack(synthSquat({ notFound: [[0, 8]] })));
    expect(signal[3]).toBeNull();
    expect(signal[20]).not.toBeNull();
  });

  it("hinge signal goes negative when the lifter leans back, so the top is the lean-back frame", () => {
    const track = buildTrack(synthHinge({ leanBackTopDeg: 25 }));
    const signal = repSignal("hinge", track);
    expect(signal[0] as number).toBeCloseTo(-25, 0);
    const { reps } = segmentReps("hinge", track);
    expect(reps.length).toBe(3);
    const top = repTopIndex("hinge", track, reps, 0) as number;
    expect(signal[top] as number).toBeCloseTo(-25, 0);
  });

  it("the top lies between this bottom and the next, and is the fully returned position", () => {
    const track = buildTrack(synthSquat());
    const { reps } = segmentReps("squat", track);
    const signal = repSignal("squat", track);
    const standing = signal[0] as number;
    for (let i = 0; i < reps.length; i++) {
      const top = repTopIndex("squat", track, reps, i) as number;
      expect(signal[top] as number).toBeCloseTo(standing, 3);
      expect(track.t[top]).toBeGreaterThan(reps[i].bottomT);
      const before = repTopBeforeIndex("squat", track, reps, i) as number;
      expect(track.t[before]).toBeLessThan(reps[i].bottomT);
      expect(signal[before] as number).toBeCloseTo(standing, 3);
    }
    expect(repTopIndex("squat", track, reps, 99)).toBeNull();
  });

  it("for the last rep of a clip cut short, the top was not seen: null, not a borrowed frame", () => {
    const seq = synthSquat({ reps: 2 });
    const full = buildTrack(seq);
    const last = segmentReps("squat", full).reps[1];
    // Cut the clip half a second before the lifter is back up.
    const cut: PoseSequence = { ...seq, frames: seq.frames.filter((f) => f.t <= last.endT - 0.5) };
    const track = buildTrack(cut);
    const { reps } = segmentReps("squat", track);
    expect(reps.length).toBe(2);
    expect(repTopIndex("squat", track, reps, 1)).toBeNull();
    expect(repTopIndex("squat", track, reps, 0)).not.toBeNull();
  });

  it("a clip that ends just as the lifter is back up still has its top", () => {
    const track = buildTrack(synthSquat({ reps: 2, tailSeconds: 0 }));
    const { reps } = segmentReps("squat", track);
    expect(repTopIndex("squat", track, reps, 1)).not.toBeNull();
  });
});
