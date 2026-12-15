/**
 * Goals and set logs, persisted through the shared store under the "load" namespace.
 * No React/browser imports: runs in vitest (in-memory backend) and in the browser.
 */
import { createStore, newId } from "@/shared/storage";
import type { ExerciseId, RepRange, SetLog, TrainingGoal, UserGoals, WeightUnit } from "@/shared/types";
import { GOAL_DEFAULTS } from "./rules";

export const DEFAULT_GOALS: UserGoals = {
  goal: "hypertrophy",
  repRange: { ...GOAL_DEFAULTS.hypertrophy.repRange },
  rir: GOAL_DEFAULTS.hypertrophy.rir,
  unit: "lb",
  perExercise: {},
};
export const EMPTY_LOGS: SetLog[] = [];

export const goalsStore = createStore<UserGoals>("load", "goals", DEFAULT_GOALS);
export const setLogsStore = createStore<SetLog[]>("load", "set-logs", EMPTY_LOGS);

const GOALS: TrainingGoal[] = ["strength", "hypertrophy", "endurance", "general"];
export const MAX_REPS = 50;
export const MAX_RIR = 6;

const clampInt = (n: unknown, lo: number, hi: number, fallback: number) => {
  const x = typeof n === "number" && Number.isFinite(n) ? Math.round(n) : fallback;
  return Math.min(hi, Math.max(lo, x));
};
export function cleanRepRange(r: Partial<RepRange> | undefined, fallback: RepRange): RepRange {
  const a = clampInt(r?.min, 1, MAX_REPS, fallback.min);
  const b = clampInt(r?.max, 1, MAX_REPS, fallback.max);
  return { min: Math.min(a, b), max: Math.max(a, b) };
}

/** Repairs anything malformed (old/corrupt localStorage, bad caller input) into a valid UserGoals. */
export function cleanGoals(g: Partial<UserGoals> | null | undefined): UserGoals {
  const goal = g && GOALS.includes(g.goal as TrainingGoal) ? (g.goal as TrainingGoal) : DEFAULT_GOALS.goal;
  const d = GOAL_DEFAULTS[goal];
  const perExercise: UserGoals["perExercise"] = {};
  for (const [id, o] of Object.entries(g?.perExercise ?? {})) {
    if (!o || typeof o !== "object") continue;
    const entry: { repRange?: RepRange; rir?: number } = {};
    if (o.repRange) entry.repRange = cleanRepRange(o.repRange, d.repRange);
    if (o.rir !== undefined) entry.rir = clampInt(o.rir, 0, MAX_RIR, d.rir);
    if (entry.repRange || entry.rir !== undefined) perExercise[id] = entry;
  }
  return {
    goal,
    repRange: cleanRepRange(g?.repRange, d.repRange),
    rir: clampInt(g?.rir, 0, MAX_RIR, d.rir),
    unit: g?.unit === "kg" ? "kg" : "lb",
    perExercise,
  };
}

export const getGoals = (): UserGoals => cleanGoals(goalsStore.get());
export const setGoals = (goals: UserGoals): void => goalsStore.set(cleanGoals(goals));

/** Switching goal resets the global rep range and RIR to that goal's defaults; per-exercise overrides stay. */
export function goalsWithGoal(goals: UserGoals, goal: TrainingGoal): UserGoals {
  const d = GOAL_DEFAULTS[goal];
  return { ...goals, goal, repRange: { ...d.repRange }, rir: d.rir };
}

/** The rep range and RIR that apply to one exercise: its override if set, else the global setting. */
export function targetFor(goals: UserGoals, exerciseId: ExerciseId): { repRange: RepRange; rir: number; overridden: boolean } {
  const o = goals.perExercise[exerciseId];
  return {
    repRange: o?.repRange ?? goals.repRange,
    rir: o?.rir ?? goals.rir,
    overridden: !!o && (o.repRange !== undefined || o.rir !== undefined),
  };
}

const isUnit = (u: unknown): u is WeightUnit => u === "lb" || u === "kg";

export function logSet(log: Omit<SetLog, "id">): SetLog {
  if (!log.exerciseId) throw new Error("logSet: exerciseId is required");
  if (!Number.isFinite(log.load) || log.load < 0) throw new Error("logSet: load must be a number >= 0");
  if (!Number.isFinite(log.reps) || log.reps < 1) throw new Error("logSet: reps must be >= 1");
  if (!isUnit(log.unit)) throw new Error("logSet: unit must be lb or kg");
  if (Number.isNaN(Date.parse(log.performedAt))) throw new Error("logSet: performedAt must be an ISO date-time");
  const entry: SetLog = {
    id: newId(),
    exerciseId: log.exerciseId,
    performedAt: log.performedAt,
    load: log.load,
    unit: log.unit,
    reps: Math.round(log.reps),
  };
  if (log.equipmentItemId) entry.equipmentItemId = log.equipmentItemId;
  if (log.rir !== undefined && Number.isFinite(log.rir)) entry.rir = Math.max(0, Math.round(log.rir));
  setLogsStore.set((prev) => [...(Array.isArray(prev) ? prev : []), entry]);
  return entry;
}

const readLogs = (): SetLog[] => {
  const v = setLogsStore.get();
  return Array.isArray(v) ? v : EMPTY_LOGS;
};

/** Oldest first. */
export function listSetLogs(exerciseId?: ExerciseId): SetLog[] {
  const all = readLogs();
  const out = exerciseId ? all.filter((l) => l.exerciseId === exerciseId) : [...all];
  return out.sort((a, b) => Date.parse(a.performedAt) - Date.parse(b.performedAt));
}

export function removeSetLog(id: string): void {
  setLogsStore.set((prev) => (Array.isArray(prev) ? prev.filter((l) => l.id !== id) : []));
}

export function subscribe(listener: () => void): () => void {
  const a = goalsStore.subscribe(listener);
  const b = setLogsStore.subscribe(listener);
  return () => {
    a();
    b();
  };
}
