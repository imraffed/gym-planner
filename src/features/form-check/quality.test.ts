import { describe, expect, it } from "vitest";
import { LANDMARK, buildTrack } from "./geometry";
import { MIN_BODY_SHARE, SIDE_ON_CLEAN_RATIO, SIDE_ON_MAX_RATIO, assessQuality } from "./quality";
import { segmentReps } from "./reps";
import { synthHinge, synthPushUp, synthSquat } from "./__fixtures__/synth";
import type { Family, GateId, PoseSequence, QualityResult } from "./types";

function assess(family: Family, seq: PoseSequence): QualityResult {
  const track = buildTrack(seq);
  return assessQuality(family, seq, track, segmentReps(family, track));
}
const gate = (q: QualityResult, id: GateId) => {
  const g = q.gates.find((x) => x.id === id);
  if (!g) throw new Error(`no gate ${id}`);
  return g;
};
const failed = (q: QualityResult) => q.gates.filter((g) => !g.passed).map((g) => g.id);

const ALL: GateId[] = ["person_found", "in_frame", "big_enough", "side_on", "near_side_visible", "reps_found", "camera_still"];
const BLOCKING: GateId[] = ["big_enough", "side_on", "reps_found"];

describe("assessQuality: a clean clip", () => {
  const cases: [Family, PoseSequence][] = [
    ["squat", synthSquat()],
    ["squat", synthSquat({ facing: -1, nearSide: "right" })],
    ["squat", synthSquat({ aspect: 16 / 9 })],
    ["hinge", synthHinge()],
    ["push_up", synthPushUp()],
    ["push_up", synthPushUp({ facing: -1, nearSide: "right" })],
  ];
  it("passes every gate at high confidence", () => {
    for (const [family, seq] of cases) {
      const q = assess(family, seq);
      expect(failed(q)).toEqual([]);
      expect(q.passed).toBe(true);
      expect(q.canBypass).toBe(false);
      expect(q.confidenceCap).toBe("high");
    }
  });

  it("returns the seven gates in a fixed order with labels, messages and the right blocking flags", () => {
    const q = assess("squat", synthSquat());
    expect(q.gates.map((g) => g.id)).toEqual(ALL);
    for (const g of q.gates) {
      expect(g.label.length).toBeGreaterThan(3);
      expect(g.label.length).toBeLessThan(40);
      expect(g.message.length).toBeGreaterThan(10);
      expect(g.message).not.toContain("—");
      expect(g.blocking).toBe(BLOCKING.includes(g.id));
    }
    expect(gate(q, "side_on").label).toBe("Filmed from the side");
    expect(gate(q, "in_frame").label).toBe("Whole body in frame");
  });

  it("exports the thresholds the spec names", () => {
    expect(SIDE_ON_MAX_RATIO).toBe(0.4);
    expect(SIDE_ON_CLEAN_RATIO).toBe(0.25);
    expect(MIN_BODY_SHARE).toBe(0.35);
  });
});

describe("side_on gate (squat and hinge)", () => {
  it("reads about 0 on a true profile", () => {
    expect(gate(assess("squat", synthSquat()), "side_on").value).toBeCloseTo(0, 2);
  });

  it("fails, blocking, for a figure turned 45 degrees about the vertical axis", () => {
    for (const yawDeg of [45, -45]) {
      for (const [family, seq] of [
        ["squat", synthSquat({ yawDeg })],
        ["hinge", synthHinge({ yawDeg })],
      ] as [Family, PoseSequence][]) {
        const q = assess(family, seq);
        const g = gate(q, "side_on");
        expect(g.passed).toBe(false);
        expect(g.blocking).toBe(true);
        expect(g.value).toBeGreaterThan(0.5);
        expect(g.value).toBeLessThan(0.65);
        expect(q.passed).toBe(false);
        expect(q.canBypass).toBe(false);
        expect(failed(q)).toEqual(["side_on"]);
      }
    }
  });

  it("passes with confidence capped at medium between 0.25 and 0.40", () => {
    const q = assess("squat", synthSquat({ yawDeg: 20 }));
    const g = gate(q, "side_on");
    expect(g.value).toBeGreaterThan(0.25);
    expect(g.value).toBeLessThanOrEqual(0.4);
    expect(g.passed).toBe(true);
    expect(q.passed).toBe(true);
    expect(q.confidenceCap).toBe("medium");
  });

  it("stays at high confidence for a small yaw and fails just past the limit", () => {
    const small = assess("squat", synthSquat({ yawDeg: 10 }));
    expect(gate(small, "side_on").value).toBeLessThan(0.25);
    expect(small.confidenceCap).toBe("high");
    const past = assess("squat", synthSquat({ yawDeg: 33 })); // 0.8 * sin(33) = 0.44
    expect(gate(past, "side_on").passed).toBe(false);
    expect(past.confidenceCap).toBe("high"); // the cap only describes a passed view
  });

  it("uses aspect-corrected x: the same yaw reads the same in portrait and landscape", () => {
    const a = gate(assess("squat", synthSquat({ yawDeg: 20, aspect: 9 / 16 })), "side_on").value as number;
    const b = gate(assess("squat", synthSquat({ yawDeg: 20, aspect: 16 / 9 })), "side_on").value as number;
    expect(a).toBeCloseTo(b, 6);
  });

  describe("fails closed when the ratio cannot be computed", () => {
    const indeterminate: [string, Family, PoseSequence][] = [
      ["no frames at all", "squat", { frames: [], aspect: 9 / 16, fps: 15 }],
      ["no found frames", "squat", synthSquat({ notFound: [[0, 10_000]] })],
      ["far shoulder not visible", "squat", synthSquat({ farVisibility: { shoulder: 0.2 } })],
      ["both shoulders not visible", "squat", synthSquat({ nearVisibility: { shoulder: 0.2 }, farVisibility: { shoulder: 0.2 } })],
      ["far hip not visible (no torso length)", "squat", synthSquat({ farVisibility: { hip: 0.1 } })],
      ["far side entirely invisible", "hinge", synthHinge({ farVisibility: 0 })],
      ["too few usable frames", "squat", { ...synthSquat(), frames: synthSquat().frames.slice(0, 12) }],
    ];
    for (const [name, family, seq] of indeterminate) {
      it(name, () => {
        const q = assess(family, seq);
        const g = gate(q, "side_on");
        expect(g.passed).toBe(false);
        expect(g.blocking).toBe(true);
        expect(g.value).toBeNaN();
        expect(q.passed).toBe(false);
        expect(q.canBypass).toBe(false);
        expect(q.confidenceCap).toBe("high");
      });
    }

    it("NaN shoulder coordinates", () => {
      const seq = synthSquat();
      for (const f of seq.frames) f.pts[LANDMARK.right.shoulder].x = NaN;
      const q = assess("squat", seq);
      expect(gate(q, "side_on").passed).toBe(false);
      expect(q.canBypass).toBe(false);
    });

    it("shoulders on top of hips (torso length 0)", () => {
      const seq = synthSquat();
      for (const f of seq.frames) {
        f.pts[LANDMARK.left.shoulder] = { ...f.pts[LANDMARK.left.hip] };
        f.pts[LANDMARK.right.shoulder] = { ...f.pts[LANDMARK.right.hip] };
      }
      expect(gate(assess("squat", seq), "side_on").passed).toBe(false);
    });
  });
});

describe("side_on gate (push-up view test)", () => {
  it("fails, blocking, for a push-up turned 45 degrees about the vertical axis", () => {
    for (const yawDeg of [45, -45]) {
      const q = assess("push_up", synthPushUp({ yawDeg }));
      const g = gate(q, "side_on");
      expect(g.passed).toBe(false);
      expect(g.blocking).toBe(true);
      expect(g.value).toBeGreaterThan(SIDE_ON_MAX_RATIO);
      expect(q.canBypass).toBe(false);
    }
  });

  it("passes a small yaw at high confidence and a moderate one capped at medium", () => {
    const small = assess("push_up", synthPushUp({ yawDeg: 10 }));
    expect(gate(small, "side_on").passed).toBe(true);
    expect(gate(small, "side_on").value).toBeLessThan(SIDE_ON_CLEAN_RATIO);
    expect(small.confidenceCap).toBe("high");
    const moderate = assess("push_up", synthPushUp({ yawDeg: 20 }));
    expect(gate(moderate, "side_on").passed).toBe(true);
    expect(gate(moderate, "side_on").value).toBeGreaterThan(SIDE_ON_CLEAN_RATIO);
    expect(moderate.confidenceCap).toBe("medium");
  });

  it("uses the full distance between the shoulders, so a height difference counts too", () => {
    const q = assess("push_up", synthPushUp({ farSideYOffset: 0.12 })); // 0.12 / 0.26 torso = 0.46
    expect(gate(q, "side_on").passed).toBe(false);
    expect(q.canBypass).toBe(false);
    expect(gate(assess("push_up", synthPushUp({ farSideYOffset: 0.03 })), "side_on").passed).toBe(true);
  });

  it("fails when the body line is more than 40 degrees from horizontal at the top", () => {
    const q = assess("push_up", synthPushUp({ cameraRollDeg: -35 }));
    expect(gate(q, "side_on").passed).toBe(false);
    expect(gate(q, "big_enough").passed).toBe(true);
  });

  it("passes a top position 30 degrees from horizontal, as measured on the real profile clip", () => {
    const q = assess("push_up", synthPushUp({ cameraRollDeg: -15 })); // 15 + 15
    expect(gate(q, "side_on").passed).toBe(true);
  });

  it("fails closed with no reps, with the far shoulder missing, and with no frames", () => {
    for (const seq of [
      synthPushUp({ reps: 0 }),
      synthPushUp({ farVisibility: { shoulder: 0.1 } }),
      synthPushUp({ notFound: [[0, 10_000]] }),
    ]) {
      const g = gate(assess("push_up", seq), "side_on");
      expect(g.passed).toBe(false);
      expect(g.blocking).toBe(true);
      expect(g.value).toBeNaN();
    }
  });
});

describe("big_enough gate", () => {
  it("fails, blocking, for a small figure", () => {
    const q = assess("squat", synthSquat({ scale: 0.25 }));
    const g = gate(q, "big_enough");
    expect(g.passed).toBe(false);
    expect(g.blocking).toBe(true);
    expect(g.value).toBeCloseTo(0.175, 2);
    expect(q.canBypass).toBe(false);
    expect(failed(q)).toEqual(["big_enough"]);
  });

  it("measures against the frame's longer side for squat and hinge", () => {
    // Body 0.70 frame heights. Portrait: longer side is the height. Landscape: the width (1.78 heights).
    expect(gate(assess("squat", synthSquat({ aspect: 9 / 16 })), "big_enough").value).toBeCloseTo(0.7, 2);
    expect(gate(assess("squat", synthSquat({ aspect: 16 / 9 })), "big_enough").value).toBeCloseTo(0.7 / (16 / 9), 2);
    expect(gate(assess("hinge", synthHinge({ aspect: 16 / 9, scale: 0.8 })), "big_enough").passed).toBe(false); // 0.315
    expect(gate(assess("hinge", synthHinge({ aspect: 9 / 16, scale: 0.8 })), "big_enough").passed).toBe(true); // 0.56
  });

  it("measures against the frame width for the push-up", () => {
    expect(gate(assess("push_up", synthPushUp({ aspect: 16 / 9 })), "big_enough").value).toBeCloseTo(0.7 / (16 / 9), 2);
    expect(gate(assess("push_up", synthPushUp({ aspect: 16 / 9, scale: 0.8 })), "big_enough").passed).toBe(false);
    expect(gate(assess("push_up", synthPushUp({ aspect: 16 / 9, scale: 0.95 })), "big_enough").passed).toBe(true);
  });

  it("fails closed when the body length cannot be measured", () => {
    for (const seq of [
      synthSquat({ nearVisibility: { ankle: 0.1 } }),
      synthSquat({ notFound: [[0, 10_000]] }),
      { frames: [], aspect: 1, fps: 15 } as PoseSequence,
    ]) {
      const g = gate(assess("squat", seq), "big_enough");
      expect(g.passed).toBe(false);
      expect(g.value).toBeNaN();
      expect(g.blocking).toBe(true);
    }
  });
});

describe("reps_found gate", () => {
  it("fails, blocking, with no reps or only a half rep", () => {
    for (const seq of [synthSquat({ reps: 0 }), synthSquat({ reps: 0, endAtBottom: true }), synthSquat({ reps: 0, noise: 0.01 })]) {
      const q = assess("squat", seq);
      expect(gate(q, "reps_found").passed).toBe(false);
      expect(gate(q, "reps_found").blocking).toBe(true);
      expect(q.canBypass).toBe(false);
    }
  });

  it("passes with one rep", () => {
    expect(gate(assess("squat", synthSquat({ reps: 1 })), "reps_found").passed).toBe(true);
  });
});

describe("gates that can be bypassed", () => {
  it("person_found fails when the pose is lost in more than 10% of frames", () => {
    const q = assess("squat", synthSquat({ notFound: [[70, 100]] })); // 30 of 169 frames
    expect(failed(q)).toEqual(["person_found"]);
    expect(gate(q, "person_found").value).toBeLessThan(0.9);
    expect(q.passed).toBe(false);
    expect(q.canBypass).toBe(true);
  });

  it("person_found tolerates a few lost frames", () => {
    expect(gate(assess("squat", synthSquat({ notFound: [[70, 75]] })), "person_found").passed).toBe(true);
  });

  it("in_frame fails when the body is partly out of frame", () => {
    for (const seq of [synthSquat({ offsetX: 0.45 }), synthSquat({ offsetX: -0.45 }), synthSquat({ offsetY: 0.15 }), synthSquat({ offsetY: -0.25 })]) {
      const q = assess("squat", seq);
      expect(failed(q)).toEqual(["in_frame"]);
      expect(q.canBypass).toBe(true);
    }
  });

  it("in_frame uses raw normalised x, not aspect-corrected x", () => {
    // In landscape the corrected x runs to 1.78; a centred figure must still count as inside.
    expect(gate(assess("squat", synthSquat({ aspect: 16 / 9, offsetX: 0.3 })), "in_frame").passed).toBe(true);
    expect(gate(assess("push_up", synthPushUp({ aspect: 9 / 16 })), "in_frame").passed).toBe(false);
  });

  it("near_side_visible fails on low visibility of the near leg", () => {
    const q = assess("squat", synthSquat({ nearVisibility: 0.6, farVisibility: 0.55 }));
    expect(failed(q)).toEqual(["near_side_visible"]);
    expect(gate(q, "near_side_visible").value).toBeCloseTo(0.6, 6);
    expect(q.canBypass).toBe(true);
  });

  it("camera_still fails on camera shake and reads raw frames, not the smoothed track", () => {
    const q = assess("squat", synthSquat({ shake: 0.03 }));
    expect(failed(q)).toEqual(["camera_still"]);
    expect(gate(q, "camera_still").value).toBeGreaterThan(0.01);
    expect(q.canBypass).toBe(true);
    expect(gate(assess("push_up", synthPushUp({ shake: 0.03 })), "camera_still").passed).toBe(false);
    expect(gate(assess("squat", synthSquat({ shake: 0.002 })), "camera_still").passed).toBe(true);
  });

  it("a bypassable gate that cannot be measured fails, and stays bypassable", () => {
    const q = assess("squat", synthSquat({ nearVisibility: { ankle: 0.1 }, farVisibility: { ankle: 0.1 } }));
    expect(gate(q, "camera_still").passed).toBe(false);
    expect(gate(q, "camera_still").value).toBeNaN();
    expect(gate(q, "camera_still").blocking).toBe(false);
  });

  it("several bypassable failures together can still be bypassed; adding a blocking one cannot", () => {
    const soft = assess("squat", synthSquat({ shake: 0.03, notFound: [[70, 100]] }));
    expect(failed(soft).sort()).toEqual(["camera_still", "person_found"]);
    expect(soft.canBypass).toBe(true);
    const hard = assess("squat", synthSquat({ shake: 0.03, yawDeg: 45 }));
    expect(failed(hard).sort()).toEqual(["camera_still", "side_on"]);
    expect(hard.canBypass).toBe(false);
  });
});

describe("assessQuality: nothing usable", () => {
  it("fails every gate on an empty sequence without throwing", () => {
    const q = assess("squat", { frames: [], aspect: 9 / 16, fps: 15 });
    expect(failed(q)).toEqual(ALL);
    expect(q.passed).toBe(false);
    expect(q.canBypass).toBe(false);
  });

  it("fails every gate when no frame has a pose", () => {
    for (const family of ["squat", "hinge", "push_up"] as Family[]) {
      const q = assess(family, synthSquat({ notFound: [[0, 10_000]] }));
      expect(failed(q)).toEqual(ALL);
      expect(q.canBypass).toBe(false);
    }
  });
});
