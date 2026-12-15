/**
 * Tutorials lane public API. Pure data, no React/browser imports (runs in vitest).
 * UI lives in ./ui.tsx and ./view.tsx.
 */
import type { TutorialsApi } from "@/shared/contracts";
import type { ExerciseId, FormCue, Tutorial } from "@/shared/types";
import { TUTORIAL_TEXTS } from "./data";
import { mediaFor } from "./media";

const byId = new Map<ExerciseId, Tutorial>();
for (const t of TUTORIAL_TEXTS) {
  if (byId.has(t.exerciseId)) throw new Error(`Duplicate tutorial for ${t.exerciseId}`);
  byId.set(t.exerciseId, { ...t, media: mediaFor(t.exerciseId) });
}

export const tutorials: TutorialsApi = {
  getTutorial: (exerciseId) => byId.get(exerciseId),
  listTutorialExerciseIds: () => [...byId.keys()],
};

/**
 * Extras for the form-check lane: look up the cue a finding refers to
 * (FormFinding.relatedCueId). Cue ids are unique within one exercise and the same id
 * means the same technique point across exercises (e.g. "neutral-spine").
 */
export const getFormCue = (exerciseId: ExerciseId, cueId: string): FormCue | undefined =>
  byId.get(exerciseId)?.cues.find((c) => c.id === cueId);

export const listFormCueIds = (exerciseId: ExerciseId): string[] => byId.get(exerciseId)?.cues.map((c) => c.id) ?? [];
