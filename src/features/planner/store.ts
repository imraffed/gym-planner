/** Planner lane persistence (browser localStorage through the shared store). */
import { createStore } from "@/shared/storage";
import type { ExerciseId, Plan, SessionItem, TrainingGoal, WorkoutSession } from "@/shared/types";
import type { PlanReport } from "./generate";

export interface PlannerState {
  templateId: string;
  goal: TrainingGoal;
  /**
   * The week as generated, plus the user's own swaps and ticks. Never holds availability's
   * temporary adjustments: those are derived on screen (see session-view.ts).
   */
  plan: Plan | null;
  report: PlanReport | null;
  /** Sorted equipment type ids the plan was built for; used to spot a changed gym. */
  builtFor: string[];
  activeSessionId: string | null;
}

export const INITIAL_STATE: PlannerState = {
  templateId: "full-body-3",
  goal: "hypertrophy",
  plan: null,
  report: null,
  builtFor: [],
  activeSessionId: null,
};

export const plannerStore = createStore<PlannerState>("planner", "state", INITIAL_STATE);

/** Pure helpers over a plan (unit-tested). None mutate their input. */
export function mapSession(plan: Plan, sessionId: string, fn: (s: WorkoutSession) => WorkoutSession): Plan {
  return { ...plan, sessions: plan.sessions.map((s) => (s.id === sessionId ? fn(s) : s)) };
}
export function mapItem(plan: Plan, sessionId: string, itemId: string, fn: (i: SessionItem) => SessionItem): Plan {
  return mapSession(plan, sessionId, (s) => ({ ...s, items: s.items.map((i) => (i.id === itemId ? fn(i) : i)) }));
}
export function swapItem(item: SessionItem, to: ExerciseId, source: "auto" | "manual"): SessionItem {
  const original = item.substitutedFrom ?? item.exerciseId;
  const next: SessionItem = { ...item, repRange: { ...item.repRange }, exerciseId: to };
  delete next.deferred;
  if (to === original) {
    delete next.substitutedFrom;
    delete next.substitutionSource;
  } else {
    next.substitutedFrom = original;
    next.substitutionSource = source;
  }
  return next;
}
/** New week: clear the ticks, and put back any stand-in that was only there because a machine was taken. */
export function resetWeek(plan: Plan): Plan {
  return {
    ...plan,
    sessions: plan.sessions.map((s) => ({
      ...s,
      items: s.items.map((i) => ({ ...(i.substitutedFrom && i.substitutionSource === "auto" ? swapItem(i, i.substitutedFrom, "auto") : i), done: false })),
    })),
  };
}
