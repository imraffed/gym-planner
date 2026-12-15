import { describe, expect, it } from "vitest";
import { listFormCueIds } from "@/features/tutorials";
import { CATALOG, EXERCISE_LIMITATIONS, FIXED_LIMITATIONS, entriesFor } from "./catalog";
import { HELD_BACK, SUPPORTED, getAnalysable } from "./exercises";
import { ESTIMATE_LINE, MEDICAL_LINE, PUSH_UP_UNTESTED_LINE, buildReport } from "./report";
import { evaluateRules } from "./rules";
import {
  ANALYSER_VERSION,
  type CatalogEntry,
  type FormCheckReport,
  type GateResult,
  type QualityResult,
  type RawFinding,
  type Rep,
  type RepMetrics,
  type RuleResult,
  type SetMetrics,
} from "./types";

const NOW = new Date("2026-12-15T10:00:00.000Z");

/** Per metric: a value that clearly fires, one inside the band, one that clearly passes. */
const VALUES: Record<string, { fault: number; band: number; clear: number }> = {
  thighAngle: { fault: 55, band: 20, clear: -5 },
  trunkMinusShin: { fault: 45, band: 25, clear: 0 },
  ascentTrunkChange: { fault: 30, band: 15, clear: 0 },
  heelRise: { fault: 0.5, band: 0.25, clear: 0 },
  depthSpread: { fault: 20, band: 10, clear: 1 },
  depthRange: { fault: 41.6, band: 22, clear: 2 },
  kneeFlexionBottom: { fault: 85, band: 60, clear: 20 },
  hipAngleTop: { fault: 140, band: 165, clear: 179 },
  leanBackTop: { fault: 30, band: 15, clear: 0 },
  hipSagDeg: { fault: 40, band: 20, clear: 0 },
  hipPikeDeg: { fault: 40, band: 20, clear: 0 },
  depthRatio: { fault: 0.7, band: 0.35, clear: 0 },
  elbowAngleTop: { fault: 120, band: 150, clear: 175 },
  repDurationMedian: { fault: 12.34, band: 9, clear: 3.21 },
};
type Scenario = "fault" | "band" | "clear" | "unmeasured";

function metricsFor(exerciseId: string, scenario: Scenario, reps = 4): SetMetrics {
  const entries = entriesFor(exerciseId);
  const repValues: Record<string, number | null> = {};
  const set: Record<string, number | null> = {};
  const pick = (key: string) => (scenario === "unmeasured" ? null : VALUES[key][scenario]);
  for (const e of entries) {
    if (e.check.scope === "set") set[e.check.metric] = pick(e.check.metric);
    else repValues[e.check.metric] = pick(e.check.metric);
  }
  if ("depthSpread" in set) set.depthRange = pick("depthRange");
  const visibility = Object.fromEntries(Object.keys(repValues).map((k) => [k, 1]));
  const repMetrics: RepMetrics[] = Array.from({ length: reps }, (_, i) => ({
    repIndex: i,
    bottomT: 1 + i * 3,
    values: { ...repValues },
    visibility: { ...visibility },
  }));
  return { reps: repMetrics, set };
}

const repsOf = (n: number): Rep[] =>
  Array.from({ length: n }, (_, i) => ({ index: i, startT: i * 3, bottomT: 1 + i * 3, endT: 3 + i * 3 }));

const gate = (id: GateResult["id"], passed: boolean, message: string, blocking = false): GateResult => ({
  id,
  label: id,
  passed,
  message,
  blocking,
});
const GOOD_QUALITY: QualityResult = {
  gates: [gate("person_found", true, "lost track"), gate("camera_still", true, "The camera moved.")],
  passed: true,
  canBypass: false,
  confidenceCap: "high",
};
const SHAKY_QUALITY: QualityResult = {
  gates: [gate("person_found", true, "lost track"), gate("camera_still", false, "The camera moved. Prop the phone against something stable.")],
  passed: false,
  canBypass: true,
  confidenceCap: "high",
};

function reportFor(exerciseId: string, scenario: Scenario, opts: { forced?: boolean; reps?: number } = {}): FormCheckReport {
  const n = opts.reps ?? 4;
  const forced = opts.forced ?? false;
  const quality = forced ? SHAKY_QUALITY : GOOD_QUALITY;
  const rules = evaluateRules(entriesFor(exerciseId), metricsFor(exerciseId, scenario, n), {
    exerciseId,
    gatesPassed: !forced,
    confidenceCap: quality.confidenceCap,
  });
  return buildReport({ exerciseId, reps: repsOf(n), rules, quality, forced, now: NOW, id: `r-${exerciseId}-${scenario}` });
}

const IDS = [...SUPPORTED, ...HELD_BACK].map((e) => e.id); // the pure code is tested for held-back exercises too
const SCENARIOS: Scenario[] = ["fault", "band", "clear", "unmeasured"];

/** Every string a report shows. */
function allText(r: FormCheckReport): string[] {
  return [r.summary, ...r.limitations, ...r.undecided, ...r.qualityIssues, ...r.findings.flatMap((f) => [f.title, f.detail, f.measured?.label ?? ""])];
}
/** The parts that state results (limitations are excluded: they say what can't be judged). */
function resultText(r: FormCheckReport): string[] {
  return [r.summary, ...r.undecided, ...r.findings.flatMap((f) => [f.title, f.detail, f.measured?.label ?? ""])];
}

describe("limitations", () => {
  it("always start with the automated-estimate line, then the family's fixed limitations", () => {
    for (const id of IDS) {
      const family = getAnalysable(id)!.family;
      for (const scenario of SCENARIOS) {
        for (const forced of [false, true]) {
          const r = reportFor(id, scenario, { forced });
          expect(r.limitations[0]).toBe(ESTIMATE_LINE);
          expect(r.limitations.slice(1, 1 + FIXED_LIMITATIONS[family].length)).toEqual(FIXED_LIMITATIONS[family]);
        }
      }
    }
  });

  it("are present even with no reps and no rule results", () => {
    const empty: RuleResult = { findings: [], undecided: [], checked: 0 };
    const r = buildReport({ exerciseId: "romanian-deadlift", reps: [], rules: empty, quality: GOOD_QUALITY, forced: false, now: NOW, id: "x" });
    expect(r.limitations).toEqual([ESTIMATE_LINE, ...FIXED_LIMITATIONS.hinge]);
  });

  it("adds the plates-and-rack line for the barbell back squat only", () => {
    const extra = EXERCISE_LIMITATIONS["barbell-back-squat"][0];
    expect(extra).toMatch(/trust the video/);
    expect(reportFor("barbell-back-squat", "clear").limitations).toContain(extra);
    expect(reportFor("goblet-squat", "clear").limitations).not.toContain(extra);
    expect(reportFor("bodyweight-squat", "clear").limitations).not.toContain(extra);
  });

  it("always says the push-up path is untested, and only for the push-up", () => {
    for (const scenario of SCENARIOS) expect(reportFor("push-up", scenario).limitations).toContain(PUSH_UP_UNTESTED_LINE);
    for (const id of IDS.filter((i) => i !== "push-up")) expect(reportFor(id, "fault").limitations).not.toContain(PUSH_UP_UNTESTED_LINE);
  });

  it("the hinge says outright that back rounding can't be checked", () => {
    for (const id of ["romanian-deadlift", "conventional-deadlift"]) {
      expect(reportFor(id, "clear").limitations[1]).toMatch(/can't judge whether your lower back rounded/);
    }
  });

  it("failed gates go into qualityIssues, and into limitations only when 'Analyse anyway' was used", () => {
    const msg = SHAKY_QUALITY.gates[1].message;
    const forced = reportFor("bodyweight-squat", "fault", { forced: true });
    expect(forced.qualityIssues).toEqual([msg]);
    expect(forced.limitations[forced.limitations.length - 1]).toBe(msg);
    const clean = reportFor("bodyweight-squat", "fault");
    expect(clean.qualityIssues).toEqual([]);
    expect(clean.limitations).not.toContain(msg);
  });

  it("does not put the medical line in limitations (the page shows it once, at the end)", () => {
    expect(MEDICAL_LINE).toBe("General fitness information, not medical advice.");
    for (const id of IDS) expect(reportFor(id, "fault").limitations).not.toContain(MEDICAL_LINE);
  });
});

describe("summary", () => {
  it("zero faults gives the 'none of the N things' wording, never praise", () => {
    for (const id of IDS) {
      const r = reportFor(id, "clear");
      expect(r.findings.every((f) => f.severity === "good")).toBe(true);
      expect(r.summary).toBe(`Counted 4 reps. None of the ${r.checkedCount} things this view can check were flagged.`);
      expect(r.checkedCount).toBe(entriesFor(id).length);
      expect(r.summary).not.toMatch(/form (is|was|looks) (good|great|fine|perfect)/i);
    }
  });

  it("says so when everything was undecided, with nothing reported as good", () => {
    for (const scenario of ["band", "unmeasured"] as const) {
      const r = reportFor("bodyweight-squat", scenario);
      expect(r.findings).toEqual([]);
      expect(r.undecided).toHaveLength(6);
      expect(r.summary).toBe(
        "Counted 4 reps. None of the 6 things this view can check were flagged. 6 of them couldn't be judged from this video.",
      );
    }
  });

  it("names the faults that fired", () => {
    const r = reportFor("conventional-deadlift", "fault", { reps: 1 });
    expect(r.summary).toBe("Counted 1 rep. Flagged: Didn't stand fully upright at the top; Leaned back at the top; Very slow reps.");
  });
});

describe("findings", () => {
  it("every finding comes from a catalog entry that fired, with that entry's class and sources", () => {
    for (const id of IDS) {
      for (const scenario of SCENARIOS) {
        const r = reportFor(id, scenario);
        const allowed = entriesFor(id);
        for (const f of r.findings) {
          const entry = allowed.find((e) => e.id === f.catalogId || e.good?.id === f.catalogId);
          expect(entry, f.catalogId).toBeDefined();
          expect(f.evidenceClass).toBe(entry!.evidenceClass);
          expect(f.kind).toBe(entry!.evidenceClass === "convention" ? "coaching" : "evidence");
          const expected = f.severity === "good" ? (entry!.good?.citationIds ?? entry!.citationIds) : entry!.citationIds;
          expect(f.citationIds).toEqual(expected);
          if (f.kind === "evidence") expect(f.citationIds.length).toBeGreaterThan(0);
          expect(f.detail).not.toMatch(/[{}]/);
        }
      }
    }
  });

  it("all faults fire in the fault scenario and are sorted major, minor, good", () => {
    const r = reportFor("bodyweight-squat", "fault");
    expect(r.findings.map((f) => [f.catalogId, f.severity])).toEqual([
      ["squat-depth-shallow", "major"],
      ["squat-torso-lean", "minor"],
      ["squat-hips-rise-first", "minor"],
      ["squat-heel-lift", "minor"],
      ["squat-depth-inconsistent", "minor"],
      ["tempo-info", "minor"],
    ]);
    const order = { major: 0, minor: 1, good: 2 };
    const mixedRules = evaluateRules(
      entriesFor("bodyweight-squat"),
      { ...metricsFor("bodyweight-squat", "fault"), set: { depthSpread: 20, depthRange: 40, repDurationMedian: 3 } },
      { exerciseId: "bodyweight-squat", gatesPassed: true, confidenceCap: "high" },
    );
    const mixed = buildReport({ exerciseId: "bodyweight-squat", reps: repsOf(4), rules: mixedRules, quality: GOOD_QUALITY, forced: false, now: NOW, id: "m" });
    const ranks = mixed.findings.map((f) => order[f.severity]);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
    expect(mixed.findings[mixed.findings.length - 1]).toMatchObject({ catalogId: "tempo-ok", severity: "good", title: "Rep speed" });
  });

  it("'Analyse anyway' reports are all low confidence with nothing major", () => {
    for (const id of IDS) {
      const r = reportFor(id, "fault", { forced: true });
      expect(r.findings.length).toBeGreaterThan(0);
      for (const f of r.findings) {
        expect(f.confidence).toBe("low");
        expect(f.severity).not.toBe("major");
      }
    }
  });

  it("fills the wording and the measured value, rounded for its unit", () => {
    const r = reportFor("bodyweight-squat", "fault");
    const depth = r.findings.find((f) => f.catalogId === "squat-depth-shallow")!;
    expect(depth.detail).toContain("about 55° short of level");
    expect(depth.measured).toEqual({ label: "Thigh above level at the bottom", value: 55, unit: "deg" });
    expect(depth.atSec).toBe(1);
    const spread = r.findings.find((f) => f.catalogId === "squat-depth-inconsistent")!;
    expect(spread.detail).toBe("Your depth varied between reps (deepest and shallowest differed by about 42°).");
    expect(spread.measured?.value).toBe(42);
    const tempo = r.findings.find((f) => f.catalogId === "tempo-info")!;
    expect(tempo.measured).toMatchObject({ value: 12.3, unit: "s" });
    expect(tempo.detail).toContain("about 12.3 s each");
    const heel = r.findings.find((f) => f.catalogId === "squat-heel-lift")!;
    expect(heel.measured).toMatchObject({ value: 0.5, unit: "ratio" });
  });

  it("the good depth finding counts reps and carries its own sources", () => {
    const r = reportFor("goblet-squat", "clear", { reps: 3 });
    const ok = r.findings.find((f) => f.catalogId === "squat-depth-ok")!;
    expect(ok).toMatchObject({ severity: "good", kind: "evidence", detail: "Your thigh reached about level or lower on 3 of 3 reps." });
    expect(ok.citationIds).toEqual(["straub-2024-squat-biomechanics", "myer-2014-back-squat-assessment"]);
    const tempo = r.findings.find((f) => f.catalogId === "tempo-ok")!;
    expect(tempo.detail).toBe("Reps took about 3.2 s each. In a meta-analysis, anything from about half a second to 8 seconds per rep built muscle similarly when sets were taken to failure.");
    expect(tempo.citationIds).toEqual(["schoenfeld-2015-repetition-duration"]);
    expect(tempo.title).not.toMatch(/good|great|nice|well/i);
  });
});

describe("cue links", () => {
  it("link only to cues the tutorial actually has, and never to neutral-spine", () => {
    for (const id of IDS) {
      const available = new Set(listFormCueIds(id));
      for (const scenario of ["fault", "clear"] as const) {
        for (const f of reportFor(id, scenario).findings) {
          if (f.relatedCueId === undefined) continue;
          expect(available.has(f.relatedCueId)).toBe(true);
          expect(f.relatedCueId).not.toBe("neutral-spine");
        }
      }
    }
  });

  it("picks the first preferred cue that exists, skipping neutral-spine even if an entry lists it", () => {
    const base = CATALOG.find((e) => e.id === "squat-depth-shallow")!;
    const cues = listFormCueIds("bodyweight-squat");
    const rigged: CatalogEntry = { ...base, preferredCueIds: ["not-a-real-cue", "neutral-spine", "squat-depth"] };
    const raw: RawFinding = { entry: rigged, outcome: "fault", severity: "minor", confidence: "medium", value: 40, n: 2, total: 2, atSec: 1 };
    const r = buildReport({
      exerciseId: "bodyweight-squat",
      reps: repsOf(2),
      rules: { findings: [raw], undecided: [], checked: 1 },
      quality: GOOD_QUALITY,
      forced: false,
      now: NOW,
      id: "c",
    });
    // Whatever the tutorials lane has today, the link is never the spine cue.
    expect(r.findings[0].relatedCueId).toBe(cues.includes("squat-depth") ? "squat-depth" : undefined);

    const onlySpine: RawFinding = { ...raw, entry: { ...base, preferredCueIds: ["neutral-spine"] } };
    const r2 = buildReport({
      exerciseId: "bodyweight-squat",
      reps: repsOf(2),
      rules: { findings: [onlySpine], undecided: [], checked: 1 },
      quality: GOOD_QUALITY,
      forced: false,
      now: NOW,
      id: "c2",
    });
    expect(r2.findings[0].relatedCueId).toBeUndefined();
    expect("relatedCueId" in r2.findings[0]).toBe(false);
  });

  it("no catalog entry lists neutral-spine", () => {
    for (const e of CATALOG) expect(e.preferredCueIds).not.toContain("neutral-spine");
  });
});

describe("report text", () => {
  const reports = IDS.flatMap((id) => SCENARIOS.flatMap((s) => [reportFor(id, s), reportFor(id, s, { forced: true })]));

  it("never mentions knees passing the toes", () => {
    for (const r of reports) {
      for (const text of allText(r)) {
        expect(text).not.toMatch(/knees? (past|over|beyond)/i);
        expect(text).not.toMatch(/toes/i);
      }
    }
    for (const e of CATALOG) {
      for (const text of [e.title, e.detailFault, e.undecidedText, e.good?.title ?? "", e.good?.detail ?? ""]) {
        expect(text).not.toMatch(/knees? (past|over|beyond)|toes/i);
      }
    }
  });

  it("never says the back rounded or stayed flat", () => {
    const shape = /\b(round(ed|ing|s)?|flat|neutral|arch(ed|ing)?|straight)\b/i;
    for (const r of reports) {
      for (const text of resultText(r)) {
        // No result sentence that names the back or spine also describes its shape.
        for (const sentence of text.split(/(?<=[.!?])\s+/)) {
          if (/\b(back|spine|spinal|lumbar)\b/i.test(sentence) && !/\bleaned back\b/i.test(sentence)) {
            expect(sentence).not.toMatch(shape);
          }
        }
      }
      // Limitations may only say rounding can't be judged, never that it did or didn't happen.
      for (const text of r.limitations) {
        expect(text).not.toMatch(/back (was|stayed|looked|is|remained|did)/i);
        if (/round/i.test(text)) expect(text).toMatch(/can't judge/);
      }
    }
  });

  it("uses no em dashes and leaves no unfilled placeholders", () => {
    for (const r of reports) {
      for (const text of allText(r)) {
        expect(text).not.toContain("—");
        expect(text).not.toMatch(/\{[a-zA-Z]+\}/);
      }
    }
  });
});

describe("report fields", () => {
  it("carries the fixed fields", () => {
    const r = reportFor("push-up", "fault", { reps: 5 });
    expect(r).toMatchObject({
      id: "r-push-up-fault",
      exerciseId: "push-up",
      repsDetected: 5,
      view: "side",
      wording: "template",
      analyserVersion: ANALYSER_VERSION,
      createdAt: "2026-12-15T10:00:00.000Z",
    });
  });

  it("lists what couldn't be told, one line per undecided entry", () => {
    const r = reportFor("push-up", "unmeasured");
    expect(r.findings).toEqual([]);
    expect(r.undecided).toEqual(entriesFor("push-up").map((e) => e.undecidedText));
    for (const line of r.undecided) expect(line).toMatch(/couldn't tell/);
  });

  it("survives a JSON round trip (it is stored in localStorage)", () => {
    const r = reportFor("barbell-back-squat", "fault");
    expect(JSON.parse(JSON.stringify(r))).toEqual(r);
  });
});
