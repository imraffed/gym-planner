/**
 * Availability marks: persistence and mutations. No React here (runs in vitest/SSR).
 *
 * - Marks STACK: each `mark()` call adds a mark; units on the same item add up (the core
 *   clamps to the item's quantity). Use `clearMarksForItem` first to replace instead.
 * - Expired marks are pruned on every write and by a timer that fires at the next expiry
 *   while anyone is subscribed, so subscribers are notified when a machine frees up.
 *   Reads never write.
 */
import { gymBuilder } from "@/features/gym-builder";
import { createStore, newId } from "@/shared/storage";
import type { AvailabilityMark, EquipmentItemId, GymId, MarkKind } from "@/shared/types";
import { isMarkActive } from "./core";

/** How long a "taken just for now" mark lasts unless the user changes it. */
export const DEFAULT_NOW_TTL_MIN = 15;
export const MIN_NOW_TTL_MIN = 5;
export const MAX_NOW_TTL_MIN = 60;

export interface AvailabilitySettings {
  /** Minutes a "now" mark lasts. */
  nowTtlMin: number;
}

const EMPTY: AvailabilityMark[] = [];
const marksStore = createStore<AvailabilityMark[]>("availability", "marks", EMPTY);
const settingsStore = createStore<AvailabilitySettings>("availability", "settings", {
  nowTtlMin: DEFAULT_NOW_TTL_MIN,
});

const clampTtl = (min: number) =>
  Number.isFinite(min) ? Math.min(MAX_NOW_TTL_MIN, Math.max(MIN_NOW_TTL_MIN, Math.round(min))) : DEFAULT_NOW_TTL_MIN;

export function getSettings(): AvailabilitySettings {
  return { nowTtlMin: clampTtl(settingsStore.get()?.nowTtlMin ?? DEFAULT_NOW_TTL_MIN) };
}
export function getNowTtlMinutes(): number {
  return getSettings().nowTtlMin;
}
export function setNowTtlMinutes(minutes: number): void {
  settingsStore.set({ nowTtlMin: clampTtl(minutes) });
}
export function subscribeSettings(listener: () => void): () => void {
  return settingsStore.subscribe(listener);
}

/** The local midnight that ends the calendar day containing `d`. */
export function endOfLocalDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
}

const isMarkShaped = (m: unknown): m is AvailabilityMark =>
  !!m && typeof m === "object" && typeof (m as AvailabilityMark).id === "string" && typeof (m as AvailabilityMark).expiresAt === "string";
const cleaned = new WeakMap<object, AvailabilityMark[]>();
const remember = (raw: unknown[]): AvailabilityMark[] => {
  const ok = raw.filter(isMarkShaped);
  cleaned.set(raw, ok);
  return ok;
};
const readAll = (): AvailabilityMark[] => {
  const v = marksStore.get();
  if (!Array.isArray(v)) return EMPTY;
  // Tolerate hand-edited / corrupt storage: only well-formed rows count.
  return v.every(isMarkShaped) ? v : (cleaned.get(v) ?? remember(v));
};

/** Every stored mark, any gym, possibly including just-expired ones. Stable reference between writes. */
export function getMarksSnapshot(): AvailabilityMark[] {
  return readAll();
}

/** Unexpired marks for a gym. Returns a new array each call (do not use as a useSyncExternalStore snapshot). */
export function listMarks(gymId: GymId, at: Date = new Date()): AvailabilityMark[] {
  return readAll().filter((m) => m.gymId === gymId && isMarkActive(m, at));
}

export function mark(args: {
  gymId: GymId;
  equipmentItemId: EquipmentItemId;
  kind: MarkKind;
  until?: Date;
  units?: number;
  /** Clock override for tests. */
  at?: Date;
}): AvailabilityMark {
  const at = args.at ?? new Date();
  let expires: Date;
  if (args.kind === "until") {
    if (!args.until || Number.isNaN(args.until.getTime())) throw new Error('mark kind "until" needs an end time');
    if (args.until.getTime() <= at.getTime()) throw new Error("The end time must be in the future");
    expires = args.until;
  } else if (args.kind === "day") {
    expires = endOfLocalDay(at);
  } else {
    expires = new Date(at.getTime() + getNowTtlMinutes() * 60_000);
  }
  // "All units" by default. gym-builder owns quantity; fall back to 1 if it does not know the item.
  const quantity = Math.max(
    1,
    Math.floor(gymBuilder.getInventory(args.gymId).find((i) => i.id === args.equipmentItemId)?.quantity ?? 1) || 1,
  );
  const units =
    args.units === undefined || !Number.isFinite(args.units)
      ? quantity
      : Math.min(quantity, Math.max(1, Math.floor(args.units)));
  const created: AvailabilityMark = {
    id: newId(),
    gymId: args.gymId,
    equipmentItemId: args.equipmentItemId,
    kind: args.kind,
    units,
    createdAt: at.toISOString(),
    expiresAt: expires.toISOString(),
  };
  marksStore.set([...readAll().filter((m) => isMarkActive(m, at)), created]);
  reschedule();
  return created;
}

export function clearMark(markId: string): void {
  if (!readAll().some((m) => m.id === markId)) return;
  const now = new Date();
  marksStore.set(readAll().filter((m) => m.id !== markId && isMarkActive(m, now)));
  reschedule();
}

/** Clears every mark on one item ("it's free"). */
export function clearMarksForItem(equipmentItemId: EquipmentItemId): void {
  if (!readAll().some((m) => m.equipmentItemId === equipmentItemId)) return;
  const now = new Date();
  marksStore.set(readAll().filter((m) => m.equipmentItemId !== equipmentItemId && isMarkActive(m, now)));
  reschedule();
}

/** Drops expired marks; notifies subscribers only if something was dropped. Returns how many. */
export function pruneExpired(at: Date = new Date()): number {
  const all = readAll();
  const kept = all.filter((m) => isMarkActive(m, at));
  if (kept.length !== all.length) marksStore.set(kept);
  return all.length - kept.length;
}

// ---- expiry timer: only runs while there are subscribers ----
let listenerCount = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
const MAX_TIMEOUT_MS = 2 ** 31 - 1;

function reschedule(): void {
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
  if (listenerCount === 0) return;
  const now = Date.now();
  let next = Infinity;
  for (const m of readAll()) {
    const t = Date.parse(m.expiresAt);
    next = Math.min(next, Number.isFinite(t) ? t : now); // unparseable => prune right away
  }
  if (!Number.isFinite(next)) return;
  timer = setTimeout(
    () => {
      timer = undefined;
      try {
        pruneExpired(new Date());
      } catch {
        // storage write failed (quota / private mode): keep the timer chain alive regardless
      }
      reschedule();
    },
    Math.min(MAX_TIMEOUT_MS, Math.max(0, next - now) + 50),
  );
}

/** Fires on mark/clear and when a mark expires (while subscribed). */
export function subscribe(listener: () => void): () => void {
  // Also catches writes from other tabs (storage event) so the timer follows them.
  const wrapped = () => {
    reschedule();
    listener();
  };
  const off = marksStore.subscribe(wrapped);
  listenerCount++;
  reschedule();
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    off();
    listenerCount--;
    reschedule();
  };
}
