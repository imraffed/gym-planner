/**
 * Plan generation: fills template slots with the best exercise the gym's equipment allows,
 * then tops up weekly sets per muscle toward the cited target. Pure and deterministic for a
 * given (args, now).
 */
import type {
  CitationId,
  EquipmentTypeId,
  Exercise,
  ExerciseId,
  GymId,
  MuscleGroup,
  Plan,
  RepRange,
  SessionItem,
  TrainingGoal,
  WorkoutSession,
} from "@/shared/types";
import { dayKeyOf } from "@/shared/storage";
import { type Graph, MUSCLE_LABEL, getAlternatives, isDoableExercise } from "./graph";
import {
  MAX_SETS_PER_EXERCISE,
  MAX_SETS_PER_SESSION,
  PRESCRIPTIONS,
  RULES,
  type RuleKey,
  STYLE_FOR_GOAL,
  prescribe,
  LARGE_MUSCLES,
  TRACKED_MUSCLES,
  WEEKLY_VOLUME,
} from "./data/programming";
import { type PlanTemplate, type Slot, TEMPLATES } from "./data/templates";

export interface GenerateArgs {
  gymId: GymId;
  templateId: string;
  goal: TrainingGoal;
  availableTypeIds: Set<EquipmentTypeId>;
  defaultRepRange?: RepRange;
}

export type FillSource = "preferred" | "pattern" | "substitute" | "muscle";
export interface ItemReason {
  slotLabel: string;
  target: MuscleGroup;
  source: FillSource;
  /** Plain-language reason this exercise is in this slot. */
  why: string;
  citationIds: CitationId[];
}
export interface PlanGap {
  sessionName: string;
  slotLabel: string;
  target: MuscleGroup;
  reason: string;
}
export interface VolumeRow {
  muscle: MuscleGroup;
  /** Weekly sets, counting 1 per set for primary muscles and 0.5 for secondary. */
  sets: number;
  target: number;
  floor: number;
  status: "met" | "below_target" | "below_floor";
}
export interface PlanReport {
  items: Record<SessionItem["id"], ItemReason>;
  gaps: PlanGap[];
  volume: VolumeRow[];
  notes: string[];
}

export const ruleCites = (...keys: RuleKey[]) => [...new Set(keys.flatMap((k) => RULES[k].citationIds))];

function pickForSlot(
  g: Graph,
  slot: Slot,
  available: Set<EquipmentTypeId>,
  inSession: Set<ExerciseId>,
): { exercise: Exercise; reason: Omit<ItemReason, "slotLabel" | "target"> } | null {
  const ok = (e: Exercise | undefined): e is Exercise => !!e && !inSession.has(e.id) && isDoableExercise(e, available);

  // 1. the template's preferred lifts, in order
  for (let i = 0; i < slot.prefer.length; i++) {
    const e = g.byId.get(slot.prefer[i]);
    if (ok(e)) {
      return {
        exercise: e,
        reason: {
          source: "preferred",
          why: i === 0 ? `First choice for the ${slot.label.toLowerCase()} slot.` : `Chosen for the ${slot.label.toLowerCase()} slot because your gym's equipment doesn't allow the earlier options (${slot.prefer.slice(0, i).map((id) => g.byId.get(id)?.name ?? id).slice(0, 2).join(", ")}${i > 2 ? ", …" : ""}).`,
          citationIds: e.citationIds,
        },
      };
    }
  }
  // 2. anything of the same movement pattern that trains the target as a primary muscle
  for (const p of slot.patterns) {
    const e = g.exercises.find((x) => x.movementPattern === p && x.primaryMuscles.includes(slot.target) && ok(x));
    if (e) return { exercise: e, reason: { source: "pattern", why: `Same movement pattern as the usual ${slot.label.toLowerCase()} choices, with the equipment you have.`, citationIds: e.citationIds } };
  }
  // 3. a researched substitute for one of the preferred lifts
  for (const primaryOnly of [true, false]) {
    for (const id of slot.prefer) {
      const alt = getAlternatives(g, id, { availableTypeIds: available, exclude: [...inSession] }).find((edge) => {
        const to = g.byId.get(edge.to)!;
        return to.primaryMuscles.includes(slot.target) || (!primaryOnly && to.secondaryMuscles.includes(slot.target));
      });
      if (alt) {
        const from = g.byId.get(id)!;
        const to = g.byId.get(alt.to)!;
        return {
          exercise: to,
          reason: {
            source: "substitute",
            why: `Your equipment doesn't allow ${from.name.toLowerCase()} or a like-for-like lift, so this is our researched alternative. ${alt.rationale}`,
            citationIds: [...new Set([...alt.citationIds, ...to.citationIds])],
          },
        };
      }
    }
  }
  // 4. any strength exercise that trains the target as a primary muscle
  const e = g.exercises.find((x) => x.movementPattern !== "conditioning" && x.movementPattern !== "carry" && x.primaryMuscles.includes(slot.target) && ok(x));
  if (e) return { exercise: e, reason: { source: "muscle", why: `Nothing for the ${slot.label.toLowerCase()} movement fits your equipment; this trains the same target muscle (${MUSCLE_LABEL[slot.target]}) a different way.`, citationIds: e.citationIds } };
  return null;
}

export function weeklyVolume(g: Graph, sessions: WorkoutSession[]): Map<MuscleGroup, number> {
  const v = new Map<MuscleGroup, number>();
  for (const s of sessions)
    for (const it of s.items) {
      const e = g.byId.get(it.exerciseId);
      if (!e) continue;
      for (const m of e.primaryMuscles) v.set(m, (v.get(m) ?? 0) + it.sets);
      for (const m of e.secondaryMuscles) v.set(m, (v.get(m) ?? 0) + it.sets * 0.5);
    }
  return v;
}

const mondayOf = (d: Date) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
};

export function getTemplate(id: string): PlanTemplate | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
export const templateCitations = (t: PlanTemplate) => ruleCites(...t.rules);

export function buildPlan(g: Graph, args: GenerateArgs, now: Date): { plan: Plan; report: PlanReport } {
  const template = getTemplate(args.templateId);
  if (!template) throw new Error(`planner: unknown template "${args.templateId}"`);
  const byKind = PRESCRIPTIONS[args.goal];
  const monday = mondayOf(now);
  const report: PlanReport = { items: {}, gaps: [], volume: [], notes: [] };

  const sessions: WorkoutSession[] = template.sessions.map((st, si) => {
    const sessionId = `${args.templateId}-${si + 1}`;
    const inSession = new Set<ExerciseId>();
    const filled: { item: SessionItem; ex: Exercise; slot: Slot; order: number }[] = [];
    st.slots.forEach((slot, idx) => {
      const pick = pickForSlot(g, slot, args.availableTypeIds, inSession);
      if (!pick) {
        report.gaps.push({
          sessionName: st.name,
          slotLabel: slot.label,
          target: slot.target,
          reason: `No exercise for ${MUSCLE_LABEL[slot.target]} (${slot.label.toLowerCase()}) can be done with the equipment available, so this slot is left out rather than filled with something that doesn't train it.`,
        });
        return;
      }
      inSession.add(pick.exercise.id);
      const p = byKind[slot.kind];
      // Loaded lifts follow the goal (or the user's default rep range); unloaded, very hard
      // bodyweight and timed exercises get their own prescription (RULES.bodyweight).
      const dose = prescribe(pick.exercise, { repRange: args.defaultRepRange && slot.kind !== "core" ? args.defaultRepRange : p.repRange, rir: p.rir });
      const id = `${sessionId}-${idx + 1}`;
      filled.push({ item: { id, exerciseId: pick.exercise.id, sets: p.sets, repRange: dose.repRange, restSec: p.restSec, rir: dose.rir, ...(dose.unit === "seconds" ? { unit: "seconds" as const } : {}) }, ex: pick.exercise, slot, order: idx });
      report.items[id] = { slotLabel: slot.label, target: slot.target, ...pick.reason };
    });
    // Exercise order: multi-joint lifts before single-joint ones, trunk work last (RULES.order).
    const rank = (f: (typeof filled)[number]) => (f.slot.kind === "core" ? 2 : f.ex.compound ? 0 : 1);
    filled.sort((a, b) => rank(a) - rank(b) || a.order - b.order);
    const d = new Date(monday);
    d.setDate(d.getDate() + st.weekday);
    return { id: sessionId, gymId: args.gymId, dayKey: dayKeyOf(d), name: st.name, style: STYLE_FOR_GOAL[args.goal], items: filled.map((f) => f.item) };
  });

  // ---- weekly volume top-up toward the cited target ----
  const { target, floor } = WEEKLY_VOLUME[args.goal];
  const sessionSets = (s: WorkoutSession) => s.items.reduce((n, i) => n + i.sets, 0);
  for (let guard = 0; guard < 200; guard++) {
    const vol = weeklyVolume(g, sessions);
    // Anything under the minimum first, then large muscle groups, then the smaller ones;
    // within a tier, the furthest behind first.
    const tier = (m: MuscleGroup) => ((vol.get(m) ?? 0) < floor ? 0 : LARGE_MUSCLES.includes(m) ? 1 : 2);
    const short = TRACKED_MUSCLES.filter((m) => (vol.get(m) ?? 0) < target).sort((a, b) => tier(a) - tier(b) || (vol.get(a) ?? 0) - (vol.get(b) ?? 0) || TRACKED_MUSCLES.indexOf(a) - TRACKED_MUSCLES.indexOf(b));
    let bumped = false;
    for (const m of short) {
      const cands = sessions
        .flatMap((s) => s.items.map((it) => ({ s, it, ex: g.byId.get(it.exerciseId)! })))
        .filter((c) => c.ex.primaryMuscles.includes(m) && c.it.sets < MAX_SETS_PER_EXERCISE && sessionSets(c.s) < MAX_SETS_PER_SESSION)
        .sort((a, b) => a.it.sets - b.it.sets || sessionSets(a.s) - sessionSets(b.s) || a.it.id.localeCompare(b.it.id));
      if (cands.length) {
        cands[0].it.sets += 1;
        bumped = true;
        break;
      }
    }
    if (!bumped) break;
  }
  const vol = weeklyVolume(g, sessions);
  report.volume = TRACKED_MUSCLES.map((muscle) => {
    const sets = vol.get(muscle) ?? 0;
    return { muscle, sets, target, floor, status: sets >= target ? "met" : sets >= floor ? "below_target" : "below_floor" };
  });
  const belowFloor = report.volume.filter((r) => r.status === "below_floor").map((r) => MUSCLE_LABEL[r.muscle]);
  if (belowFloor.length) report.notes.push(`With this equipment and schedule the plan gives little or no direct work for: ${belowFloor.join(", ")}. Adding equipment for these (a pull-up bar or bands go a long way) would close the gap.`);
  if (sessions.every((s) => s.items.length === 0)) report.notes.push("No exercises could be planned. Add your gym's equipment first.");

  const plan: Plan = {
    id: `${args.gymId}:${args.templateId}:${args.goal}`,
    gymId: args.gymId,
    templateId: args.templateId,
    goal: args.goal,
    daysPerWeek: template.daysPerWeek,
    sessions,
    citationIds: [...new Set([...templateCitations(template), ...ruleCites("volume", "load", "rest", "failure", "order")])],
    createdAt: now.toISOString(),
  };
  return { plan, report };
}
