/**
 * Canonical data types shared by every feature lane.
 * OWNED BY THE ORCHESTRATOR. Feature sessions must not edit this file;
 * request changes via docs/requests/<lane>.md and your final report.
 */

// ---------- IDs (plain strings, kebab-case, stable forever) ----------
export type EquipmentTypeId = string; // key of EQUIPMENT_TYPES in ./equipment-types.ts
export type EquipmentItemId = string; // one inventory row in one gym (uuid)
export type GymId = string;
export type ExerciseId = string; // e.g. "barbell-back-squat"
export type CitationId = string; // e.g. "schoenfeld-2017-volume-dose-response"
export type ISODateTime = string; // new Date().toISOString()
export type DayKey = string; // local calendar day "YYYY-MM-DD"

export const MUSCLE_GROUPS = [
  "chest",
  "front_delts",
  "side_delts",
  "rear_delts",
  "lats",
  "upper_back", // traps, rhomboids
  "lower_back", // spinal erectors
  "biceps",
  "triceps",
  "forearms",
  "abs",
  "obliques",
  "glutes",
  "quads",
  "hamstrings",
  "adductors",
  "abductors",
  "calves",
  "hip_flexors",
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export const MOVEMENT_PATTERNS = [
  "squat",
  "hip_hinge",
  "lunge",
  "knee_extension",
  "knee_flexion",
  "hip_extension",
  "hip_abduction",
  "hip_adduction",
  "horizontal_push",
  "vertical_push",
  "horizontal_pull",
  "vertical_pull",
  "elbow_flexion",
  "elbow_extension",
  "shoulder_abduction",
  "shoulder_horizontal_abduction",
  "chest_fly",
  "plantar_flexion",
  "trunk_flexion",
  "trunk_rotation",
  "trunk_stability",
  "carry",
  "conditioning",
] as const;
export type MovementPattern = (typeof MOVEMENT_PATTERNS)[number];

export type WeightUnit = "lb" | "kg";

// ---------- Citations (every exercise-science claim needs one) ----------
export interface Citation {
  id: CitationId;
  authors: string; // "Schoenfeld BJ, Ogborn D, Krieger JW"
  year: number;
  title: string;
  journal: string;
  doi?: string;
  pmid?: string;
  url: string; // https://doi.org/... or https://pubmed.ncbi.nlm.nih.gov/...
  studyType:
    | "meta_analysis"
    | "systematic_review"
    | "rct"
    | "crossover"
    | "emg"
    | "biomechanics"
    | "cohort"
    | "position_stand"
    | "narrative_review"
    | "textbook";
  /** The specific claim in this app that this source supports, in one sentence. */
  supports: string;
  /**
   * true ONLY if, during this project, the DOI/PMID was fetched, resolved to this
   * paper, and its abstract/full text was read and supports `supports`.
   * Citations recalled from memory are verified:false and never shown in the UI.
   */
  verified: boolean;
  verifiedOn?: DayKey;
}

// ---------- Gym & equipment (gym-builder lane is source of truth) ----------
/**
 * How a piece of equipment can be loaded. Semantics (agreed by gym-builder and load):
 * - `values`, when present, is the complete list of settable loads and overrides min/max/increment.
 * - `min` / `max` are TOTAL loads as the user would log them; for `plate_loaded` they include `baseWeight`.
 * - `increment` is the smallest TOTAL change (barbell: one pair of the smallest plates).
 * - `fixed_set` (dumbbells, kettlebells) loads are PER implement.
 * - Trust `kind` over the equipment type's category (e.g. `leg-press-machine` may be stack or plate_loaded).
 */
export interface LoadSpec {
  unit: WeightUnit;
  kind: "stack" | "plate_loaded" | "fixed_set" | "bodyweight" | "bands" | "other";
  min?: number;
  max?: number;
  increment?: number;
  /** Explicit available loads (e.g. dumbbell rack 5..100). Overrides min/max/increment. */
  values?: number[];
  /** Empty implement weight for plate-loaded (bar, sled). */
  baseWeight?: number;
}

export interface EquipmentItem {
  id: EquipmentItemId;
  gymId: GymId;
  typeId: EquipmentTypeId;
  label?: string; // user-facing nickname
  /** Manufacturer and model when known, e.g. "Titan Fitness" / "T-3 Series Power Rack". */
  brand?: string;
  model?: string;
  /** Id of the entry in gym-builder's sourced model catalog this item was created from. */
  modelRef?: string;
  /**
   * Set on an item that is physically part of another item (a rack's built-in pull-up bar,
   * a lat-pulldown attachment). When the parent is busy or removed, so is this item.
   */
  parentItemId?: EquipmentItemId;
  quantity: number; // >= 1
  loadSpec?: LoadSpec;
  /** Permanently gone from this gym (set via the "taken → removed" flow). */
  removed: boolean;
  source: "photo" | "manual" | "catalog";
  /** 0..1 for photo-recognised items; undefined otherwise. */
  confidence?: number;
  addedAt: ISODateTime;
}

export interface Gym {
  id: GymId;
  name: string;
  location?: string;
  catalogRef?: string; // id of the public catalog entry this was cloned from
  createdAt: ISODateTime;
}

// ---------- Availability ("taken") ----------
export type MarkKind = "now" | "until" | "day";
export interface AvailabilityMark {
  id: string;
  gymId: GymId;
  equipmentItemId: EquipmentItemId;
  kind: MarkKind;
  units: number; // how many of item.quantity are taken (default: all)
  createdAt: ISODateTime;
  /** kind "until": explicit end. kind "now": createdAt + default TTL. kind "day": end of local day. */
  expiresAt: ISODateTime;
}
export type EquipmentStatus = "available" | "busy_now" | "busy_until" | "busy_day" | "removed";

// ---------- Exercises & substitution graph (planner lane is source of truth) ----------
export interface Exercise {
  id: ExerciseId;
  name: string;
  movementPattern: MovementPattern;
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  /**
   * Equipment needed. Outer array = alternatives (any one option works),
   * inner array = all types required together. [] or [[]] = bodyweight/no equipment.
   */
  equipmentOptions: EquipmentTypeId[][];
  unilateral: boolean;
  compound: boolean;
  /** Suitable for fast transitions (circuit / HIIT). */
  circuitFriendly: boolean;
  citationIds: CitationId[];
}

export type SubstitutionQuality = "good" | "acceptable" | "suboptimal";
export interface SubstitutionEdge {
  from: ExerciseId;
  to: ExerciseId;
  quality: SubstitutionQuality;
  /** 0..1 similarity used for ranking. */
  score: number;
  rationale: string; // one sentence, shown to the user
  citationIds: CitationId[]; // must be non-empty
  /** Kind of evidence behind the edge: head-to-head training study, EMG comparison, or shared joint action. */
  evidence?: "trial" | "emg" | "joint_action";
}
export interface SubstitutionRating {
  quality: SubstitutionQuality | "unknown";
  reason: string;
  citationIds: CitationId[];
}

// ---------- Plans & sessions ----------
export type SessionStyle = "strength" | "hypertrophy" | "circuit" | "hiit";
export interface RepRange {
  min: number;
  max: number;
}
export type TrainingGoal = "strength" | "hypertrophy" | "endurance" | "general";

export interface SessionItem {
  id: string;
  exerciseId: ExerciseId;
  sets: number;
  repRange: RepRange;
  restSec: number;
  /** What `repRange` counts. Default "reps"; "seconds" for timed work (planks, carries). */
  unit?: "reps" | "seconds";
  /** Reps in reserve target. */
  rir?: number;
  /** Set when this item replaced another because equipment was unavailable or by user choice. */
  substitutedFrom?: ExerciseId;
  substitutionSource?: "auto" | "manual";
  /** Set when moved later in the session to wait for a machine. */
  deferred?: boolean;
  done?: boolean;
}
export interface WorkoutSession {
  id: string;
  gymId: GymId;
  dayKey: DayKey;
  name: string; // "Upper A"
  style: SessionStyle;
  items: SessionItem[];
}
export interface Plan {
  id: string;
  gymId: GymId;
  templateId: string; // e.g. "upper-lower-4", "ppl-6", "full-body-3"
  goal: TrainingGoal;
  daysPerWeek: number;
  sessions: WorkoutSession[]; // one training week
  citationIds: CitationId[];
  createdAt: ISODateTime;
}

// ---------- Load recommendation & logging (load lane is source of truth) ----------
export interface SetLog {
  id: string;
  exerciseId: ExerciseId;
  equipmentItemId?: EquipmentItemId;
  performedAt: ISODateTime;
  load: number;
  unit: WeightUnit;
  reps: number;
  rir?: number;
}
export interface UserGoals {
  goal: TrainingGoal;
  /** Default rep range; per-exercise overrides allowed. */
  repRange: RepRange;
  rir: number;
  unit: WeightUnit;
  perExercise: Record<ExerciseId, { repRange?: RepRange; rir?: number }>;
}
export interface LoadRecommendation {
  load: number | null; // null = not enough data; UI shows `howToFind`
  unit: WeightUnit;
  /** Already snapped to a load the equipment can actually be set to. */
  snappedToEquipment: boolean;
  basis: "history" | "estimated_1rm" | "user_entered_1rm" | "starting_protocol";
  confidence: "high" | "medium" | "low";
  explanation: string;
  howToFind?: string; // starting protocol when no history
  citationIds: CitationId[];
}

// ---------- Tutorials (tutorials lane is source of truth) ----------
export interface MediaAsset {
  kind: "image" | "video" | "external_video";
  src: string; // /tutorials/... under public/, or https URL for external
  alt: string;
  credit: string; // creator / licence / "AI-generated illustration"
  aiGenerated: boolean;
  /** Human review of the media against the written cues. */
  reviewedBy?: string;
  reviewedOn?: DayKey;
}
export interface FormCue {
  id: string; // stable, e.g. "knees-track-toes"
  text: string;
  phase?: "setup" | "eccentric" | "bottom" | "concentric" | "top";
  /** "coaching" = convention, shown labelled as such and never worded as fact; "evidence" needs verified citations. */
  kind?: "evidence" | "coaching";
  citationIds: CitationId[];
}
export interface Tutorial {
  exerciseId: ExerciseId;
  setup: string[];
  execution: string[];
  cues: FormCue[];
  commonMistakes: { id: string; text: string; fix: string; citationIds: CitationId[] }[];
  media: MediaAsset[];
  citationIds: CitationId[];
}

// ---------- Form check (form-check lane is source of truth) ----------
export interface FormFinding {
  severity: "good" | "minor" | "major";
  title: string;
  detail: string;
  /** Seconds into the clip, if localisable. */
  atSec?: number;
  relatedCueId?: string; // FormCue.id from the tutorial
  /** As FormCue.kind: uncited findings are allowed only as labelled "coaching" convention, never injury/factual claims. */
  kind?: "evidence" | "coaching";
  citationIds: CitationId[];
}
export interface FormReport {
  exerciseId: ExerciseId;
  repsDetected?: number;
  findings: FormFinding[];
  /** What the analysis could not judge (camera angle, occlusion, ...). */
  limitations: string[];
  createdAt: ISODateTime;
}
