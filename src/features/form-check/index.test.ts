import { beforeEach, describe, expect, it } from "vitest";
import { planner } from "@/features/planner";
import { getCitation, getVerifiedCitations } from "@/shared/citations";
import { __resetMemoryStores } from "@/shared/storage";
import { CATALOG, FIXED_LIMITATIONS, LIMITATION_SOURCES, entriesFor } from "./catalog";
import { HELD_BACK, SUPPORTED, getAnalysable, getSupported } from "./exercises";
import { formCheck } from "./index";
import { MAX_REPORTS, deleteReport, listReports, reportStore, saveReport } from "./store";
import { ANALYSER_VERSION, type CatalogEntry, type FormCheckReport } from "./types";

const SIX = ["bodyweight-squat", "goblet-squat", "barbell-back-squat", "romanian-deadlift", "conventional-deadlift"]; // five: push-up is held back for v1

/** Every piece of wording an entry can put on screen. */
const wordingOf = (e: CatalogEntry): string[] => [
  e.title,
  e.detailFault,
  e.undecidedText,
  e.check.label,
  ...(e.good ? [e.good.title, e.good.detail] : []),
];

describe("supported exercises", () => {
  it("are the six ids, in the brief's order", () => {
    expect(formCheck.supportedExerciseIds()).toEqual(SIX);
  });

  it("all exist in the planner's exercise library", () => {
    const known = new Set(planner.listExercises().map((e) => e.id));
    for (const id of formCheck.supportedExerciseIds()) expect(known.has(id), id).toBe(true);
  });

  it("carry the filming steps, a reason, and the notes the picker needs", () => {
    for (const e of SUPPORTED) {
      expect(e.view).toBe("side");
      expect(e.setup).toHaveLength(6);
      const steps = e.setup.join(" ");
      for (const part of [/side-on/i, /hip height/i, /2-3 m/, /whole body in frame/i, /still/i, /one person/i]) {
        expect(steps).toMatch(part);
      }
      expect(e.why.length).toBeGreaterThan(0);
      expect(entriesFor(e.id).length).toBeGreaterThan(0);
    }
    expect(getSupported("romanian-deadlift")?.limitedNote).toBe("Limited: can't judge back rounding");
    expect(getSupported("conventional-deadlift")?.limitedNote).toBe("Limited: can't judge back rounding");
    expect(SUPPORTED.filter((e) => e.limitedNote).map((e) => e.family)).toEqual(["hinge", "hinge"]);
    expect(SUPPORTED.filter((e) => e.untested)).toEqual([]);
    // Push-up is built but not offered: not in the public list, still known to the pure pipeline.
    expect(HELD_BACK.map((e) => e.id)).toEqual(["push-up"]);
    expect(getSupported("push-up")).toBeUndefined();
    expect(getAnalysable("push-up")?.family).toBe("push_up");
    expect(getSupported("barbell-bench-press")).toBeUndefined();
  });
});

describe("catalog integrity", () => {
  it("has unique ids, including the ids of good variants", () => {
    const ids = CATALOG.flatMap((e) => [e.id, ...(e.good ? [e.good.id] : [])]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every entry belongs to a supported family and has a positive band", () => {
    const families = new Set<string>([...[...SUPPORTED, ...HELD_BACK].map((e) => e.family), "all"]);
    for (const e of CATALOG) {
      expect(families.has(e.family), e.id).toBe(true);
      expect(e.check.band, e.id).toBeGreaterThan(0);
      for (const id of e.appliesTo ?? []) expect(SIX).toContain(id);
    }
  });

  it("uncited entries are convention only", () => {
    for (const e of CATALOG) {
      if (e.citationIds.length === 0) expect(e.evidenceClass, e.id).toBe("convention");
    }
  });

  it("every evidence-class entry has at least one citation that resolves as verified", () => {
    const unresolved: string[] = [];
    for (const e of CATALOG.filter((c) => c.evidenceClass === "evidence")) {
      if (getVerifiedCitations(e.citationIds).length === 0) unresolved.push(e.id);
      if (e.good && getVerifiedCitations(e.good.citationIds ?? e.citationIds).length === 0) unresolved.push(e.good.id);
    }
    expect(unresolved).toEqual([]);
  });

  it("every citation id used anywhere in the catalog resolves as verified", () => {
    const used = new Set<string>([
      ...CATALOG.flatMap((e) => [...e.citationIds, ...(e.good?.citationIds ?? [])]),
      ...Object.values(LIMITATION_SOURCES).flat(),
    ]);
    const missing = [...used].filter((id) => !getCitation(id)?.verified).sort();
    expect(missing).toEqual([]);
  });

  it("convention entries stay descriptive: no injury, risk, damage or harm wording", () => {
    const conventions = CATALOG.filter((c) => c.evidenceClass === "convention");
    expect(conventions.length).toBeGreaterThan(0);
    for (const e of conventions) {
      for (const text of wordingOf(e)) expect(text, e.id).not.toMatch(/injur|risk|damage|harm|danger|unsafe|hurt|pain/i);
    }
  });

  it("no wording mentions knees passing the toes or describes the shape of the back", () => {
    for (const e of CATALOG) {
      for (const text of wordingOf(e)) {
        expect(text, e.id).not.toMatch(/knees? (past|over|beyond)|toes/i);
        expect(text, e.id).not.toMatch(/back (rounded|was|stayed|looked)|round(ed|ing) (your |the )?(lower )?back|flat back|spine/i);
        expect(text, e.id).not.toContain("—");
      }
    }
  });

  it("fixed limitations exist for every family and say what can't be judged", () => {
    expect(FIXED_LIMITATIONS.squat).toHaveLength(3);
    expect(FIXED_LIMITATIONS.hinge).toHaveLength(3);
    expect(FIXED_LIMITATIONS.push_up).toHaveLength(2);
    expect(LIMITATION_SOURCES.squat).toEqual([]);
    expect(LIMITATION_SOURCES.hinge).toEqual(["cholewicki-1992-lumbar-flexion-heavy-lifts", "aasa-2022-lumbar-alignment-lifters"]);
  });
});

describe("report store", () => {
  beforeEach(() => {
    __resetMemoryStores();
  });

  const report = (id: string, exerciseId = "bodyweight-squat"): FormCheckReport => ({
    id,
    exerciseId,
    repsDetected: 3,
    findings: [],
    limitations: ["x"],
    createdAt: "2026-12-15T10:00:00.000Z",
    view: "side",
    qualityIssues: [],
    undecided: [],
    summary: "s",
    checkedCount: 6,
    wording: "template",
    analyserVersion: ANALYSER_VERSION,
  });

  it("starts empty", () => {
    expect(formCheck.listReports()).toEqual([]);
    expect(listReports("push-up")).toEqual([]);
  });

  it("saves newest first and filters by exercise", () => {
    saveReport(report("a"));
    saveReport(report("b", "push-up"));
    saveReport(report("c"));
    expect(listReports().map((r) => r.id)).toEqual(["c", "b", "a"]);
    expect(formCheck.listReports("bodyweight-squat").map((r) => (r as FormCheckReport).id)).toEqual(["c", "a"]);
    expect(formCheck.listReports("push-up")).toHaveLength(1);
  });

  it("replaces a report saved again under the same id", () => {
    saveReport(report("a"));
    saveReport(report("b"));
    saveReport({ ...report("a"), wording: "llm", summary: "reworded" });
    expect(listReports().map((r) => [r.id, r.wording])).toEqual([
      ["a", "llm"],
      ["b", "template"],
    ]);
  });

  it("keeps at most 30", () => {
    for (let i = 0; i < 35; i++) saveReport(report(`r${i}`));
    const ids = listReports().map((r) => r.id);
    expect(ids).toHaveLength(MAX_REPORTS);
    expect(MAX_REPORTS).toBe(30);
    expect(ids[0]).toBe("r34");
    expect(ids[29]).toBe("r5");
  });

  it("deletes by id and notifies subscribers", () => {
    let calls = 0;
    const off = reportStore.subscribe(() => {
      calls += 1;
    });
    saveReport(report("a"));
    saveReport(report("b"));
    deleteReport("a");
    off();
    expect(listReports().map((r) => r.id)).toEqual(["b"]);
    expect(calls).toBe(3);
  });
});
