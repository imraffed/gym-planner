import { describe, expect, it } from "vitest";
import { LANDMARK, buildTrack } from "./geometry";
import { HINGE_REP_KEYS, PUSH_UP_REP_KEYS, SET_KEYS, SQUAT_REP_KEYS, computeMetrics } from "./metrics";
import { hingeFacing, segmentReps } from "./reps";
import { synthHinge, synthPushUp, synthSquat } from "./__fixtures__/synth";
import type { Family, Joint, PoseFrame, PoseSequence, Rep, SetMetrics, Side } from "./types";

function measure(family: Family, seq: PoseSequence): SetMetrics {
  const track = buildTrack(seq);
  return computeMetrics(family, track, segmentReps(family, track).reps);
}
const v = (m: SetMetrics, key: string, rep = 0) => m.reps[rep].values[key];
const num = (m: SetMetrics, key: string, rep = 0): number => {
  const value = v(m, key, rep);
  if (value === null || value === undefined) throw new Error(`${key} is ${value}`);
  return value;
};

/* ---------- hand-placed landmarks (independent of synth's sign conventions) ---------- */

type Placed = Partial<Record<Joint, [number, number]>>;

function frame(t: number, placed: Placed): PoseFrame {
  const pts = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, v: 1 }));
  for (const side of ["left", "right"] as Side[]) {
    for (const [joint, xy] of Object.entries(placed) as [Joint, [number, number]][]) {
      pts[LANDMARK[side][joint]] = { x: xy[0], y: xy[1], v: 1 };
    }
  }
  return { t, found: true, pts };
}

/** `poses` shown one after another, 15 frames each, at 15 fps and aspect 1. */
function clip(poses: Placed[], aspect = 1): PoseSequence {
  const frames: PoseFrame[] = [];
  poses.forEach((pose, k) => {
    for (let i = 0; i < 15; i++) frames.push(frame((k * 15 + i) / 15, pose));
  });
  return { frames, aspect, fps: 15 };
}
/** A rep whose bottom is in the middle of the second pose of a three-pose clip. */
const MID_REP: Rep[] = [{ index: 0, startT: 0.5, bottomT: 22 / 15, endT: 2.5 }];
const mirror = (p: Placed): Placed =>
  Object.fromEntries(Object.entries(p).map(([k, xy]) => [k, [1 - (xy as [number, number])[0], (xy as [number, number])[1]]])) as Placed;

describe("hand-placed poses", () => {
  const legs: Placed = { ankle: [0.5, 0.9], knee: [0.5, 0.7], heel: [0.47, 0.92], toe: [0.6, 0.92], shoulder: [0.4, 0.3] };
  const squatAt = (hip: [number, number]) => {
    const stand: Placed = { ...legs, hip: [0.5, 0.5] };
    const track = buildTrack(clip([stand, { ...legs, hip }, stand]), "left");
    return computeMetrics("squat", track, MID_REP).reps[0].values;
  };

  it("thighAngle is positive when the hip is above the knee, 0 when level, negative when below", () => {
    expect(squatAt([0.4, 0.6]).thighAngle).toBeCloseTo(45, 4);
    expect(squatAt([0.4, 0.7]).thighAngle).toBeCloseTo(0, 4);
    expect(squatAt([0.4, 0.8]).thighAngle).toBeCloseTo(-45, 4);
    expect(squatAt([0.6, 0.6]).thighAngle).toBeCloseTo(45, 4); // same whichever way the lifter faces
  });

  it("kneeFlexion is 180 minus the hip-knee-ankle angle", () => {
    expect(squatAt([0.4, 0.7]).kneeFlexion).toBeCloseTo(90, 4);
    expect(squatAt([0.5, 0.5]).kneeFlexion).toBeCloseTo(0, 4);
  });

  it("gives the same angles in portrait and landscape for the same physical pose", () => {
    // Knee and hip 0.1 frame HEIGHTS apart on both axes.
    for (const aspect of [9 / 16, 16 / 9]) {
      const stand: Placed = { ...legs, hip: [0.5, 0.5] };
      const bottom: Placed = { ...legs, hip: [0.5 - 0.1 / aspect, 0.6] };
      const track = buildTrack(clip([stand, bottom, stand], aspect), "left");
      expect(computeMetrics("squat", track, MID_REP).reps[0].values.thighAngle).toBeCloseTo(45, 4);
    }
  });

  const pushUp = (pose: Placed) => {
    const track = buildTrack(clip([pose, pose, pose]), "left");
    return computeMetrics("push_up", track, MID_REP).reps[0].values;
  };
  const plank: Placed = { shoulder: [0.3, 0.5], ankle: [0.9, 0.5], elbow: [0.3, 0.6], wrist: [0.3, 0.7] };
  const bend = 2 * (Math.atan(0.05 / 0.3) * 180) / Math.PI; // 18.92 degrees

  it("hip below the shoulder-ankle line is sag, above is pike, for both facings", () => {
    for (const face of [(p: Placed) => p, mirror]) {
      const sag = pushUp(face({ ...plank, hip: [0.6, 0.55] }));
      expect(sag.bodyLineBottom).toBeCloseTo(180 - bend, 4);
      expect(sag.hipSagDeg).toBeCloseTo(bend, 4);
      expect(sag.hipPikeDeg).toBe(0);
      const pike = pushUp(face({ ...plank, hip: [0.6, 0.45] }));
      expect(pike.bodyLineBottom).toBeCloseTo(180 - bend, 4);
      expect(pike.hipPikeDeg).toBeCloseTo(bend, 4);
      expect(pike.hipSagDeg).toBe(0);
    }
  });

  it("a straight body has neither sag nor pike", () => {
    const flat = pushUp({ ...plank, hip: [0.6, 0.5] });
    expect(flat.bodyLineBottom).toBeCloseTo(180, 4);
    expect(flat.hipSagDeg).toBeCloseTo(0, 4);
    expect(flat.hipPikeDeg).toBeCloseTo(0, 4);
  });

  it("depthRatio is 1 with the elbow straight below the shoulder and 0 with it level", () => {
    expect(pushUp({ ...plank, hip: [0.6, 0.5] }).depthRatio).toBeCloseTo(1, 4);
    expect(pushUp({ ...plank, hip: [0.6, 0.5], elbow: [0.2, 0.5] }).depthRatio).toBeCloseTo(0, 4);
    expect(pushUp({ ...plank, hip: [0.6, 0.5], elbow: [0.3, 0.4] }).depthRatio).toBeCloseTo(-1, 4);
  });

  it("elbowAngleTop is the shoulder-elbow-wrist angle", () => {
    expect(pushUp({ ...plank, hip: [0.6, 0.5] }).elbowAngleTop).toBeCloseTo(180, 4);
    expect(pushUp({ ...plank, hip: [0.6, 0.5], wrist: [0.4, 0.6] }).elbowAngleTop).toBeCloseTo(90, 4);
  });

  // Hinge: a standing pose (top), a bent-over pose (bottom), the standing pose again.
  const base: Placed = { heel: [0.45, 0.9], toe: [0.55, 0.9], ankle: [0.47, 0.88], knee: [0.47, 0.7], hip: [0.47, 0.5] };
  const hinge = (topShoulder: [number, number], face: (p: Placed) => Placed) => {
    const top = face({ ...base, shoulder: topShoulder });
    const bottom = face({ ...base, shoulder: [0.67, 0.45] });
    const track = buildTrack(clip([top, bottom, top]), "left");
    return { track, values: computeMetrics("hinge", track, MID_REP).reps[0].values };
  };
  const back = (Math.atan(0.1 / 0.2) * 180) / Math.PI; // 26.57 degrees

  it("leanBackTop is the lean behind vertical, for a lifter facing right and one facing left", () => {
    for (const face of [(p: Placed) => p, mirror]) {
      const leaning = hinge([0.37, 0.3], face);
      expect(leaning.track.facing).toBe(face === mirror ? -1 : 1);
      expect(leaning.values.leanBackTop).toBeCloseTo(back, 3);
      const forward = hinge([0.52, 0.3], face);
      expect(forward.values.leanBackTop).toBe(0);
      const upright = hinge([0.47, 0.3], face);
      expect(upright.values.leanBackTop).toBeCloseTo(0, 6);
    }
  });

  it("hipAngleTop is the shoulder-hip-knee angle when bent forward, and 180 when leaning back", () => {
    for (const face of [(p: Placed) => p, mirror]) {
      const forward = hinge([0.52, 0.3], face);
      expect(forward.values.hipAngleTop).toBeCloseTo(180 - (Math.atan(0.05 / 0.2) * 180) / Math.PI, 3);
      expect(hinge([0.47, 0.3], face).values.hipAngleTop).toBeCloseTo(180, 3);
      expect(hinge([0.37, 0.3], face).values.hipAngleTop).toBe(180);
    }
  });

  it("trunkLeanBottom is read at the bottom frame", () => {
    const { values } = hinge([0.47, 0.3], (p) => p);
    expect(values.trunkLeanBottom).toBeCloseTo((Math.atan(0.2 / 0.05) * 180) / Math.PI, 3);
    expect(values.kneeFlexionBottom).toBeCloseTo(0, 3);
  });
});

/* ---------- synthetic lifts ---------- */

describe("squat metrics", () => {
  it("reads a squat to thigh angle 0 within 2 degrees", () => {
    const m = measure("squat", synthSquat({ bottomThighDeg: 0 }));
    expect(m.reps.length).toBe(3);
    for (let i = 0; i < 3; i++) expect(Math.abs(num(m, "thighAngle", i))).toBeLessThan(2);
  });

  it("reads other depths within 2 degrees, with the right sign", () => {
    expect(num(measure("squat", synthSquat({ bottomThighDeg: 35 })), "thighAngle")).toBeGreaterThan(33);
    expect(num(measure("squat", synthSquat({ bottomThighDeg: 35 })), "thighAngle")).toBeLessThan(37);
    expect(num(measure("squat", synthSquat({ bottomThighDeg: -15 })), "thighAngle")).toBeGreaterThan(-17);
    expect(num(measure("squat", synthSquat({ bottomThighDeg: -15 })), "thighAngle")).toBeLessThan(-13);
  });

  it("reads the same whichever way the lifter faces, whichever side is near, at any aspect and size", () => {
    const ref = num(measure("squat", synthSquat()), "thighAngle");
    for (const o of [{ facing: -1 as const }, { nearSide: "right" as const }, { aspect: 16 / 9 }, { aspect: 1 }]) {
      expect(num(measure("squat", synthSquat(o)), "thighAngle")).toBeCloseTo(ref, 6);
    }
    expect(num(measure("squat", synthSquat({ scale: 0.6 })), "thighAngle")).toBeCloseTo(ref, 1);
  });

  it("uses only the near side: moving the far side changes nothing", () => {
    const a = measure("squat", synthSquat());
    const b = measure("squat", synthSquat({ farSideYOffset: 0.2 }));
    expect(b.reps[0].values).toEqual(a.reps[0].values);
  });

  it("trunkMinusShin is 0 when trunk and shin are parallel", () => {
    const m = measure("squat", synthSquat({ bottomTrunkLeanDeg: 30, bottomShinLeanDeg: 30 }));
    expect(Math.abs(num(m, "trunkMinusShin"))).toBeLessThan(0.5);
    expect(num(m, "trunkLean")).toBeGreaterThan(28);
    expect(num(m, "trunkLean")).toBeLessThan(32);
    expect(num(m, "shinLean")).toBeGreaterThan(28);
    expect(num(m, "shinLean")).toBeLessThan(32);
  });

  it("reads a forward torso lean", () => {
    const m = measure("squat", synthSquat({ bottomTrunkLeanDeg: 65, bottomShinLeanDeg: 30 }));
    expect(num(m, "trunkLean")).toBeGreaterThan(63);
    expect(num(m, "trunkLean")).toBeLessThan(67);
    expect(num(m, "trunkMinusShin")).toBeGreaterThan(33);
    expect(num(m, "trunkMinusShin")).toBeLessThan(37);
  });

  it("kneeFlexion is recorded", () => {
    // Thigh level and shin 30 degrees forward: hip-knee-ankle is 60, flexion 120.
    expect(num(measure("squat", synthSquat()), "kneeFlexion")).toBeGreaterThan(117);
    expect(num(measure("squat", synthSquat()), "kneeFlexion")).toBeLessThan(121);
  });

  it("ascentTrunkChange is about 0 when hips and shoulders rise together, and reads hips-rise-first", () => {
    expect(num(measure("squat", synthSquat()), "ascentTrunkChange")).toBeLessThan(1);
    expect(num(measure("squat", synthSquat()), "ascentTrunkChange")).toBeGreaterThanOrEqual(0);
    const m = measure("squat", synthSquat({ hipsRiseFirstDeg: 25 }));
    expect(num(m, "ascentTrunkChange")).toBeGreaterThan(22);
    expect(num(m, "ascentTrunkChange")).toBeLessThan(27);
    expect(Math.abs(num(m, "thighAngle"))).toBeLessThan(2); // independent of depth
  });

  it("heelRise is about 0 with the heel down and reads a heel lift in foot lengths", () => {
    expect(Math.abs(num(measure("squat", synthSquat()), "heelRise"))).toBeLessThan(0.02);
    const m = measure("squat", synthSquat({ heelRise: 0.4 }));
    expect(num(m, "heelRise")).toBeGreaterThan(0.35);
    expect(num(m, "heelRise")).toBeLessThan(0.43);
  });

  it("times the rep", () => {
    const m = measure("squat", synthSquat({ repSeconds: 3, descentFraction: 2 / 3 }));
    expect(num(m, "repDuration")).toBeGreaterThan(2.7);
    expect(num(m, "repDuration")).toBeLessThan(3.3);
    expect(num(m, "descentS")).toBeGreaterThan(1.8);
    expect(num(m, "descentS")).toBeLessThan(2.2);
    expect(num(m, "ascentS")).toBeGreaterThan(0.8);
    expect(num(m, "ascentS")).toBeLessThan(1.2);
    expect(num(m, "descentS") + num(m, "ascentS")).toBeCloseTo(num(m, "repDuration"), 9);
    expect(m.set.repDurationMedian).toBeCloseTo(num(m, "repDuration", 1), 9);
  });

  it("reports repIndex and bottomT per rep", () => {
    const m = measure("squat", synthSquat());
    expect(m.reps.map((r) => r.repIndex)).toEqual([0, 1, 2]);
    expect(Math.abs(m.reps[1].bottomT - 5.7)).toBeLessThan(0.1);
  });

  it("depthSpread is the sample SD of thighAngle and depthRange is max minus min", () => {
    const m = measure("squat", synthSquat({ repDepth: [1, 0.85, 1] }));
    const depths = [0, 1, 2].map((i) => num(m, "thighAngle", i));
    expect(depths[1] - depths[0]).toBeGreaterThan(10);
    expect(depths[1] - depths[0]).toBeLessThan(16);
    const mean = (depths[0] + depths[1] + depths[2]) / 3;
    const sd = Math.sqrt(depths.reduce((s, x) => s + (x - mean) ** 2, 0) / 2);
    expect(m.set.depthSpread).toBeCloseTo(sd, 9);
    expect(m.set.depthRange).toBeCloseTo(Math.max(...depths) - Math.min(...depths), 9);
  });

  it("consistent reps give a spread of about 0", () => {
    const m = measure("squat", synthSquat());
    expect(m.set.depthSpread as number).toBeLessThan(0.01);
    expect(m.set.depthRange as number).toBeLessThan(0.01);
  });

  it("depthSpread and depthRange are null with fewer than 2 reps", () => {
    const m = measure("squat", synthSquat({ reps: 1 }));
    expect(m.reps.length).toBe(1);
    expect(m.set.depthSpread).toBeNull();
    expect(m.set.depthRange).toBeNull();
    expect(m.set.repDurationMedian).not.toBeNull();
  });

  it("stays close under +/-1% noise", () => {
    const m = measure("squat", synthSquat({ noise: 0.01, reps: 5 }));
    for (let i = 0; i < 5; i++) {
      expect(Math.abs(num(m, "thighAngle", i))).toBeLessThan(6);
      expect(Math.abs(num(m, "trunkMinusShin", i))).toBeLessThan(6);
    }
  });
});

describe("hinge metrics", () => {
  it("reads trunk lean and knee bend at the bottom", () => {
    const m = measure("hinge", synthHinge({ bottomTrunkLeanDeg: 70, bottomKneeFlexionDeg: 20 }));
    expect(m.reps.length).toBe(3);
    expect(num(m, "trunkLeanBottom")).toBeGreaterThan(68);
    expect(num(m, "trunkLeanBottom")).toBeLessThan(71);
    expect(num(m, "kneeFlexionBottom")).toBeGreaterThan(18);
    expect(num(m, "kneeFlexionBottom")).toBeLessThan(22);
    const deep = measure("hinge", synthHinge({ bottomKneeFlexionDeg: 80 }));
    expect(num(deep, "kneeFlexionBottom")).toBeGreaterThan(77);
    expect(num(deep, "kneeFlexionBottom")).toBeLessThan(82);
  });

  it("a full lockout reads about 180 at the top, not the 30% hysteresis level", () => {
    const m = measure("hinge", synthHinge({ lockoutHipAngleDeg: 180 }));
    for (let i = 0; i < 3; i++) expect(num(m, "hipAngleTop", i)).toBeGreaterThan(178);
    expect(num(m, "leanBackTop")).toBeLessThan(1);
  });

  it("an incomplete lockout of 150 reads about 150", () => {
    const m = measure("hinge", synthHinge({ lockoutHipAngleDeg: 150 }));
    for (let i = 0; i < 3; i++) {
      expect(num(m, "hipAngleTop", i)).toBeGreaterThan(148);
      expect(num(m, "hipAngleTop", i)).toBeLessThan(152);
      expect(num(m, "leanBackTop", i)).toBe(0);
    }
  });

  it("leaning back 25 degrees reads as leanBackTop 25 and a complete lockout, for both facings", () => {
    for (const facing of [1, -1] as const) {
      const m = measure("hinge", synthHinge({ leanBackTopDeg: 25, facing }));
      for (let i = 0; i < 3; i++) {
        expect(num(m, "leanBackTop", i)).toBeGreaterThan(23);
        expect(num(m, "leanBackTop", i)).toBeLessThan(27);
        expect(num(m, "hipAngleTop", i)).toBe(180);
      }
    }
  });

  it("leanBackTop is null, not 0, when the facing is unknown", () => {
    const m = measure("hinge", synthHinge({ leanBackTopDeg: 25, nearVisibility: { heel: 0.1, toe: 0.1 } }));
    expect(m.reps.length).toBeGreaterThan(0);
    expect(v(m, "leanBackTop")).toBeNull();
    expect(m.reps[0].visibility.leanBackTop).toBe(0);
    expect(v(m, "trunkLeanBottom")).not.toBeNull();
  });

  it("the clip ending right after the last rep does not turn into a missed lockout", () => {
    const m = measure("hinge", synthHinge({ tailSeconds: 0 }));
    expect(num(m, "hipAngleTop", 2)).toBeGreaterThan(177);
  });

  it("a clip cut before the last lockout gives null for that rep's top metrics, not 180", () => {
    const seq = synthHinge({ reps: 2 });
    const last = segmentReps("hinge", buildTrack(seq)).reps[1];
    const cut: PoseSequence = { ...seq, frames: seq.frames.filter((f) => f.t <= last.endT - 0.3) };
    const m = measure("hinge", cut);
    expect(m.reps.length).toBe(2);
    expect(v(m, "hipAngleTop", 1)).toBeNull();
    expect(v(m, "leanBackTop", 1)).toBeNull();
    expect(m.reps[1].visibility.hipAngleTop).toBe(0);
    expect(num(m, "hipAngleTop", 0)).toBeGreaterThan(178);
    expect(v(m, "trunkLeanBottom", 1)).not.toBeNull();
  });

  it("foot landmarks pointing the wrong way do not flip the lift: facing is dropped instead", () => {
    const seq = synthHinge({ leanBackTopDeg: 0 });
    for (const f of seq.frames) {
      for (const side of ["left", "right"] as Side[]) {
        const heel = f.pts[LANDMARK[side].heel];
        f.pts[LANDMARK[side].heel] = f.pts[LANDMARK[side].toe];
        f.pts[LANDMARK[side].toe] = heel;
      }
    }
    const track = buildTrack(seq);
    expect(track.facing).toBe(-1); // what the swapped feet say
    expect(hingeFacing(track)).toBe(0);
    const m = computeMetrics("hinge", track, segmentReps("hinge", track).reps);
    expect(m.reps.length).toBe(3);
    expect(num(m, "trunkLeanBottom")).toBeGreaterThan(68);
    expect(num(m, "hipAngleTop")).toBeGreaterThan(178);
    expect(v(m, "leanBackTop")).toBeNull();
  });

  it("times the rep", () => {
    const m = measure("hinge", synthHinge({ repSeconds: 4 }));
    expect(num(m, "repDuration")).toBeGreaterThan(3.6);
    expect(num(m, "repDuration")).toBeLessThan(4.4);
    expect(m.set.repDurationMedian).toBeCloseTo(num(m, "repDuration", 1), 9);
  });
});

describe("push-up metrics", () => {
  it("a straight body reads about 180 at top and bottom with no sag or pike", () => {
    const m = measure("push_up", synthPushUp());
    expect(m.reps.length).toBe(3);
    expect(num(m, "bodyLineTop")).toBeGreaterThan(178);
    expect(num(m, "bodyLineBottom")).toBeGreaterThan(178);
    expect(num(m, "hipSagDeg")).toBeLessThan(2);
    expect(num(m, "hipPikeDeg")).toBeLessThan(2);
  });

  it("reads sag and pike separately, for both facings", () => {
    for (const facing of [1, -1] as const) {
      const sag = measure("push_up", synthPushUp({ sagDeg: 30, facing }));
      expect(num(sag, "bodyLineBottom")).toBeGreaterThan(148);
      expect(num(sag, "bodyLineBottom")).toBeLessThan(152);
      expect(num(sag, "bodyLineTop")).toBeLessThan(152);
      expect(num(sag, "hipSagDeg")).toBeGreaterThan(28);
      expect(num(sag, "hipSagDeg")).toBeLessThan(32);
      expect(num(sag, "hipPikeDeg")).toBe(0);
      const pike = measure("push_up", synthPushUp({ pikeDeg: 30, facing }));
      expect(num(pike, "hipPikeDeg")).toBeGreaterThan(28);
      expect(num(pike, "hipPikeDeg")).toBeLessThan(32);
      expect(num(pike, "hipSagDeg")).toBe(0);
    }
  });

  it("reads depth: about 0 for a full rep, about 0.6 for a shallow one", () => {
    expect(Math.abs(num(measure("push_up", synthPushUp({ bottomDepthRatio: 0 })), "depthRatio"))).toBeLessThan(0.08);
    const shallow = num(measure("push_up", synthPushUp({ bottomDepthRatio: 0.6 })), "depthRatio");
    expect(shallow).toBeGreaterThan(0.55);
    expect(shallow).toBeLessThan(0.65);
  });

  it("reads the elbow angle at the top", () => {
    expect(num(measure("push_up", synthPushUp({ topElbowAngleDeg: 175 })), "elbowAngleTop")).toBeGreaterThan(172);
    const soft = num(measure("push_up", synthPushUp({ topElbowAngleDeg: 125 })), "elbowAngleTop");
    expect(soft).toBeGreaterThan(122);
    expect(soft).toBeLessThan(128);
  });

  it("times the rep", () => {
    const m = measure("push_up", synthPushUp({ repSeconds: 2 }));
    expect(num(m, "repDuration")).toBeGreaterThan(1.7);
    expect(num(m, "repDuration")).toBeLessThan(2.3);
    expect(m.set.repDurationMedian).not.toBeNull();
  });
});

describe("what cannot be measured is null, never 0", () => {
  it("every metric key is always present in values and visibility", () => {
    const cases: [Family, PoseSequence, readonly string[]][] = [
      ["squat", synthSquat(), SQUAT_REP_KEYS],
      ["hinge", synthHinge(), HINGE_REP_KEYS],
      ["push_up", synthPushUp(), PUSH_UP_REP_KEYS],
      ["squat", synthSquat({ nearVisibility: { knee: 0.1, heel: 0.1 } }), SQUAT_REP_KEYS],
      ["push_up", synthPushUp({ nearVisibility: { elbow: 0.1, hip: 0.1 } }), PUSH_UP_REP_KEYS],
    ];
    for (const [family, seq, keys] of cases) {
      const m = measure(family, seq);
      expect(m.reps.length).toBeGreaterThan(0);
      for (const rep of m.reps) {
        expect(Object.keys(rep.values).sort()).toEqual([...keys].sort());
        expect(Object.keys(rep.visibility).sort()).toEqual([...keys].sort());
        for (const key of keys) {
          const value = rep.values[key];
          expect(value === null || Number.isFinite(value)).toBe(true);
          expect(Number.isFinite(rep.visibility[key])).toBe(true);
          if (value === null) expect(rep.visibility[key]).toBe(0);
        }
      }
      expect(Object.keys(m.set).sort()).toEqual([...SET_KEYS[family]].sort());
    }
  });

  it("a fully visible clip records visibility 1 for every metric", () => {
    const m = measure("squat", synthSquat());
    for (const key of SQUAT_REP_KEYS) expect(m.reps[0].visibility[key]).toBe(1);
  });

  it("an invisible knee makes the knee metrics null and leaves the others", () => {
    const m = measure("squat", synthSquat({ nearVisibility: { knee: 0.2 } }));
    expect(m.reps.length).toBe(3);
    for (const key of ["thighAngle", "kneeFlexion", "shinLean", "trunkMinusShin"]) {
      expect(v(m, key)).toBeNull();
      expect(m.reps[0].visibility[key]).toBe(0);
    }
    expect(v(m, "trunkLean")).not.toBeNull();
    expect(m.set.depthSpread).toBeNull();
    expect(m.set.depthRange).toBeNull();
  });

  it("an invisible heel or toe makes heelRise null", () => {
    expect(v(measure("squat", synthSquat({ heelRise: 0.4, nearVisibility: { heel: 0.2 } })), "heelRise")).toBeNull();
    expect(v(measure("squat", synthSquat({ heelRise: 0.4, nearVisibility: { toe: 0.2 } })), "heelRise")).toBeNull();
  });

  it("records the lowest visibility of the landmarks a metric used", () => {
    const m = measure("squat", synthSquat({ nearVisibility: { knee: 0.65, heel: 0.9 } }));
    expect(m.reps[0].visibility.thighAngle).toBe(0.65);
    expect(m.reps[0].visibility.kneeFlexion).toBe(0.65);
    expect(m.reps[0].visibility.trunkMinusShin).toBe(0.65);
    expect(m.reps[0].visibility.trunkLean).toBe(1);
    expect(m.reps[0].visibility.heelRise).toBe(0.9);
    expect(v(m, "thighAngle")).not.toBeNull();
  });

  it("a short dropout at the bottom is bridged but reported with its low raw visibility", () => {
    const seq = synthSquat({ reps: 1 });
    const bottom = Math.round(2.1 * 15);
    for (let i = bottom - 1; i <= bottom + 1; i++) seq.frames[i].pts[LANDMARK.left.knee].v = 0.3;
    const m = measure("squat", seq);
    expect(v(m, "thighAngle")).not.toBeNull();
    expect(m.reps[0].visibility.thighAngle).toBe(0.3);
  });

  it("a long dropout at the bottom gives null", () => {
    const seq = synthSquat({ reps: 1 });
    const bottom = Math.round(2.1 * 15);
    for (let i = bottom - 4; i <= bottom + 4; i++) seq.frames[i].pts[LANDMARK.left.knee].v = 0.3;
    const m = measure("squat", seq);
    expect(m.reps.length).toBe(1);
    expect(v(m, "thighAngle")).toBeNull();
    expect(v(m, "trunkLean")).not.toBeNull();
  });

  it("a hole in the trunk track during the ascent makes ascentTrunkChange null", () => {
    const seq = synthSquat({ reps: 1, hipsRiseFirstDeg: 25 });
    const bottom = Math.round(2.1 * 15);
    for (let i = bottom + 3; i <= bottom + 9; i++) seq.frames[i].pts[LANDMARK.left.shoulder].v = 0.1;
    const m = measure("squat", seq);
    expect(m.reps.length).toBe(1);
    expect(v(m, "ascentTrunkChange")).toBeNull();
    expect(v(m, "trunkLean")).not.toBeNull();
  });

  it("push-up: a missing hip nulls the body line, sag and pike together; a missing elbow nulls depth and lockout", () => {
    const noHip = measure("push_up", synthPushUp({ nearVisibility: { hip: 0.1 } }));
    for (const key of ["bodyLineTop", "bodyLineBottom", "hipSagDeg", "hipPikeDeg"]) expect(v(noHip, key)).toBeNull();
    expect(v(noHip, "depthRatio")).not.toBeNull();
    const noElbow = measure("push_up", synthPushUp({ nearVisibility: { elbow: 0.1 } }));
    expect(v(noElbow, "depthRatio")).toBeNull();
    expect(v(noElbow, "elbowAngleTop")).toBeNull();
    expect(v(noElbow, "bodyLineBottom")).not.toBeNull();
  });

  it("no reps gives no rep metrics and null set values", () => {
    for (const family of ["squat", "hinge", "push_up"] as Family[]) {
      const m = computeMetrics(family, buildTrack(synthSquat({ reps: 0 })), []);
      expect(m.reps).toEqual([]);
      for (const key of SET_KEYS[family]) expect(m.set[key]).toBeNull();
    }
  });
});
