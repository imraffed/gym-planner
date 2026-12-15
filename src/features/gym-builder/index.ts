/**
 * Public API of the gym-builder lane. Other lanes import ONLY from here.
 * No React / browser-only imports (runs in vitest and SSR). UI lives in ./ui/*.
 */
import type { GymBuilderApi } from "@/shared/contracts";
import type { EquipmentItem, EquipmentItemId, EquipmentTypeId, Gym, GymId, LoadSpec } from "@/shared/types";
import { defaultLoadSpec } from "./load-defaults";
import * as s from "./store";
import type { CatalogEntry, GymBuilderState } from "./types";

const apply = (fn: (state: GymBuilderState) => GymBuilderState) => s.gymStore.set((prev) => fn(s.normalizeState(prev)));

/** The contract every other lane relies on (src/shared/contracts.ts). */
export const gymBuilder: GymBuilderApi = {
  listGyms: () => s.getState().gyms,
  getActiveGymId: () => {
    const state = s.getState();
    return state.gyms.some((g) => g.id === state.activeGymId) ? state.activeGymId : null;
  },
  getInventory: (gymId) => s.selectInventory(s.getState(), gymId),
  setItemRemoved: (itemId, removed) => apply((st) => s.setItemRemoved(st, itemId, removed)),
  subscribe: (listener) => s.gymStore.subscribe(listener),
};

/** Write-side actions used by this lane's own UI (not part of the cross-lane contract). */
export const gymBuilderActions = {
  getState: s.getState,
  createGym(input: { name: string; location?: string }): Gym {
    let gym!: Gym;
    apply((st) => {
      const r = s.createGym(st, input);
      gym = r.gym;
      return r.state;
    });
    return gym;
  },
  updateGym: (gymId: GymId, patch: { name?: string; location?: string }) => apply((st) => s.updateGym(st, gymId, patch)),
  setActiveGym: (gymId: GymId) => apply((st) => s.setActiveGym(st, gymId)),
  deleteGym: (gymId: GymId) => apply((st) => s.deleteGym(st, gymId)),
  addItems(gymId: GymId, inputs: s.NewItemInput[]): EquipmentItem[] {
    let items: EquipmentItem[] = [];
    apply((st) => {
      const r = s.addItems(st, gymId, inputs);
      items = r.items;
      return r.state;
    });
    return items;
  },
  addItem(gymId: GymId, input: s.NewItemInput): EquipmentItem {
    return this.addItems(gymId, [input])[0];
  },
  /** Adds an item and its parts (built-in features, attachments) together. Returns the parent. */
  addItemWithParts(gymId: GymId, parent: s.NewItemInput, parts: s.NewItemInput[]): EquipmentItem {
    let item!: EquipmentItem;
    apply((st) => {
      const r = s.addItemWithParts(st, gymId, parent, parts);
      item = r.parent;
      return r.state;
    });
    return item;
  },
  updateItem: (itemId: EquipmentItemId, patch: s.ItemPatch) => apply((st) => s.updateItem(st, itemId, patch)),
  confirmItem: (itemId: EquipmentItemId) => apply((st) => s.confirmItem(st, itemId)),
  deleteItem: (itemId: EquipmentItemId) => apply((st) => s.deleteItem(st, itemId)),
  answerCatalogPrompt: (gymId: GymId, promptName: string) => apply((st) => s.answerCatalogPrompt(st, gymId, promptName)),
  /** Creates a new gym from a catalog entry (items source "catalog", all flagged to verify). */
  cloneCatalogEntry(entry: CatalogEntry, input: { name?: string; location?: string; unit?: LoadSpec["unit"] } = {}): Gym {
    let gym!: Gym;
    apply((st) => {
      const r = s.cloneCatalogEntry(st, entry, {
        name: input.name,
        location: input.location,
        loadSpecFor: (typeId: EquipmentTypeId) => defaultLoadSpec(typeId, input.unit ?? "lb"),
      });
      gym = r.gym;
      return r.state;
    });
    return gym;
  },
};

export { GymBuilderError, EMPTY_STATE } from "./store";
export type { NewItemInput, ItemPatch } from "./store";
export { defaultLoadSpec, describeLoadSpec, loadValues, validateLoadSpec, DEFAULT_PLATES } from "./load-defaults";
export type * from "./types";
export { EQUIPMENT_MODELS, getModel, modelsForType } from "./models";
export type { EquipmentModel, ModelPart } from "./models";
export { expandModel, itemSpecProvenance, modelLoadSpec, modelTypeIds, searchModels, summarizeUnlocks } from "./model-core";
