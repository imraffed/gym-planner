/**
 * The exercises the form check supports, with the filming instructions shown before a clip
 * is chosen. Pure data: no React, no browser APIs.
 */
import type { ExerciseId } from "@/shared/types";
import type { CameraView, Family } from "./types";

export interface SupportedExercise {
  id: ExerciseId;
  family: Family;
  view: CameraView;
  /** Shown on the picker, before the user films anything. */
  limitedNote?: string;
  /** Short filming steps, one per line. */
  setup: string[];
  /** One line on why the clip has to be filmed this way. */
  why: string;
  /** true = this path has almost no real-video testing behind it. */
  untested?: boolean;
}

const SETUP: string[] = [
  "Film side-on.",
  "Put the phone at hip height.",
  "Stand it 2-3 m away.",
  "Keep your whole body in frame.",
  "Prop the phone so it stays still.",
  "Have only one person in view.",
];

// Describes the tool's own limits (the side-on gate), not an exercise-science claim.
const WHY = "The measurements are angles seen in profile. From other angles they can't be measured, so the check stops.";

const HINGE_NOTE = "Limited: can't judge back rounding";

export const SUPPORTED: SupportedExercise[] = [
  { id: "bodyweight-squat", family: "squat", view: "side", setup: SETUP, why: WHY },
  { id: "goblet-squat", family: "squat", view: "side", setup: SETUP, why: WHY },
  { id: "barbell-back-squat", family: "squat", view: "side", setup: SETUP, why: WHY },
  { id: "romanian-deadlift", family: "hinge", view: "side", limitedNote: HINGE_NOTE, setup: SETUP, why: WHY },
  { id: "conventional-deadlift", family: "hinge", view: "side", limitedNote: HINGE_NOTE, setup: SETUP, why: WHY },
];

/**
 * Built and unit-tested, but NOT offered to users in v1 (orchestrator decision, 2026-12-15).
 * The push-up view gate had to be changed to pass the only real clip it was tried on, which is
 * not enough evidence to show people findings. What would bring it back is in
 * docs/requests/form-check.md. The pure pipeline still runs on these for tests.
 */
export const HELD_BACK: SupportedExercise[] = [
  { id: "push-up", family: "push_up", view: "side", setup: SETUP, why: WHY, untested: true },
];

const byId = new Map<ExerciseId, SupportedExercise>(SUPPORTED.map((e) => [e.id, e]));
const analysable = new Map<ExerciseId, SupportedExercise>([...SUPPORTED, ...HELD_BACK].map((e) => [e.id, e]));

/** Exercises users can pick. */
export function getSupported(id: ExerciseId): SupportedExercise | undefined {
  return byId.get(id);
}

/** Supported plus held-back exercises: what the pure pipeline knows how to measure. */
export function getAnalysable(id: ExerciseId): SupportedExercise | undefined {
  return analysable.get(id);
}
