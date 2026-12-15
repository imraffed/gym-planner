/**
 * Availability ("taken") — pure core. No React, no storage, no clock: every function
 * takes `at` and returns the same output for the same input.
 *
 * POLICY (see replanSession):
 *
 * | Equipment state            | circuit / hiit | strength / hypertrophy                                   |
 * |----------------------------|----------------|----------------------------------------------------------|
 * | available (>= 1 free unit) | untouched      | untouched                                                |
 * | busy_now / busy_until      | substitute     | defer to the end of the session (several: soonest to     |
 * |                            |                | clear first); substitute instead when its estimated      |
 * |                            |                | start there is before the clear time, or when moving it  |
 * |                            |                | would make an already-waiting item start too early       |
 * | busy_day                   | substitute     | substitute                                               |
 * | removed                    | substitute     | substitute                                               |
 *
 * An exercise is only affected when NONE of its `equipmentOptions` is usable right now and
 * at least one option is fully present in the inventory (so the cause is a mark or a
 * removal, not a gap in the gym's equipment list — that case is the planner's to handle).
 * No alternative from the planner => the item stays where it is and is reported "unresolved".
 */
import type { ReplanChange } from "@/shared/contracts";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type {
  AvailabilityMark,
  EquipmentItem,
  EquipmentItemId,
  EquipmentStatus,
  EquipmentTypeId,
  Exercise,
  ExerciseId,
  SessionItem,
  WorkoutSession,
} from "@/shared/types";

/**
 * Scheduling estimate only (how long a set takes to perform, excluding rest). Used to guess
 * when a deferred exercise would start; it is not training guidance and is never shown.
 */
export const ESTIMATED_SECONDS_PER_SET = 40;

export interface ItemAvailability {
  status: EquipmentStatus;
  quantity: number;
  /** Units covered by unexpired marks, clamped to quantity. 0 for removed items. */
  takenUnits: number;
  freeUnits: number;
  /**
   * When the first unit frees up (expiry of the mark that decides it). null when the item is
   * available or removed. For busy_day this is the end of the local day the mark was made.
   */
  clearsAt: Date | null;
  /** Unexpired marks on this item, soonest expiry first. */
  activeMarks: AvailabilityMark[];
  /**
   * Set when the status shown is inherited from the item this one is physically part of
   * (`parentItemId`), e.g. a rack's built-in pull-up bar while the rack is taken. Clearing
   * has to happen on that parent item.
   */
  blockedByParentId?: EquipmentItemId;
}

const STATUS_BY_KIND = { now: "busy_now", until: "busy_until", day: "busy_day" } as const;

export function isMarkActive(mark: AvailabilityMark, at: Date): boolean {
  const t = Date.parse(mark.expiresAt);
  return Number.isFinite(t) && t > at.getTime();
}

/** Earliest expiry among unexpired marks, or null. Callers use it to schedule a re-plan. */
export function nextExpiry(marks: AvailabilityMark[], at: Date): Date | null {
  let min = Infinity;
  for (const m of marks) if (isMarkActive(m, at)) min = Math.min(min, Date.parse(m.expiresAt));
  return Number.isFinite(min) ? new Date(min) : null;
}

/**
 * Status plus the detail behind it for every inventory item. `resolveStatus` is a projection of this.
 *
 * Parent items: an item with `parentItemId` takes its parent's status whenever the parent is
 * busy or removed. Its own marks still count and the more restrictive of the two wins
 * (removed > rest of day > the later clear time; a tie keeps the item's own). A `parentItemId`
 * that is not in the inventory (or points at itself / loops) is ignored.
 */
export function resolveDetail(
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
): Map<EquipmentItemId, ItemAvailability> {
  const own = resolveOwnDetail(inventory, marks, at);
  const byId = new Map(inventory.map((i) => [i.id, i] as const));
  const out = new Map<EquipmentItemId, ItemAvailability>();
  // A link is ignored when its target is missing or when following it loops back to the item.
  const parentOf = (item: EquipmentItem): EquipmentItem | undefined => {
    const first = item.parentItemId !== undefined ? byId.get(item.parentItemId) : undefined;
    const seen = new Set<EquipmentItemId>([item.id]);
    for (let p = first; p; p = p.parentItemId !== undefined ? byId.get(p.parentItemId) : undefined) {
      if (p.id === item.id) return undefined;
      if (seen.has(p.id)) break; // a loop further up that does not include this item
      seen.add(p.id);
    }
    return first;
  };
  const rank = (d: ItemAvailability): number =>
    d.status === "removed" ? Infinity : d.status === "busy_day" ? Number.MAX_VALUE : d.status === "available" ? -1 : (d.clearsAt?.getTime() ?? 0);
  const resolve = (item: EquipmentItem): ItemAvailability => {
    const done = out.get(item.id);
    if (done) return done;
    let result = own.get(item.id)!;
    const parent = parentOf(item);
    if (parent) {
      const p = resolve(parent);
      if (p.status !== "available" && rank(p) > rank(result)) {
        result = {
          ...result,
          status: p.status,
          freeUnits: 0,
          clearsAt: p.clearsAt,
          blockedByParentId: p.blockedByParentId ?? parent.id,
        };
      }
    }
    out.set(item.id, result);
    return result;
  };
  for (const item of inventory) if (own.has(item.id)) resolve(item);
  return out;
}

/** Each item judged on its own marks and removed flag only. */
function resolveOwnDetail(
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
): Map<EquipmentItemId, ItemAvailability> {
  const byItem = new Map<EquipmentItemId, AvailabilityMark[]>();
  for (const m of marks) {
    if (!isMarkActive(m, at)) continue;
    const list = byItem.get(m.equipmentItemId);
    if (list) list.push(m);
    else byItem.set(m.equipmentItemId, [m]);
  }
  const out = new Map<EquipmentItemId, ItemAvailability>();
  for (const item of inventory) {
    const quantity = Math.max(1, Math.floor(item.quantity) || 1);
    if (item.removed) {
      out.set(item.id, { status: "removed", quantity, takenUnits: 0, freeUnits: 0, clearsAt: null, activeMarks: [] });
      continue;
    }
    const activeMarks = (byItem.get(item.id) ?? [])
      .slice()
      .sort((a, b) => Date.parse(a.expiresAt) - Date.parse(b.expiresAt) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const unitsOf = (m: AvailabilityMark) => (Number.isFinite(m.units) ? Math.max(0, Math.floor(m.units)) : 0);
    const rawTaken = activeMarks.reduce((n, m) => n + unitsOf(m), 0);
    const takenUnits = Math.min(quantity, rawTaken);
    if (rawTaken < quantity) {
      out.set(item.id, { status: "available", quantity, takenUnits, freeUnits: quantity - takenUnits, clearsAt: null, activeMarks });
      continue;
    }
    // All units taken. The item frees up when enough marks have expired that taken < quantity;
    // the mark whose expiry achieves that decides both the status and the clear time.
    let remaining = rawTaken;
    let decider = activeMarks[activeMarks.length - 1];
    for (const m of activeMarks) {
      remaining -= unitsOf(m);
      if (remaining < quantity) {
        decider = m;
        break;
      }
    }
    out.set(item.id, {
      status: STATUS_BY_KIND[decider.kind],
      quantity,
      takenUnits,
      freeUnits: 0,
      clearsAt: new Date(decider.expiresAt),
      activeMarks,
    });
  }
  return out;
}

export function resolveStatus(
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
): Map<EquipmentItemId, EquipmentStatus> {
  const out = new Map<EquipmentItemId, EquipmentStatus>();
  for (const [id, d] of resolveDetail(inventory, marks, at)) out.set(id, d.status);
  return out;
}

export function availableTypeIds(
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
): Set<EquipmentTypeId> {
  const detail = resolveDetail(inventory, marks, at);
  const out = new Set<EquipmentTypeId>();
  for (const item of inventory) if (detail.get(item.id)?.status === "available") out.add(item.typeId);
  return out;
}

// ---------------------------------------------------------------------------------------
// Exercise-level blocking
// ---------------------------------------------------------------------------------------

export type ExerciseBlock =
  | { blocked: false }
  | {
      blocked: true;
      /** true: every blocker on the best option is a "now"/"until" mark, so it can be waited for. */
      waitable: boolean;
      /** When the soonest option becomes usable. null when not waitable. */
      clearsAt: Date | null;
      /** The item to name in the reason (the one that holds its option up the longest). */
      blocker: EquipmentItem;
      blockerStatus: Exclude<EquipmentStatus, "available">;
    };

interface TypeState {
  /** ms epoch when a unit of this type is usable: 0 = now, Infinity = not today / never. */
  clearMs: number;
  blocker?: EquipmentItem;
  blockerStatus?: Exclude<EquipmentStatus, "available">;
}

const SEVERITY: Record<Exclude<EquipmentStatus, "available">, number> = {
  busy_now: 0,
  busy_until: 0,
  busy_day: 1,
  removed: 2,
};

/**
 * Whether marks/removals stop this exercise right now, and until when.
 * Not blocked when: bodyweight; any option is usable now; or no option is fully present in
 * the inventory (an inventory gap is not an availability problem).
 */
export function exerciseBlock(
  exercise: Pick<Exercise, "equipmentOptions">,
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
): ExerciseBlock {
  const options = exercise.equipmentOptions;
  if (options.length === 0 || options.some((o) => o.length === 0)) return { blocked: false };

  const detail = resolveDetail(inventory, marks, at);
  const typeStates = new Map<EquipmentTypeId, TypeState>();
  for (const item of inventory) {
    const d = detail.get(item.id);
    if (!d) continue;
    let clearMs: number;
    if (d.status === "available") clearMs = 0;
    else if (d.status === "busy_now" || d.status === "busy_until") clearMs = d.clearsAt ? d.clearsAt.getTime() : Infinity;
    else clearMs = Infinity;
    const prev = typeStates.get(item.typeId);
    // Name the item that is actually taken: the parent when the status is inherited.
    const blocker = (d.blockedByParentId && inventory.find((i) => i.id === d.blockedByParentId)) || item;
    const candidate: TypeState =
      d.status === "available" ? { clearMs } : { clearMs, blocker, blockerStatus: d.status };
    if (!prev) {
      typeStates.set(item.typeId, candidate);
      continue;
    }
    // Best item of the type wins: soonest to clear, then least severe status, then first in inventory.
    const better =
      candidate.clearMs < prev.clearMs ||
      (candidate.clearMs === prev.clearMs &&
        candidate.blockerStatus !== undefined &&
        prev.blockerStatus !== undefined &&
        SEVERITY[candidate.blockerStatus] < SEVERITY[prev.blockerStatus]);
    if (better) typeStates.set(item.typeId, candidate);
  }

  let best: TypeState | undefined;
  for (const option of options) {
    let worst: TypeState | undefined;
    let present = true;
    for (const typeId of option) {
      const s = typeStates.get(typeId);
      if (!s) {
        present = false;
        break;
      }
      if (
        !worst ||
        s.clearMs > worst.clearMs ||
        (s.clearMs === worst.clearMs &&
          s.blockerStatus !== undefined &&
          (worst.blockerStatus === undefined || SEVERITY[s.blockerStatus] > SEVERITY[worst.blockerStatus]))
      )
        worst = s;
    }
    if (!present || !worst) continue;
    if (worst.clearMs === 0) return { blocked: false };
    if (
      !best ||
      worst.clearMs < best.clearMs ||
      (worst.clearMs === best.clearMs && SEVERITY[worst.blockerStatus!] < SEVERITY[best.blockerStatus!])
    )
      best = worst;
  }
  if (!best || !best.blocker || !best.blockerStatus) return { blocked: false };
  const waitable = Number.isFinite(best.clearMs);
  return {
    blocked: true,
    waitable,
    clearsAt: waitable ? new Date(best.clearMs) : null,
    blocker: best.blocker,
    blockerStatus: best.blockerStatus,
  };
}

// ---------------------------------------------------------------------------------------
// Replan
// ---------------------------------------------------------------------------------------

/** Estimated seconds an item occupies: sets x (performing + rest). Scheduling estimate only. */
export function estimateItemSeconds(item: Pick<SessionItem, "sets" | "restSec">): number {
  const sets = Math.max(0, item.sets || 0);
  const rest = Math.max(0, item.restSec || 0);
  return sets * (ESTIMATED_SECONDS_PER_SET + rest);
}

export function equipmentLabel(item: Pick<EquipmentItem, "label" | "typeId">): string {
  return item.label?.trim() || EQUIPMENT_TYPES[item.typeId]?.name || item.typeId;
}

/** Local 24h clock, locale-independent so reasons are deterministic. */
export function formatClock(d: Date): string {
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function blockPhrase(block: Extract<ExerciseBlock, { blocked: true }>): string {
  const name = equipmentLabel(block.blocker);
  switch (block.blockerStatus) {
    case "removed":
      return `${name} has been removed from this gym`;
    case "busy_day":
      return `${name} is taken for the rest of today`;
    default:
      return `${name} is taken until about ${formatClock(block.clearsAt ?? new Date(NaN))}`;
  }
}

type ReplanArgs = Parameters<import("@/shared/contracts").AvailabilityApi["replanSession"]>[0];

export function replanSession(args: ReplanArgs): { session: WorkoutSession; changes: ReplanChange[] } {
  const { session, inventory, marks, at, planner } = args;
  const fastStyle = session.style === "circuit" || session.style === "hiit";
  const atMs = at.getTime();

  type Blocked = Extract<ExerciseBlock, { blocked: true }>;
  const blocks = new Map<string, Blocked>();
  for (const item of session.items) {
    if (item.done) continue;
    const exercise = planner.getExercise(item.exerciseId);
    if (!exercise) continue; // unknown to the planner: not ours to judge
    const b = exerciseBlock(exercise, inventory, marks, at);
    if (b.blocked) blocks.set(item.id, b);
  }

  // --- Phase A: decide who waits. Durations are the same whether an item is substituted or
  // not (sets/rest are preserved), so this can be settled before choosing substitutes.
  const undone = session.items.filter((i) => !i.done);
  const totalSec = undone.reduce((n, i) => n + estimateItemSeconds(i), 0);
  const canWait = (item: SessionItem) => {
    const b = blocks.get(item.id);
    return !!b && b.waitable && !fastStyle;
  };

  // One rule for every waiting item, whether it was deferred by this run or an earlier one:
  // it may wait only if it would start at or after its clear time, and a new deferral is only
  // made if it does not pull an already-waiting item in front of ITS clear time. That makes the
  // result a fixed point: replanning the output changes nothing.
  const clearMsOf = (item: SessionItem) => blocks.get(item.id)!.clearsAt!.getTime();
  const waiting: { item: SessionItem; index: number; startSec: number }[] = [];
  const keepWaiting = new Set<string>();
  {
    // Items deferred earlier are never moved again; they keep waiting where they sit if that works.
    let beforeSec = 0;
    session.items.forEach((item, index) => {
      if (item.done) return;
      if (item.deferred && canWait(item) && atMs + beforeSec * 1000 >= clearMsOf(item)) {
        waiting.push({ item, index, startSec: beforeSec });
        keepWaiting.add(item.id);
      }
      beforeSec += estimateItemSeconds(item);
    });
  }
  // New deferrals, soonest-clearing first (ties: session order); each accepted one goes to the
  // very end, so the tail is ordered by when the machines are expected to clear.
  const moveToTail = new Set<string>();
  const tailOrder: string[] = [];
  const candidates = session.items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !item.done && !item.deferred && canWait(item))
    .sort((x, y) => clearMsOf(x.item) - clearMsOf(y.item) || x.index - y.index);
  candidates.forEach(({ item, index }) => {
    const ownSec = estimateItemSeconds(item);
    const startSec = totalSec - ownSec; // everything else not done comes first
    if (atMs + startSec * 1000 < clearMsOf(item)) return;
    // Moving it back makes every waiting item that currently follows it start `ownSec` sooner.
    const affected = waiting.filter((w) => moveToTail.has(w.item.id) || w.index > index);
    if (affected.some((w) => atMs + (w.startSec - ownSec) * 1000 < clearMsOf(w.item))) return;
    for (const w of affected) w.startSec -= ownSec;
    waiting.push({ item, index, startSec });
    moveToTail.add(item.id);
    tailOrder.push(item.id);
  });

  // --- Phase B: build the new order and pick substitutes in that order.
  const available = availableTypeIds(inventory, marks, at);
  const used = new Set<ExerciseId>();
  for (const i of session.items) {
    used.add(i.exerciseId);
    if (i.substitutedFrom) used.add(i.substitutedFrom);
  }
  const changes: ReplanChange[] = [];
  const inPlace: SessionItem[] = [];
  const tail: SessionItem[] = [];

  for (const item of session.items) {
    const block = blocks.get(item.id);
    if (!block) {
      inPlace.push({ ...item, repRange: { ...item.repRange } });
      continue;
    }
    if (keepWaiting.has(item.id)) {
      inPlace.push({ ...item, repRange: { ...item.repRange } });
      continue;
    }
    if (moveToTail.has(item.id)) {
      tail.push({ ...item, repRange: { ...item.repRange }, deferred: true });
      changes.push({
        itemId: item.id,
        action: "deferred",
        from: item.exerciseId,
        reason: `${blockPhrase(block)}, so this exercise now waits at the end of the session.`,
      });
      continue;
    }

    // Substitute. Alternatives are always looked up for the exercise the plan originally
    // asked for, so a second substitution does not drift away from it.
    const original = item.substitutedFrom ?? item.exerciseId;
    // The stand-in we picked earlier is now blocked but the exercise the plan asked for is
    // usable again: go back to it rather than hunting for a third option.
    if (item.substitutedFrom && item.substitutionSource === "auto") {
      const originalExercise = planner.getExercise(original);
      const options = originalExercise?.equipmentOptions;
      const usable =
        !!options && (options.length === 0 || options.some((o) => o.every((t) => available.has(t))));
      const elsewhere = session.items.some((i) => i.id !== item.id && i.exerciseId === original);
      if (usable && !elsewhere) {
        const back: SessionItem = { ...item, repRange: { ...item.repRange }, exerciseId: original };
        delete back.substitutedFrom;
        delete back.substitutionSource;
        delete back.deferred;
        inPlace.push(back);
        changes.push({
          itemId: item.id,
          action: "substituted",
          from: item.exerciseId,
          to: original,
          reason: `${blockPhrase(block)}, and the equipment for the originally planned exercise is free again.`,
        });
        continue;
      }
    }
    const exclude = [...used];
    let edges = planner.getAlternatives(original, {
      availableTypeIds: available,
      exclude,
      ...(fastStyle ? { circuitOnly: true } : {}),
    });
    // A circuit/HIIT session prefers circuit-friendly alternatives but takes any over none.
    if (fastStyle && edges.length === 0) edges = planner.getAlternatives(original, { availableTypeIds: available, exclude });
    // Defensive: never accept an excluded or self-referential edge, whatever the planner returns.
    edges = edges.filter((e) => e.to !== item.exerciseId && e.to !== original && !used.has(e.to));
    const why =
      block.waitable && !fastStyle
        ? `${blockPhrase(block)}, which is later than this exercise could be pushed back`
        : block.waitable
          ? `${blockPhrase(block)} and a ${session.style === "hiit" ? "HIIT" : "circuit"} session cannot wait for it`
          : blockPhrase(block);
    const edge = edges[0];
    if (!edge) {
      inPlace.push({ ...item, repRange: { ...item.repRange } });
      changes.push({
        itemId: item.id,
        action: "unresolved",
        from: item.exerciseId,
        reason: `${why}. No alternative that fits the equipment free right now was found, so the exercise was left in place.`,
      });
      continue;
    }
    used.add(edge.to);
    const next: SessionItem = {
      ...item,
      repRange: { ...item.repRange },
      exerciseId: edge.to,
      substitutedFrom: original,
      substitutionSource: "auto",
    };
    delete next.deferred; // it is no longer waiting for a machine
    inPlace.push(next);
    changes.push({ itemId: item.id, action: "substituted", from: item.exerciseId, to: edge.to, reason: `${why}.` });
  }

  tail.sort((x, y) => tailOrder.indexOf(x.id) - tailOrder.indexOf(y.id));
  return { session: { ...session, items: [...inPlace, ...tail] }, changes };
}
