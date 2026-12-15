import { describe, expect, it } from "vitest";
import type { EquipmentTypeId, TrainingGoal } from "@/shared/types";
import { GRAPH, planner } from "./index";
import { buildPlan } from "./generate";
import { LARGE_MUSCLES, MAX_SETS_PER_EXERCISE, MAX_SETS_PER_SESSION, PRESCRIPTIONS } from "./data/programming";
import { TEMPLATES } from "./data/templates";
import { BARBELL_GARAGE, BODYWEIGHT_ONLY, FULL_GYM, HOTEL_GYM, MACHINES_ONLY } from "./test-inventories";

const NOW = new Date(2026, 11, 15, 9, 0, 0); // Tuesday
const INVENTORIES: [string, Set<EquipmentTypeId>][] = [
  ["full commercial gym", FULL_GYM],
  ["hotel gym (dumbbells, bench, one cable)", HOTEL_GYM],
  ["barbell garage", BARBELL_GARAGE],
  ["machines only", MACHINES_ONLY],
  ["bodyweight only", BODYWEIGHT_ONLY],
];
const GOALS: TrainingGoal[] = ["strength", "hypertrophy", "endurance", "general"];
const gen = (templateId: string, goal: TrainingGoal, availableTypeIds: Set<EquipmentTypeId>) => buildPlan(GRAPH, { gymId: "g1", templateId, goal, availableTypeIds }, NOW);

describe("templates", () => {
  it("offers full-body 3, upper/lower 4 and push/pull/legs, each with a cited rationale", () => {
    const ids = planner.listTemplates().map((t) => t.id);
    expect(ids).toEqual(expect.arrayContaining(["full-body-3", "upper-lower-4", "ppl-6"]));
    for (const t of planner.listTemplates()) {
      expect(t.citationIds.length, t.id).toBeGreaterThan(0);
      expect(t.daysPerWeek).toBe(TEMPLATES.find((x) => x.id === t.id)!.sessions.length);
    }
  });
  it("slots only prefer exercises that exist and train the slot's target", () => {
    for (const t of TEMPLATES)
      for (const s of t.sessions)
        for (const slot of s.slots)
          for (const id of slot.prefer) {
            const e = GRAPH.byId.get(id);
            expect(e, `${t.id}/${s.name}/${slot.label}: ${id}`).toBeDefined();
            expect([...e!.primaryMuscles, ...e!.secondaryMuscles], `${slot.label}: ${id}`).toContain(slot.target);
          }
  });
});

describe.each(INVENTORIES)("generatePlan with %s", (_name, inv) => {
  for (const t of TEMPLATES)
    for (const goal of GOALS) {
      it(`${t.id} / ${goal}: valid, doable, deterministic`, () => {
        const a = gen(t.id, goal, inv);
        const b = gen(t.id, goal, inv);
        expect(a).toEqual(b);
        expect(a.plan.sessions).toHaveLength(t.daysPerWeek);
        expect(a.plan.citationIds.length).toBeGreaterThan(0);
        const itemIds = new Set<string>();
        for (const s of a.plan.sessions) {
          const exIds = s.items.map((i) => i.exerciseId);
          expect(new Set(exIds).size, `${s.name} repeats an exercise`).toBe(exIds.length);
          expect(s.items.reduce((n, i) => n + i.sets, 0)).toBeLessThanOrEqual(MAX_SETS_PER_SESSION);
          let seenIsolation = false;
          for (const it of s.items) {
            expect(itemIds.has(it.id)).toBe(false);
            itemIds.add(it.id);
            expect(planner.isDoable(it.exerciseId, inv), `${it.exerciseId} not doable`).toBe(true);
            expect(it.sets).toBeGreaterThanOrEqual(1);
            expect(it.sets).toBeLessThanOrEqual(MAX_SETS_PER_EXERCISE);
            expect(it.repRange.min).toBeLessThanOrEqual(it.repRange.max);
            expect(it.restSec).toBeGreaterThan(0);
            expect(a.report.items[it.id], it.id).toBeDefined();
            expect(a.report.items[it.id].citationIds.length, `${it.exerciseId} has no sources`).toBeGreaterThan(0);
            // multi-joint before single-joint (trunk work last)
            const e = GRAPH.byId.get(it.exerciseId)!;
            const core = a.report.items[it.id].slotLabel === "Abs";
            if (!e.compound || core) seenIsolation = true;
            else expect(seenIsolation, `${s.name}: compound ${e.id} after an isolation lift`).toBe(false);
          }
        }
        // every slot is either filled or reported as a gap; nothing silently dropped
        const slots = t.sessions.reduce((n, s) => n + s.slots.length, 0);
        expect(itemIds.size + a.report.gaps.length).toBe(slots);
      });
    }
});

describe("volume and goals", () => {
  it("full gym, hypertrophy: no gaps, large muscle groups reach the weekly target, nothing below the floor", () => {
    for (const id of ["full-body-3", "upper-lower-4", "ppl-6"]) {
      const { report } = gen(id, "hypertrophy", FULL_GYM);
      expect(report.gaps, id).toEqual([]);
      expect(report.volume.filter((v) => LARGE_MUSCLES.includes(v.muscle) && v.status !== "met").map((v) => `${v.muscle}:${v.sets}`), id).toEqual([]);
      expect(report.volume.filter((v) => v.status === "below_floor"), id).toEqual([]);
    }
    expect(gen("ppl-6", "hypertrophy", FULL_GYM).report.volume.every((v) => v.status === "met")).toBe(true);
  });
  it("full gym: every goal and template keeps every tracked muscle at or above the floor", () => {
    for (const t of TEMPLATES) for (const goal of GOALS) expect(gen(t.id, goal, FULL_GYM).report.volume.filter((v) => v.status === "below_floor"), `${t.id}/${goal}`).toEqual([]);
  });
  it("hotel gym: no gaps and nothing below the floor", () => {
    for (const t of TEMPLATES) {
      const { report } = gen(t.id, "hypertrophy", HOTEL_GYM);
      expect(report.gaps, t.id).toEqual([]);
      expect(report.volume.filter((v) => v.status === "below_floor"), t.id).toEqual([]);
    }
  });
  it("bodyweight only: still a usable plan, and it says honestly what it cannot train", () => {
    const { plan, report } = gen("full-body-3", "general", BODYWEIGHT_ONLY);
    for (const s of plan.sessions) expect(s.items.length, s.name).toBeGreaterThanOrEqual(4);
    expect(report.gaps.some((g) => g.target === "lats")).toBe(true);
    expect(report.volume.find((v) => v.muscle === "lats")!.status).toBe("below_floor");
    expect(report.notes.join(" ")).toMatch(/lats/);
    for (const m of ["chest", "quads", "glutes", "triceps", "abs"] as const) expect(report.volume.find((v) => v.muscle === m)!.status, m).not.toBe("below_floor");
  });
  it("sets, reps, rest and RIR follow the goal", () => {
    const first = (goal: TrainingGoal) => gen("upper-lower-4", goal, FULL_GYM).plan.sessions[0].items[0];
    expect(first("strength").repRange).toEqual(PRESCRIPTIONS.strength.main.repRange);
    expect(first("strength").restSec).toBeGreaterThan(first("hypertrophy").restSec);
    expect(first("hypertrophy").restSec).toBeGreaterThan(first("endurance").restSec);
    expect(first("endurance").repRange.min).toBeGreaterThan(first("hypertrophy").repRange.max);
    expect(first("strength").rir).toBeDefined();
    expect(gen("upper-lower-4", "strength", FULL_GYM).plan.sessions[0].style).toBe("strength");
    expect(gen("upper-lower-4", "endurance", FULL_GYM).plan.sessions[0].style).toBe("circuit");
  });
  it("honours a default rep range", () => {
    const { plan } = buildPlan(GRAPH, { gymId: "g1", templateId: "full-body-3", goal: "hypertrophy", availableTypeIds: FULL_GYM, defaultRepRange: { min: 5, max: 8 } }, NOW);
    expect(plan.sessions[0].items[0].repRange).toEqual({ min: 5, max: 8 });
  });
  it("puts sessions on this week's days and prefers the popular lift when the gym has it", () => {
    const { plan } = gen("full-body-3", "hypertrophy", FULL_GYM);
    expect(plan.sessions.map((s) => s.dayKey)).toEqual(["2026-12-14", "2026-12-16", "2026-12-18"]);
    expect(plan.sessions[0].items[0].exerciseId).toBe("barbell-back-squat");
    expect(gen("full-body-3", "hypertrophy", HOTEL_GYM).plan.sessions[0].items[0].exerciseId).toBe("goblet-squat");
  });
  it("public API generatePlan matches buildPlan apart from the timestamp", () => {
    const p = planner.generatePlan({ gymId: "g1", templateId: "ppl-6", goal: "hypertrophy", availableTypeIds: FULL_GYM });
    expect(p.sessions.map((s) => s.items.map((i) => [i.exerciseId, i.sets]))).toEqual(gen("ppl-6", "hypertrophy", FULL_GYM).plan.sessions.map((s) => s.items.map((i) => [i.exerciseId, i.sets])));
    expect(() => planner.generatePlan({ gymId: "g1", templateId: "nope", goal: "general", availableTypeIds: FULL_GYM })).toThrow();
  });
});
