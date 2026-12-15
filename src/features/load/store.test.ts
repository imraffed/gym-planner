import { beforeEach, describe, expect, it } from "vitest";
import { __resetMemoryStores } from "@/shared/storage";
import { load } from "./index";
import { GOAL_DEFAULTS } from "./rules";
import { cleanGoals, goalsWithGoal, removeSetLog, targetFor } from "./store";

beforeEach(() => __resetMemoryStores());

describe("goals", () => {
  it("starts with the hypertrophy default", () => {
    expect(load.getGoals()).toEqual({ goal: "hypertrophy", repRange: GOAL_DEFAULTS.hypertrophy.repRange, rir: GOAL_DEFAULTS.hypertrophy.rir, unit: "lb", perExercise: {} });
  });
  it("has a default rep range and RIR for every goal", () => {
    for (const g of ["strength", "hypertrophy", "endurance", "general"] as const) {
      const d = GOAL_DEFAULTS[g];
      expect(d.repRange.min).toBeLessThanOrEqual(d.repRange.max);
      expect(d.rir).toBeGreaterThanOrEqual(0);
      expect(d.citationIds.length).toBeGreaterThan(0);
    }
  });
  it("round-trips and notifies subscribers", () => {
    let calls = 0;
    const off = load.subscribe(() => calls++);
    load.setGoals({ goal: "strength", repRange: { min: 4, max: 6 }, rir: 3, unit: "kg", perExercise: { "leg-press": { repRange: { min: 10, max: 15 } } } });
    expect(load.getGoals()).toMatchObject({ goal: "strength", repRange: { min: 4, max: 6 }, rir: 3, unit: "kg" });
    expect(calls).toBe(1);
    off();
    load.setGoals(load.getGoals());
    expect(calls).toBe(1);
  });
  it("switching goal resets the global range but keeps per-exercise overrides", () => {
    const g = goalsWithGoal({ ...load.getGoals(), perExercise: { "leg-press": { rir: 0 } } }, "endurance");
    expect(g.repRange).toEqual(GOAL_DEFAULTS.endurance.repRange);
    expect(g.perExercise["leg-press"]).toEqual({ rir: 0 });
  });
  it("resolves per-exercise overrides, falling back field by field", () => {
    const g = cleanGoals({ goal: "general", repRange: { min: 8, max: 12 }, rir: 2, unit: "lb", perExercise: { a: { repRange: { min: 3, max: 5 } }, b: { rir: 0 } } });
    expect(targetFor(g, "a")).toEqual({ repRange: { min: 3, max: 5 }, rir: 2, overridden: true });
    expect(targetFor(g, "b")).toEqual({ repRange: { min: 8, max: 12 }, rir: 0, overridden: true });
    expect(targetFor(g, "c")).toEqual({ repRange: { min: 8, max: 12 }, rir: 2, overridden: false });
  });
  it("repairs malformed goals", () => {
    const g = cleanGoals({ goal: "bulk" as never, repRange: { min: 30, max: -2 }, rir: 99, unit: "stone" as never, perExercise: { x: {}, y: { repRange: { min: 5.4, max: 3 } } } });
    expect(g.goal).toBe("hypertrophy");
    expect(g.repRange).toEqual({ min: 1, max: 30 });
    expect(g.rir).toBe(6);
    expect(g.unit).toBe("lb");
    expect(g.perExercise).toEqual({ y: { repRange: { min: 3, max: 5 } } });
    expect(cleanGoals(null).goal).toBe("hypertrophy");
  });
});

describe("set logs", () => {
  const base = { exerciseId: "leg-press", performedAt: "2026-12-15T10:00:00.000Z", load: 200, unit: "lb" as const, reps: 10, rir: 2 };
  it("logs with an id, lists oldest first and filters by exercise", () => {
    const b = load.logSet({ ...base, performedAt: "2026-12-15T11:00:00.000Z" });
    const a = load.logSet(base);
    load.logSet({ ...base, exerciseId: "push-up", load: 0 });
    expect(a.id).not.toBe(b.id);
    expect(load.listSetLogs("leg-press").map((l) => l.id)).toEqual([a.id, b.id]);
    expect(load.listSetLogs()).toHaveLength(3);
    expect(load.listSetLogs("nope")).toEqual([]);
  });
  it("keeps the unit the set was logged in and omits a missing RIR", () => {
    const l = load.logSet({ exerciseId: "leg-press", performedAt: base.performedAt, load: 90, unit: "kg", reps: 8 });
    expect(l.unit).toBe("kg");
    expect("rir" in l).toBe(false);
  });
  it("rejects nonsense", () => {
    expect(() => load.logSet({ ...base, reps: 0 })).toThrow();
    expect(() => load.logSet({ ...base, load: -5 })).toThrow();
    expect(() => load.logSet({ ...base, load: NaN })).toThrow();
    expect(() => load.logSet({ ...base, performedAt: "yesterday" })).toThrow();
    expect(() => load.logSet({ ...base, unit: "st" as never })).toThrow();
    expect(load.listSetLogs()).toEqual([]);
  });
  it("removes a set and notifies", () => {
    const a = load.logSet(base);
    let calls = 0;
    load.subscribe(() => calls++);
    removeSetLog(a.id);
    expect(load.listSetLogs()).toEqual([]);
    expect(calls).toBe(1);
  });
  it("feeds recommendLoad end to end", () => {
    const now = Date.now();
    load.logSet({ ...base, performedAt: new Date(now - 86_400_000).toISOString(), reps: 9 });
    const r = load.recommendLoad({ exerciseId: "leg-press", repRange: { min: 8, max: 12 }, rir: 2, history: load.listSetLogs("leg-press") });
    expect(r.load).toBe(200);
    expect(r.basis).toBe("history");
  });
});
