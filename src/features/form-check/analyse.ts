/**
 * The whole pure pipeline for one clip: landmarks in, report (or a failed-gate checklist) out.
 * No browser APIs, so it runs in vitest against recorded and synthetic landmarks.
 */
import type { ExerciseId } from "@/shared/types";
import { entriesFor } from "./catalog";
import { getAnalysable, getSupported } from "./exercises";
import { buildTrack, pickNearSide } from "./geometry";
import { computeMetrics } from "./metrics";
import { assessQuality } from "./quality";
import { segmentReps } from "./reps";
import { buildReport } from "./report";
import { evaluateRules } from "./rules";
import type { AnalysisOutcome, PoseSequence } from "./types";

export function analyseSequence(
  exerciseId: ExerciseId,
  seq: PoseSequence,
  /** `allowHeldBack` is for tests only: it lets the pipeline run on exercises not offered to users. */
  opts: { force?: boolean; now?: Date; id?: string; allowHeldBack?: boolean } = {},
): AnalysisOutcome {
  const exercise = opts.allowHeldBack ? getAnalysable(exerciseId) : getSupported(exerciseId);
  if (!exercise) throw new Error(`Form check does not support "${exerciseId}"`);

  const track = buildTrack(seq, pickNearSide(seq.frames));
  const reps = segmentReps(exercise.family, track);
  const quality = assessQuality(exercise.family, seq, track, reps);

  // Fail closed: a failed gate yields no findings. Only non-blocking gates can be bypassed,
  // and only when the caller explicitly asks ("Analyse anyway").
  const forced = !quality.passed;
  if (forced && !(opts.force && quality.canBypass)) return { kind: "blocked", quality, canBypass: quality.canBypass };

  const metrics = computeMetrics(exercise.family, track, reps.reps);
  const rules = evaluateRules(entriesFor(exerciseId), metrics, {
    exerciseId,
    gatesPassed: quality.passed,
    confidenceCap: quality.confidenceCap,
  });
  const now = opts.now ?? new Date();
  const report = buildReport({
    exerciseId,
    reps: reps.reps,
    rules,
    quality,
    forced,
    now,
    id: opts.id ?? `fc-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
  });
  return { kind: "report", report, quality, metrics };
}
