import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPE_LIST } from "@/shared/equipment-types";
import type { AvailabilityMark, EquipmentItem, EquipmentTypeId, SessionItem } from "@/shared/types";
import { TEMPLATES } from "./data/templates";
import { buildPlan } from "./generate";
import { GRAPH, planner } from "./index";
import { effectivePrescription, tickDone, viewSession } from "./session-view";
import { mapItem, swapItem } from "./store";
import { FULL_GYM } from "./test-inventories";

const NOW = new Date(2026, 11, 15, 18, 0, 0);
const GYM = "g1";
// One inventory row per equipment type: a test fixture, not a real gym.
const INVENTORY: EquipmentItem[] = EQUIPMENT_TYPE_LIST.map((t) => ({ id: `item-${t.id}`, gymId: GYM, typeId: t.id, quantity: 1, removed: false, source: "manual", addedAt: NOW.toISOString() }));
const mark = (typeId: EquipmentTypeId, kind: AvailabilityMark["kind"], minutes: number): AvailabilityMark => ({
  id: `m-${typeId}`,
  gymId: GYM,
  equipmentItemId: `item-${typeId}`,
  kind,
  units: 1,
  createdAt: NOW.toISOString(),
  expiresAt: new Date(NOW.getTime() + minutes * 60_000).toISOString(),
});
const plan = (templateId: string, goal: "hypertrophy" | "endurance" = "hypertrophy") => buildPlan(GRAPH, { gymId: GYM, templateId, goal, availableTypeIds: FULL_GYM }, NOW).plan;

describe("viewSession: the shown session is derived, the stored one never changes", () => {
  const stored = plan("ppl-6").sessions[2]; // Legs A
  const legPressLike = stored.items.find((i) => i.exerciseId === "seated-leg-curl")!;

  it("no marks: shown === stored content, no changes", () => {
    const v = viewSession({ session: stored, inventory: INVENTORY, marks: [], at: NOW });
    expect(v.changes).toEqual([]);
    expect(v.session.items).toEqual(stored.items);
  });
  it("machine taken for the rest of today -> substituted; clearing the mark -> original exercise and order restored", () => {
    const snapshot = JSON.stringify(stored);
    const marked = viewSession({ session: stored, inventory: INVENTORY, marks: [mark("seated-leg-curl-machine", "day", 300)], at: NOW });
    const change = marked.changes.find((c) => c.itemId === legPressLike.id)!;
    expect(change.action).toBe("substituted");
    const shown = marked.session.items.find((i) => i.id === legPressLike.id)!;
    expect(shown.exerciseId).not.toBe("seated-leg-curl");
    expect(shown.substitutedFrom).toBe("seated-leg-curl");
    expect(planner.isDoable(shown.exerciseId, new Set([...FULL_GYM].filter((t) => t !== "seated-leg-curl-machine")))).toBe(true);
    expect(JSON.stringify(stored)).toBe(snapshot); // stored session untouched

    const cleared = viewSession({ session: stored, inventory: INVENTORY, marks: [], at: NOW });
    expect(cleared.changes).toEqual([]);
    expect(cleared.session.items).toEqual(stored.items);
  });
  it("machine taken for a few minutes -> moved later; once the mark has expired -> original order restored", () => {
    const first = stored.items[0];
    const type = GRAPH.byId.get(first.exerciseId)!.equipmentOptions[0].find((t) => t === "squat-rack")!;
    const marks = [mark(type, "until", 10)];
    const during = viewSession({ session: stored, inventory: INVENTORY, marks, at: NOW });
    expect(during.changes.length).toBeGreaterThan(0);
    expect(during.session.items.map((i) => i.id)).not.toEqual(stored.items.map((i) => i.id));
    const after = viewSession({ session: stored, inventory: INVENTORY, marks, at: new Date(NOW.getTime() + 11 * 60_000) });
    expect(after.changes).toEqual([]);
    expect(after.session.items).toEqual(stored.items);
  });
  it("the user's own swaps and ticks survive marks coming and going", () => {
    let p = plan("ppl-6");
    const s = p.sessions[2];
    p = mapItem(p, s.id, s.items[0].id, (i) => swapItem(i, "hack-squat", "manual"));
    p = mapItem(p, s.id, s.items[1].id, (i) => tickDone(i, i, true));
    const base = p.sessions[2];
    const marked = viewSession({ session: base, inventory: INVENTORY, marks: [mark("seated-leg-curl-machine", "day", 300)], at: NOW });
    expect(marked.session.items.find((i) => i.id === s.items[0].id)).toMatchObject({ exerciseId: "hack-squat", substitutionSource: "manual" });
    expect(marked.session.items.find((i) => i.id === s.items[1].id)!.done).toBe(true);
    expect(viewSession({ session: base, inventory: INVENTORY, marks: [], at: NOW }).session.items).toEqual(base.items);
  });
  it("ticking a stand-in done keeps the stand-in after the mark clears", () => {
    const marked = viewSession({ session: stored, inventory: INVENTORY, marks: [mark("seated-leg-curl-machine", "day", 300)], at: NOW });
    const shown = marked.session.items.find((i) => i.id === legPressLike.id)!;
    const baked = tickDone(legPressLike, shown, true);
    expect(baked).toMatchObject({ exerciseId: shown.exerciseId, substitutedFrom: "seated-leg-curl", done: true });
    expect(baked.deferred).toBeUndefined();
    expect(tickDone(baked, baked, false).done).toBe(false);
  });
  it("empty inventory (no gym yet): returns the stored session as is", () => {
    expect(viewSession({ session: stored, inventory: [], marks: [], at: NOW })).toEqual({ session: stored, changes: [] });
  });
});

describe("every planned exercise has a way out (real graph, every template, every goal style)", () => {
  it("removing any one equipment type an exercise needs still leaves an alternative that is not already in the session", () => {
    const stuck: string[] = [];
    for (const t of TEMPLATES)
      for (const goal of ["hypertrophy", "endurance"] as const)
        for (const s of plan(t.id, goal).sessions)
          for (const item of s.items) {
            const ex = GRAPH.byId.get(item.exerciseId)!;
            const exclude = s.items.map((i) => i.exerciseId);
            for (const type of new Set(ex.equipmentOptions.flat())) {
              const available = new Set([...FULL_GYM].filter((x) => x !== type));
              if (planner.isDoable(ex.id, available)) continue; // another option of the same exercise still works
              if (planner.getAlternatives(ex.id, { availableTypeIds: available, exclude }).length === 0) stuck.push(`${t.id}/${s.name}: ${ex.id} without ${type}`);
            }
          }
    expect(stuck).toEqual([]);
  });
  it("through availability: with the type marked for the day, no planned item comes back 'unresolved'", () => {
    const unresolved: string[] = [];
    for (const t of TEMPLATES)
      for (const s of plan(t.id).sessions)
        for (const item of s.items) {
          const ex = GRAPH.byId.get(item.exerciseId)!;
          for (const type of new Set(ex.equipmentOptions.flat())) {
            const v = viewSession({ session: s, inventory: INVENTORY, marks: [mark(type, "day", 300)], at: NOW });
            for (const c of v.changes) if (c.action === "unresolved") unresolved.push(`${t.id}/${s.name}: ${c.from} without ${type}`);
          }
        }
    expect([...new Set(unresolved)]).toEqual([]);
  });
  it("leg press marked for the rest of today is substituted with a researched, doable alternative", () => {
    const s = plan("upper-lower-4").sessions[3]; // Lower B has leg press
    const lp = s.items.find((i) => i.exerciseId === "leg-press")!;
    const v = viewSession({ session: s, inventory: INVENTORY, marks: [mark("leg-press-machine", "day", 300)], at: NOW });
    const shown = v.session.items.find((i) => i.id === lp.id)!;
    expect(shown.substitutedFrom).toBe("leg-press");
    expect(planner.rateSubstitution("leg-press", shown.exerciseId).quality).toBe("good");
  });
});

describe("effectivePrescription", () => {
  const loaded: SessionItem = { id: "a", exerciseId: "leg-press", sets: 3, repRange: { min: 6, max: 10 }, restSec: 150, rir: 2 };
  it("loaded lifts keep the planned reps", () => {
    expect(effectivePrescription(loaded, "hypertrophy")).toMatchObject({ range: { min: 6, max: 10 }, unit: "reps", rir: 2, loadClass: "loaded" });
  });
  it("an unloaded stand-in for a loaded lift gets the unloaded range near failure, not the heavy-lift reps", () => {
    const sub: SessionItem = { ...loaded, exerciseId: "bodyweight-reverse-lunge", substitutedFrom: "leg-press", substitutionSource: "auto" };
    expect(effectivePrescription(sub, "hypertrophy")).toMatchObject({ range: { min: 12, max: 25 }, unit: "reps", rir: 1, loadClass: "no_load" });
    expect(effectivePrescription({ ...sub, exerciseId: "nordic-hamstring-curl" }, "hypertrophy")).toMatchObject({ range: { min: 3, max: 8 }, loadClass: "hard_bodyweight" });
  });
  it("a loaded stand-in for an unloaded original gets the goal's accessory range", () => {
    const sub: SessionItem = { ...loaded, repRange: { min: 12, max: 25 }, rir: 1, exerciseId: "goblet-squat", substitutedFrom: "bodyweight-squat", substitutionSource: "manual" };
    expect(effectivePrescription(sub, "hypertrophy")).toMatchObject({ range: { min: 8, max: 12 }, unit: "reps", rir: 2 });
  });
  it("timed exercises show seconds, and swapping away from one goes back to reps", () => {
    expect(effectivePrescription({ ...loaded, exerciseId: "plank", substitutedFrom: "leg-press" }, "hypertrophy")).toMatchObject({ range: { min: 20, max: 40 }, unit: "seconds" });
    const timed: SessionItem = { ...loaded, exerciseId: "plank", unit: "seconds", repRange: { min: 30, max: 45 } };
    expect(effectivePrescription(timed, "hypertrophy")).toMatchObject({ range: { min: 30, max: 45 }, unit: "seconds" });
    expect(effectivePrescription({ ...timed, exerciseId: "cable-crunch", substitutedFrom: "plank" }, "hypertrophy")).toMatchObject({ range: { min: 8, max: 12 }, unit: "reps" });
  });
  it("the generator prescribes the same way: no heavy-lift rep ranges on unloaded exercises", () => {
    const { plan: p } = buildPlan(GRAPH, { gymId: GYM, templateId: "full-body-3", goal: "strength", availableTypeIds: new Set() }, NOW);
    for (const s of p.sessions)
      for (const i of s.items) {
        const e = effectivePrescription(i, "strength");
        expect(i.repRange, i.exerciseId).toEqual(e.range);
        expect(["no_load", "hard_bodyweight"], i.exerciseId).toContain(e.loadClass);
        expect(i.rir).toBe(1);
      }
  });
});
