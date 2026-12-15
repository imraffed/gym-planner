/**
 * Integrity of the brand/model catalog. These tests cannot prove a spec is true (only the
 * fetched source can), but they enforce that every number is backed by a quoted source line
 * and that nothing uses an invented type id.
 */
import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type { LoadSpec } from "@/shared/types";
import { validateLoadSpec } from "../load-defaults";
import { EQUIPMENT_MODELS, EXCLUDED_BY_REVIEW, TRIMMED_BY_REVIEW, applyReviewRules, isOfficialSource, keepOfficialOnly, getModel, modelsForType } from "./index";
import type { EquipmentModel, ModelPart } from "./types";

const known = (id: string) => Object.hasOwn(EQUIPMENT_TYPES, id);
/** Numbers that appear in a quote ("1,000 lb" -> 1000; "2.5" -> 2.5). */
export const numbersIn = (text: string): number[] => (text.replace(/(\d),(?=\d{3}(?!\d))/g, "$1").match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
const specNumbers = (spec: LoadSpec): number[] =>
  [spec.min, spec.max, spec.increment, spec.baseWeight, ...(spec.values ?? [])].filter((n): n is number => n !== undefined);

/** Types where a "capacity" is not a load the user sets, so no loadSpec is allowed. */
const NO_SPEC_TYPES = new Set(["squat-rack", "flat-bench", "adjustable-bench", "bench-press-station", "incline-bench-press-station", "preacher-bench", "deadlift-platform", "pull-up-bar", "dip-station"]);

function checkSpec(owner: string, spec: LoadSpec | undefined, evidence: string | undefined) {
  if (!spec) return;
  expect(validateLoadSpec(spec), owner).toEqual([]);
  // A bare { unit, kind } states no number, so it needs no quote; any number does.
  if (specNumbers(spec).length === 0) return;
  expect(evidence?.trim(), `${owner}: loadSpec needs loadSpecEvidence`).toBeTruthy();
  const quoted = new Set(numbersIn(evidence ?? ""));
  for (const n of specNumbers(spec)) expect(quoted.has(n), `${owner}: ${n} is not in its evidence quote`).toBe(true);
}

function checkPart(m: EquipmentModel, part: ModelPart, where: string) {
  const owner = `${m.id} ${where} "${part.name}"`;
  expect(known(part.typeId), `${owner}: unknown type ${part.typeId}`).toBe(true);
  expect(part.name.trim() && part.evidence.trim(), owner).toBeTruthy();
  expect(part.sourceIdx.length, owner).toBeGreaterThan(0);
  for (const i of part.sourceIdx) expect(i >= 0 && i < m.sources.length, owner).toBe(true);
  checkSpec(owner, part.loadSpec, part.loadSpecEvidence);
}

describe("numbersIn", () => {
  it("reads thousands separators and decimals", () => {
    expect(numbersIn("rated to 1,000 lb, 2.5 lb jumps, 11-gauge")).toEqual([1000, 2.5, 11]);
    expect(numbersIn("1,000lbs and 1,000LB+")).toEqual([1000, 1000]);
  });
});

describe("model catalog integrity", () => {
  it("has unique kebab-case ids and resolvable lookups", () => {
    const ids = EQUIPMENT_MODELS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(getModel(id)?.id).toBe(id);
    }
    expect(getModel("nope")).toBeUndefined();
    expect(getModel(undefined)).toBeUndefined();
  });

  it.each(EQUIPMENT_MODELS.map((m) => [m.id, m] as const))("%s is fully sourced and uses only canonical types", (_id, m) => {
    expect(known(m.typeId), `unknown type ${m.typeId}`).toBe(true);
    expect(m.brand.trim() && m.model.trim()).toBeTruthy();
    expect(["home", "commercial"]).toContain(m.market);
    expect(["high", "medium", "low"]).toContain(m.confidence);
    expect(m.confidenceReason.trim()).toBeTruthy();

    expect(m.sources.length).toBeGreaterThan(0);
    for (const s of m.sources) {
      expect(new URL(s.url).protocol).toBe("https:");
      expect(s.title.trim() && s.publisher.trim()).toBeTruthy();
      expect(s.retrievedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(s.retrievedOn))).toBe(false);
    }

    if (NO_SPEC_TYPES.has(m.typeId)) expect(m.loadSpec, "a rack/bench capacity is not a settable load: use ratedCapacity").toBeUndefined();
    checkSpec(m.id, m.loadSpec, m.loadSpecEvidence);
    if (m.ratedCapacity) {
      expect(m.ratedCapacity.value).toBeGreaterThan(0);
      expect(numbersIn(m.ratedCapacity.evidence)).toContain(m.ratedCapacity.value);
    }

    m.builtIn.forEach((p) => checkPart(m, p, "built-in"));
    m.attachments.forEach((p) => checkPart(m, p, "attachment"));
    // A part of the same canonical type as the model itself would double-count it.
    for (const p of m.builtIn) expect(p.typeId, `${m.id}: built-in repeats the main type`).not.toBe(m.typeId);

    for (const u of m.unmappedFeatures) {
      expect(u.name.trim() && u.evidence.trim()).toBeTruthy();
      for (const i of u.sourceIdx) expect(i >= 0 && i < m.sources.length).toBe(true);
    }
    for (const n of m.notes) {
      expect(n.text.trim() && n.evidence.trim()).toBeTruthy();
      expect(n.sourceIdx.length).toBeGreaterThan(0);
      for (const i of n.sourceIdx) expect(i >= 0 && i < m.sources.length).toBe(true);
    }
  });

  it("groups models by brand for a type", () => {
    for (const m of EQUIPMENT_MODELS) {
      const groups = modelsForType(m.typeId);
      expect(groups.some((g) => g.brand === m.brand && g.models.includes(m))).toBe(true);
    }
    expect(modelsForType("not-a-type")).toEqual([]);
  });
});

describe("lane-owner review rules", () => {
  it("discontinued lines are low confidence and rack belt-squat attachments are never added as machines", () => {
    for (const m of EQUIPMENT_MODELS) {
      if (/discontinued/i.test(m.confidenceReason)) expect(m.confidence, m.id).toBe("low");
      if (m.typeId !== "belt-squat-machine") expect(m.attachments.some((a) => a.typeId === "belt-squat-machine"), m.id).toBe(false);
    }
  });

  it("every catalogued model is sourced only from the manufacturer's own pages and documents", () => {
    for (const m of EQUIPMENT_MODELS) for (const s of m.sources) expect(isOfficialSource(s.url), `${m.id}: ${s.url}`).toBe(true);
    for (const x of EXCLUDED_BY_REVIEW) expect(EQUIPMENT_MODELS.some((m) => m.id === x.id)).toBe(false);
    expect(isOfficialSource("https://akfit.com/products/x")).toBe(false);
    expect(isOfficialSource("https://storage.googleapis.com/someone-else/x.pdf")).toBe(false);
  });

  it("strips retailer-only details: only the official headline figure survives", () => {
    for (const id of TRIMMED_BY_REVIEW) {
      const m = EQUIPMENT_MODELS.find((x) => x.id === id)!;
      expect(m.loadSpec?.increment, id).toBeUndefined();
      expect(m.loadSpec?.min, id).toBeUndefined();
      expect(m.loadSpec?.baseWeight, id).toBeUndefined();
      expect(m.confidence, id).not.toBe("high");
      for (const part of [...m.builtIn, ...m.attachments]) {
        expect(part.loadSpec?.increment, `${id} part`).toBeUndefined();
        expect(part.loadSpec?.min, `${id} part`).toBeUndefined();
        expect(part.loadSpec?.baseWeight, `${id} part`).toBeUndefined();
      }
    }
    const base = EQUIPMENT_MODELS[0];
    const mixed: EquipmentModel = {
      ...base,
      id: "x",
      typeId: "seated-leg-curl-machine",
      confidence: "high",
      sources: [
        { url: "https://akfit.com/p", title: "t", publisher: "AKFIT", retrievedOn: "2026-12-15" },
        { url: "https://www.matrixfitness.com/p", title: "t", publisher: "Matrix", retrievedOn: "2026-12-15" },
      ],
      loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 },
      loadSpecEvidence: "200 lbs; 10 lb increments",
      builtIn: [{ typeId: "rear-delt-fly-machine", name: "p", evidence: "e", sourceIdx: [0, 1], loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 }, loadSpecEvidence: "200 lbs; 10 lb" }],
      attachments: [],
      unmappedFeatures: [],
      notes: [
        { text: "a", evidence: "e", sourceIdx: [0] },
        { text: "b", evidence: "e", sourceIdx: [0, 1] },
      ],
    };
    const out = keepOfficialOnly(mixed)!;
    expect(out.sources.map((s) => s.publisher)).toEqual(["Matrix"]);
    expect(out.loadSpec).toEqual({ unit: "lb", kind: "stack", max: 200 });
    expect(out.notes).toEqual([{ text: "b", evidence: "e", sourceIdx: [0] }]);
    expect(out.confidence).toBe("medium");
    expect(out.builtIn[0].loadSpec).toEqual({ unit: "lb", kind: "stack", max: 200 });
    expect(keepOfficialOnly({ ...mixed, sources: [mixed.sources[0]] })).toBeNull();
    expect(keepOfficialOnly(base)).toBe(base);
  });

  it("never uses a per-arm or unclear starting resistance as the empty weight", () => {
    for (const m of EQUIPMENT_MODELS) {
      if (m.loadSpec?.baseWeight === undefined) continue;
      expect(`${m.loadSpecEvidence} ${m.loadSpecNote ?? ""}`, m.id).not.toMatch(/per (work)?arm/i);
    }
    const base = EQUIPMENT_MODELS[0];
    const perArm: EquipmentModel = { ...base, id: "x", typeId: "plate-loaded-chest-press", loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 7 }, loadSpecEvidence: "Starting Resistance (per arm) 7 lb", loadSpecNote: undefined };
    const out = applyReviewRules(perArm);
    expect(out.loadSpec).toEqual({ unit: "lb", kind: "plate_loaded" });
    expect(out.loadSpecNote).toMatch(/Starting Resistance \(per arm\) 7 lb/);
    const total: EquipmentModel = { ...perArm, loadSpecEvidence: "Starting Resistance 118 lb", loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 118 } };
    expect(applyReviewRules(total)).toBe(total);
  });
});
