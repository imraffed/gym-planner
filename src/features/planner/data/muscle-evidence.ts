/**
 * Sources for the "muscles trained" claim of each exercise: per movement pattern (joint
 * action → prime movers) plus exercise-specific studies. Data is generated from the research
 * candidates (see docs/research/planner/tools/build.py).
 */
import type { CitationId, Exercise } from "@/shared/types";
import { EXERCISE_EVIDENCE, PATTERN_EVIDENCE } from "./muscle-evidence.generated";

export { EXERCISE_EVIDENCE, PATTERN_EVIDENCE };

export function citationsForExercise(e: Pick<Exercise, "id" | "movementPattern">): CitationId[] {
  return [...new Set([...(EXERCISE_EVIDENCE[e.id] ?? []), ...(PATTERN_EVIDENCE[e.movementPattern] ?? [])])];
}

const INFERRED_COMPONENTS = "No muscle-activity study of this exact exercise was found. The muscles listed are inferred from its component movements, and the sources are for those movements.";
const INFERRED_SIMILAR = "No study of this exact exercise was found. The muscles listed are inferred from studies of closely similar movements.";
/** Shown next to the muscle list wherever the list is an inference rather than a measurement. */
export const MUSCLE_EVIDENCE_NOTE: Record<string, string> = {
  burpee: INFERRED_COMPONENTS,
  "mountain-climber": INFERRED_COMPONENTS,
  "medicine-ball-slam": INFERRED_COMPONENTS,
  "box-jump": "Muscles are inferred from jump mechanics studies (work done at the hip, knee and ankle), not from a muscle-activity study of the box jump.",
  "pallof-press": INFERRED_SIMILAR,
  "captains-chair-leg-raise": INFERRED_SIMILAR,
  "cable-crunch": INFERRED_SIMILAR,
  "machine-ab-crunch": INFERRED_SIMILAR,
  "machine-torso-rotation": INFERRED_SIMILAR,
  "cable-woodchop": INFERRED_SIMILAR,
  "russian-twist": INFERRED_SIMILAR,
  "bicycle-crunch": INFERRED_SIMILAR,
  dip: "The triceps were measured in a dip study; chest and front-delt involvement is inferred from the shoulder action, not measured.",
  "assisted-dip": "Inferred from a study of unassisted dips (triceps measured); chest and front-delt involvement is inferred from the shoulder action.",
  "face-pull": INFERRED_SIMILAR,
  "straight-arm-pulldown": INFERRED_SIMILAR,
  "pike-push-up": INFERRED_SIMILAR,
  "landmine-press": INFERRED_SIMILAR,
  "smith-machine-shoulder-press": INFERRED_SIMILAR,
};
