import type { CitationId, ExerciseId, FormCue, Tutorial } from "@/shared/types";

/** A tutorial as authored: media is attached separately from ../media.ts. */
export type TutorialText = Omit<Tutorial, "media">;

/**
 * A form cue. Its `kind` is set here, once, when the cue is authored: a cue that states a
 * finding carries the citations for it ("evidence"); a cue with none is a coaching convention
 * ("coaching") and must be worded as an instruction, never as fact or injury risk.
 */
export const cue = (
  id: string,
  phase: NonNullable<FormCue["phase"]>,
  text: string,
  citationIds: CitationId[] = [],
): FormCue => ({ id, phase, text, kind: citationIds.length > 0 ? "evidence" : "coaching", citationIds });

export const mistake = (id: string, text: string, fix: string, citationIds: CitationId[] = []) => ({
  id,
  text,
  fix,
  citationIds,
});

export const tutorial = (
  exerciseId: ExerciseId,
  body: Omit<TutorialText, "exerciseId" | "citationIds"> & { citationIds?: CitationId[] },
): TutorialText => {
  const fromParts = [...body.cues.flatMap((c) => c.citationIds), ...body.commonMistakes.flatMap((m) => m.citationIds)];
  return {
    exerciseId,
    ...body,
    citationIds: [...new Set([...(body.citationIds ?? []), ...fromParts])],
  };
};
