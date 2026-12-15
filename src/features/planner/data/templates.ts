/**
 * Plan templates, expressed as SLOTS (movement pattern + target muscle), never as fixed
 * exercises. `prefer` is the order we try when the gym has the equipment (most commonly
 * programmed lift first); if none is doable the generator falls back to any exercise of the
 * pattern, then to the cited substitution graph, then to any exercise for the target muscle,
 * and finally reports the gap instead of faking a fill.
 */
import type { CitationId, ExerciseId, MovementPattern, MuscleGroup } from "@/shared/types";
import type { SlotKind } from "./programming";

export interface Slot {
  label: string;
  patterns: MovementPattern[];
  target: MuscleGroup;
  kind: SlotKind;
  prefer: ExerciseId[];
}
export interface SessionTemplate {
  name: string;
  /** 0 = Monday … 6 = Sunday. */
  weekday: number;
  slots: Slot[];
}
export interface PlanTemplate {
  id: string;
  name: string;
  daysPerWeek: number;
  summary: string;
  /** Rule keys (./programming RULES) whose sources back this template's structure. */
  rules: ("splits" | "frequency" | "volume" | "minDose" | "order")[];
  sessions: SessionTemplate[];
  citationIds?: CitationId[];
}

const s = (label: string, patterns: MovementPattern[], target: MuscleGroup, kind: SlotKind, prefer: ExerciseId[]): Slot => ({ label, patterns, target, kind, prefer });

// ---- reusable slots ----
const SQUAT = s("Squat", ["squat"], "quads", "main", ["barbell-back-squat", "hack-squat", "leg-press", "smith-machine-squat", "goblet-squat", "bodyweight-squat"]);
const SQUAT_2 = s("Squat variation", ["squat", "lunge"], "quads", "main", ["leg-press", "hack-squat", "barbell-front-squat", "pendulum-squat", "belt-squat", "smith-machine-squat", "goblet-squat", "bodyweight-squat"]);
const HINGE = s("Hip hinge", ["hip_hinge"], "hamstrings", "main", ["romanian-deadlift", "conventional-deadlift", "trap-bar-deadlift", "good-morning", "single-leg-romanian-deadlift", "cable-pull-through", "back-extension"]);
const DEADLIFT = s("Deadlift", ["hip_hinge"], "glutes", "main", ["conventional-deadlift", "trap-bar-deadlift", "romanian-deadlift", "kettlebell-swing", "cable-pull-through", "back-extension"]);
const SINGLE_LEG = s("Single-leg", ["lunge"], "quads", "accessory", ["bulgarian-split-squat", "dumbbell-lunge", "step-up", "bodyweight-reverse-lunge"]);
const GLUTE = s("Glute hip extension", ["hip_extension"], "glutes", "accessory", ["barbell-hip-thrust", "machine-hip-thrust", "dumbbell-hip-thrust", "cable-glute-kickback", "machine-glute-kickback", "glute-bridge"]);
const LEG_CURL = s("Leg curl", ["knee_flexion"], "hamstrings", "isolation", ["seated-leg-curl", "lying-leg-curl", "glute-ham-raise", "stability-ball-leg-curl", "nordic-hamstring-curl"]);
const LEG_EXT = s("Knee extension", ["knee_extension"], "quads", "isolation", ["leg-extension", "reverse-nordic"]);
const CALF = s("Calf raise", ["plantar_flexion"], "calves", "isolation", ["machine-standing-calf-raise", "leg-press-calf-raise", "smith-machine-calf-raise", "machine-seated-calf-raise", "dumbbell-calf-raise", "bodyweight-calf-raise"]);
const CALF_2 = s("Calf raise", ["plantar_flexion"], "calves", "isolation", ["machine-seated-calf-raise", "machine-standing-calf-raise", "leg-press-calf-raise", "dumbbell-calf-raise", "bodyweight-calf-raise"]);

const BENCH = s("Horizontal press", ["horizontal_push"], "chest", "main", ["barbell-bench-press", "dumbbell-bench-press", "machine-chest-press", "plate-loaded-chest-press", "smith-machine-bench-press", "push-up"]);
const INCLINE = s("Incline press", ["horizontal_push"], "chest", "accessory", ["incline-dumbbell-press", "incline-barbell-bench-press", "plate-loaded-incline-press", "machine-chest-press", "dumbbell-bench-press", "dip", "push-up"]);
const FLY = s("Chest fly", ["chest_fly"], "chest", "isolation", ["cable-fly", "pec-deck-fly", "dumbbell-fly"]);
const OHP = s("Overhead press", ["vertical_push"], "front_delts", "main", ["barbell-overhead-press", "dumbbell-shoulder-press", "machine-shoulder-press", "plate-loaded-shoulder-press", "smith-machine-shoulder-press", "landmine-press", "pike-push-up"]);
const OHP_2 = s("Overhead press", ["vertical_push"], "front_delts", "accessory", ["dumbbell-shoulder-press", "machine-shoulder-press", "plate-loaded-shoulder-press", "barbell-overhead-press", "smith-machine-shoulder-press", "landmine-press", "pike-push-up"]);
const LATERAL = s("Lateral raise", ["shoulder_abduction"], "side_delts", "isolation", ["dumbbell-lateral-raise", "cable-lateral-raise", "machine-lateral-raise", "band-lateral-raise"]);
const TRICEPS = s("Triceps extension", ["elbow_extension"], "triceps", "isolation", ["cable-triceps-pushdown", "machine-triceps-extension", "skull-crusher", "dumbbell-overhead-triceps-extension", "band-triceps-pushdown", "bench-dip", "diamond-push-up"]);
const TRICEPS_OH = s("Overhead triceps extension", ["elbow_extension"], "triceps", "isolation", ["overhead-cable-triceps-extension", "dumbbell-overhead-triceps-extension", "skull-crusher", "machine-triceps-extension", "cable-triceps-pushdown", "diamond-push-up"]);

const PULLDOWN = s("Vertical pull", ["vertical_pull"], "lats", "main", ["lat-pulldown", "pull-up", "plate-loaded-pulldown", "assisted-pull-up", "chin-up", "single-arm-cable-pulldown", "band-lat-pulldown"]);
const PULLUP = s("Vertical pull", ["vertical_pull"], "lats", "main", ["pull-up", "chin-up", "assisted-pull-up", "lat-pulldown", "plate-loaded-pulldown", "single-arm-cable-pulldown", "band-lat-pulldown"]);
const ROW = s("Row", ["horizontal_pull"], "upper_back", "main", ["barbell-bent-over-row", "seated-cable-row", "t-bar-row", "dumbbell-row", "machine-seated-row", "plate-loaded-row", "standing-cable-row", "inverted-row", "band-row"]);
const ROW_2 = s("Supported row", ["horizontal_pull"], "upper_back", "accessory", ["seated-cable-row", "machine-seated-row", "plate-loaded-row", "chest-supported-dumbbell-row", "dumbbell-row", "standing-cable-row", "inverted-row", "band-row"]);
const REAR_DELT = s("Rear delts", ["shoulder_horizontal_abduction"], "rear_delts", "isolation", ["face-pull", "machine-reverse-fly", "cable-reverse-fly", "dumbbell-reverse-fly", "band-pull-apart", "prone-t-raise"]);
const CURL = s("Biceps curl", ["elbow_flexion"], "biceps", "isolation", ["barbell-curl", "dumbbell-curl", "cable-curl", "machine-biceps-curl", "preacher-curl", "band-curl"]);
const CURL_2 = s("Biceps curl", ["elbow_flexion"], "biceps", "isolation", ["incline-dumbbell-curl", "hammer-curl", "cable-curl", "preacher-curl", "machine-biceps-curl", "dumbbell-curl", "band-curl"]);

const ABS = s("Abs", ["trunk_flexion"], "abs", "core", ["cable-crunch", "machine-ab-crunch", "hanging-leg-raise", "captains-chair-leg-raise", "stability-ball-crunch", "crunch"]);
const ABS_2 = s("Abs", ["trunk_flexion"], "abs", "core", ["hanging-leg-raise", "captains-chair-leg-raise", "cable-crunch", "machine-ab-crunch", "reverse-crunch"]);

const PUSH_A: Slot[] = [BENCH, OHP_2, INCLINE, LATERAL, TRICEPS, TRICEPS_OH];
const PULL_A: Slot[] = [PULLDOWN, ROW, ROW_2, REAR_DELT, CURL, CURL_2];
const LEGS_A: Slot[] = [SQUAT, HINGE, SINGLE_LEG, LEG_CURL, LEG_EXT, CALF, ABS];
const PUSH_B: Slot[] = [OHP, INCLINE, FLY, LATERAL, TRICEPS_OH, TRICEPS];
const PULL_B: Slot[] = [ROW, PULLUP, ROW_2, REAR_DELT, CURL_2, CURL];
const LEGS_B: Slot[] = [DEADLIFT, SQUAT_2, GLUTE, LEG_EXT, LEG_CURL, CALF_2, ABS_2];

export const TEMPLATES: PlanTemplate[] = [
  {
    id: "full-body-3",
    name: "Full body · 3 days",
    daysPerWeek: 3,
    summary: "Every major muscle group three times a week across three varied whole-body sessions, with a rest day between. The simplest schedule to keep up, and a good default if you are newer to lifting.",
    rules: ["splits", "frequency", "volume"],
    sessions: [
      { name: "Full body A", weekday: 0, slots: [SQUAT, BENCH, ROW_2, LEG_CURL, LATERAL, CURL, ABS] },
      { name: "Full body B", weekday: 2, slots: [HINGE, OHP, PULLDOWN, SINGLE_LEG, FLY, TRICEPS, CALF] },
      { name: "Full body C", weekday: 4, slots: [SQUAT_2, INCLINE, PULLUP, GLUTE, REAR_DELT, CURL_2, TRICEPS_OH] },
    ],
  },
  {
    id: "upper-lower-4",
    name: "Upper / lower · 4 days",
    daysPerWeek: 4,
    summary: "Two upper-body and two lower-body sessions a week, so each muscle group is trained twice with more sets per session than a full-body day allows.",
    rules: ["splits", "frequency", "volume"],
    sessions: [
      { name: "Upper A", weekday: 0, slots: [BENCH, ROW, OHP_2, PULLDOWN, LATERAL, TRICEPS, CURL] },
      { name: "Lower A", weekday: 1, slots: [SQUAT, HINGE, SINGLE_LEG, LEG_CURL, CALF, ABS] },
      { name: "Upper B", weekday: 3, slots: [OHP, PULLUP, INCLINE, ROW_2, REAR_DELT, CURL_2, TRICEPS_OH] },
      { name: "Lower B", weekday: 4, slots: [DEADLIFT, SQUAT_2, GLUTE, LEG_EXT, LEG_CURL, CALF_2, ABS_2] },
    ],
  },
  {
    id: "ppl-6",
    name: "Push / pull / legs · 6 days",
    daysPerWeek: 6,
    summary: "Pushing muscles, pulling muscles and legs each get their own day, run twice a week. The most weekly sets of the three layouts; it needs six days.",
    rules: ["splits", "frequency", "volume"],
    sessions: [
      { name: "Push A", weekday: 0, slots: PUSH_A },
      { name: "Pull A", weekday: 1, slots: PULL_A },
      { name: "Legs A", weekday: 2, slots: LEGS_A },
      { name: "Push B", weekday: 3, slots: PUSH_B },
      { name: "Pull B", weekday: 4, slots: PULL_B },
      { name: "Legs B", weekday: 5, slots: LEGS_B },
    ],
  },
  {
    id: "ppl-3",
    name: "Push / pull / legs · 3 days",
    daysPerWeek: 3,
    summary: "The same push, pull and legs days run once a week. Each muscle group is trained once weekly, so weekly sets are lower than the other layouts; a time-efficient option.",
    rules: ["splits", "minDose", "volume"],
    sessions: [
      { name: "Push", weekday: 0, slots: PUSH_A },
      { name: "Pull", weekday: 2, slots: PULL_A },
      { name: "Legs", weekday: 4, slots: LEGS_A },
    ],
  },
];
