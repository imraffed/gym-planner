/**
 * What the user sees for a session = the stored session (as generated, plus their own swaps
 * and ticks) passed through availability's re-plan for the marks in force right now.
 * The adjusted session is never stored, so clearing a mark (or letting it expire) brings the
 * planned exercise and order straight back.
 */
import type { ReplanChange } from "@/shared/contracts";
import { availability } from "@/features/availability";
import type { AvailabilityMark, EquipmentItem, RepRange, SessionItem, TrainingGoal, WorkoutSession } from "@/shared/types";
import { type LoadClass, PRESCRIPTIONS, loadClass, prescribe } from "./data/programming";
import { planner } from "./index";

export function viewSession(args: { session: WorkoutSession; inventory: EquipmentItem[]; marks: AvailabilityMark[]; at: Date }): { session: WorkoutSession; changes: ReplanChange[] } {
  if (args.inventory.length === 0) return { session: args.session, changes: [] };
  try {
    return availability.replanSession({ ...args, planner });
  } catch {
    return { session: args.session, changes: [] }; // availability not ready: show the plan as stored
  }
}

/**
 * Ticking an exercise done records what was actually done: if the user did the stand-in that
 * the re-plan showed, the stored item becomes that stand-in (so it does not flip back later).
 */
export function tickDone(stored: SessionItem, shown: SessionItem, done: boolean): SessionItem {
  if (!done) return { ...stored, done: false };
  const next: SessionItem = { ...shown, repRange: { ...shown.repRange }, done: true };
  delete next.deferred;
  return next;
}

/**
 * Reps (or seconds) and reps-in-reserve to show for an item. Availability keeps the original
 * item's numbers when it swaps an exercise, and so does a manual swap, so the prescription is
 * re-derived from the exercise actually shown: an unloaded stand-in gets the unloaded range,
 * and a loaded stand-in for an unloaded or timed original gets the goal's accessory range.
 */
export function effectivePrescription(item: SessionItem, goal: TrainingGoal): { range: RepRange; unit: "reps" | "seconds"; rir: number; loadClass: LoadClass } {
  const ex = planner.getExercise(item.exerciseId);
  const original = item.substitutedFrom ? planner.getExercise(item.substitutedFrom) : undefined;
  const cls = ex ? loadClass(ex) : "loaded";
  const storedIsForLoaded = (item.unit ?? "reps") === "reps" && (!original || loadClass(original) === "loaded");
  const accessory = PRESCRIPTIONS[goal].accessory;
  const loaded = storedIsForLoaded ? { repRange: item.repRange, rir: item.rir ?? accessory.rir } : { repRange: accessory.repRange, rir: accessory.rir };
  if (!ex) return { range: item.repRange, unit: item.unit ?? "reps", rir: item.rir ?? accessory.rir, loadClass: cls };
  if (cls === "timed" && item.unit === "seconds" && !original) return { range: item.repRange, unit: "seconds", rir: loaded.rir, loadClass: cls };
  const p = prescribe(ex, loaded);
  return { range: p.repRange, unit: p.unit, rir: p.rir, loadClass: cls };
}
