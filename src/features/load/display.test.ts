import { describe, expect, it } from "vitest";
import type { LoadSpec } from "@/shared/types";
import { loadHintHeadline, parseWeight, repRangeLabel, repsPlaceholder, repTargetKind, weightField } from "./display";
import { recommendLoadAt } from "./recommend";

const bw: LoadSpec = { unit: "lb", kind: "bodyweight" };
const bands: LoadSpec = { unit: "lb", kind: "bands" };
const stack: LoadSpec = { unit: "lb", kind: "stack", min: 10, max: 200, increment: 10 };
const db: LoadSpec = { unit: "lb", kind: "fixed_set", values: [10, 15, 20] };

describe("repRangeLabel / repsPlaceholder", () => {
  it("formats a range and a single value", () => {
    expect(repRangeLabel({ min: 6, max: 10 })).toBe("6–10");
    expect(repRangeLabel({ min: 8, max: 8 })).toBe("8");
  });
  it("prefers the prescribed range over the goals range", () => {
    expect(repsPlaceholder({ min: 6, max: 10 }, { min: 6, max: 12 })).toBe("6–10");
    expect(repsPlaceholder(undefined, { min: 6, max: 12 })).toBe("6–12");
  });
});

describe("repTargetKind", () => {
  it("follows the equipment spec", () => {
    expect(repTargetKind(bw, [])).toBe("bodyweight");
    expect(repTargetKind(bands, [])).toBe("bands");
    expect(repTargetKind(stack, [{ load: 0 }])).toBeNull();
  });
  it("treats an all-zero history with no spec as bodyweight", () => {
    expect(repTargetKind(undefined, [{ load: 0 }, { load: 0 }])).toBe("bodyweight");
    expect(repTargetKind(undefined, [{ load: 0 }, { load: 25 }])).toBeNull();
    expect(repTargetKind(undefined, [])).toBeNull();
  });
});

describe("loadHintHeadline", () => {
  const none = { load: null, unit: "lb" as const };
  it("shows a rep target for bodyweight and bands, never the ramp-up line", () => {
    expect(loadHintHeadline(none, { min: 12, max: 25 }, bw, "bodyweight")).toBe("Bodyweight: aim for 12–25 reps");
    expect(loadHintHeadline(none, { min: 10, max: 15 }, bands, "bands")).toBe("Bands: aim for 10–15 reps");
    expect(loadHintHeadline(none, { min: 8, max: 8 }, undefined, "bodyweight")).toBe("Bodyweight: aim for 8 reps");
  });
  it("shows the ramp-up line only for weighted exercises with no number", () => {
    expect(loadHintHeadline(none, { min: 8, max: 12 }, stack, null)).toBe("Find your weight with a short ramp-up");
  });
  it("shows the weight, per dumbbell for fixed sets", () => {
    expect(loadHintHeadline({ load: 85, unit: "lb" }, { min: 8, max: 12 }, stack, null)).toBe("Use about 85 lb");
    expect(loadHintHeadline({ load: 20, unit: "lb" }, { min: 8, max: 12 }, db, null)).toBe("Use about 20 lb each");
    expect(loadHintHeadline({ load: 42.5, unit: "kg" }, { min: 8, max: 12 }, undefined, null)).toBe("Use about 42.5 kg");
  });
  it("agrees with what recommendLoadAt returns for the same inputs", () => {
    const args = { exerciseId: "push-up", repRange: { min: 12, max: 25 }, rir: 2, history: [], now: new Date("2026-12-15T12:00:00Z") };
    const rec = recommendLoadAt({ ...args, loadSpec: bw });
    expect(rec.load).toBeNull();
    expect(loadHintHeadline(rec, args.repRange, bw, repTargetKind(bw, []))).toBe("Bodyweight: aim for 12–25 reps");
  });
});

describe("weightField", () => {
  it("is optional and defaults to 0 for bodyweight", () => {
    expect(weightField(bw, undefined, undefined)).toEqual({ label: "Added weight (optional)", optional: true, initial: "0" });
    expect(weightField(bw, undefined, 25).initial).toBe("25"); // last weighted set
    expect(weightField(bw, 10, 25).initial).toBe("10"); // explicit default wins
  });
  it("is a required weight otherwise, prefilled from the default then the last set", () => {
    expect(weightField(stack, 85, 70)).toEqual({ label: "Weight", optional: false, initial: "85" });
    expect(weightField(stack, undefined, 70).initial).toBe("70");
    expect(weightField(undefined, undefined, undefined).initial).toBe("");
    expect(weightField(bands, undefined, undefined).label).toBe("Weight");
  });
});

describe("parseWeight", () => {
  it("treats an empty optional field as 0 and an empty required field as missing", () => {
    expect(parseWeight("", true)).toBe(0);
    expect(parseWeight("  ", false)).toBeNull();
  });
  it("parses decimals with a comma and rejects junk and negatives", () => {
    expect(parseWeight("42,5", false)).toBe(42.5);
    expect(parseWeight("0", false)).toBe(0);
    expect(parseWeight("-5", true)).toBeNull();
    expect(parseWeight("abc", false)).toBeNull();
  });
});
