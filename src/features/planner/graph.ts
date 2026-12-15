/**
 * Substitution graph engine. Pure functions over the exercise list and the pre-planned,
 * cited edge data in ./data/edges.ts.
 */
import type {
  EquipmentTypeId,
  Exercise,
  ExerciseId,
  MuscleGroup,
  SubstitutionEdge,
  SubstitutionQuality,
  SubstitutionRating,
} from "@/shared/types";

/** What kind of evidence an edge rests on. Shown to the user so EMG is never passed off as a trial. */
export type EdgeEvidence = "trial" | "emg" | "joint_action";
export interface RawEdge {
  from: ExerciseId;
  to: ExerciseId;
  quality: SubstitutionQuality;
  rationale: string;
  citationIds: string[];
  evidence: EdgeEvidence;
}
/** A SubstitutionEdge whose (optional in the shared type) `evidence` is always set. */
export interface PlannedEdge extends SubstitutionEdge {
  evidence: EdgeEvidence;
}

export const EVIDENCE_LABEL: Record<EdgeEvidence, string> = {
  trial: "Training study",
  emg: "EMG / biomechanics",
  joint_action: "Same joint action (anatomy)",
};

export const MUSCLE_LABEL: Record<MuscleGroup, string> = {
  chest: "chest",
  front_delts: "front delts",
  side_delts: "side delts",
  rear_delts: "rear delts",
  lats: "lats",
  upper_back: "upper back",
  lower_back: "lower back",
  biceps: "biceps",
  triceps: "triceps",
  forearms: "forearms",
  abs: "abs",
  obliques: "obliques",
  glutes: "glutes",
  quads: "quads",
  hamstrings: "hamstrings",
  adductors: "adductors",
  abductors: "hip abductors",
  calves: "calves",
  hip_flexors: "hip flexors",
};
const list = (ms: MuscleGroup[]) => {
  const l = ms.map((m) => MUSCLE_LABEL[m]);
  return l.length <= 1 ? (l[0] ?? "") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`;
};

/**
 * Ranking score, 0..1. A documented rule, NOT a study result:
 *   quality tier (good .75 / acceptable .55 / suboptimal .30)
 * + .10 × share of the original's primary muscles that are primary in the replacement
 * + .05 if same movement pattern
 * + evidence tier (training study .08 / EMG .04 / anatomy only 0)
 * + .02 if both are compound or both isolation
 */
export function scoreEdge(e: RawEdge, from: Exercise, to: Exercise): number {
  const base = { good: 0.75, acceptable: 0.55, suboptimal: 0.3 }[e.quality];
  const overlap = from.primaryMuscles.filter((m) => to.primaryMuscles.includes(m)).length / from.primaryMuscles.length;
  const s =
    base +
    0.1 * overlap +
    (from.movementPattern === to.movementPattern ? 0.05 : 0) +
    { trial: 0.08, emg: 0.04, joint_action: 0 }[e.evidence] +
    (from.compound === to.compound ? 0.02 : 0);
  return Math.round(Math.min(1, s) * 1000) / 1000;
}

export function isDoableExercise(e: Exercise | undefined, types: Set<EquipmentTypeId>): boolean {
  return !!e && e.equipmentOptions.some((opt) => opt.every((t) => types.has(t)));
}

export interface Graph {
  exercises: Exercise[];
  byId: ReadonlyMap<ExerciseId, Exercise>;
  edges: PlannedEdge[];
  out: ReadonlyMap<ExerciseId, PlannedEdge[]>;
  into: ReadonlyMap<ExerciseId, PlannedEdge[]>;
}

export function buildGraph(exercises: Exercise[], raw: RawEdge[]): Graph {
  const byId = new Map(exercises.map((e) => [e.id, e]));
  const edges: PlannedEdge[] = [];
  for (const r of raw) {
    const from = byId.get(r.from);
    const to = byId.get(r.to);
    if (!from || !to) throw new Error(`substitution edge references unknown exercise: ${r.from} -> ${r.to}`);
    edges.push({ ...r, score: scoreEdge(r, from, to) });
  }
  const out = new Map<ExerciseId, PlannedEdge[]>();
  const into = new Map<ExerciseId, PlannedEdge[]>();
  for (const e of edges) {
    (out.get(e.from) ?? out.set(e.from, []).get(e.from)!).push(e);
    (into.get(e.to) ?? into.set(e.to, []).get(e.to)!).push(e);
  }
  const rank = (a: PlannedEdge, b: PlannedEdge) => b.score - a.score || a.to.localeCompare(b.to) || a.from.localeCompare(b.from);
  for (const l of out.values()) l.sort(rank);
  for (const l of into.values()) l.sort(rank);
  return { exercises, byId, edges, out, into };
}

export function getAlternatives(
  g: Graph,
  exerciseId: ExerciseId,
  opts: { availableTypeIds: Set<EquipmentTypeId>; exclude?: ExerciseId[]; circuitOnly?: boolean },
): PlannedEdge[] {
  const exclude = new Set(opts.exclude ?? []);
  return (g.out.get(exerciseId) ?? []).filter((e) => {
    const to = g.byId.get(e.to)!;
    if (exclude.has(e.to)) return false;
    if (opts.circuitOnly && !to.circuitFriendly) return false;
    return isDoableExercise(to, opts.availableTypeIds);
  });
}

/**
 * Rating for a user's own choice of replacement.
 * 1. A researched edge exists → its quality, rationale and sources.
 * 2. Otherwise a transparent rule on muscles and movement pattern (never blocks, never alarms):
 *    - every main muscle of the original is a main muscle of the choice, same pattern → "unknown"
 *      (plausible, but we have not researched it, so we do not grade it);
 *    - some main muscle is lost or demoted to a supporting role → "suboptimal", naming the muscle;
 *    - an exercise we do not know → "unknown".
 */
export function rateSubstitution(g: Graph, fromId: ExerciseId, toId: ExerciseId): SubstitutionRating {
  const from = g.byId.get(fromId);
  const to = g.byId.get(toId);
  if (!from || !to) return { quality: "unknown", reason: "We don't have this exercise in the library, so we can't compare them.", citationIds: [] };
  if (fromId === toId) return { quality: "good", reason: "That's the same exercise.", citationIds: from.citationIds };
  const edge = (g.out.get(fromId) ?? []).find((e) => e.to === toId);
  if (edge) return { quality: edge.quality, reason: edge.rationale, citationIds: edge.citationIds };

  const cites = [...new Set([...from.citationIds, ...to.citationIds])];
  const kept = from.primaryMuscles.filter((m) => to.primaryMuscles.includes(m));
  const demoted = from.primaryMuscles.filter((m) => !to.primaryMuscles.includes(m) && to.secondaryMuscles.includes(m));
  const lost = from.primaryMuscles.filter((m) => !to.primaryMuscles.includes(m) && !to.secondaryMuscles.includes(m));
  const samePattern = from.movementPattern === to.movementPattern;

  if (lost.length === 0 && demoted.length === 0) {
    return {
      quality: "unknown",
      reason: samePattern
        ? `This isn't one of our researched swaps, but it's the same kind of movement and trains the same main muscles (${list(kept)}), so it should be a reasonable stand-in.`
        : `This isn't one of our researched swaps. It does train the same main muscles (${list(kept)}) through a different movement.`,
      citationIds: cites,
    };
  }
  const parts: string[] = [];
  if (kept.length) parts.push(`${to.name} still trains ${list(kept)}`);
  if (demoted.length) parts.push(`${kept.length ? "works" : `${to.name} works`} ${list(demoted)} only as ${demoted.length > 1 ? "supporting muscles" : "a supporting muscle"}`);
  if (lost.length) parts.push(`${kept.length || demoted.length ? "doesn't train" : `${to.name} doesn't train`} ${list(lost)}`);
  return {
    quality: "suboptimal",
    reason: `Heads up: ${parts.join(", and ")} (${from.name} targets ${list(from.primaryMuscles)}). Fine if that's what you want today; you may want to make up the missed muscle elsewhere this week.`,
    citationIds: cites,
  };
}

/** Structural problems in the graph; the tests require this to be empty. */
export function auditGraph(g: Graph, nonCardioTypeIds: EquipmentTypeId[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const e of g.edges) {
    const k = `${e.from}->${e.to}`;
    if (e.from === e.to) problems.push(`self edge ${k}`);
    if (seen.has(k)) problems.push(`duplicate edge ${k}`);
    seen.add(k);
    if (e.citationIds.length === 0) problems.push(`edge without citations ${k}`);
    if (!e.rationale.trim()) problems.push(`edge without rationale ${k}`);
  }
  const ok = new Set<ExerciseId>();
  for (const ex of g.exercises) {
    let fine = true;
    if (!(g.out.get(ex.id) ?? []).length) (fine = false), problems.push(`${ex.id}: no alternative (no outgoing edge)`);
    if (!(g.into.get(ex.id) ?? []).length) (fine = false), problems.push(`${ex.id}: is not an alternative for anything (no incoming edge)`);
    for (const t of new Set(ex.equipmentOptions.flat())) {
      const escape = (g.out.get(ex.id) ?? []).some((e) => !g.byId.get(e.to)!.equipmentOptions.every((opt) => opt.includes(t)));
      if (!escape) (fine = false), problems.push(`${ex.id}: every alternative also needs ${t}`);
    }
    if (fine) ok.add(ex.id);
  }
  for (const t of nonCardioTypeIds) {
    if (!g.exercises.some((ex) => ok.has(ex.id) && ex.equipmentOptions.some((o) => o.includes(t)))) problems.push(`equipment type ${t} is not used by any fully-connected exercise`);
  }
  return problems;
}
