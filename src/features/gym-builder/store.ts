/**
 * gym-builder state: pure reducers (state in, state out) + the persisted store.
 * No React / browser-only imports here: this runs in vitest and during SSR.
 */
import { EQUIPMENT_TYPES, isEquipmentTypeId } from "@/shared/equipment-types";
import { createStore, newId } from "@/shared/storage";
import type { EquipmentItem, EquipmentItemId, EquipmentTypeId, Gym, GymId, LoadSpec } from "@/shared/types";
import { validateLoadSpec } from "./load-defaults";
import type { CatalogEntry, GymBuilderState } from "./types";

export const EMPTY_STATE: GymBuilderState = Object.freeze({
  version: 1,
  gyms: [],
  activeGymId: null,
  items: [],
  needsReview: {},
}) as GymBuilderState;

export const gymStore = createStore<GymBuilderState>("gym-builder", "state", EMPTY_STATE);

const normalizedCache = new WeakMap<object, GymBuilderState>();

/** Tolerate older/partial persisted shapes. Returns the same reference when already valid. */
export function normalizeState(raw: unknown): GymBuilderState {
  const s = raw as Partial<GymBuilderState> | null;
  if (!s || typeof s !== "object") return EMPTY_STATE;
  if (Array.isArray(s.gyms) && Array.isArray(s.items) && s.needsReview && "activeGymId" in s) return s as GymBuilderState;
  // Memoised on the input object so repeated reads of the same partial state stay referentially stable.
  const cached = normalizedCache.get(s);
  if (cached) return cached;
  const fixed: GymBuilderState = {
    version: 1,
    gyms: Array.isArray(s.gyms) ? s.gyms : [],
    activeGymId: s.activeGymId ?? null,
    items: Array.isArray(s.items) ? s.items : [],
    needsReview: s.needsReview ?? {},
  };
  normalizedCache.set(s, fixed);
  return fixed;
}

export class GymBuilderError extends Error {}

export interface NewItemInput {
  typeId: EquipmentTypeId;
  quantity?: number;
  label?: string;
  loadSpec?: LoadSpec;
  source: EquipmentItem["source"];
  confidence?: number;
  /** Mark as unconfirmed (shown with a "check this" badge). */
  needsReview?: boolean;
  /** Manufacturer / model, and the model-catalog entry this came from. */
  brand?: string;
  model?: string;
  modelRef?: string;
  /** An existing item in the same gym this one is physically part of. */
  parentItemId?: EquipmentItemId;
}
export type ItemPatch = Partial<Pick<EquipmentItem, "typeId" | "quantity" | "label" | "loadSpec" | "brand" | "model" | "modelRef">>;

const nowIso = () => new Date().toISOString();
const cleanText = (s: string | undefined) => {
  const t = s?.trim();
  return t ? t : undefined;
};

function checkQuantity(q: number) {
  if (!Number.isInteger(q) || q < 1) throw new GymBuilderError("Quantity must be a whole number of 1 or more.");
}
/** Own-property check: `"constructor" in EQUIPMENT_TYPES` is true, so the shared guard alone is not enough. */
export const isKnownType = (typeId: string): boolean => Object.hasOwn(EQUIPMENT_TYPES, typeId) && isEquipmentTypeId(typeId);
function checkType(typeId: string) {
  if (!isKnownType(typeId)) throw new GymBuilderError(`Unknown equipment type "${typeId}".`);
}
function checkLoadSpec(spec: LoadSpec | undefined) {
  if (!spec) return;
  const errs = validateLoadSpec(spec);
  if (errs.length) throw new GymBuilderError(errs.join(" "));
}
function checkConfidence(c: number | undefined) {
  if (c !== undefined && (!Number.isFinite(c) || c < 0 || c > 1)) throw new GymBuilderError("Confidence must be between 0 and 1.");
}

// ---------- gyms ----------
export function createGym(
  state: GymBuilderState,
  input: { name: string; location?: string; catalogRef?: string },
  opts: { id?: GymId; now?: string } = {},
): { state: GymBuilderState; gym: Gym } {
  const name = cleanText(input.name);
  if (!name) throw new GymBuilderError("Give the gym a name.");
  const gym: Gym = { id: opts.id ?? newId(), name, createdAt: opts.now ?? nowIso() };
  const location = cleanText(input.location);
  if (location) gym.location = location;
  if (input.catalogRef) gym.catalogRef = input.catalogRef;
  // A newly created gym becomes the active one: the user just said "this is my gym".
  return { state: { ...state, gyms: [...state.gyms, gym], activeGymId: gym.id }, gym };
}

export function updateGym(state: GymBuilderState, gymId: GymId, patch: { name?: string; location?: string }): GymBuilderState {
  if (!state.gyms.some((g) => g.id === gymId)) return state;
  if (patch.name !== undefined && !cleanText(patch.name)) throw new GymBuilderError("Give the gym a name.");
  return {
    ...state,
    gyms: state.gyms.map((g) => {
      if (g.id !== gymId) return g;
      const next: Gym = { ...g };
      if (patch.name !== undefined) next.name = patch.name.trim();
      if (patch.location !== undefined) {
        const loc = cleanText(patch.location);
        if (loc) next.location = loc;
        else delete next.location;
      }
      return next;
    }),
  };
}

export function setActiveGym(state: GymBuilderState, gymId: GymId): GymBuilderState {
  if (state.activeGymId === gymId || !state.gyms.some((g) => g.id === gymId)) return state;
  return { ...state, activeGymId: gymId };
}

/** Deletes the gym and all of its items. Active gym falls back to the first remaining one. */
export function deleteGym(state: GymBuilderState, gymId: GymId): GymBuilderState {
  if (!state.gyms.some((g) => g.id === gymId)) return state;
  const gyms = state.gyms.filter((g) => g.id !== gymId);
  const gone = new Set(state.items.filter((i) => i.gymId === gymId).map((i) => i.id));
  const needsReview = Object.fromEntries(Object.entries(state.needsReview).filter(([id]) => !gone.has(id))) as Record<
    EquipmentItemId,
    true
  >;
  return {
    ...state,
    gyms,
    items: state.items.filter((i) => i.gymId !== gymId),
    needsReview,
    activeGymId: state.activeGymId === gymId ? (gyms[0]?.id ?? null) : state.activeGymId,
    ...(state.answeredPrompts && gymId in state.answeredPrompts
      ? { answeredPrompts: Object.fromEntries(Object.entries(state.answeredPrompts).filter(([id]) => id !== gymId)) }
      : {}),
  };
}

// ---------- items ----------
export function addItems(
  state: GymBuilderState,
  gymId: GymId,
  inputs: NewItemInput[],
  opts: { now?: string; ids?: EquipmentItemId[] } = {},
): { state: GymBuilderState; items: EquipmentItem[] } {
  if (!state.gyms.some((g) => g.id === gymId)) throw new GymBuilderError("That gym no longer exists.");
  const now = opts.now ?? nowIso();
  const needsReview = { ...state.needsReview };
  const created: EquipmentItem[] = [];
  const items = inputs.map((input, idx) => {
    checkType(input.typeId);
    const quantity = input.quantity ?? 1;
    checkQuantity(quantity);
    checkLoadSpec(input.loadSpec);
    checkConfidence(input.confidence);
    const item: EquipmentItem = {
      id: opts.ids?.[idx] ?? newId(),
      gymId,
      typeId: input.typeId,
      quantity,
      removed: false,
      source: input.source,
      addedAt: now,
    };
    const label = cleanText(input.label);
    if (label) item.label = label;
    if (input.loadSpec) item.loadSpec = input.loadSpec;
    if (input.confidence !== undefined) item.confidence = input.confidence;
    const brand = cleanText(input.brand);
    const model = cleanText(input.model);
    if (brand) item.brand = brand;
    if (model) item.model = model;
    if (input.modelRef) item.modelRef = input.modelRef;
    if (input.parentItemId !== undefined) {
      const parent = state.items.find((i) => i.id === input.parentItemId) ?? created.find((i) => i.id === input.parentItemId);
      if (!parent || parent.gymId !== gymId) throw new GymBuilderError("The equipment this part belongs to is not in this gym.");
      if (parent.parentItemId !== undefined) throw new GymBuilderError("A part cannot have parts of its own.");
      item.parentItemId = parent.id;
      if (parent.removed) item.removed = true;
    }
    if (input.needsReview) needsReview[item.id] = true;
    created.push(item);
    return item;
  });
  return { state: { ...state, items: [...state.items, ...items], needsReview }, items };
}

const dropReview = (map: GymBuilderState["needsReview"], id: EquipmentItemId) => {
  if (!(id in map)) return map;
  const next = { ...map };
  delete next[id];
  return next;
};

/** Editing an item counts as the user confirming it (clears the "check this" flag). */
export function updateItem(state: GymBuilderState, itemId: EquipmentItemId, patch: ItemPatch): GymBuilderState {
  const current = state.items.find((i) => i.id === itemId);
  if (!current) return state;
  if (patch.typeId !== undefined) checkType(patch.typeId);
  if (patch.quantity !== undefined) checkQuantity(patch.quantity);
  if ("loadSpec" in patch) checkLoadSpec(patch.loadSpec);
  const next: EquipmentItem = { ...current };
  if (patch.typeId !== undefined) next.typeId = patch.typeId;
  if (patch.quantity !== undefined) next.quantity = patch.quantity;
  if ("label" in patch) {
    const label = cleanText(patch.label);
    if (label) next.label = label;
    else delete next.label;
  }
  if ("loadSpec" in patch) {
    if (patch.loadSpec) next.loadSpec = patch.loadSpec;
    else delete next.loadSpec;
  }
  for (const key of ["brand", "model", "modelRef"] as const) {
    if (!(key in patch)) continue;
    const value = cleanText(patch[key]);
    if (value) next[key] = value;
    else delete next[key];
  }
  // A different type is no longer that catalogued model: drop the model link (unless the
  // caller set a new one) and let its parts stand on their own.
  const typeChanged = next.typeId !== current.typeId;
  if (typeChanged && !("modelRef" in patch)) {
    delete next.modelRef;
    if (!("brand" in patch)) delete next.brand;
    if (!("model" in patch)) delete next.model;
  }
  return {
    ...state,
    items: state.items.map((i) => {
      if (i.id === itemId) return next;
      if (typeChanged && i.parentItemId === itemId) {
        const detached = { ...i };
        delete detached.parentItemId;
        return detached;
      }
      return i;
    }),
    needsReview: dropReview(state.needsReview, itemId),
  };
}

export function confirmItem(state: GymBuilderState, itemId: EquipmentItemId): GymBuilderState {
  const needsReview = dropReview(state.needsReview, itemId);
  return needsReview === state.needsReview ? state : { ...state, needsReview };
}

/** Hard delete (a mistake / duplicate). Deleting an item also deletes its parts. For "the gym got rid of it", use setItemRemoved. */
export function deleteItem(state: GymBuilderState, itemId: EquipmentItemId): GymBuilderState {
  if (!state.items.some((i) => i.id === itemId)) return state;
  const gone = new Set([itemId, ...state.items.filter((i) => i.parentItemId === itemId).map((i) => i.id)]);
  let needsReview = state.needsReview;
  for (const id of gone) needsReview = dropReview(needsReview, id);
  return { ...state, items: state.items.filter((i) => !gone.has(i.id)), needsReview };
}

/**
 * "The gym got rid of it" and its undo. Rules for parts (items with parentItemId):
 *  - removing a parent removes all its parts; restoring a parent restores all its parts;
 *  - a part can be removed on its own (the gym sold the dip attachment);
 *  - a part cannot be restored while its parent is removed (restore the parent): no-op.
 */
export function setItemRemoved(state: GymBuilderState, itemId: EquipmentItemId, removed: boolean): GymBuilderState {
  const current = state.items.find((i) => i.id === itemId);
  if (!current) return state;
  if (!removed && current.parentItemId !== undefined) {
    const parent = state.items.find((i) => i.id === current.parentItemId);
    if (parent?.removed) return state;
  }
  const affected = (i: EquipmentItem) => i.id === itemId || i.parentItemId === itemId;
  if (!state.items.some((i) => affected(i) && i.removed !== removed)) return state;
  return { ...state, items: state.items.map((i) => (affected(i) && i.removed !== removed ? { ...i, removed } : i)) };
}

/** Add one item plus the parts that belong to it, in one step (parts get parentItemId). */
export function addItemWithParts(
  state: GymBuilderState,
  gymId: GymId,
  parent: NewItemInput,
  parts: NewItemInput[],
  opts: { now?: string; ids?: EquipmentItemId[] } = {},
): { state: GymBuilderState; parent: EquipmentItem; parts: EquipmentItem[] } {
  const parentId = opts.ids?.[0] ?? newId();
  const added = addItems(state, gymId, [parent, ...parts.map((p) => ({ ...p, parentItemId: parentId }))], {
    now: opts.now,
    ids: [parentId, ...(opts.ids?.slice(1) ?? parts.map(() => newId()))],
  });
  return { state: added.state, parent: added.items[0], parts: added.items.slice(1) };
}

/** Parts of an item (built-in features and attachments), in insertion order. */
export const selectParts = (state: GymBuilderState, itemId: EquipmentItemId): EquipmentItem[] => state.items.filter((i) => i.parentItemId === itemId);

// ---------- catalog ----------
/**
 * Start a gym from a catalog entry. Items get source "catalog". Where the source publishes
 * no count, quantity is 1 (the minimum "it exists") and the item is flagged needsReview:
 * we never invent a number.
 */
export function cloneCatalogEntry(
  state: GymBuilderState,
  entry: CatalogEntry,
  input: { name?: string; location?: string; loadSpecFor?: (typeId: EquipmentTypeId) => LoadSpec | undefined } = {},
  opts: { now?: string; gymId?: GymId; ids?: EquipmentItemId[] } = {},
): { state: GymBuilderState; gym: Gym; items: EquipmentItem[] } {
  const created = createGym(
    state,
    { name: cleanText(input.name) ?? entry.name, location: input.location, catalogRef: entry.id },
    { id: opts.gymId, now: opts.now },
  );
  const inputs: NewItemInput[] = entry.equipment
    .filter((e) => isKnownType(e.typeId))
    .map((e) => ({
      typeId: e.typeId,
      quantity: e.count !== undefined && Number.isInteger(e.count) && e.count >= 1 ? e.count : 1,
      label: e.brand,
      loadSpec: input.loadSpecFor?.(e.typeId),
      source: "catalog" as const,
      // Catalog data is a starting point for every row; the user confirms each one.
      needsReview: true,
    }));
  const added = addItems(created.state, created.gym.id, inputs, { now: opts.now, ids: opts.ids });
  return { state: added.state, gym: created.gym, items: added.items };
}

/** Record that the user answered (or dismissed) a catalog "which kind?" prompt for a gym. */
export function answerCatalogPrompt(state: GymBuilderState, gymId: GymId, promptName: string): GymBuilderState {
  const done = state.answeredPrompts?.[gymId] ?? [];
  if (done.includes(promptName)) return state;
  return { ...state, answeredPrompts: { ...state.answeredPrompts, [gymId]: [...done, promptName] } };
}

/** Catalog rows still needing a "which kind does your gym have?" answer for this gym. */
export function pendingCatalogPrompts(
  state: GymBuilderState,
  gymId: GymId,
  entry: CatalogEntry | undefined,
): { name: string; evidence: string; choices: EquipmentTypeId[] }[] {
  if (!entry) return [];
  const done = new Set(state.answeredPrompts?.[gymId] ?? []);
  return entry.unmapped.flatMap((u) => {
    const choices = (u.choices ?? []).filter(isKnownType);
    return choices.length > 0 && !done.has(u.name) ? [{ name: u.name, evidence: u.evidence, choices }] : [];
  });
}

// ---------- selectors (memoised on the state reference: stable for useSyncExternalStore) ----------
const EMPTY_ITEMS: EquipmentItem[] = [];
const inventoryCache = new WeakMap<GymBuilderState, Map<GymId, EquipmentItem[]>>();

export function selectInventory(state: GymBuilderState, gymId: GymId): EquipmentItem[] {
  let byGym = inventoryCache.get(state);
  if (!byGym) {
    byGym = new Map();
    for (const item of state.items) {
      const list = byGym.get(item.gymId);
      if (list) list.push(item);
      else byGym.set(item.gymId, [item]);
    }
    inventoryCache.set(state, byGym);
  }
  return byGym.get(gymId) ?? EMPTY_ITEMS;
}

export function selectActiveGym(state: GymBuilderState): Gym | null {
  return state.gyms.find((g) => g.id === state.activeGymId) ?? null;
}

export const getState = (): GymBuilderState => normalizeState(gymStore.get());
