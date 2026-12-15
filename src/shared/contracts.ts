/**
 * The public API each feature lane must export from src/features/<lane>/index.ts.
 * Other lanes import ONLY from that index (never from a lane's internals).
 * OWNED BY THE ORCHESTRATOR. Do not edit; request changes.
 *
 * Core functions are pure (data in, data out) so they run in vitest without a browser.
 * Lanes add their own React hooks/components on top and may export those too.
 */
import type {
  AvailabilityMark,
  EquipmentItem,
  EquipmentItemId,
  EquipmentStatus,
  EquipmentTypeId,
  Exercise,
  ExerciseId,
  FormReport,
  Gym,
  GymId,
  LoadRecommendation,
  LoadSpec,
  MarkKind,
  Plan,
  RepRange,
  SessionItem,
  SetLog,
  SubstitutionEdge,
  SubstitutionRating,
  TrainingGoal,
  Tutorial,
  UserGoals,
  WeightUnit,
  WorkoutSession,
} from "./types";

// ---- gym-builder: src/features/gym-builder ----
export interface GymBuilderApi {
  listGyms(): Gym[];
  getActiveGymId(): GymId | null;
  /** All rows including removed ones. */
  getInventory(gymId: GymId): EquipmentItem[];
  /** The "actually removed from the gym" state; restore with removed=false. */
  setItemRemoved(itemId: EquipmentItemId, removed: boolean): void;
  subscribe(listener: () => void): () => void;
}

// ---- availability ("taken"): src/features/availability ----
export interface AvailabilityApi {
  /** Pure. Expired marks are ignored. An item is busy only when ALL its units are taken. */
  resolveStatus(
    inventory: EquipmentItem[],
    marks: AvailabilityMark[],
    at: Date,
  ): Map<EquipmentItemId, EquipmentStatus>;
  /** Pure. Equipment types with at least one usable unit right now. */
  availableTypeIds(
    inventory: EquipmentItem[],
    marks: AvailabilityMark[],
    at: Date,
  ): Set<EquipmentTypeId>;
  /**
   * Pure. Applies the policy to the not-yet-done part of a session:
   *  - removed / busy_day            -> substitute
   *  - busy_now / busy_until, style circuit|hiit -> substitute
   *  - busy_now / busy_until, style strength|hypertrophy -> defer later in the session;
   *    substitute only if it cannot be deferred past the expiry
   * Uses the planner's getAlternatives for substitutions. Never mutates its input.
   */
  replanSession(args: {
    session: WorkoutSession;
    inventory: EquipmentItem[];
    marks: AvailabilityMark[];
    at: Date;
    planner: Pick<PlannerApi, "getExercise" | "getAlternatives">;
  }): { session: WorkoutSession; changes: ReplanChange[] };
  mark(args: {
    gymId: GymId;
    equipmentItemId: EquipmentItemId;
    kind: MarkKind;
    until?: Date;
    units?: number;
  }): AvailabilityMark;
  clearMark(markId: string): void;
  listMarks(gymId: GymId): AvailabilityMark[];
  subscribe(listener: () => void): () => void;
}
export interface ReplanChange {
  itemId: SessionItem["id"];
  action: "deferred" | "substituted" | "unresolved";
  from: ExerciseId;
  to?: ExerciseId;
  reason: string;
}

// ---- planner: src/features/planner ----
export interface PlannerApi {
  listExercises(): Exercise[];
  getExercise(id: ExerciseId): Exercise | undefined;
  /** Whole pre-planned, cited substitution graph. */
  listSubstitutionEdges(): SubstitutionEdge[];
  /** Ranked best-first, filtered to exercises doable with `availableTypeIds`. */
  getAlternatives(
    exerciseId: ExerciseId,
    opts: { availableTypeIds: Set<EquipmentTypeId>; exclude?: ExerciseId[]; circuitOnly?: boolean },
  ): SubstitutionEdge[];
  /** For user-chosen alternatives: drives the gentle "suboptimal" warning. */
  rateSubstitution(from: ExerciseId, to: ExerciseId): SubstitutionRating;
  /** True if the exercise can be done with the given equipment types. */
  isDoable(exerciseId: ExerciseId, availableTypeIds: Set<EquipmentTypeId>): boolean;
  listTemplates(): { id: string; name: string; daysPerWeek: number; summary: string; citationIds: string[] }[];
  generatePlan(args: {
    gymId: GymId;
    templateId: string;
    goal: TrainingGoal;
    availableTypeIds: Set<EquipmentTypeId>;
    defaultRepRange?: RepRange;
  }): Plan;
}

// ---- load (rep range / goal -> weight): src/features/load ----
export interface LoadApi {
  getGoals(): UserGoals;
  setGoals(goals: UserGoals): void;
  logSet(log: Omit<SetLog, "id">): SetLog;
  listSetLogs(exerciseId?: ExerciseId): SetLog[];
  /** Pure. */
  recommendLoad(args: {
    exerciseId: ExerciseId;
    repRange: RepRange;
    rir: number;
    history: SetLog[];
    loadSpec?: LoadSpec;
    /** History from the exercise this one substitutes, to seed an estimate. */
    substitutedFromHistory?: { exerciseId: ExerciseId; history: SetLog[] };
    /** Clock for stale-data rules; defaults to the current time. */
    now?: Date;
    /** User's preferred unit when no loadSpec/history decides it. */
    unit?: WeightUnit;
  }): LoadRecommendation;
  subscribe(listener: () => void): () => void;
}

// ---- tutorials: src/features/tutorials ----
export interface TutorialsApi {
  getTutorial(exerciseId: ExerciseId): Tutorial | undefined;
  listTutorialExerciseIds(): ExerciseId[];
}

// ---- form-check: src/features/form-check ----
export interface FormCheckApi {
  /** Exercises the analyser supports. */
  supportedExerciseIds(): ExerciseId[];
  listReports(exerciseId?: ExerciseId): FormReport[];
}
