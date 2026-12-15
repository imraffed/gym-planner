/**
 * Pure logic for the brand/model catalog: turning a model into inventory items, model
 * search, and "what does this unlock". No React, no planner import (the planner is passed
 * in, so there is no import cycle through index.ts).
 */
import { EQUIPMENT_TYPES, type EquipmentType } from "@/shared/equipment-types";
import type { PlannerApi } from "@/shared/contracts";
import type { EquipmentItem, EquipmentTypeId, Exercise, LoadSpec } from "@/shared/types";
import { defaultLoadSpec } from "./load-defaults";
import { loadSpecsEqual } from "./load-spec-editing";
import type { EquipmentModel, ModelPart } from "./models/types";
import { normalizeText, searchEquipmentTypesDetailed } from "./search";
import type { NewItemInput } from "./store";

/** "Titan Fitness T-3 Series Power Rack"; does not repeat a brand the model name already starts with. */
export const modelDisplayName = (m: Pick<EquipmentModel, "brand" | "model">): string =>
  normalizeText(m.model).startsWith(normalizeText(m.brand)) ? m.model : `${m.brand} ${m.model}`;

// ---------- model -> items ----------
export interface ModelExpansion {
  parent: NewItemInput;
  /** Built-ins first, then the chosen attachments, in catalog order. */
  children: NewItemInput[];
}

export interface ExpandOptions {
  quantity?: number;
  label?: string;
  /** Indexes into model.attachments the user says they have. */
  attachmentIdx?: readonly number[];
  /** Overrides the spec (the user edited it). `null` = explicitly no weight settings. */
  loadSpec?: LoadSpec | null;
  /** Unit for the typical default when the model publishes no spec. */
  fallbackUnit?: LoadSpec["unit"];
}

/**
 * The spec a model starts with and where it came from: the manufacturer's published spec
 * when there is one, otherwise the typical default for the type (labelled as such in the UI).
 */
export function modelLoadSpec(model: EquipmentModel, fallbackUnit: LoadSpec["unit"] = "lb"): { spec: LoadSpec | undefined; from: "manufacturer" | "typical" | "none" } {
  if (model.loadSpec) return { spec: model.loadSpec, from: "manufacturer" };
  const typical = defaultLoadSpec(model.typeId, fallbackUnit);
  return { spec: typical, from: typical ? "typical" : "none" };
}

const partInput = (model: EquipmentModel, part: ModelPart, quantity: number): NewItemInput => {
  const input: NewItemInput = { typeId: part.typeId, quantity, label: part.name, brand: model.brand, model: model.model, modelRef: model.id, source: "manual" };
  // A part gets a spec only when the manufacturer publishes one for it: never the type default.
  if (part.loadSpec) input.loadSpec = part.loadSpec;
  return input;
};

/**
 * A model can list two built-ins of the same canonical type (a rack with a standard and a fat
 * pull-up bar). For planning that is one capability, so they become one part whose label
 * names both; a published spec is kept only if there is exactly one such built-in.
 */
export function mergeBuiltIns(parts: readonly ModelPart[]): ModelPart[] {
  const byType = new Map<EquipmentTypeId, ModelPart[]>();
  for (const p of parts) byType.set(p.typeId, [...(byType.get(p.typeId) ?? []), p]);
  return [...byType.values()].map((group) => {
    if (group.length === 1) return group[0];
    const first: ModelPart = { typeId: group[0].typeId, name: "", evidence: "", sourceIdx: [] };
    return { ...first, name: group.map((g) => g.name).join(" + "), evidence: group.map((g) => g.evidence).join(" | "), sourceIdx: [...new Set(group.flatMap((g) => g.sourceIdx))] };
  });
}

export function expandModel(model: EquipmentModel, opts: ExpandOptions = {}): ModelExpansion {
  const quantity = opts.quantity ?? 1;
  const spec = opts.loadSpec === null ? undefined : (opts.loadSpec ?? modelLoadSpec(model, opts.fallbackUnit).spec);
  const parent: NewItemInput = { typeId: model.typeId, quantity, brand: model.brand, model: model.model, modelRef: model.id, source: "manual" };
  if (opts.label?.trim()) parent.label = opts.label;
  if (spec) parent.loadSpec = spec;
  const chosen = [...new Set(opts.attachmentIdx ?? [])].filter((i) => Number.isInteger(i) && i >= 0 && i < model.attachments.length).sort((a, b) => a - b);
  return {
    parent,
    children: [...mergeBuiltIns(model.builtIn).map((p) => partInput(model, p, quantity)), ...chosen.map((i) => partInput(model, model.attachments[i], quantity))],
  };
}

/** Every canonical type a model would add (main type, built-ins, chosen attachments). */
export function modelTypeIds(model: EquipmentModel, attachmentIdx: readonly number[] = []): EquipmentTypeId[] {
  const e = expandModel(model, { attachmentIdx });
  return [...new Set([e.parent.typeId, ...e.children.map((c) => c.typeId)])];
}

/** Where an inventory item's current weights came from (drives the provenance label). */
export function itemSpecProvenance(item: Pick<EquipmentItem, "typeId" | "loadSpec" | "modelRef">, model: EquipmentModel | undefined): "manufacturer" | "typical" | "custom" | "none" {
  if (!item.loadSpec) return "none";
  // Keyed on modelRef + an unedited spec: once the user changes a number it is theirs.
  if (model?.loadSpec && item.typeId === model.typeId && loadSpecsEqual(item.loadSpec, model.loadSpec)) return "manufacturer";
  if (loadSpecsEqual(item.loadSpec, defaultLoadSpec(item.typeId, item.loadSpec.unit))) return "typical";
  return "custom";
}

// ---------- search ----------
export interface ModelSearchHit {
  model: EquipmentModel;
  score: number;
}

const words = (s: string) => normalizeText(s).split(" ").filter(Boolean);

function wordScore(q: string, haystacks: { text: string; weight: number }[]): number {
  let best = 0;
  for (const { text, weight } of haystacks) {
    for (const w of words(text)) {
      const s = w === q ? 3 : w.startsWith(q) ? 2 : w.includes(q) && q.length >= 3 ? 1 : 0;
      if (s * weight > best) best = s * weight;
    }
  }
  return best;
}

/**
 * Models matching EVERY word of the query in brand, model name, aliases, or the type's name
 * and aliases ("titan rack", "life fitness leg curl", "t-3"). Best first; ties keep catalog
 * order. A query that names no brand/model word (only type words) still returns that type's
 * models, ranked below any direct type hit by the caller.
 */
export function searchModels(query: string, models: readonly EquipmentModel[]): ModelSearchHit[] {
  const qs = words(query);
  if (qs.length === 0) return [];
  const hits: (ModelSearchHit & { order: number })[] = [];
  models.forEach((model, order) => {
    const type = EQUIPMENT_TYPES[model.typeId];
    const hay = [
      { text: model.brand, weight: 3 },
      { text: model.model, weight: 3 },
      ...model.aliases.map((a) => ({ text: a, weight: 2 })),
      { text: type?.name ?? "", weight: 1 },
      ...(type?.aliases ?? []).map((a) => ({ text: a, weight: 1 })),
    ];
    let total = 0;
    for (const q of qs) {
      const s = wordScore(q, hay);
      if (s === 0) return;
      total += s;
    }
    hits.push({ model, score: total / qs.length, order });
  });
  return hits.sort((a, b) => b.score - a.score || a.order - b.order).map(({ model, score }) => ({ model, score }));
}

/** True when the query mentions a brand or model word (not just type words). */
export function queryNamesBrandOrModel(query: string, models: readonly EquipmentModel[]): boolean {
  const qs = words(query);
  return qs.some((q) => models.some((m) => wordScore(q, [{ text: m.brand, weight: 1 }, { text: m.model, weight: 1 }, ...m.aliases.map((a) => ({ text: a, weight: 1 }))]) >= 2));
}

/** One generic type in the results, with the catalogued models of that type that matched. */
export interface EquipmentSearchGroup {
  /** The generic entry: always addable without a brand, always listed before its models. */
  type: EquipmentType;
  matchedAlias?: string;
  /** false = the type itself matched the words; true = shown because one of its models matched. */
  viaModel: boolean;
  models: EquipmentModel[];
}

/**
 * The manual-entry search. Generic types are the primary path and are never hidden or
 * pushed below brand results:
 *  - every type the words match comes first, in the usual type ranking;
 *  - a query that only matches models ("titan rack") still lists the generic type of each
 *    matching model, with that type's matching models beneath it.
 * So every result group starts with a generic entry, and every model sits under its type.
 */
export function searchEquipment(query: string, models: readonly EquipmentModel[]): EquipmentSearchGroup[] {
  if (!normalizeText(query)) return [];
  const byType = new Map<EquipmentTypeId, EquipmentModel[]>();
  for (const { model } of searchModels(query, models)) {
    const list = byType.get(model.typeId);
    if (list) list.push(model);
    else byType.set(model.typeId, [model]);
  }
  const groups: EquipmentSearchGroup[] = searchEquipmentTypesDetailed(query).map((h) => {
    const group: EquipmentSearchGroup = { type: h.type, viaModel: false, models: byType.get(h.type.id) ?? [] };
    if (h.matchedAlias) group.matchedAlias = h.matchedAlias;
    byType.delete(h.type.id);
    return group;
  });
  for (const [typeId, list] of byType) {
    const type = EQUIPMENT_TYPES[typeId];
    if (type) groups.push({ type, viaModel: true, models: list });
  }
  return groups;
}

/**
 * "Does yours have…?" options for a GENERIC item (unknown brand, home-made): add-ons that
 * commonly exist for that kind of equipment, as canonical types. These are questions for the
 * user, not claims about any product. Safeties, J-cups and storage are not listed because
 * they are not equipment types an exercise needs.
 */
export const GENERIC_PART_OPTIONS: Record<EquipmentTypeId, EquipmentTypeId[]> = {
  "squat-rack": ["pull-up-bar", "dip-station", "lat-pulldown-machine", "seated-cable-row-machine", "t-bar-row"],
  "smith-machine": ["pull-up-bar", "lat-pulldown-machine", "seated-cable-row-machine"],
  "cable-crossover": ["pull-up-bar"],
  "lat-pulldown-machine": ["seated-cable-row-machine"],
  "seated-cable-row-machine": ["lat-pulldown-machine"],
  "assisted-pullup-dip-machine": ["pull-up-bar", "dip-station"],
  "captains-chair": ["pull-up-bar", "dip-station"],
};

/** Child items for the generic parts the user ticked. No brand, no spec: nothing is assumed. */
export function genericPartInputs(typeId: EquipmentTypeId, chosen: readonly EquipmentTypeId[], quantity = 1): NewItemInput[] {
  const options = GENERIC_PART_OPTIONS[typeId] ?? [];
  return options.filter((t) => chosen.includes(t)).map((t) => ({ typeId: t, quantity, source: "manual" as const }));
}

// ---------- "what does this unlock" ----------
export interface UnlockSummary {
  /** Exercises not doable before that become doable with the added types. */
  unlocked: Exercise[];
  /**
   * Exercises that use one of the added types but still need something else: grouped by
   * the smallest set of missing types. Lets us say "add a barbell and plates to unlock…".
   */
  needsMore: { missing: EquipmentTypeId[]; exercises: Exercise[] }[];
}

/**
 * Asks the planner what the added equipment changes. Nothing about exercises is hard-coded
 * here: the lists come from planner.listExercises() and planner.isDoable().
 */
export function summarizeUnlocks(
  planner: Pick<PlannerApi, "listExercises" | "isDoable">,
  currentTypeIds: Iterable<EquipmentTypeId>,
  addedTypeIds: Iterable<EquipmentTypeId>,
): UnlockSummary {
  const before = new Set(currentTypeIds);
  const added = new Set(addedTypeIds);
  const after = new Set([...before, ...added]);
  const unlocked: Exercise[] = [];
  const groups = new Map<string, { missing: EquipmentTypeId[]; exercises: Exercise[] }>();
  for (const ex of planner.listExercises()) {
    if (planner.isDoable(ex.id, before)) continue;
    if (planner.isDoable(ex.id, after)) {
      unlocked.push(ex);
      continue;
    }
    // Still not doable: does any way of doing it use what was just added?
    let best: EquipmentTypeId[] | null = null;
    for (const option of ex.equipmentOptions) {
      if (!option.some((t) => added.has(t))) continue;
      const missing = option.filter((t) => !after.has(t));
      if (missing.length > 0 && (!best || missing.length < best.length)) best = missing;
    }
    if (!best) continue;
    const missing = [...best].sort();
    const key = missing.join("|");
    const g = groups.get(key);
    if (g) g.exercises.push(ex);
    else groups.set(key, { missing, exercises: [ex] });
  }
  const needsMore = [...groups.values()].sort((a, b) => a.missing.length - b.missing.length || b.exercises.length - a.exercises.length);
  return { unlocked, needsMore };
}
