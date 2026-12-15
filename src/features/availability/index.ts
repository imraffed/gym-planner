/**
 * Availability ("taken") lane — public API. No React/browser-only imports here; UI is in ./ui.
 * Policy table and details: ./core.ts. Store behaviour and the "now" TTL: ./store.ts.
 */
import type { AvailabilityApi } from "@/shared/contracts";
import { availableTypeIds, replanSession, resolveStatus } from "./core";
import { clearMark, listMarks, mark, subscribe } from "./store";

export const availability: AvailabilityApi = {
  resolveStatus,
  availableTypeIds,
  replanSession,
  mark,
  clearMark,
  // Wrapped so it is safe as an array callback (the store version takes an optional clock).
  listMarks: (gymId) => listMarks(gymId),
  subscribe,
};

// Extras beyond the contract (optional for other lanes).
export {
  ESTIMATED_SECONDS_PER_SET,
  equipmentLabel,
  estimateItemSeconds,
  exerciseBlock,
  formatClock,
  isMarkActive,
  nextExpiry,
  resolveDetail,
} from "./core";
export type { ExerciseBlock, ItemAvailability } from "./core";
export {
  DEFAULT_NOW_TTL_MIN,
  MAX_NOW_TTL_MIN,
  MIN_NOW_TTL_MIN,
  clearMarksForItem,
  endOfLocalDay,
  getMarksSnapshot,
  getNowTtlMinutes,
  getSettings,
  pruneExpired,
  setNowTtlMinutes,
  subscribeSettings,
} from "./store";
export type { AvailabilitySettings } from "./store";
