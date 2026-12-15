import { describe, expect, it } from "vitest";
import type { LoadSpec } from "@/shared/types";
import { convertLoad, formatLoad, gridOf, lightestSetting, nextStepDown, nextStepUp, snapDown } from "./snap";

const stack: LoadSpec = { unit: "lb", kind: "stack", min: 10, max: 200, increment: 10 };
const barbell: LoadSpec = { unit: "lb", kind: "plate_loaded", baseWeight: 45, increment: 5 };
const kgBar: LoadSpec = { unit: "kg", kind: "plate_loaded", baseWeight: 20, increment: 2.5 };
const dumbbells: LoadSpec = { unit: "lb", kind: "fixed_set", values: [5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50] };

describe("convertLoad", () => {
  it("converts lb <-> kg and round-trips", () => {
    expect(convertLoad(100, "lb", "kg")).toBeCloseTo(45.359, 3);
    expect(convertLoad(100, "kg", "lb")).toBeCloseTo(220.462, 3);
    expect(convertLoad(convertLoad(137.5, "kg", "lb"), "lb", "kg")).toBeCloseTo(137.5, 9);
    expect(convertLoad(60, "kg", "kg")).toBe(60);
  });
});

describe("snapDown", () => {
  it("rounds down between stack steps", () => {
    expect(snapDown(87, stack, "lb")).toEqual({ load: 80, snapped: true, belowMin: false, aboveMax: false });
    expect(snapDown(90, stack, "lb").load).toBe(90);
    expect(snapDown(89.9999999, stack, "lb").load).toBe(90); // float noise is not a step down
  });
  it("returns the minimum and flags it when the target is below the lightest setting", () => {
    expect(snapDown(4, stack, "lb")).toEqual({ load: 10, snapped: true, belowMin: true, aboveMax: false });
  });
  it("caps at the maximum and flags it", () => {
    expect(snapDown(260, stack, "lb")).toEqual({ load: 200, snapped: true, belowMin: false, aboveMax: true });
  });
  it("does plate maths from the bar weight", () => {
    expect(snapDown(137, barbell, "lb").load).toBe(135);
    expect(snapDown(30, barbell, "lb")).toMatchObject({ load: 45, belowMin: true });
    expect(snapDown(61.3, kgBar, "kg").load).toBe(60);
    expect(snapDown(62.5, kgBar, "kg").load).toBe(62.5);
  });
  it("handles a bar whose weight is not a multiple of the plate step", () => {
    const bar: LoadSpec = { unit: "lb", kind: "plate_loaded", baseWeight: 33, increment: 5 };
    expect(snapDown(50, bar, "lb").load).toBe(48);
    expect(nextStepUp(48, bar)).toBe(53);
  });
  it("uses a default plate step when none is given", () => {
    expect(snapDown(52, { unit: "lb", kind: "plate_loaded", baseWeight: 45 }, "lb").load).toBe(50);
    expect(snapDown(23.7, { unit: "kg", kind: "plate_loaded", baseWeight: 20 }, "kg").load).toBe(22.5);
  });
  it("picks from explicit dumbbell values", () => {
    expect(snapDown(13.9, dumbbells, "lb").load).toBe(12);
    expect(snapDown(3, dumbbells, "lb")).toMatchObject({ load: 5, belowMin: true });
    expect(snapDown(70, dumbbells, "lb")).toMatchObject({ load: 50, aboveMax: true });
  });
  it("values override min/max/increment", () => {
    const spec: LoadSpec = { unit: "lb", kind: "stack", min: 10, increment: 10, values: [7.5, 12.5, 30] };
    expect(snapDown(29, spec, "lb").load).toBe(12.5);
  });
  it("falls back to generic rounding, not snapped, when equipment is unknown", () => {
    expect(snapDown(87, undefined, "lb")).toEqual({ load: 85, snapped: false, belowMin: false, aboveMax: false });
    expect(snapDown(43.9, undefined, "kg").load).toBe(42.5);
    expect(snapDown(13.7, undefined, "lb").load).toBe(13);
    expect(snapDown(87, { unit: "lb", kind: "stack" }, "lb").snapped).toBe(false);
  });
  it("has no float drift on 2.5 kg steps", () => {
    const s: LoadSpec = { unit: "kg", kind: "stack", min: 2.5, increment: 2.5, max: 100 };
    for (let k = 1; k <= 40; k++) expect(snapDown(k * 2.5, s, "kg").load).toBe(k * 2.5);
    const odd: LoadSpec = { unit: "kg", kind: "stack", min: 0.1, increment: 0.1, max: 5 };
    expect(snapDown(0.3, odd, "kg").load).toBe(0.3);
  });
});

describe("steps", () => {
  it("steps up and down a stack and stops at the ends", () => {
    expect(nextStepUp(80, stack)).toBe(90);
    expect(nextStepUp(85, stack)).toBe(90);
    expect(nextStepUp(200, stack)).toBeNull();
    expect(nextStepDown(80, stack)).toBe(70);
    expect(nextStepDown(85, stack)).toBe(80);
    expect(nextStepDown(10, stack)).toBeNull();
  });
  it("steps through dumbbell values", () => {
    expect(nextStepUp(15, dumbbells)).toBe(20);
    expect(nextStepDown(15, dumbbells)).toBe(12);
    expect(nextStepUp(50, dumbbells)).toBeNull();
  });
  it("returns null for unknown equipment", () => {
    expect(nextStepUp(50, undefined)).toBeNull();
    expect(nextStepDown(50, { unit: "lb", kind: "other" })).toBeNull();
  });
  it("knows the lightest setting", () => {
    expect(lightestSetting(stack)).toBe(10);
    expect(lightestSetting(barbell)).toBe(45);
    expect(lightestSetting(dumbbells)).toBe(5);
    expect(lightestSetting({ unit: "lb", kind: "bodyweight" })).toBeNull();
    expect(gridOf({ unit: "lb", kind: "bands" })).toBeNull();
  });
});

describe("formatLoad", () => {
  it("prints whole and fractional loads", () => {
    expect(formatLoad(85, "lb")).toBe("85 lb");
    expect(formatLoad(42.5, "kg")).toBe("42.5 kg");
    expect(formatLoad(1.25, "kg")).toBe("1.25 kg");
  });
});
