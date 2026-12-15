"use client";
/** React bindings for the gym-builder store. Hydration-safe: the server snapshot is always empty. */
import { useSyncExternalStore } from "react";
import type { EquipmentItem, Gym } from "@/shared/types";
import { EMPTY_STATE, getState, gymStore, selectActiveGym, selectInventory } from "./store";
import type { GymBuilderState } from "./types";

const serverSnapshot = () => EMPTY_STATE;

export function useGymState(): GymBuilderState {
  return useSyncExternalStore(gymStore.subscribe, getState, serverSnapshot);
}

/** false on the server and during hydration, true afterwards (to avoid flashing the empty state). */
const noopSubscribe = () => () => {};
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function useActiveGym(): { state: GymBuilderState; gym: Gym | null; inventory: EquipmentItem[] } {
  const state = useGymState();
  const gym = selectActiveGym(state);
  return { state, gym, inventory: gym ? selectInventory(state, gym.id) : selectInventory(state, "") };
}
