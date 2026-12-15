import { beforeEach, describe, expect, it, vi } from "vitest";
import { EQUIPMENT_TYPE_LIST } from "@/shared/equipment-types";
import { __resetMemoryStores } from "@/shared/storage";
import { gymBuilder, gymBuilderActions as actions } from "./index";
import { defaultLoadSpec, describeLoadSpec, loadValues, validateLoadSpec } from "./load-defaults";
import * as s from "./store";
import type { CatalogEntry } from "./types";

const entry: CatalogEntry = {
  id: "test-chain",
  name: "Test Chain",
  kind: "chain",
  region: "Testland",
  summary: "fixture",
  confidence: "medium",
  confidenceReason: "fixture",
  sources: [{ url: "https://example.com", title: "t", publisher: "p", retrievedOn: "2026-12-15" }],
  equipment: [
    { typeId: "dumbbells", evidence: "e", sourceIdx: [0], confidence: "high" },
    { typeId: "treadmill", count: 12, brand: "Acme", evidence: "e", sourceIdx: [0], confidence: "high" },
    { typeId: "not-a-real-type", evidence: "e", sourceIdx: [0], confidence: "low" },
  ],
  unmapped: [],
  caveats: [],
};

describe("pure reducers", () => {
  it("creates gyms, makes the newest active, and trims names", () => {
    const a = s.createGym(s.EMPTY_STATE, { name: "  Home  ", location: " " });
    expect(a.gym.name).toBe("Home");
    expect(a.gym.location).toBeUndefined();
    expect(a.state.activeGymId).toBe(a.gym.id);
    const b = s.createGym(a.state, { name: "Work" });
    expect(b.state.activeGymId).toBe(b.gym.id);
    expect(s.setActiveGym(b.state, a.gym.id).activeGymId).toBe(a.gym.id);
    expect(s.setActiveGym(b.state, "nope")).toBe(b.state);
    expect(() => s.createGym(s.EMPTY_STATE, { name: "  " })).toThrow(s.GymBuilderError);
  });

  it("never mutates its input", () => {
    const frozen = s.EMPTY_STATE;
    const a = s.createGym(frozen, { name: "A" });
    Object.freeze(a.state);
    Object.freeze(a.state.items);
    const b = s.addItems(a.state, a.gym.id, [{ typeId: "barbell", source: "manual" }]);
    Object.freeze(b.state.items);
    expect(() => s.setItemRemoved(b.state, b.items[0].id, true)).not.toThrow();
    expect(a.state.items).toHaveLength(0);
  });

  it("rejects unknown type ids, bad quantities, bad load specs and unknown gyms", () => {
    const { state, gym } = s.createGym(s.EMPTY_STATE, { name: "A" });
    expect(() => s.addItems(state, gym.id, [{ typeId: "hoverboard", source: "manual" }])).toThrow(/Unknown equipment type/);
    for (const id of ["constructor", "toString", "__proto__"])
      expect(() => s.addItems(state, gym.id, [{ typeId: id, source: "manual" }]), id).toThrow(/Unknown equipment type/);
    expect(() => s.addItems(state, gym.id, [{ typeId: "barbell", quantity: 0, source: "manual" }])).toThrow(/Quantity/);
    expect(() => s.addItems(state, gym.id, [{ typeId: "barbell", quantity: 1.5, source: "manual" }])).toThrow(/Quantity/);
    expect(() => s.addItems(state, gym.id, [{ typeId: "barbell", source: "photo", confidence: 1.2 }])).toThrow(/Confidence/);
    expect(() =>
      s.addItems(state, gym.id, [{ typeId: "dumbbells", source: "manual", loadSpec: { unit: "lb", kind: "fixed_set", min: 50, max: 10 } }]),
    ).toThrow(/Maximum/);
    expect(() => s.addItems(state, "ghost", [{ typeId: "barbell", source: "manual" }])).toThrow(/no longer exists/);
    // a failed batch adds nothing
    expect(state.items).toHaveLength(0);
  });

  it("adds, edits, removes/restores and deletes items", () => {
    const { state: s0, gym } = s.createGym(s.EMPTY_STATE, { name: "A" });
    const { state: s1, items } = s.addItems(s0, gym.id, [
      { typeId: "dumbbells", quantity: 2, label: " Rogue ", source: "manual", loadSpec: defaultLoadSpec("dumbbells") },
      { typeId: "leg-press-machine", source: "photo", confidence: 0.7 },
    ]);
    expect(items[0]).toMatchObject({ gymId: gym.id, typeId: "dumbbells", quantity: 2, label: "Rogue", removed: false, source: "manual" });
    expect(items[0].confidence).toBeUndefined();
    expect(items[1]).toMatchObject({ quantity: 1, source: "photo", confidence: 0.7 });

    const s2 = s.updateItem(s1, items[0].id, { quantity: 3, label: "", loadSpec: undefined, typeId: "kettlebells" });
    const edited = s2.items.find((i) => i.id === items[0].id)!;
    expect(edited).toMatchObject({ quantity: 3, typeId: "kettlebells" });
    expect(edited.label).toBeUndefined();
    expect(edited.loadSpec).toBeUndefined();
    expect(() => s.updateItem(s1, items[0].id, { typeId: "nope" })).toThrow();
    expect(s.updateItem(s1, "ghost", { quantity: 2 })).toBe(s1);

    const s3 = s.setItemRemoved(s2, items[1].id, true);
    expect(s3.items.find((i) => i.id === items[1].id)!.removed).toBe(true);
    expect(s.setItemRemoved(s3, items[1].id, true)).toBe(s3); // no-op keeps the reference
    expect(s.setItemRemoved(s3, items[1].id, false).items.find((i) => i.id === items[1].id)!.removed).toBe(false);

    const s4 = s.deleteItem(s3, items[0].id);
    expect(s4.items.map((i) => i.id)).toEqual([items[1].id]);
  });

  it("deleting a gym deletes its items and moves the active gym", () => {
    const a = s.createGym(s.EMPTY_STATE, { name: "A" });
    const b = s.createGym(a.state, { name: "B" });
    const withItems = s.addItems(s.addItems(b.state, a.gym.id, [{ typeId: "barbell", source: "manual" }]).state, b.gym.id, [
      { typeId: "treadmill", source: "manual", needsReview: true },
    ]);
    const after = s.deleteGym(withItems.state, b.gym.id);
    expect(after.gyms.map((g) => g.id)).toEqual([a.gym.id]);
    expect(after.activeGymId).toBe(a.gym.id);
    expect(after.items.map((i) => i.typeId)).toEqual(["barbell"]);
    expect(after.needsReview).toEqual({});
    expect(s.deleteGym(after, a.gym.id).activeGymId).toBeNull();
  });

  it("clones a catalog entry: source catalog, no invented counts, unknown ids dropped, all flagged", () => {
    const r = s.cloneCatalogEntry(s.EMPTY_STATE, entry, { location: "Springfield", loadSpecFor: (t) => defaultLoadSpec(t) });
    expect(r.gym).toMatchObject({ name: "Test Chain", location: "Springfield", catalogRef: "test-chain" });
    expect(r.state.activeGymId).toBe(r.gym.id);
    expect(r.items.map((i) => [i.typeId, i.quantity, i.source])).toEqual([
      ["dumbbells", 1, "catalog"],
      ["treadmill", 12, "catalog"],
    ]);
    expect(r.items[1].label).toBe("Acme");
    expect(r.items[0].loadSpec?.kind).toBe("fixed_set");
    expect(r.items[1].loadSpec).toBeUndefined();
    expect(Object.keys(r.state.needsReview).sort()).toEqual(r.items.map((i) => i.id).sort());
    // editing or confirming clears the flag
    expect(s.updateItem(r.state, r.items[0].id, { quantity: 4 }).needsReview[r.items[0].id]).toBeUndefined();
    expect(s.confirmItem(r.state, r.items[1].id).needsReview[r.items[1].id]).toBeUndefined();
  });

  it("normalizes partial persisted state", () => {
    expect(s.normalizeState(null)).toBe(s.EMPTY_STATE);
    expect(s.normalizeState({ gyms: [{ id: "g" }] })).toMatchObject({ items: [], needsReview: {}, activeGymId: null });
    const partial = { gyms: [] };
    expect(s.normalizeState(partial)).toBe(s.normalizeState(partial));
    const ok = s.createGym(s.EMPTY_STATE, { name: "A" }).state;
    expect(s.normalizeState(ok)).toBe(ok);
  });
});

describe("gymBuilder API (contract)", () => {
  beforeEach(() => __resetMemoryStores());

  it("is empty before anything is recorded", () => {
    expect(gymBuilder.listGyms()).toEqual([]);
    expect(gymBuilder.getActiveGymId()).toBeNull();
    expect(gymBuilder.getInventory("anything")).toEqual([]);
  });

  it("returns stable references until the store changes", () => {
    const gym = actions.createGym({ name: "A" });
    actions.addItem(gym.id, { typeId: "barbell", source: "manual" });
    expect(gymBuilder.getInventory(gym.id)).toBe(gymBuilder.getInventory(gym.id));
    expect(gymBuilder.listGyms()).toBe(gymBuilder.listGyms());
    expect(gymBuilder.getInventory("ghost")).toBe(gymBuilder.getInventory("ghost"));
    const before = gymBuilder.getInventory(gym.id);
    actions.addItem(gym.id, { typeId: "dumbbells", source: "manual" });
    expect(gymBuilder.getInventory(gym.id)).not.toBe(before);
    expect(before).toHaveLength(1);
  });

  it("getInventory includes removed rows and is scoped to the gym; setItemRemoved needs only the item id", () => {
    const a = actions.createGym({ name: "A" });
    const b = actions.createGym({ name: "B" });
    const item = actions.addItem(a.id, { typeId: "smith-machine", source: "manual" });
    actions.addItem(b.id, { typeId: "treadmill", source: "manual" });
    gymBuilder.setItemRemoved(item.id, true);
    expect(gymBuilder.getInventory(a.id)).toEqual([expect.objectContaining({ id: item.id, removed: true })]);
    expect(gymBuilder.getInventory(b.id).map((i) => i.typeId)).toEqual(["treadmill"]);
    gymBuilder.setItemRemoved(item.id, false);
    expect(gymBuilder.getInventory(a.id)[0].removed).toBe(false);
    expect(() => gymBuilder.setItemRemoved("ghost", true)).not.toThrow();
  });

  it("notifies subscribers and stops after unsubscribe", () => {
    const listener = vi.fn();
    const off = gymBuilder.subscribe(listener);
    const gym = actions.createGym({ name: "A" });
    expect(listener).toHaveBeenCalledTimes(1);
    off();
    actions.addItem(gym.id, { typeId: "barbell", source: "manual" });
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("tracks the active gym across create / switch / delete", () => {
    const a = actions.createGym({ name: "A" });
    const b = actions.createGym({ name: "B" });
    expect(gymBuilder.getActiveGymId()).toBe(b.id);
    actions.setActiveGym(a.id);
    expect(gymBuilder.getActiveGymId()).toBe(a.id);
    actions.deleteGym(a.id);
    expect(gymBuilder.getActiveGymId()).toBe(b.id);
  });

  it("a failed action leaves the store untouched", () => {
    const gym = actions.createGym({ name: "A" });
    expect(() => actions.addItem(gym.id, { typeId: "nope", source: "manual" })).toThrow();
    expect(gymBuilder.getInventory(gym.id)).toEqual([]);
  });

  it("clones from the catalog through the action", () => {
    const gym = actions.cloneCatalogEntry(entry, { unit: "kg" });
    const inv = gymBuilder.getInventory(gym.id);
    expect(inv.every((i) => i.source === "catalog")).toBe(true);
    expect(inv.find((i) => i.typeId === "dumbbells")!.loadSpec).toMatchObject({ unit: "kg", min: 2.5, max: 50 });
    expect(gymBuilder.listGyms()[0].catalogRef).toBe("test-chain");
  });
});

describe("load spec defaults", () => {
  it("gives every canonical type either a valid spec or none", () => {
    for (const t of EQUIPMENT_TYPE_LIST) {
      for (const unit of ["lb", "kg"] as const) {
        const spec = defaultLoadSpec(t.id, unit);
        if (!spec) continue;
        expect(spec.unit).toBe(unit);
        expect(validateLoadSpec(spec), `${t.id} ${unit}`).toEqual([]);
        expect(describeLoadSpec(spec).length).toBeGreaterThan(0);
      }
    }
    expect(defaultLoadSpec("made-up")).toBeUndefined();
  });

  it("uses the right kind per type", () => {
    expect(defaultLoadSpec("lat-pulldown-machine")).toMatchObject({ kind: "stack", min: 10, max: 200, increment: 10 });
    expect(defaultLoadSpec("barbell", "kg")).toMatchObject({ kind: "plate_loaded", baseWeight: 20, increment: 2.5 });
    expect(defaultLoadSpec("smith-machine")?.baseWeight).toBeUndefined();
    expect(defaultLoadSpec("weight-plates")).toMatchObject({ kind: "fixed_set", values: [2.5, 5, 10, 25, 35, 45] });
    expect(defaultLoadSpec("pull-up-bar")?.kind).toBe("bodyweight");
    expect(defaultLoadSpec("resistance-bands")?.kind).toBe("bands");
    expect(defaultLoadSpec("treadmill")).toBeUndefined();
    expect(defaultLoadSpec("flat-bench")).toBeUndefined();
  });

  it("expands and describes specs", () => {
    expect(loadValues({ unit: "lb", kind: "fixed_set", min: 5, max: 25, increment: 5 })).toEqual([5, 10, 15, 20, 25]);
    expect(loadValues({ unit: "kg", kind: "fixed_set", min: 2.5, max: 10, increment: 2.5 })).toEqual([2.5, 5, 7.5, 10]);
    expect(loadValues({ unit: "lb", kind: "fixed_set", values: [20, 10] })).toEqual([10, 20]);
    expect(loadValues({ unit: "lb", kind: "plate_loaded", baseWeight: 45 })).toEqual([]);
    expect(describeLoadSpec({ unit: "lb", kind: "stack", min: 10, max: 200, increment: 10 })).toBe("10–200 lb in 10 lb steps");
    expect(describeLoadSpec(undefined)).toBe("No weight settings");
    expect(describeLoadSpec({ unit: "lb", kind: "stack", max: 260 })).toBe("Weight stack up to 260 lb");
    expect(describeLoadSpec({ unit: "kg", kind: "stack", max: 90, increment: 2.5 })).toBe("Weight stack up to 90 kg in 2.5 kg steps");
    expect(describeLoadSpec({ unit: "lb", kind: "stack" })).toBe("Weight stack (range not set)");
    expect(validateLoadSpec({ unit: "lb", kind: "stack", min: 10, max: 5, increment: 0 })).toHaveLength(2);
  });
});

describe("catalog 'which kind?' prompts", () => {
  const withChoices: CatalogEntry = {
    ...entry,
    unmapped: [
      { name: "Cable machines", evidence: "e", sourceIdx: [0], choices: ["cable-crossover", "cable-single"] },
      { name: "Ab machines", evidence: "e", sourceIdx: [0] },
      { name: "Bad", evidence: "e", sourceIdx: [0], choices: ["not-a-type"] },
    ],
  };

  it("lists only rows with valid choices, until answered; never adds anything itself", () => {
    const r = s.cloneCatalogEntry(s.EMPTY_STATE, withChoices);
    expect(r.items.some((i) => i.typeId.startsWith("cable"))).toBe(false);
    expect(s.pendingCatalogPrompts(r.state, r.gym.id, withChoices)).toEqual([
      { name: "Cable machines", evidence: "e", choices: ["cable-crossover", "cable-single"] },
    ]);
    const answered = s.answerCatalogPrompt(r.state, r.gym.id, "Cable machines");
    expect(s.pendingCatalogPrompts(answered, r.gym.id, withChoices)).toEqual([]);
    expect(s.answerCatalogPrompt(answered, r.gym.id, "Cable machines")).toBe(answered);
    expect(s.pendingCatalogPrompts(r.state, r.gym.id, undefined)).toEqual([]);
    expect(s.deleteGym(answered, r.gym.id).answeredPrompts).toEqual({});
  });
});
