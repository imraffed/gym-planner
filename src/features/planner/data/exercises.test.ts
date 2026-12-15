import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPE_LIST, EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { FIXTURE_EXERCISES } from "@/shared/fixtures";
import { MOVEMENT_PATTERNS, MUSCLE_GROUPS } from "@/shared/types";
import { EXERCISES, EXERCISE_BY_ID } from "./exercises";

describe("exercise library", () => {
  it("ids are unique kebab-case", () => {
    expect(EXERCISE_BY_ID.size).toBe(EXERCISES.length);
    for (const e of EXERCISES) expect(e.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("keeps every shared fixture exercise, field for field", () => {
    for (const f of FIXTURE_EXERCISES) {
      const real = EXERCISE_BY_ID.get(f.id);
      expect(real, f.id).toBeDefined();
      expect({ ...real, citationIds: [] }, f.id).toEqual(f);
    }
  });
  it("only uses known equipment types, patterns and muscles", () => {
    for (const e of EXERCISES) {
      expect(MOVEMENT_PATTERNS, e.id).toContain(e.movementPattern);
      expect(e.primaryMuscles.length, e.id).toBeGreaterThan(0);
      for (const m of [...e.primaryMuscles, ...e.secondaryMuscles]) expect(MUSCLE_GROUPS, e.id).toContain(m);
      expect(e.equipmentOptions.length, e.id).toBeGreaterThan(0);
      for (const opt of e.equipmentOptions) for (const t of opt) expect(EQUIPMENT_TYPES[t], `${e.id}:${t}`).toBeDefined();
    }
  });
  it("every non-cardio equipment type is used by at least one exercise", () => {
    const used = new Set(EXERCISES.flatMap((e) => e.equipmentOptions.flat()));
    const unused = EQUIPMENT_TYPE_LIST.filter((t) => t.category !== "cardio" && !used.has(t.id)).map((t) => t.id);
    expect(unused).toEqual([]);
  });
  it("every muscle group is a primary muscle of some exercise, except forearms (no fetched study supports a forearm-primary claim)", () => {
    const prim = new Set(EXERCISES.flatMap((e) => e.primaryMuscles));
    expect(MUSCLE_GROUPS.filter((m) => !prim.has(m))).toEqual(["forearms"]);
  });
});
