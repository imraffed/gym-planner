import { describe, expect, it } from "vitest";
import { CATALOG, DISPLAY_METRIC, entriesFor } from "./catalog";
import { evaluateRules } from "./rules";
import type { CatalogEntry, RepMetrics, RuleContext, SetMetrics } from "./types";

const CTX: RuleContext = { exerciseId: "bodyweight-squat", gatesPassed: true, confidenceCap: "high" };

/** Hand-built metrics. Every value gets visibility 1 unless `vis` says otherwise. */
function rep(index: number, values: Record<string, number | null>, vis: Record<string, number> = {}): RepMetrics {
  const visibility: Record<string, number> = {};
  for (const key of Object.keys(values)) visibility[key] = vis[key] ?? 1;
  return { repIndex: index, bottomT: 1 + index * 3, values, visibility };
}
function setOf(reps: RepMetrics[], set: Record<string, number | null> = {}): SetMetrics {
  return { reps, set };
}
/** `count` identical reps with one metric, or a set-level value over `count` reps. */
function metricsFor(entry: CatalogEntry, value: number | null, count = 4): SetMetrics {
  if (entry.check.scope === "set") {
    const shownKey = DISPLAY_METRIC[entry.id];
    return setOf(
      Array.from({ length: count }, (_, i) => rep(i, {})),
      // Entries that show a different metric from the one that decides them need both.
      { [entry.check.metric]: value, ...(shownKey ? { [shownKey]: value === null ? null : value * 2.5 } : {}) },
    );
  }
  return setOf(Array.from({ length: count }, (_, i) => rep(i, { [entry.check.metric]: value })));
}
const entryById = (id: string): CatalogEntry => {
  const e = CATALOG.find((c) => c.id === id);
  if (!e) throw new Error(`no catalog entry ${id}`);
  return e;
};

/** Four points per entry: well beyond, inside the band on the fault side and the good side, well clear. */
const POINTS: Record<string, { beyond: number; bandFaultSide: number; bandGoodSide: number; clear: number; good?: string }> = {
  "squat-depth-shallow": { beyond: 40, bandFaultSide: 25, bandGoodSide: 15, clear: 0, good: "squat-depth-ok" },
  "squat-torso-lean": { beyond: 45, bandFaultSide: 30, bandGoodSide: 20, clear: 5 },
  "squat-hips-rise-first": { beyond: 30, bandFaultSide: 18, bandGoodSide: 12, clear: 2 },
  "squat-heel-lift": { beyond: 0.5, bandFaultSide: 0.3, bandGoodSide: 0.2, clear: 0.05 },
  "squat-depth-inconsistent": { beyond: 20, bandFaultSide: 12, bandGoodSide: 8, clear: 2 },
  "hinge-knee-bend-rdl": { beyond: 85, bandFaultSide: 65, bandGoodSide: 55, clear: 30 },
  "hinge-incomplete-lockout": { beyond: 140, bandFaultSide: 160, bandGoodSide: 170, clear: 179 },
  "hinge-lean-back": { beyond: 30, bandFaultSide: 18, bandGoodSide: 12, clear: 2 },
  "pushup-hip-sag": { beyond: 40, bandFaultSide: 25, bandGoodSide: 15, clear: 0 },
  "pushup-hip-pike": { beyond: 40, bandFaultSide: 25, bandGoodSide: 15, clear: 0 },
  "pushup-shallow": { beyond: 0.7, bandFaultSide: 0.45, bandGoodSide: 0.25, clear: 0.05 },
  "pushup-no-lockout": { beyond: 120, bandFaultSide: 140, bandGoodSide: 160, clear: 175 },
  "tempo-info": { beyond: 12, bandFaultSide: 9.5, bandGoodSide: 8.5, clear: 3, good: "tempo-ok" },
};

describe("every catalog entry: beyond, inside the band, clear", () => {
  it("has test points for every entry in the catalog", () => {
    expect(Object.keys(POINTS).sort()).toEqual(CATALOG.map((e) => e.id).sort());
  });

  for (const entry of CATALOG) {
    const p = POINTS[entry.id];
    if (!p) continue;

    it(`${entry.id}: well beyond the threshold fires`, () => {
      const r = evaluateRules([entry], metricsFor(entry, p.beyond), CTX);
      expect(r.findings).toHaveLength(1);
      expect(r.findings[0].outcome).toBe("fault");
      expect(r.findings[0].entry.id).toBe(entry.id);
      expect(r.findings[0].severity).not.toBe("good");
      expect(r.undecided).toEqual([]);
      expect(r.checked).toBe(1);
    });

    it(`${entry.id}: inside the band (fault side) is undecided, with no finding`, () => {
      const r = evaluateRules([entry], metricsFor(entry, p.bandFaultSide), CTX);
      expect(r.findings).toEqual([]);
      expect(r.undecided).toEqual([{ catalogId: entry.id, text: entry.undecidedText }]);
    });

    it(`${entry.id}: inside the band (good side) is undecided, with no finding`, () => {
      const r = evaluateRules([entry], metricsFor(entry, p.bandGoodSide), CTX);
      expect(r.findings).toEqual([]);
      expect(r.undecided).toEqual([{ catalogId: entry.id, text: entry.undecidedText }]);
    });

    it(`${entry.id}: well clear ${p.good ? "emits its good finding" : "emits nothing"}`, () => {
      const r = evaluateRules([entry], metricsFor(entry, p.clear), CTX);
      expect(r.undecided).toEqual([]);
      if (p.good) {
        expect(entry.good?.id).toBe(p.good);
        expect(r.findings).toHaveLength(1);
        expect(r.findings[0].outcome).toBe("good");
        expect(r.findings[0].severity).toBe("good");
      } else {
        expect(entry.good).toBeUndefined();
        expect(r.findings).toEqual([]);
      }
    });

    it(`${entry.id}: a value that could not be measured is undecided, never good and never a fault`, () => {
      for (const missing of [null, Number.NaN]) {
        const r = evaluateRules([entry], metricsFor(entry, missing), CTX);
        expect(r.findings).toEqual([]);
        expect(r.undecided.map((u) => u.catalogId)).toEqual([entry.id]);
      }
    });
  }
});

describe("unmeasured reps", () => {
  const depth = entryById("squat-depth-shallow");

  it("low visibility is undecided even when the value would clearly pass or clearly fail", () => {
    for (const value of [0, 60]) {
      const m = setOf([0, 1, 2].map((i) => rep(i, { thighAngle: value }, { thighAngle: 0.3 })));
      const r = evaluateRules([depth], m, CTX);
      expect(r.findings).toEqual([]);
      expect(r.undecided).toHaveLength(1);
    }
  });

  it("a missing visibility entry counts as not visible", () => {
    const m: SetMetrics = { reps: [{ repIndex: 0, bottomT: 1, values: { thighAngle: 0 }, visibility: {} }], set: {} };
    const r = evaluateRules([depth], m, CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("a missing metric key is undecided", () => {
    const r = evaluateRules([depth], setOf([rep(0, {}), rep(1, {})]), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("one unmeasured rep among clear passes blocks the good finding", () => {
    const m = setOf([rep(0, { thighAngle: 0 }), rep(1, { thighAngle: null }), rep(2, { thighAngle: 0 })]);
    const r = evaluateRules([depth], m, CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("no reps at all gives no good finding", () => {
    const r = evaluateRules(entriesFor("bodyweight-squat"), setOf([]), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided.length).toBeGreaterThan(0);
  });

  it("heel lift needs visibility of 0.8", () => {
    const heel = entryById("squat-heel-lift");
    const m = setOf([0, 1].map((i) => rep(i, { heelRise: 0.6 }, { heelRise: 0.7 })));
    const r = evaluateRules([heel], m, CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });
});

describe("per-set aggregation", () => {
  const depth = entryById("squat-depth-shallow");
  const reps = (angles: (number | null)[]) => setOf(angles.map((a, i) => rep(i, { thighAngle: a })));

  it("fires when the fault is on half of the reps", () => {
    const r = evaluateRules([depth], reps([40, 40, 0, 0]), CTX);
    expect(r.findings).toHaveLength(1);
    expect(r.findings[0]).toMatchObject({ outcome: "fault", n: 2, total: 4, confidence: "medium" });
  });

  it("one faulty rep out of four does not fire, and is not reported as good", () => {
    const r = evaluateRules([depth], reps([40, 0, 0, 0]), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("fires on the last rep plus one other, at low confidence", () => {
    const r = evaluateRules([depth], reps([0, 0, 0, 40, 40]), CTX);
    expect(r.findings).toHaveLength(1);
    expect(r.findings[0]).toMatchObject({ outcome: "fault", n: 2, total: 5, confidence: "low", severity: "minor" });
  });

  it("two early faulty reps out of five do not fire", () => {
    const r = evaluateRules([depth], reps([40, 40, 0, 0, 0]), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("a mix of clear passes and borderline reps is undecided, not good", () => {
    const r = evaluateRules([depth], reps([0, 0, 20, 0]), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
  });

  it("atSec is the bottom of the first rep where it fired, and the value is the median of those reps", () => {
    const r = evaluateRules([depth], reps([0, 38, 42, 50]), CTX);
    expect(r.findings[0].atSec).toBe(4); // rep index 1
    expect(r.findings[0].value).toBe(42);
  });
});

describe("confidence and severity", () => {
  const depth = entryById("squat-depth-shallow");
  const all = (value: number, vis = 1) => setOf([0, 1, 2, 3].map((i) => rep(i, { thighAngle: value }, { thighAngle: vis })));

  it("a clear, well-seen fault on every rep is high confidence but minor under 50 degrees", () => {
    const r = evaluateRules([depth], all(49), CTX);
    expect(r.findings[0]).toMatchObject({ confidence: "high", severity: "minor" });
  });

  it("squat depth over 50 degrees at high confidence is major", () => {
    const r = evaluateRules([depth], all(55), CTX);
    expect(r.findings[0]).toMatchObject({ confidence: "high", severity: "major" });
  });

  it("just past the band is medium confidence", () => {
    const r = evaluateRules([depth], all(37), CTX);
    expect(r.findings[0]).toMatchObject({ confidence: "medium", severity: "minor" });
  });

  it("visibility under 0.8 is not high, and under 0.6 is low", () => {
    expect(evaluateRules([depth], all(55, 0.7), CTX).findings[0]).toMatchObject({ confidence: "medium", severity: "minor" });
    expect(evaluateRules([depth], all(55, 0.55), CTX).findings[0]).toMatchObject({ confidence: "low", severity: "minor" });
  });

  it("the view's confidence cap applies, and a capped finding is not major", () => {
    const r = evaluateRules([depth], all(55), { ...CTX, confidenceCap: "medium" });
    expect(r.findings[0]).toMatchObject({ confidence: "medium", severity: "minor" });
  });

  it("'Analyse anyway' forces low confidence and at most minor, for faults and good findings", () => {
    const forced: RuleContext = { ...CTX, gatesPassed: false };
    expect(evaluateRules([depth], all(70), forced).findings[0]).toMatchObject({ confidence: "low", severity: "minor" });
    expect(evaluateRules([depth], all(-10), forced).findings[0]).toMatchObject({ confidence: "low", severity: "good" });
    for (const entry of CATALOG) {
      const r = evaluateRules([entry], metricsFor(entry, POINTS[entry.id].beyond), forced);
      expect(r.findings[0].confidence).toBe("low");
      expect(r.findings[0].severity).toBe("minor");
    }
  });

  it("an entry's own confidence cap applies (heel lift is at most medium)", () => {
    const heel = entryById("squat-heel-lift");
    const r = evaluateRules([heel], metricsFor(heel, 0.9), CTX);
    expect(r.findings[0].confidence).toBe("medium");
  });

  it("only squat depth can be major across the whole catalog", () => {
    for (const entry of CATALOG) {
      const p = POINTS[entry.id];
      // Push far past the threshold in the fault direction.
      const extreme = entry.check.direction === "above" ? p.beyond * 5 : p.beyond / 5;
      const r = evaluateRules([entry], metricsFor(entry, extreme), CTX);
      expect(r.findings).toHaveLength(1);
      expect(r.findings[0].severity).toBe(entry.id === "squat-depth-shallow" ? "major" : "minor");
    }
  });

  it("a convention entry never becomes major, even if its data asked for it", () => {
    const base = entryById("squat-hips-rise-first");
    const rigged: CatalogEntry = { ...base, severity: "major", check: { ...base.check, majorBeyond: 20 } };
    const r = evaluateRules([rigged], metricsFor(rigged, 80), CTX);
    expect(r.findings[0]).toMatchObject({ outcome: "fault", confidence: "high", severity: "minor" });
  });

  it("no convention entry in the catalog is declared major or has a good variant", () => {
    for (const e of CATALOG.filter((c) => c.evidenceClass === "convention")) {
      expect(e.severity).toBe("minor");
      expect(e.check.majorBeyond).toBeUndefined();
      expect(e.good).toBeUndefined();
    }
  });
});

describe("set-level entries", () => {
  const spread = entryById("squat-depth-inconsistent");
  const tempo = entryById("tempo-info");
  const blankReps = (n: number) => Array.from({ length: n }, (_, i) => rep(i, {}));

  it("depth consistency does not apply under 3 reps and is not counted as checked", () => {
    const r = evaluateRules([spread], setOf(blankReps(2), { depthSpread: 30, depthRange: 42 }), CTX);
    expect(r).toEqual({ findings: [], undecided: [], checked: 0 });
  });

  it("depth consistency shows the range, not the spread that decided it", () => {
    const r = evaluateRules([spread], setOf(blankReps(3), { depthSpread: 15, depthRange: 34 }), CTX);
    expect(r.findings[0]).toMatchObject({ outcome: "fault", value: 34, severity: "minor" });
  });

  it("depth consistency is undecided when the range to show is missing (the spread is never shown in its place)", () => {
    for (const depthRange of [null, Number.NaN]) {
      const r = evaluateRules([spread], setOf(blankReps(3), { depthSpread: 15, depthRange }), CTX);
      expect(r.findings).toEqual([]);
      expect(r.undecided).toHaveLength(1);
    }
    const noKey = evaluateRules([spread], setOf(blankReps(3), { depthSpread: 15 }), CTX);
    expect(noKey.findings).toEqual([]);
    expect(noKey.undecided).toHaveLength(1);
  });

  it("depth consistency with a null spread at 3 reps is undecided", () => {
    const r = evaluateRules([spread], setOf(blankReps(3), { depthSpread: null, depthRange: null }), CTX);
    expect(r.findings).toEqual([]);
    expect(r.undecided).toHaveLength(1);
    expect(r.checked).toBe(1);
  });

  it("tempo: over 10 s is a minor finding, 8 to 10 s undecided, under 8 s the neutral good line", () => {
    const at = (s: number) => evaluateRules([tempo], setOf(blankReps(3), { repDurationMedian: s }), CTX);
    expect(at(10.5).findings[0]).toMatchObject({ outcome: "fault", severity: "minor", value: 10.5 });
    expect(at(9).findings).toEqual([]);
    expect(at(9).undecided).toHaveLength(1);
    expect(at(2.5).findings[0]).toMatchObject({ outcome: "good", severity: "good", value: 2.5 });
  });
});

describe("entriesFor and checked", () => {
  it("gives each exercise its family's entries plus the shared ones", () => {
    const ids = (ex: string) => entriesFor(ex).map((e) => e.id);
    expect(ids("bodyweight-squat")).toEqual([
      "squat-depth-shallow",
      "squat-torso-lean",
      "squat-hips-rise-first",
      "squat-heel-lift",
      "squat-depth-inconsistent",
      "tempo-info",
    ]);
    expect(ids("goblet-squat")).toEqual(ids("bodyweight-squat"));
    expect(ids("barbell-back-squat")).toEqual(ids("bodyweight-squat"));
    expect(ids("romanian-deadlift")).toEqual(["hinge-knee-bend-rdl", "hinge-incomplete-lockout", "hinge-lean-back", "tempo-info"]);
    expect(ids("conventional-deadlift")).toEqual(["hinge-incomplete-lockout", "hinge-lean-back", "tempo-info"]);
    expect(ids("push-up")).toEqual(["pushup-hip-sag", "pushup-hip-pike", "pushup-shallow", "pushup-no-lockout", "tempo-info"]);
    expect(ids("barbell-bench-press")).toEqual([]);
  });

  it("checked counts the entries that applied", () => {
    const clean = { thighAngle: 0, trunkMinusShin: 0, ascentTrunkChange: 0, heelRise: 0 };
    const four = setOf([0, 1, 2, 3].map((i) => rep(i, clean)), { depthSpread: 1, depthRange: 2, repDurationMedian: 3 });
    const two = setOf([0, 1].map((i) => rep(i, clean)), { depthSpread: 1, depthRange: 2, repDurationMedian: 3 });
    expect(evaluateRules(entriesFor("bodyweight-squat"), four, CTX).checked).toBe(6);
    expect(evaluateRules(entriesFor("bodyweight-squat"), two, CTX).checked).toBe(5);
  });

  it("a clean squat set yields only the two good findings and nothing undecided", () => {
    const clean = { thighAngle: -5, trunkMinusShin: 0, ascentTrunkChange: 0, heelRise: 0 };
    const m = setOf([0, 1, 2].map((i) => rep(i, clean)), { depthSpread: 1, depthRange: 2, repDurationMedian: 3 });
    const r = evaluateRules(entriesFor("bodyweight-squat"), m, CTX);
    expect(r.findings.map((f) => [f.entry.id, f.outcome])).toEqual([
      ["squat-depth-shallow", "good"],
      ["tempo-info", "good"],
    ]);
    expect(r.undecided).toEqual([]);
  });
});
