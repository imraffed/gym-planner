/**
 * Programming rules the generator encodes, each tied to sources in ../citations.ts.
 * Evidence notes: docs/research/planner/programming.md. Where a number is a convention
 * inside an evidence-backed range rather than a finding, `convention: true` says so and
 * the UI words it that way.
 */
import type { CitationId, Exercise, MuscleGroup, RepRange, SessionStyle, TrainingGoal } from "@/shared/types";

export type RuleKey =
  | "volume"
  | "minDose"
  | "frequency"
  | "load"
  | "rest"
  | "failure"
  | "order"
  | "splits"
  | "equipment"
  | "bodyweight"
  | "volumeCounting";

export interface Rule {
  claim: string;
  citationIds: CitationId[];
  convention?: string;
}

/** Each claim is worded to what the cited abstracts say (see docs/research/planner/programming.md). */
export const RULES: Record<RuleKey, Rule> = {
  volume: {
    claim: "More weekly sets per muscle group build more muscle, with diminishing returns; meta-analyses and the ACSM position stand point to about 10 or more weekly sets per muscle group for growth. Strength needs fewer sets.",
    citationIds: ["schoenfeld-2017-volume-dose-response", "pelland-2026-volume-frequency-dose-response", "bernardez-vazquez-2022-hypertrophy-umbrella", "currier-2026-acsm-position-stand"],
    convention: "The 6-set weekly target used for the strength and general-fitness goals is our choice between the 4-set minimum and the 10-set growth target, not a published threshold.",
  },
  minDose: {
    claim: "When time or equipment is short, about 4 weekly sets per muscle group is a reasonable minimum, and even single hard sets build some strength.",
    citationIds: ["iversen-2021-time-efficient", "androulakis-korakakis-2020-minimum-dose"],
  },
  frequency: {
    claim: "With weekly sets equal, how many days a muscle is trained makes little difference to growth, so the schedule can fit your week; guidelines suggest training each major muscle group on at least 2 days a week.",
    citationIds: ["schoenfeld-2019-frequency-hypertrophy", "grgic-2018-frequency-strength", "garber-2011-acsm-exercise-quantity", "currier-2026-acsm-position-stand"],
  },
  load: {
    claim: "Heavier loads and lower reps build maximal strength best; muscle growth is similar across a wide range of reps when sets are hard; lighter loads for more than 15 reps with short rests are the usual prescription for muscular endurance.",
    citationIds: ["schoenfeld-2017-low-high-load", "lopez-2021-load-network", "currier-2023-prescription-network", "acsm-2009-progression-models", "schoenfeld-2021-repetition-continuum"],
    convention: "The exact rep ranges per goal (for example 3-6 or 6-10) are conventional choices inside those evidence-backed zones.",
  },
  rest: {
    claim: "For strength, trained lifters do best resting more than 2 minutes between sets; for muscle growth, resting more than 60 seconds helps a little with no clear extra benefit past about 90 seconds; short rests are used for endurance work.",
    citationIds: ["grgic-2018-rest-interval-strength", "singer-2024-rest-interval-hypertrophy", "acsm-2009-progression-models"],
    convention: "The exact seconds shown are round numbers inside those ranges.",
  },
  failure: {
    claim: "You don't need to train to failure: stopping a rep or two short gives similar strength gains, while growth improves somewhat as sets end closer to failure. People tend to underestimate the reps they have left by about one.",
    citationIds: ["grgic-2022-failure-nonfailure", "refalo-2023-proximity-failure", "robinson-2024-proximity-failure-dose-response", "halperin-2022-predicting-repetitions-failure", "zourdos-2016-rir-rpe-scale"],
    convention: "The exact reps-in-reserve number per goal (1 or 2) is a conventional choice; the evidence supports stopping near, not at, failure.",
  },
  order: {
    claim: "Multi-joint lifts come first: strength improves most in the exercises done early in a session, while exercise order makes no clear difference to muscle growth.",
    citationIds: ["nunes-2021-exercise-order", "acsm-2009-progression-models"],
  },
  splits: {
    claim: "Full-body and split routines produce similar strength and muscle gains when weekly sets are equal, so the best layout is the one that fits your week.",
    citationIds: ["ramos-campo-2024-split-full-body", "schoenfeld-2019-frequency-hypertrophy"],
  },
  equipment: {
    claim: "Machines and free weights build similar muscle; strength gains are largest on the kind of equipment you train with.",
    citationIds: ["haugen-2023-free-weight-machine", "heidel-2022-machines-free-weights"],
  },
  bodyweight: {
    claim: "With no added weight the load is light for most people, so these are prescribed for more reps, taken close to failure: muscle growth is similar with light and heavy loads when sets are hard, although heavy loads build more maximal strength.",
    citationIds: ["schoenfeld-2017-low-high-load", "lopez-2021-load-network", "iversen-2021-time-efficient"],
    convention: "The 12-25 rep range for unloaded exercises, and 3-8 for bodyweight moves most people find very hard (Nordic curl, reverse Nordic, pike push-up), are our choices; do as many good reps as you can within them.",
  },
  volumeCounting: {
    claim: "Sets are counted as 1 for an exercise's main muscles and 0.5 for its supporting muscles, the 'fractional' counting that fitted the research data best.",
    citationIds: ["pelland-2026-volume-frequency-dose-response"],
  },
};

export type SlotKind = "main" | "accessory" | "isolation" | "core";

export interface Prescription {
  sets: number;
  repRange: RepRange;
  restSec: number;
  rir: number;
}

/** Sets / reps / rest / reps-in-reserve by goal and by the role of the exercise in the session. */
export const PRESCRIPTIONS: Record<TrainingGoal, Record<SlotKind, Prescription>> = {
  strength: {
    main: { sets: 4, repRange: { min: 3, max: 6 }, restSec: 180, rir: 2 },
    accessory: { sets: 3, repRange: { min: 6, max: 10 }, restSec: 150, rir: 2 },
    isolation: { sets: 2, repRange: { min: 8, max: 12 }, restSec: 90, rir: 2 },
    core: { sets: 2, repRange: { min: 8, max: 15 }, restSec: 60, rir: 2 },
  },
  hypertrophy: {
    main: { sets: 3, repRange: { min: 6, max: 10 }, restSec: 150, rir: 2 },
    accessory: { sets: 3, repRange: { min: 8, max: 12 }, restSec: 120, rir: 2 },
    isolation: { sets: 3, repRange: { min: 10, max: 15 }, restSec: 90, rir: 1 },
    core: { sets: 3, repRange: { min: 10, max: 15 }, restSec: 60, rir: 1 },
  },
  endurance: {
    main: { sets: 2, repRange: { min: 15, max: 20 }, restSec: 60, rir: 2 },
    accessory: { sets: 2, repRange: { min: 15, max: 20 }, restSec: 60, rir: 2 },
    isolation: { sets: 2, repRange: { min: 15, max: 25 }, restSec: 45, rir: 2 },
    core: { sets: 2, repRange: { min: 15, max: 25 }, restSec: 45, rir: 2 },
  },
  general: {
    main: { sets: 3, repRange: { min: 8, max: 12 }, restSec: 120, rir: 2 },
    accessory: { sets: 2, repRange: { min: 8, max: 12 }, restSec: 120, rir: 2 },
    isolation: { sets: 2, repRange: { min: 10, max: 15 }, restSec: 90, rir: 2 },
    core: { sets: 2, repRange: { min: 10, max: 15 }, restSec: 60, rir: 2 },
  },
};

export const STYLE_FOR_GOAL: Record<TrainingGoal, SessionStyle> = {
  strength: "strength",
  hypertrophy: "hypertrophy",
  general: "hypertrophy",
  endurance: "circuit",
};

/**
 * Weekly set targets per muscle (fractional counting: a set counts 1 for an exercise's
 * primary muscles and 0.5 for its secondary muscles).
 * `target`: what the generator tries to reach by adding sets; `floor`: below this we tell the user.
 */
export const WEEKLY_VOLUME: Record<TrainingGoal, { target: number; floor: number }> = {
  hypertrophy: { target: 10, floor: 4 },
  strength: { target: 6, floor: 4 },
  general: { target: 6, floor: 4 },
  endurance: { target: 4, floor: 4 },
};

/** Muscles the weekly-volume check tracks (the large groups every template is built around). */
export const TRACKED_MUSCLES: MuscleGroup[] = [
  "chest",
  "lats",
  "upper_back",
  "front_delts",
  "side_delts",
  "quads",
  "hamstrings",
  "glutes",
  "biceps",
  "triceps",
  "calves",
  "abs",
];

/** Topped up first when the session has room; the smaller groups follow. An ordering choice, not a finding. */
export const LARGE_MUSCLES: MuscleGroup[] = ["chest", "lats", "upper_back", "quads", "hamstrings", "glutes"];

export const MAX_SETS_PER_EXERCISE = 5;
export const MAX_SETS_PER_SESSION = 24;

/** Exercises prescribed by time, not reps: `repRange` then holds seconds per set (per side if unilateral). */
export const TIMED_EXERCISE_IDS = new Set([
  "plank",
  "side-plank",
  "copenhagen-plank",
  "farmers-carry",
  "suitcase-carry",
  "sled-push",
  "battle-rope-waves",
  "jump-rope",
  "mountain-climber",
]);
export const TIMED_RANGE: RepRange = { min: 20, max: 40 };

/** Bodyweight moves that are very hard for most people: few reps, as many good ones as possible. */
export const HARD_BODYWEIGHT_IDS = new Set(["nordic-hamstring-curl", "reverse-nordic", "pike-push-up"]);
export const HARD_BODYWEIGHT_RANGE: RepRange = { min: 3, max: 8 };
/** Exercises that need no equipment at all cannot be loaded, so they get more reps (RULES.bodyweight). */
export const NO_LOAD_RANGE: RepRange = { min: 12, max: 25 };
export const NO_LOAD_RIR = 1;

export type LoadClass = "timed" | "hard_bodyweight" | "no_load" | "loaded";
export function loadClass(e: Pick<Exercise, "id" | "equipmentOptions">): LoadClass {
  if (TIMED_EXERCISE_IDS.has(e.id)) return "timed";
  if (HARD_BODYWEIGHT_IDS.has(e.id)) return "hard_bodyweight";
  if (e.equipmentOptions.every((o) => o.every((t) => t === "exercise-mat"))) return "no_load";
  return "loaded";
}
/** Reps (or seconds), unit and reps-in-reserve for an exercise, given what a loaded lift in that slot would get. */
export function prescribe(e: Pick<Exercise, "id" | "equipmentOptions">, loaded: { repRange: RepRange; rir: number }): { repRange: RepRange; rir: number; unit: "reps" | "seconds" } {
  switch (loadClass(e)) {
    case "timed":
      return { repRange: { ...TIMED_RANGE }, rir: loaded.rir, unit: "seconds" };
    case "hard_bodyweight":
      return { repRange: { ...HARD_BODYWEIGHT_RANGE }, rir: NO_LOAD_RIR, unit: "reps" };
    case "no_load":
      return { repRange: { ...NO_LOAD_RANGE }, rir: NO_LOAD_RIR, unit: "reps" };
    default:
      return { repRange: { ...loaded.repRange }, rir: loaded.rir, unit: "reps" };
  }
}
