/**
 * Load lane public API: goals, set logs and the weight recommendation.
 * No React/browser-only imports here (runs in vitest); components live in ./ui.tsx.
 */
import type { LoadApi } from "@/shared/contracts";
import { recommendLoadAt } from "./recommend";
import { getGoals, listSetLogs, logSet, setGoals, subscribe } from "./store";

export const load: LoadApi = {
  getGoals,
  setGoals,
  logSet,
  listSetLogs,
  /** Pure apart from reading the clock; use `recommendLoadAt` to pass `now` (and a preferred unit) explicitly. */
  recommendLoad: (args) => recommendLoadAt(args),
  subscribe,
};

export { recommendLoadAt, estimateOneRepMax, loadForRepsToFailure } from "./recommend";
export type { RecommendArgs } from "./recommend";
export { targetFor, goalsWithGoal, removeSetLog, DEFAULT_GOALS } from "./store";
export { GOAL_DEFAULTS } from "./rules";
export { convertLoad, formatLoad, snapDown } from "./snap";
