/**
 * Brand/model logic, tested with FIXTURE models (made-up brands and numbers, clearly not
 * catalog data) so these tests do not depend on what the research found.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { planner as realPlanner } from "@/features/planner";
import { __resetMemoryStores } from "@/shared/storage";
import type { Exercise } from "@/shared/types";
import { gymBuilder, gymBuilderActions as actions } from "./index";
import { defaultLoadSpec } from "./load-defaults";
import { expandModel, itemSpecProvenance, modelLoadSpec, modelTypeIds, queryNamesBrandOrModel, searchModels, summarizeUnlocks } from "./model-core";
import { modelsForType } from "./models";
import type { EquipmentModel } from "./models/types";
import * as s from "./store";

const src = [{ url: "https://example.com/x", title: "Fixture", publisher: "Fixture Co", retrievedOn: "2026-12-15" }];
const base = { market: "home" as const, unmappedFeatures: [], notes: [], sources: src, confidence: "high" as const, confidenceReason: "fixture" };

const RACK: EquipmentModel = {
  ...base,
  id: "acme-x1-power-rack",
  brand: "Acme Fitness",
  model: "X-1 Series Power Rack",
  aliases: ["x1", "x-1 rack"],
  typeId: "squat-rack",
  ratedCapacity: { value: 1000, unit: "lb", evidence: "Rated to 1,000 lb" },
  builtIn: [{ typeId: "pull-up-bar", name: "Multi-grip pull-up bar", evidence: "e", sourceIdx: [0] }],
  attachments: [
    { typeId: "dip-station", name: "Dip bars", evidence: "e", sourceIdx: [0] },
    { typeId: "lat-pulldown-machine", name: "Lat tower", evidence: "e", sourceIdx: [0], loadSpec: { unit: "lb", kind: "plate_loaded" } },
    { typeId: "t-bar-row", name: "Landmine", evidence: "e", sourceIdx: [0] },
  ],
};
const CURL: EquipmentModel = {
  ...base,
  id: "globex-pro-seated-leg-curl",
  brand: "Globex",
  model: "Pro Series Seated Leg Curl",
  aliases: ["pro leg curl"],
  market: "commercial",
  typeId: "seated-leg-curl-machine",
  loadSpec: { unit: "lb", kind: "stack", max: 255, increment: 15 },
  loadSpecEvidence: "255 lb stack in 15 lb plates",
  builtIn: [],
  attachments: [],
};
const CURL_NO_SPEC: EquipmentModel = { ...CURL, id: "initech-leg-curl", brand: "Initech", model: "Leg Curl", aliases: [], loadSpec: undefined, loadSpecEvidence: undefined };
const MODELS = [RACK, CURL, CURL_NO_SPEC];

describe("expandModel", () => {
  it("adds the main item with brand/model/modelRef and built-ins as children", () => {
    const e = expandModel(RACK);
    expect(e.parent).toEqual({ typeId: "squat-rack", quantity: 1, brand: "Acme Fitness", model: "X-1 Series Power Rack", modelRef: RACK.id, source: "manual" });
    expect(e.children).toEqual([
      { typeId: "pull-up-bar", quantity: 1, label: "Multi-grip pull-up bar", brand: "Acme Fitness", model: "X-1 Series Power Rack", modelRef: RACK.id, source: "manual" },
    ]);
  });

  it("adds only the chosen attachments, in catalog order, ignoring bad indexes and duplicates", () => {
    const e = expandModel(RACK, { attachmentIdx: [2, 0, 0, 9, -1, 1.5], quantity: 2, label: " by the door " });
    expect(e.parent).toMatchObject({ quantity: 2, label: " by the door " });
    expect(e.children.map((c) => [c.typeId, c.quantity])).toEqual([
      ["pull-up-bar", 2],
      ["dip-station", 2],
      ["t-bar-row", 2],
    ]);
  });

  it("a part gets a spec only when the catalog has one for it, never the type's typical default", () => {
    const e = expandModel(RACK, { attachmentIdx: [0, 1] });
    const lat = e.children.find((c) => c.typeId === "lat-pulldown-machine")!;
    expect(lat.loadSpec).toEqual({ unit: "lb", kind: "plate_loaded" });
    expect(defaultLoadSpec("lat-pulldown-machine")?.kind).toBe("stack"); // what it must NOT silently become
    expect(e.children.find((c) => c.typeId === "pull-up-bar")!.loadSpec).toBeUndefined();
    expect(e.children.find((c) => c.typeId === "dip-station")!.loadSpec).toBeUndefined();
  });

  it("uses the manufacturer's spec, else the typical default, and honours an edited or cleared spec", () => {
    expect(modelLoadSpec(CURL)).toEqual({ spec: CURL.loadSpec, from: "manufacturer" });
    expect(modelLoadSpec(CURL_NO_SPEC, "kg")).toEqual({ spec: defaultLoadSpec("seated-leg-curl-machine", "kg"), from: "typical" });
    expect(modelLoadSpec(RACK)).toEqual({ spec: undefined, from: "none" });
    expect(expandModel(CURL).parent.loadSpec).toEqual(CURL.loadSpec);
    expect(expandModel(CURL, { loadSpec: { unit: "lb", kind: "stack", max: 300 } }).parent.loadSpec).toEqual({ unit: "lb", kind: "stack", max: 300 });
    expect("loadSpec" in expandModel(CURL, { loadSpec: null }).parent).toBe(false);
    expect("loadSpec" in expandModel(RACK).parent).toBe(false); // a rack's rated capacity is not a load setting
  });

  it("merges two built-ins of the same type into one part", () => {
    const twoBars: EquipmentModel = { ...RACK, builtIn: [...RACK.builtIn, { typeId: "pull-up-bar", name: "Fat bar", evidence: "e2", sourceIdx: [0] }] };
    const kids = expandModel(twoBars).children;
    expect(kids.map((c) => [c.typeId, c.label])).toEqual([["pull-up-bar", "Multi-grip pull-up bar + Fat bar"]]);
  });

  it("lists every type a model adds", () => {
    expect(modelTypeIds(RACK)).toEqual(["squat-rack", "pull-up-bar"]);
    expect(modelTypeIds(RACK, [0, 2])).toEqual(["squat-rack", "pull-up-bar", "dip-station", "t-bar-row"]);
  });
});

describe("spec provenance", () => {
  const item = (loadSpec: EquipmentModel["loadSpec"]) => ({ typeId: "seated-leg-curl-machine", loadSpec, modelRef: CURL.id });
  it("is 'manufacturer' only for a catalogued model with an unedited spec", () => {
    expect(itemSpecProvenance(item(CURL.loadSpec), CURL)).toBe("manufacturer");
    expect(itemSpecProvenance(item({ ...CURL.loadSpec!, max: 200 }), CURL)).toBe("custom");
    expect(itemSpecProvenance(item(CURL.loadSpec), undefined)).toBe("custom");
    expect(itemSpecProvenance(item(defaultLoadSpec("seated-leg-curl-machine")), CURL_NO_SPEC)).toBe("typical");
    expect(itemSpecProvenance(item(undefined), CURL)).toBe("none");
    // same numbers on a different type are not that model's spec
    expect(itemSpecProvenance({ typeId: "leg-extension-machine", loadSpec: CURL.loadSpec, modelRef: CURL.id }, CURL)).toBe("custom");
  });
});

describe("searchModels", () => {
  const ids = (q: string) => searchModels(q, MODELS).map((h) => h.model.id);
  it("matches brand + type words, model words and aliases; every word must match", () => {
    expect(ids("acme rack")).toEqual([RACK.id]);
    expect(ids("globex leg curl")).toEqual([CURL.id]);
    expect(ids("x1")).toEqual([RACK.id]);
    expect(ids("X-1")).toEqual([RACK.id]);
    expect(ids("power rack")).toEqual([RACK.id]);
    expect(ids("acme leg curl")).toEqual([]);
    expect(ids("")).toEqual([]);
    expect(ids("zzz")).toEqual([]);
  });
  it("a type-only query returns that type's models, best first", () => {
    expect(ids("leg curl")).toEqual([CURL.id, CURL_NO_SPEC.id]);
    expect(ids("squat")).toEqual([RACK.id]); // via the type name "Squat / power rack"
  });
  it("ranks a brand/model word match above a type-name match", () => {
    expect(ids("pro")[0]).toBe(CURL.id);
    expect(searchModels("acme", MODELS)[0].score).toBeGreaterThan(searchModels("squat", MODELS)[0].score);
  });
  it("tells brand/model queries from type-only queries (types stay first for the latter)", () => {
    expect(queryNamesBrandOrModel("acme rack", MODELS)).toBe(true);
    expect(queryNamesBrandOrModel("globex", MODELS)).toBe(true);
    expect(queryNamesBrandOrModel("squat", MODELS)).toBe(false);
    expect(queryNamesBrandOrModel("dumbbells", MODELS)).toBe(false);
  });
  it("groups a type's models by brand", () => {
    expect(modelsForType("seated-leg-curl-machine", MODELS).map((g) => [g.brand, g.models.map((m) => m.id)])).toEqual([
      ["Globex", [CURL.id]],
      ["Initech", [CURL_NO_SPEC.id]],
    ]);
    expect(modelsForType("treadmill", MODELS)).toEqual([]);
  });
});

describe("summarizeUnlocks", () => {
  const ex = (id: string, equipmentOptions: string[][]): Exercise =>
    ({ id, name: id, equipmentOptions, movementPattern: "squat", primaryMuscles: [], secondaryMuscles: [], unilateral: false, compound: true, circuitFriendly: false, citationIds: [] }) as Exercise;
  const exercises = [
    ex("back-squat", [["barbell", "weight-plates", "squat-rack"]]),
    ex("pull-up", [["pull-up-bar"]]),
    ex("dip", [["dip-station"]]),
    ex("push-up", [[]]),
    ex("goblet-squat", [["dumbbells"], ["kettlebells"]]),
    ex("rack-pull", [["barbell", "weight-plates", "squat-rack"], ["smith-machine"]]),
  ];
  const fake = {
    listExercises: () => exercises,
    isDoable: (id: string, types: Set<string>) => {
      const e = exercises.find((x) => x.id === id)!;
      return e.equipmentOptions.some((o) => o.every((t) => types.has(t)));
    },
  };

  it("reports newly doable exercises and what is still missing for the rest", () => {
    const r = summarizeUnlocks(fake, [], ["squat-rack", "pull-up-bar"]);
    expect(r.unlocked.map((e) => e.id)).toEqual(["pull-up"]);
    expect(r.needsMore).toEqual([{ missing: ["barbell", "weight-plates"], exercises: [exercises[0], exercises[5]] }]);
  });
  it("counts only what is new: already-doable exercises are not 'unlocked'", () => {
    const r = summarizeUnlocks(fake, ["barbell", "weight-plates", "pull-up-bar"], ["squat-rack", "pull-up-bar"]);
    expect(r.unlocked.map((e) => e.id)).toEqual(["back-squat", "rack-pull"]);
    expect(r.needsMore).toEqual([]);
  });
  it("is empty when nothing uses the added type or everything was already doable", () => {
    expect(summarizeUnlocks(fake, [], ["treadmill"])).toEqual({ unlocked: [], needsMore: [] });
    expect(summarizeUnlocks(fake, ["dip-station"], ["dip-station"])).toEqual({ unlocked: [], needsMore: [] });
  });
  it("works against the real planner without hard-coded exercise lists", () => {
    const r = summarizeUnlocks(realPlanner, [], ["dumbbells"]);
    for (const e of r.unlocked) expect(realPlanner.isDoable(e.id, new Set(["dumbbells"]))).toBe(true);
    for (const e of r.unlocked) expect(realPlanner.isDoable(e.id, new Set())).toBe(false);
  });
});

describe("parent / part cascade (store)", () => {
  const setup = () => {
    const g = s.createGym(s.EMPTY_STATE, { name: "A" });
    const e = expandModel(RACK, { attachmentIdx: [0] });
    const r = s.addItemWithParts(g.state, g.gym.id, e.parent, e.children);
    return { gymId: g.gym.id, ...r };
  };

  it("adds parent and parts together with parentItemId", () => {
    const { parent, parts, state } = setup();
    expect(parent).toMatchObject({ typeId: "squat-rack", brand: "Acme Fitness", modelRef: RACK.id });
    expect(parent.parentItemId).toBeUndefined();
    expect(parts.map((p) => [p.typeId, p.parentItemId, p.label])).toEqual([
      ["pull-up-bar", parent.id, "Multi-grip pull-up bar"],
      ["dip-station", parent.id, "Dip bars"],
    ]);
    expect(s.selectParts(state, parent.id)).toEqual(parts);
  });

  it("removing a parent removes its parts; restoring it restores them", () => {
    const { parent, parts, state } = setup();
    const removed = s.setItemRemoved(state, parent.id, true);
    expect(removed.items.every((i) => i.removed)).toBe(true);
    const restored = s.setItemRemoved(removed, parent.id, false);
    expect(restored.items.some((i) => i.removed)).toBe(false);
    expect(parts).toHaveLength(2);
  });

  it("a part can be removed alone, and cannot be restored while its parent is removed", () => {
    const { parent, parts, state } = setup();
    const partGone = s.setItemRemoved(state, parts[1].id, true);
    expect(partGone.items.filter((i) => i.removed).map((i) => i.id)).toEqual([parts[1].id]);
    expect(s.setItemRemoved(partGone, parts[1].id, false).items.some((i) => i.removed)).toBe(false);

    const allGone = s.setItemRemoved(state, parent.id, true);
    expect(s.setItemRemoved(allGone, parts[0].id, false)).toBe(allGone); // no-op
  });

  it("deleting a parent deletes its parts; deleting a part leaves the parent", () => {
    const { parent, parts, state } = setup();
    expect(s.deleteItem(state, parent.id).items).toEqual([]);
    const onePart = s.deleteItem(state, parts[0].id);
    expect(onePart.items.map((i) => i.id)).toEqual([parent.id, parts[1].id]);
  });

  it("changing a parent's type drops the model link and frees its parts; other edits keep both", () => {
    const { parent, parts, state } = setup();
    const qty = s.updateItem(state, parent.id, { quantity: 2, label: "x" });
    expect(qty.items.find((i) => i.id === parent.id)).toMatchObject({ modelRef: RACK.id, brand: "Acme Fitness", quantity: 2 });
    expect(qty.items.find((i) => i.id === parts[0].id)!.parentItemId).toBe(parent.id);

    const retyped = s.updateItem(state, parent.id, { typeId: "smith-machine" });
    const p = retyped.items.find((i) => i.id === parent.id)!;
    expect(p.modelRef).toBeUndefined();
    expect(p.brand).toBeUndefined();
    expect(retyped.items.filter((i) => i.parentItemId !== undefined)).toEqual([]);
    expect(retyped.items).toHaveLength(3);
  });

  it("rejects a part whose parent is missing, in another gym, or itself a part", () => {
    const { parent, parts, state, gymId } = setup();
    const other = s.createGym(state, { name: "B" });
    expect(() => s.addItems(state, gymId, [{ typeId: "dip-station", source: "manual", parentItemId: "ghost" }])).toThrow(/not in this gym/);
    expect(() => s.addItems(other.state, other.gym.id, [{ typeId: "dip-station", source: "manual", parentItemId: parent.id }])).toThrow(/not in this gym/);
    expect(() => s.addItems(state, gymId, [{ typeId: "dip-station", source: "manual", parentItemId: parts[0].id }])).toThrow(/parts of its own/);
  });

  it("a part added to a removed parent starts removed", () => {
    const { parent, state, gymId } = setup();
    const removed = s.setItemRemoved(state, parent.id, true);
    const r = s.addItems(removed, gymId, [{ typeId: "t-bar-row", source: "manual", parentItemId: parent.id }]);
    expect(r.items[0].removed).toBe(true);
  });
});

describe("cascade through the public API (what availability calls)", () => {
  beforeEach(() => __resetMemoryStores());
  it("gymBuilder.setItemRemoved on a parent removes and restores its parts", () => {
    const gym = actions.createGym({ name: "A" });
    const e = expandModel(RACK, { attachmentIdx: [0, 2] });
    const parent = actions.addItemWithParts(gym.id, e.parent, e.children);
    expect(gymBuilder.getInventory(gym.id)).toHaveLength(4);
    gymBuilder.setItemRemoved(parent.id, true);
    expect(gymBuilder.getInventory(gym.id).every((i) => i.removed)).toBe(true);
    gymBuilder.setItemRemoved(parent.id, false);
    expect(gymBuilder.getInventory(gym.id).some((i) => i.removed)).toBe(false);
    actions.deleteItem(parent.id);
    expect(gymBuilder.getInventory(gym.id)).toEqual([]);
  });
});

// ---------- generic path stays primary (owner requirement) ----------
import { EQUIPMENT_TYPE_LIST } from "@/shared/equipment-types";
import { GENERIC_PART_OPTIONS, genericPartInputs, searchEquipment } from "./model-core";
import { EQUIPMENT_MODELS } from "./models";

describe("generic entries are always available", () => {
  it("every canonical type can be added with no brand, model or modelRef", () => {
    const g = s.createGym(s.EMPTY_STATE, { name: "A" });
    const r = s.addItems(
      g.state,
      g.gym.id,
      EQUIPMENT_TYPE_LIST.map((t) => ({ typeId: t.id, source: "manual" as const, loadSpec: defaultLoadSpec(t.id) })),
    );
    expect(r.items).toHaveLength(EQUIPMENT_TYPE_LIST.length);
    for (const item of r.items) {
      expect(item.brand).toBeUndefined();
      expect(item.model).toBeUndefined();
      expect(item.modelRef).toBeUndefined();
    }
  });

  it("searching a type's name always returns its generic entry first, with any models beneath it", () => {
    for (const models of [MODELS, EQUIPMENT_MODELS]) {
      for (const t of EQUIPMENT_TYPE_LIST) {
        const groups = searchEquipment(t.name, models);
        expect(groups[0]?.type.id, t.name).toBe(t.id);
        expect(groups[0].viaModel).toBe(false);
        for (const g of groups) for (const m of g.models) expect(m.typeId).toBe(g.type.id);
      }
    }
  });

  it("a brand/model query still lists the generic type above the model (fixtures and the real catalog)", () => {
    for (const models of [MODELS, EQUIPMENT_MODELS]) {
      for (const m of models) {
        const groups = searchEquipment(`${m.brand} ${m.model}`, models);
        const group = groups.find((g) => g.models.includes(m));
        expect(group, m.id).toBeDefined();
        expect(group!.type.id).toBe(m.typeId); // the generic row heads the group the model sits in
      }
    }
    const titanStyle = searchEquipment("acme rack", MODELS);
    expect(titanStyle.map((g) => [g.type.id, g.viaModel, g.models.map((m) => m.id)])).toEqual([["squat-rack", true, [RACK.id]]]);
  });

  it("type-only queries list types in the normal ranking and never drop one for having models", () => {
    const groups = searchEquipment("leg curl", MODELS);
    expect(groups.map((g) => g.type.id).slice(0, 2).sort()).toEqual(["lying-leg-curl-machine", "seated-leg-curl-machine"]);
    expect(groups.find((g) => g.type.id === "seated-leg-curl-machine")!.models.map((m) => m.id)).toEqual([CURL.id, CURL_NO_SPEC.id]);
    expect(searchEquipment("", MODELS)).toEqual([]);
    expect(searchEquipment("zzzz", MODELS)).toEqual([]);
  });

  it("a free-text brand is stored as text only and changes nothing else", () => {
    const g = s.createGym(s.EMPTY_STATE, { name: "A" });
    const spec = defaultLoadSpec("seated-leg-curl-machine");
    const r = s.addItems(g.state, g.gym.id, [{ typeId: "seated-leg-curl-machine", source: "manual", brand: " Homemade Co ", model: "Mk II", loadSpec: spec }]);
    expect(r.items[0]).toMatchObject({ brand: "Homemade Co", model: "Mk II", loadSpec: spec });
    expect(r.items[0].modelRef).toBeUndefined();
    expect(itemSpecProvenance(r.items[0], undefined)).toBe("typical");
  });

  it("a generic rack can be given the same kinds of parts as a catalogued one", () => {
    expect(GENERIC_PART_OPTIONS["squat-rack"]).toEqual(expect.arrayContaining(["pull-up-bar", "dip-station", "lat-pulldown-machine", "t-bar-row"]));
    for (const [typeId, options] of Object.entries(GENERIC_PART_OPTIONS)) {
      expect(EQUIPMENT_TYPE_LIST.some((t) => t.id === typeId), typeId).toBe(true);
      for (const o of options) {
        expect(EQUIPMENT_TYPE_LIST.some((t) => t.id === o), o).toBe(true);
        expect(o).not.toBe(typeId);
      }
    }
    const parts = genericPartInputs("squat-rack", ["t-bar-row", "pull-up-bar", "treadmill"], 2);
    expect(parts).toEqual([
      { typeId: "pull-up-bar", quantity: 2, source: "manual" },
      { typeId: "t-bar-row", quantity: 2, source: "manual" },
    ]);
    expect(genericPartInputs("treadmill", ["pull-up-bar"])).toEqual([]);
    const g = s.createGym(s.EMPTY_STATE, { name: "A" });
    const r = s.addItemWithParts(g.state, g.gym.id, { typeId: "squat-rack", source: "manual" }, parts);
    expect(r.parts.every((p) => p.parentItemId === r.parent.id && p.brand === undefined && p.loadSpec === undefined)).toBe(true);
  });

  it("an item made from a model can go back to generic, keeping quantity, label, edited weights and parts", () => {
    const g = s.createGym(s.EMPTY_STATE, { name: "A" });
    const e = expandModel(CURL, { quantity: 3, label: "by the mirror", loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 } });
    const rack = expandModel(RACK);
    const a = s.addItemWithParts(g.state, g.gym.id, e.parent, e.children);
    const b = s.addItemWithParts(a.state, g.gym.id, rack.parent, rack.children);
    let st = s.updateItem(b.state, a.parent.id, { brand: undefined, model: undefined, modelRef: undefined });
    st = s.updateItem(st, b.parent.id, { brand: undefined, model: undefined, modelRef: undefined });
    const curl = st.items.find((i) => i.id === a.parent.id)!;
    expect(curl).toMatchObject({ typeId: "seated-leg-curl-machine", quantity: 3, label: "by the mirror", loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 } });
    expect(curl.brand ?? curl.model ?? curl.modelRef).toBeUndefined();
    expect(st.items.find((i) => i.id === b.parts[0].id)!.parentItemId).toBe(b.parent.id);
  });
});
