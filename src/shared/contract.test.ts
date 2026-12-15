import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPE_LIST, EQUIPMENT_TYPES } from "./equipment-types";
import { FIXTURE_EXERCISES } from "./fixtures";
import { ALL_CITATIONS, findCitationConflicts } from "./citations";
import { createStore } from "./storage";

describe("shared contract", () => {
  it("equipment type ids are unique kebab-case", () => {
    expect(Object.keys(EQUIPMENT_TYPES).length).toBe(EQUIPMENT_TYPE_LIST.length);
    for (const e of EQUIPMENT_TYPE_LIST) expect(e.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("fixture exercises reference known equipment types", () => {
    for (const ex of FIXTURE_EXERCISES)
      for (const opt of ex.equipmentOptions) for (const id of opt) expect(EQUIPMENT_TYPES[id], `${ex.id}:${id}`).toBeDefined();
  });
  it("citations: no conflicting ids, verified ones have a DOI or PMID and a date", () => {
    expect(findCitationConflicts()).toEqual([]);
    for (const c of ALL_CITATIONS) {
      expect(c.supports.length, c.id).toBeGreaterThan(10);
      if (c.verified) {
        expect(c.doi || c.pmid, c.id).toBeTruthy();
        expect(c.verifiedOn, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
  it("store round-trips and notifies", () => {
    const s = createStore("planner", "contract-test", { n: 0 });
    let calls = 0;
    s.subscribe(() => calls++);
    s.set((p) => ({ n: p.n + 1 }));
    expect(s.get()).toEqual({ n: 1 });
    expect(calls).toBe(1);
  });
});
