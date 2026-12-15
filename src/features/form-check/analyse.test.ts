/** The whole pipeline on synthetic clips: the three product rules, end to end. */
import { describe, expect, it } from "vitest";
import { synthHinge, synthPushUp, synthSquat } from "./__fixtures__/synth";
import { analyseSequence } from "./analyse";
import type { PoseSequence } from "./types";

const NOW = new Date("2026-12-15T12:00:00Z");
const run = (id: string, seq: PoseSequence, force = false) => analyseSequence(id, seq, { now: NOW, id: "t", force, allowHeldBack: true });
const report = (id: string, seq: PoseSequence, force = false) => {
  const o = run(id, seq, force);
  if (o.kind !== "report") throw new Error(`blocked by ${o.quality.gates.filter((g) => !g.passed).map((g) => g.id)}`);
  return o.report;
};
const ids = (r: { findings: { catalogId: string; severity: string }[] }, faultsOnly = true) =>
  r.findings.filter((f) => !faultsOnly || f.severity !== "good").map((f) => f.catalogId);

describe("squat depth across the tolerance band", () => {
  it("a clear quarter squat fires the depth fault, and may be major only when very shallow", () => {
    const shallow = report("bodyweight-squat", synthSquat({ bottomThighDeg: 38 }));
    expect(ids(shallow)).toContain("squat-depth-shallow");
    expect(shallow.findings.find((f) => f.catalogId === "squat-depth-shallow")?.severity).toBe("minor");
    const quarter = report("bodyweight-squat", synthSquat({ bottomThighDeg: 52 }));
    expect(quarter.findings.find((f) => f.catalogId === "squat-depth-shallow")?.severity).toBe("major");
  });

  it("inside the band is 'couldn't tell': no fault and no pass", () => {
    const r = report("bodyweight-squat", synthSquat({ bottomThighDeg: 20 }));
    expect(ids(r, false)).not.toContain("squat-depth-shallow");
    expect(ids(r, false)).not.toContain("squat-depth-ok");
    expect(r.undecided.join(" ")).toMatch(/Squat depth/);
  });

  it("clearly deep is reported as reached, never as 'good form'", () => {
    const r = report("goblet-squat", synthSquat({ bottomThighDeg: -5 }));
    expect(ids(r)).toEqual([]);
    expect(ids(r, false)).toContain("squat-depth-ok");
    expect(JSON.stringify(r)).not.toMatch(/form (is|was|looks) good|good form/i);
  });
});

describe("the camera-view gate fails closed", () => {
  it("an oblique view gives no findings, with or without 'analyse anyway'", () => {
    const seq = synthSquat({ bottomThighDeg: 52, yawDeg: 45 });
    for (const force of [false, true]) {
      const o = run("bodyweight-squat", seq, force);
      expect(o.kind).toBe("blocked");
      if (o.kind === "blocked") expect(o.canBypass).toBe(false);
    }
  });

  it("a view that cannot be measured at all is blocked too", () => {
    const o = run("bodyweight-squat", synthSquat({ farVisibility: 0.1 }));
    expect(o.kind).toBe("blocked");
    expect(o.quality.gates.find((g) => g.id === "side_on")?.passed).toBe(false);
  });

  it("a slightly turned view passes but caps every finding at medium confidence", () => {
    const r = report("bodyweight-squat", synthSquat({ bottomThighDeg: 52, yawDeg: 20 }));
    expect(r.findings.length).toBeGreaterThan(0);
    expect(r.findings.every((f) => f.confidence !== "high")).toBe(true);
    expect(r.findings.every((f) => f.severity !== "major")).toBe(true);
  });
});

describe("'analyse anyway' on a bypassable gate", () => {
  const shaky = synthSquat({ bottomThighDeg: 52, shake: 0.03 });
  it("is blocked first, then gives only low-confidence, non-major findings and says why", () => {
    const first = run("bodyweight-squat", shaky);
    expect(first.kind).toBe("blocked");
    if (first.kind === "blocked") expect(first.canBypass).toBe(true);
    const r = report("bodyweight-squat", shaky, true);
    expect(r.findings.every((f) => f.confidence === "low" && f.severity !== "major")).toBe(true);
    expect(r.qualityIssues.length).toBeGreaterThan(0);
    for (const issue of r.qualityIssues) expect(r.limitations).toContain(issue);
  });
});

describe("other families", () => {
  it("a Romanian deadlift with a deep knee bend is flagged as a coaching convention", () => {
    const r = report("romanian-deadlift", synthHinge({ bottomKneeFlexionDeg: 85 }));
    const f = r.findings.find((x) => x.catalogId === "hinge-knee-bend-rdl");
    expect(f).toMatchObject({ kind: "coaching", evidenceClass: "convention", severity: "minor" });
    // The same clip as a conventional deadlift is not flagged for it.
    expect(ids(report("conventional-deadlift", synthHinge({ bottomKneeFlexionDeg: 85 })))).not.toContain("hinge-knee-bend-rdl");
  });

  it("a sagging push-up is flagged; a straight one is not", () => {
    expect(ids(report("push-up", synthPushUp({ sagDeg: 40 })))).toContain("pushup-hip-sag");
    expect(ids(report("push-up", synthPushUp()))).toEqual([]);
  });

  it("every report leads its limitations with the automated-estimate line and never judges the back", () => {
    for (const r of [
      report("bodyweight-squat", synthSquat()),
      report("conventional-deadlift", synthHinge()),
      report("push-up", synthPushUp()),
    ]) {
      expect(r.limitations[0]).toBe("This is an automated estimate from one camera. It is not a coach's or clinician's assessment.");
      const shown = [r.summary, ...r.findings.flatMap((f) => [f.title, f.detail]), ...r.undecided].join(" ");
      expect(shown).not.toMatch(/knees? (past|over|beyond)/i);
      expect(shown).not.toMatch(/back (was|stayed|looked|is|remained) (flat|round|neutral|straight)|rounded/i);
    }
  });

  it("an unsupported exercise is refused", () => {
    expect(() => run("barbell-bench-press", synthSquat())).toThrow();
  });
});

/**
 * The squat's minimum rep swing is 0.06 body lengths (the brief said 0.15). That value rests on
 * synthetic clips only, so these pin the thing it must never do: turn small movements or
 * landmark jitter into "you stopped far above parallel".
 */
describe("small movements and noise never become depth faults", () => {
  const depthFault = (seq: PoseSequence) => {
    const o = run("bodyweight-squat", seq);
    return o.kind === "report" && o.report.findings.some((f) => f.catalogId === "squat-depth-shallow");
  };

  it("standing still with landmark jitter is 'no reps found', not a report", () => {
    for (const noise of [0.005, 0.01, 0.02]) {
      const o = run("bodyweight-squat", synthSquat({ reps: 3, repDepth: [0, 0, 0], noise, seed: 7 }));
      expect(o.kind).toBe("blocked");
      expect(o.quality.gates.find((g) => g.id === "reps_found")).toMatchObject({ passed: false, blocking: true });
    }
  });

  it("small knee dips (weight shifts, setting up) are not counted as reps", () => {
    for (const depth of [0.05, 0.1]) {
      const seq = synthSquat({ reps: 4, repDepth: [depth, depth, depth, depth], noise: 0.005, seed: 3 });
      expect(run("bodyweight-squat", seq).kind).toBe("blocked");
      expect(depthFault(seq)).toBe(false);
    }
  });

  it("small dips between real, deep reps add no reps and no depth fault", () => {
    const r = report("bodyweight-squat", synthSquat({ reps: 5, bottomThighDeg: -5, repDepth: [1, 0.12, 1, 0.12, 1], noise: 0.005, seed: 5 }));
    expect(r.repsDetected).toBe(3);
    expect(ids(r)).not.toContain("squat-depth-shallow");
    expect(ids(r)).not.toContain("squat-depth-inconsistent");
  });
});
