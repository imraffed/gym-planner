// Planner lane public API. Kept free of React/browser imports so it runs in vitest.
import type { PlannerApi } from "@/shared/contracts";
import { EXERCISES } from "./data/exercises";
import { RAW_EDGES } from "./data/edges";
import { TEMPLATES } from "./data/templates";
import { type GenerateArgs, type PlanReport, buildPlan, templateCitations } from "./generate";
import { buildGraph, getAlternatives, isDoableExercise, rateSubstitution } from "./graph";

export const GRAPH = buildGraph(EXERCISES, RAW_EDGES);

export const planner: PlannerApi = {
  listExercises: () => GRAPH.exercises,
  getExercise: (id) => GRAPH.byId.get(id),
  listSubstitutionEdges: () => GRAPH.edges,
  getAlternatives: (id, opts) => getAlternatives(GRAPH, id, opts),
  rateSubstitution: (from, to) => rateSubstitution(GRAPH, from, to),
  isDoable: (id, types) => isDoableExercise(GRAPH.byId.get(id), types),
  listTemplates: () => TEMPLATES.map((t) => ({ id: t.id, name: t.name, daysPerWeek: t.daysPerWeek, summary: t.summary, citationIds: templateCitations(t) })),
  generatePlan: (args) => buildPlan(GRAPH, args, new Date()).plan,
};

/**
 * Planner-lane extra (not in PlannerApi): why each exercise was chosen, which slots could
 * not be filled with the available equipment, and weekly sets per muscle vs the cited
 * target. Deterministic for the same args, so it matches the plan `generatePlan` returned.
 */
export function explainPlan(args: GenerateArgs): PlanReport {
  return buildPlan(GRAPH, args, new Date()).report;
}

/** Exercises alternatives point back to: "what is this a replacement for". */
export const listReplacedBy = (id: string) => GRAPH.into.get(id) ?? [];

export type { GenerateArgs, PlanReport, ItemReason, PlanGap, VolumeRow } from "./generate";
export type { PlannedEdge, EdgeEvidence } from "./graph";
export { EVIDENCE_LABEL, MUSCLE_LABEL } from "./graph";
export { RULES, TIMED_EXERCISE_IDS, PRESCRIPTIONS, WEEKLY_VOLUME } from "./data/programming";
export { MUSCLE_EVIDENCE_NOTE } from "./data/muscle-evidence";
