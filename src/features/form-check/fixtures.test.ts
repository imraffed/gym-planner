/**
 * The whole pipeline against landmarks recorded from real, openly licensed clips
 * (see __fixtures__/ATTRIBUTION.md). None has a ground-truth measurement: these pin behaviour
 * (rep count, which gate stops a bad view), they do not prove accuracy.
 */
import { describe, expect, it } from "vitest";
import { loadFixture } from "./__fixtures__/load";
import { analyseSequence } from "./analyse";
import type { AnalysisOutcome, GateId } from "./types";

const NOW = new Date("2026-12-15T12:00:00Z");
const run = (exerciseId: string, fixture: string, force = false) =>
  analyseSequence(exerciseId, loadFixture(fixture), { now: NOW, id: "test", force, allowHeldBack: true });
const failedGates = (o: AnalysisOutcome): GateId[] => o.quality.gates.filter((g) => !g.passed).map((g) => g.id);

describe("near-profile barbell back squat (usable view)", () => {
  const outcome = run("barbell-back-squat", "commons-barbell-back-squat");

  it("passes every gate, with confidence capped because it is not a clean profile", () => {
    expect(failedGates(outcome)).toEqual([]);
    expect(outcome.quality.confidenceCap).toBe("medium");
    const sideOn = outcome.quality.gates.find((g) => g.id === "side_on")!;
    expect(sideOn.value).toBeGreaterThan(0.25);
    expect(sideOn.value).toBeLessThan(0.4);
  });

  it("counts the four reps and reads each bottom below parallel", () => {
    if (outcome.kind !== "report") throw new Error("expected a report");
    expect(outcome.report.repsDetected).toBe(4);
    for (const rep of outcome.metrics.reps) {
      // Recorded with this pipeline: thigh 8-12 degrees below level; the research spike read
      // 12-15 with the same model and no smoothing (smoothing costs 3-5 degrees at the bottom).
      expect(rep.values.thighAngle).toBeLessThan(-5);
      expect(rep.values.thighAngle).toBeGreaterThan(-20);
    }
  });

  /**
   * The research spike reported near-leg knee flexion of 136-139 degrees for this clip; the
   * pipeline reads 122-127. Cause found: the spike took the angle from normalised x,y without
   * aspect correction. This clip is 9:16, so x is stretched 1.78x relative to y and the angle
   * comes out about 9 degrees too large (135-139 near leg, 155-158 far leg: the spike's exact
   * figures). With aspect correction the raw bottom frames read 126-130, and the pipeline's
   * smoothing takes a further 3-5 degrees off. So the bound here is an independent recomputation
   * from the raw landmarks, not the spike's number.
   */
  it("knee flexion agrees with an independent aspect-corrected calculation on the raw landmarks", () => {
    if (outcome.kind !== "report") throw new Error("expected a report");
    const seq = loadFixture("commons-barbell-back-squat");
    const flexion = (frame: number, aspect: number) => {
      const p = (i: number) => ({ x: seq.frames[frame].pts[i].x * aspect, y: seq.frames[frame].pts[i].y });
      const [h, k, a] = [p(23), p(25), p(27)]; // left hip, knee, ankle: the near side in this clip
      const dot = (h.x - k.x) * (a.x - k.x) + (h.y - k.y) * (a.y - k.y);
      const angle = Math.acos(dot / (Math.hypot(h.x - k.x, h.y - k.y) * Math.hypot(a.x - k.x, a.y - k.y)));
      return 180 - (angle * 180) / Math.PI;
    };
    for (const rep of outcome.metrics.reps) {
      const frame = Math.round(rep.bottomT * seq.fps);
      const raw = flexion(frame, seq.aspect);
      expect(raw).toBeGreaterThan(125); // 126-130 on the four reps
      expect(raw).toBeLessThan(132);
      // Smoothing only ever reads the bottom shallower, by no more than about 5 degrees.
      expect(rep.values.kneeFlexion!).toBeLessThanOrEqual(raw + 0.5);
      expect(rep.values.kneeFlexion!).toBeGreaterThan(raw - 6);
      // The spike's figure is what the same landmarks give WITHOUT aspect correction.
      expect(flexion(frame, 1)).toBeGreaterThan(134);
      expect(flexion(frame, 1)).toBeLessThan(140);
    }
  });

  it("flags nothing, reports depth as reached, and never above medium confidence", () => {
    if (outcome.kind !== "report") throw new Error("expected a report");
    const { report } = outcome;
    expect(report.findings.filter((f) => f.severity !== "good")).toEqual([]);
    expect(report.findings.map((f) => f.catalogId)).toContain("squat-depth-ok");
    expect(report.findings.every((f) => f.confidence !== "high")).toBe(true);
    expect(report.limitations[0]).toMatch(/automated estimate from one camera/);
    expect(report.summary).not.toMatch(/good form|form (is|was|looks) good/i);
  });
});

describe("views that must be refused", () => {
  it.each([
    ["barbell-back-squat", "commons-rack-squat"],
    ["conventional-deadlift", "commons-deadlift"],
  ])("%s filmed from a rear three-quarter angle (%s) fails the side-on gate with no bypass", (exerciseId, fixture) => {
    const outcome = run(exerciseId, fixture);
    expect(outcome.kind).toBe("blocked");
    expect(failedGates(outcome)).toContain("side_on");
    if (outcome.kind === "blocked") expect(outcome.canBypass).toBe(false);
    // Even when the caller asks to analyse anyway, a blocking gate yields no report.
    expect(run(exerciseId, fixture, true).kind).toBe("blocked");
  });

  it("a subject that is too small in the frame fails the size gate with no bypass", () => {
    const outcome = run("bodyweight-squat", "commons-single-leg-squat");
    expect(outcome.kind).toBe("blocked");
    expect(failedGates(outcome)).toContain("big_enough");
    expect(run("bodyweight-squat", "commons-single-leg-squat", true).kind).toBe("blocked");
  });

  it("the deadlift clip still has its two reps found from trunk lean", () => {
    const outcome = run("conventional-deadlift", "commons-deadlift");
    expect(outcome.quality.gates.find((g) => g.id === "reps_found")).toMatchObject({ passed: true, value: 2 });
  });
});

// Push-up is held back from users in v1; this keeps its one real clip as a regression test.
describe("profile push-ups (cropped clip, hands on handles; exercise held back from users)", () => {
  it("is refused unless the caller is a test", () => {
    expect(() => analyseSequence("push-up", loadFixture("commons-interval-push-ups"))).toThrow();
  });

  const outcome = run("push-up", "commons-interval-push-ups");

  it("passes the view gate and finds the two reps", () => {
    expect(failedGates(outcome)).toEqual([]);
    if (outcome.kind !== "report") throw new Error("expected a report");
    expect(outcome.report.repsDetected).toBe(2);
  });

  it("does not flag sag, pike or depth on a visibly straight, deep push-up", () => {
    if (outcome.kind !== "report") throw new Error("expected a report");
    const flagged = outcome.report.findings.filter((f) => f.severity !== "good").map((f) => f.catalogId);
    expect(flagged).not.toContain("pushup-hip-sag");
    expect(flagged).not.toContain("pushup-hip-pike");
    expect(flagged).not.toContain("pushup-shallow");
    expect(outcome.report.limitations.join(" ")).toMatch(/only one real video/);
  });
});
