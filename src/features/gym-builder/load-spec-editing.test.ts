import { describe, expect, it } from "vitest";
import { defaultLoadSpec, validateLoadSpec } from "./load-defaults";
import {
  isTypicalLoadSpec,
  listFromRange,
  loadSpecsEqual,
  parseList,
  parseNumber,
  rangeFromList,
  specForKind,
  switchUnitSpec,
  tidy,
  togglePlateValue,
  uniformStep,
} from "./load-spec-editing";

describe("parsing typed input", () => {
  it("parseNumber never returns NaN and accepts a decimal comma", () => {
    expect(parseNumber("")).toBeUndefined();
    expect(parseNumber("  ")).toBeUndefined();
    expect(parseNumber(".")).toBeUndefined();
    expect(parseNumber("-")).toBeUndefined();
    expect(parseNumber("abc")).toBeUndefined();
    expect(parseNumber("12")).toBe(12);
    expect(parseNumber(" 2.5 ")).toBe(2.5);
    expect(parseNumber("2,5")).toBe(2.5);
    expect(parseNumber("0")).toBe(0);
  });

  it("parseList sorts, de-duplicates, and reports what it could not read", () => {
    expect(parseList("45, 10 ;2.5  10")).toEqual({ values: [2.5, 10, 45], ignored: [] });
    expect(parseList("5, ten, 15")).toEqual({ values: [5, 15], ignored: ["ten"] });
    expect(parseList("")).toEqual({ values: [], ignored: [] });
    expect(parseList(" , ; ")).toEqual({ values: [], ignored: [] });
  });
});

describe("comparing and tidying specs", () => {
  it("treats absent keys, undefined and an empty values list as equal", () => {
    expect(loadSpecsEqual(undefined, undefined)).toBe(true);
    expect(loadSpecsEqual(undefined, { unit: "lb", kind: "bodyweight" })).toBe(false);
    expect(loadSpecsEqual({ unit: "lb", kind: "stack", min: 10 }, { unit: "lb", kind: "stack", min: 10, max: undefined, values: [] })).toBe(true);
    expect(loadSpecsEqual({ unit: "lb", kind: "fixed_set", values: [10, 5] }, { unit: "lb", kind: "fixed_set", values: [5, 10] })).toBe(true);
    expect(loadSpecsEqual({ unit: "lb", kind: "stack", min: 10 }, { unit: "kg", kind: "stack", min: 10 })).toBe(false);
    expect(loadSpecsEqual({ unit: "lb", kind: "stack", min: 10 }, { unit: "lb", kind: "stack", min: 20 })).toBe(false);
  });

  it("tidy drops undefined keys and empty lists", () => {
    const out = tidy({ unit: "lb", kind: "fixed_set", min: undefined, max: 50, values: [] });
    expect(out).toEqual({ unit: "lb", kind: "fixed_set", max: 50 });
    expect("min" in out).toBe(false);
    expect("values" in out).toBe(false);
  });

  it("knows an untouched typical default from an edited one, in the spec's own unit", () => {
    expect(isTypicalLoadSpec("dumbbells", defaultLoadSpec("dumbbells", "kg"))).toBe(true);
    expect(isTypicalLoadSpec("dumbbells", { ...defaultLoadSpec("dumbbells", "lb")!, max: 75 })).toBe(false);
    expect(isTypicalLoadSpec("treadmill", undefined)).toBe(true);
    expect(isTypicalLoadSpec("dumbbells", undefined)).toBe(false);
  });
});

describe("switching unit", () => {
  it("swaps an untouched default to the other unit's default numbers", () => {
    const r = switchUnitSpec(defaultLoadSpec("dumbbells", "lb")!, "dumbbells", "kg");
    expect(r.keptNumbers).toBe(false);
    expect(r.spec).toEqual(defaultLoadSpec("dumbbells", "kg"));
    const plates = switchUnitSpec(defaultLoadSpec("weight-plates", "lb")!, "weight-plates", "kg");
    expect(plates.spec?.values).toEqual([1.25, 2.5, 5, 10, 15, 20, 25]);
  });

  it("keeps edited numbers, changes only the label, and says so (never converts)", () => {
    const edited = { ...defaultLoadSpec("dumbbells", "lb")!, max: 75 };
    const r = switchUnitSpec(edited, "dumbbells", "kg");
    expect(r.spec).toEqual({ unit: "kg", kind: "fixed_set", min: 5, max: 75, increment: 5 });
    expect(r.keptNumbers).toBe(true);
  });

  it("does not claim kept numbers when there are none", () => {
    // sled default has an increment, so use a kind with no numbers that is not the type's default
    const r = switchUnitSpec({ unit: "lb", kind: "bands" }, "dumbbells", "kg");
    expect(r.spec).toEqual({ unit: "kg", kind: "bands" });
    expect(r.keptNumbers).toBe(false);
  });
});

describe("switching kind", () => {
  it("'none' clears the spec", () => {
    expect(specForKind("none", defaultLoadSpec("dumbbells"), "dumbbells", "lb")).toBeUndefined();
  });

  it("keeps lightest / heaviest / step between range-shaped kinds", () => {
    const spec = specForKind("stack", { unit: "lb", kind: "fixed_set", min: 5, max: 75, increment: 5 }, "dumbbells", "lb");
    expect(spec).toEqual({ unit: "lb", kind: "stack", min: 5, max: 75, increment: 5 });
  });

  it("keeps an explicit list when moving to fixed weights, and collapses it to a range for a stack", () => {
    const list = { unit: "kg" as const, kind: "other" as const, values: [16, 8, 12] };
    expect(specForKind("fixed_set", list, "kettlebells", "kg")).toEqual({ unit: "kg", kind: "fixed_set", values: [8, 12, 16] });
    expect(specForKind("stack", list, "kettlebells", "kg")).toEqual({ unit: "kg", kind: "stack", min: 8, max: 16 });
  });

  it("falls back to the type's typical default when that default has the chosen kind", () => {
    expect(specForKind("stack", undefined, "lat-pulldown-machine", "kg")).toEqual(defaultLoadSpec("lat-pulldown-machine", "kg"));
    expect(specForKind("plate_loaded", { unit: "lb", kind: "bodyweight" }, "barbell", "lb")).toEqual(defaultLoadSpec("barbell", "lb"));
  });

  it("plate-loaded on a non-plate type gets the smallest jump and no invented empty weight", () => {
    const spec = specForKind("plate_loaded", defaultLoadSpec("leg-press-machine", "lb"), "leg-press-machine", "lb");
    expect(spec).toEqual({ unit: "lb", kind: "plate_loaded", increment: 5 });
    expect(specForKind("plate_loaded", undefined, "leg-press-machine", "kg")).toEqual({ unit: "kg", kind: "plate_loaded", increment: 2.5 });
  });

  it("number-less kinds carry nothing over", () => {
    expect(specForKind("bodyweight", defaultLoadSpec("dumbbells"), "dumbbells", "lb")).toEqual({ unit: "lb", kind: "bodyweight" });
    expect(specForKind("bands", defaultLoadSpec("barbell"), "barbell", "kg")).toEqual({ unit: "kg", kind: "bands" });
  });

  it("every kind switch from every type default yields a valid spec", () => {
    for (const typeId of ["dumbbells", "barbell", "weight-plates", "lat-pulldown-machine", "pull-up-bar", "treadmill"])
      for (const kind of ["stack", "fixed_set", "plate_loaded", "bodyweight", "bands", "other"] as const) {
        const spec = specForKind(kind, defaultLoadSpec(typeId, "lb"), typeId, "lb");
        expect(spec?.kind, `${typeId} -> ${kind}`).toBe(kind);
        expect(validateLoadSpec(spec!), `${typeId} -> ${kind}`).toEqual([]);
      }
  });
});

describe("range <-> list", () => {
  it("uniformStep finds an even spacing or nothing", () => {
    expect(uniformStep([5, 10, 15])).toBe(5);
    expect(uniformStep([2.5, 5, 7.5, 10])).toBe(2.5);
    expect(uniformStep([8, 12, 16, 24])).toBeUndefined();
    expect(uniformStep([10])).toBeUndefined();
    expect(uniformStep([])).toBeUndefined();
    expect(uniformStep([5, 5])).toBeUndefined();
  });

  it("expands a range into a list and drops the range fields", () => {
    expect(listFromRange({ unit: "lb", kind: "fixed_set", min: 5, max: 25, increment: 5 })).toEqual({
      unit: "lb",
      kind: "fixed_set",
      values: [5, 10, 15, 20, 25],
    });
    // nothing to expand: no values key rather than an empty list
    expect(listFromRange({ unit: "lb", kind: "fixed_set", min: 5 })).toEqual({ unit: "lb", kind: "fixed_set" });
  });

  it("collapses a list into a range, with a step only when evenly spaced", () => {
    expect(rangeFromList({ unit: "lb", kind: "fixed_set", values: [15, 5, 10] })).toEqual({ unit: "lb", kind: "fixed_set", min: 5, max: 15, increment: 5 });
    expect(rangeFromList({ unit: "kg", kind: "fixed_set", values: [8, 12, 16, 24] })).toEqual({ unit: "kg", kind: "fixed_set", min: 8, max: 24 });
    expect(rangeFromList({ unit: "kg", kind: "fixed_set", values: [] })).toEqual({ unit: "kg", kind: "fixed_set" });
  });

  it("round-trips an evenly spaced range", () => {
    const range = { unit: "kg" as const, kind: "fixed_set" as const, min: 2.5, max: 50, increment: 2.5 };
    expect(rangeFromList(listFromRange(range))).toEqual(range);
  });
});

describe("plate chips", () => {
  it("adds in sorted order and removes", () => {
    const plates = { unit: "lb" as const, kind: "fixed_set" as const, values: [10, 45] };
    expect(togglePlateValue(plates, 25).values).toEqual([10, 25, 45]);
    expect(togglePlateValue(plates, 10).values).toEqual([45]);
    const last = togglePlateValue({ unit: "lb", kind: "fixed_set", values: [45] }, 45);
    expect(last).toEqual({ unit: "lb", kind: "fixed_set" });
    expect(togglePlateValue({ unit: "lb", kind: "fixed_set" }, 5).values).toEqual([5]);
  });
});
