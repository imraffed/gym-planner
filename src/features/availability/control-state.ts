/**
 * "Taken" control — pure state machine and text helpers. No React, no storage, no clock:
 * every function takes what it needs (including `now`) so it runs in vitest without a DOM.
 *
 * Sheet flow:
 *
 *   closed --open--> pick-item (several items) --pick--> options
 *          --open--> options   (exactly one item)
 *   options --go-until--> until --back--> options
 *   options --go-confirm-remove--> confirm-remove --back--> options
 *   options --back--> pick-item (several items) | closed (one item)
 *   any --close--> closed
 */
import type { AvailabilityMark, EquipmentItem, EquipmentItemId } from "@/shared/types";
import { equipmentLabel, formatClock, resolveDetail, type ItemAvailability } from "./core";

// ---------------------------------------------------------------------------------------
// Sheet state machine
// ---------------------------------------------------------------------------------------

/** Choices offered for the "Just now" duration, in minutes. */
export const NOW_TTL_CHOICES = [10, 15, 20, 30] as const;
/** Quick "until" offsets, in minutes from now. */
export const UNTIL_QUICK_MINUTES = [15, 30, 60] as const;

interface ItemStep {
  itemId: EquipmentItemId;
  /** True when the control has several items, so "back" from options returns to the list. */
  multi: boolean;
  /** Units the user chose to mark; null = "all free units" (resolved by `effectiveUnits`). */
  units: number | null;
}

export type SheetState =
  | { step: "closed" }
  | { step: "pick-item" }
  | ({ step: "options" } & ItemStep)
  | ({
      step: "until";
      /** Raw value of the `<input type="time">` ("HH:MM" or ""). */
      timeValue: string;
      /** Set when a quick chip is the current choice; cleared when the time is typed. */
      quickMinutes: number | null;
    } & ItemStep)
  | ({ step: "confirm-remove" } & ItemStep);

export type SheetAction =
  | { type: "open"; itemIds: EquipmentItemId[] }
  | { type: "pick-item"; itemId: EquipmentItemId }
  | { type: "set-units"; units: number }
  | { type: "go-until" }
  | { type: "set-time"; value: string }
  | { type: "set-quick"; minutes: number }
  | { type: "go-confirm-remove" }
  | { type: "back" }
  | { type: "close" };

export const CLOSED: SheetState = { step: "closed" };

export function sheetReducer(state: SheetState, action: SheetAction): SheetState {
  switch (action.type) {
    case "close":
      return state.step === "closed" ? state : CLOSED;
    case "open": {
      if (state.step !== "closed") return state;
      const ids = [...new Set(action.itemIds)];
      if (ids.length === 0) return state;
      if (ids.length === 1) return { step: "options", itemId: ids[0], multi: false, units: null };
      return { step: "pick-item" };
    }
    case "pick-item":
      if (state.step !== "pick-item") return state;
      return { step: "options", itemId: action.itemId, multi: true, units: null };
    case "set-units":
      if (state.step !== "options") return state;
      if (!Number.isFinite(action.units)) return state;
      return { ...state, units: Math.max(1, Math.floor(action.units)) };
    case "go-until":
      if (state.step !== "options") return state;
      return { step: "until", itemId: state.itemId, multi: state.multi, units: state.units, timeValue: "", quickMinutes: null };
    case "set-time":
      if (state.step !== "until") return state;
      return { ...state, timeValue: action.value, quickMinutes: null };
    case "set-quick":
      if (state.step !== "until") return state;
      if (!Number.isFinite(action.minutes) || action.minutes <= 0) return state;
      return { ...state, timeValue: "", quickMinutes: action.minutes };
    case "go-confirm-remove":
      if (state.step !== "options") return state;
      return { step: "confirm-remove", itemId: state.itemId, multi: state.multi, units: state.units };
    case "back":
      switch (state.step) {
        case "until":
        case "confirm-remove":
          return { step: "options", itemId: state.itemId, multi: state.multi, units: state.units };
        case "options":
          return state.multi ? { step: "pick-item" } : CLOSED;
        default:
          return CLOSED;
      }
  }
}

/** The item the sheet is currently acting on, if any. */
export function sheetItemId(state: SheetState): EquipmentItemId | null {
  return state.step === "options" || state.step === "until" || state.step === "confirm-remove" ? state.itemId : null;
}

// ---------------------------------------------------------------------------------------
// "Until" time helpers
// ---------------------------------------------------------------------------------------

export function untilFromQuickMinutes(now: Date, minutes: number): Date {
  return new Date(now.getTime() + minutes * 60_000);
}

/**
 * A clock time today from an `<input type="time">` value. null when the value is malformed
 * or not later than `now` (same minute counts as not later). Never rolls over to tomorrow.
 */
export function untilFromTimeInput(now: Date, value: string): Date | null {
  const m = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/.exec(value.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, min, 0, 0);
  return d.getTime() > now.getTime() ? d : null;
}

export const UNTIL_PAST_MESSAGE = "That time has already passed today. Pick a later time.";

export interface UntilResolution {
  /** The end time to mark with, or null when confirm must stay disabled. */
  date: Date | null;
  /** Inline message to show, or null. An empty field is not an error (just not confirmable). */
  error: string | null;
  /** Value to show in the time input. */
  inputValue: string;
}

/** What the "until" step currently resolves to at `now`. */
export function resolveUntil(
  state: { timeValue: string; quickMinutes: number | null },
  now: Date,
): UntilResolution {
  if (state.quickMinutes !== null) {
    const date = untilFromQuickMinutes(now, state.quickMinutes);
    return { date, error: null, inputValue: formatClock(date) };
  }
  if (state.timeValue.trim() === "") return { date: null, error: null, inputValue: "" };
  const date = untilFromTimeInput(now, state.timeValue);
  return { date, error: date ? null : UNTIL_PAST_MESSAGE, inputValue: state.timeValue };
}

// ---------------------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------------------

/**
 * "12:34", "1:05:09", "0:00". Rounds up to the whole second so it reads 0:00 only once the
 * time is actually up; never negative.
 */
export function formatCountdown(ms: number): string {
  const total = Number.isFinite(ms) && ms > 0 ? Math.ceil(ms / 1000) : 0;
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/** "31 min", "1 h 5 min", "2 h", "0 min". Rounds up to the whole minute; never negative. */
export function formatMinutesLeft(ms: number): string {
  const total = Number.isFinite(ms) && ms > 0 ? Math.ceil(ms / 60_000) : 0;
  if (total < 60) return `${total} min`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

function busyText(kind: "now" | "until" | "day", clearsAt: Date | null, now: Date): string {
  if (kind === "day") return "Taken today";
  if (!clearsAt || Number.isNaN(clearsAt.getTime())) return "Taken";
  const left = clearsAt.getTime() - now.getTime();
  if (kind === "now") return `Taken · free in ${formatCountdown(left)}`;
  return `Taken until ${formatClock(clearsAt)} · ${formatMinutesLeft(left)}`;
}

/** The user-facing status line for one inventory item. */
export function statusText(detail: ItemAvailability, now: Date): string {
  switch (detail.status) {
    case "removed":
      return "Removed from gym";
    case "busy_now":
      return busyText("now", detail.clearsAt, now);
    case "busy_until":
      return busyText("until", detail.clearsAt, now);
    case "busy_day":
      return busyText("day", detail.clearsAt, now);
    default:
      return detail.takenUnits > 0 ? `${detail.takenUnits} of ${detail.quantity} taken` : "Free";
  }
}

/**
 * Same information as `statusText` but without the ticking part, for screen-reader live
 * regions (a countdown that changes every second must not be announced every second).
 */
export function statusAnnouncement(detail: ItemAvailability): string {
  switch (detail.status) {
    case "removed":
      return "Removed from gym";
    case "busy_now":
    case "busy_until":
      return detail.clearsAt && !Number.isNaN(detail.clearsAt.getTime())
        ? `Taken until ${formatClock(detail.clearsAt)}`
        : "Taken";
    case "busy_day":
      return "Taken today";
    default:
      return detail.takenUnits > 0 ? `${detail.takenUnits} of ${detail.quantity} taken` : "Free";
  }
}

/** The status line for a single mark (used by the gym-wide list). */
export function markStatusText(mark: Pick<AvailabilityMark, "kind" | "expiresAt">, now: Date): string {
  return busyText(mark.kind, new Date(mark.expiresAt), now);
}

/** "2 of 3 taken" for items with more than one unit, otherwise null. */
export function unitsText(detail: Pick<ItemAvailability, "status" | "quantity" | "takenUnits">): string | null {
  if (detail.quantity <= 1 || detail.status === "removed") return null;
  return `${detail.takenUnits} of ${detail.quantity} taken`;
}

export type StatusTone = "neutral" | "good" | "warn" | "bad";
export function statusTone(detail: Pick<ItemAvailability, "status" | "takenUnits">): StatusTone {
  switch (detail.status) {
    case "removed":
      return "neutral";
    case "busy_day":
      return "bad";
    case "busy_now":
    case "busy_until":
      return "warn";
    default:
      return detail.takenUnits > 0 ? "warn" : "good";
  }
}

/** True when the item has something to show or undo (a mark, or removed). */
export function isAffected(detail: Pick<ItemAvailability, "status" | "takenUnits">): boolean {
  return detail.status !== "available" || detail.takenUnits > 0;
}

// ---------------------------------------------------------------------------------------
// Units and mark planning
// ---------------------------------------------------------------------------------------

/** The unit count the stepper shows: the user's choice clamped to 1..freeUnits, default all free. */
export function effectiveUnits(chosen: number | null, detail: Pick<ItemAvailability, "freeUnits" | "quantity">): number {
  const max = Math.max(1, detail.freeUnits > 0 ? detail.freeUnits : detail.quantity);
  if (chosen === null || !Number.isFinite(chosen)) return max;
  return Math.min(max, Math.max(1, Math.floor(chosen)));
}

/**
 * How a new mark should be written. With free units the mark stacks on the existing ones.
 * With none free the existing marks are replaced (clear the item's marks first) by a mark
 * covering every unit.
 */
export function planMark(
  chosen: number | null,
  detail: Pick<ItemAvailability, "freeUnits" | "quantity">,
): { replaceExisting: boolean; units: number } {
  if (detail.freeUnits <= 0) return { replaceExisting: true, units: Math.max(1, detail.quantity) };
  return { replaceExisting: false, units: effectiveUnits(chosen, detail) };
}

// ---------------------------------------------------------------------------------------
// View models
// ---------------------------------------------------------------------------------------

export interface ControlItem {
  id: EquipmentItemId;
  label: string;
  detail: ItemAvailability;
  /** Set when this item is unavailable because the item it is part of is taken or removed. */
  parent?: { id: EquipmentItemId; label: string };
}

/** "Rack is taken" / "Rack was removed": why a built-in item is unavailable. */
export function parentBlockText(item: Pick<ControlItem, "detail" | "parent">): string | null {
  if (!item.parent) return null;
  return item.detail.status === "removed"
    ? `Unavailable because ${item.parent.label} was removed from the gym. Put ${item.parent.label} back to use it.`
    : `Unavailable because ${item.parent.label} is taken. Clear ${item.parent.label} to free it.`;
}

/**
 * The control's items: the requested ids that exist in the inventory, in the requested
 * order, without duplicates, each with its availability at `now`.
 */
export function buildControlItems(
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  now: Date,
  equipmentItemIds: EquipmentItemId[],
): ControlItem[] {
  const detail = resolveDetail(inventory, marks, now);
  const byId = new Map(inventory.map((i) => [i.id, i] as const));
  const out: ControlItem[] = [];
  const seen = new Set<EquipmentItemId>();
  for (const id of equipmentItemIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    const item = byId.get(id);
    const d = detail.get(id);
    if (!item || !d) continue;
    const parentItem = d.blockedByParentId ? byId.get(d.blockedByParentId) : undefined;
    out.push({
      id,
      label: equipmentLabel(item),
      detail: d,
      ...(parentItem ? { parent: { id: parentItem.id, label: equipmentLabel(parentItem) } } : {}),
    });
  }
  return out;
}

export interface StatusRow {
  mark: AvailabilityMark;
  /** Item name; a neutral fallback when the item is no longer in the inventory. */
  label: string;
  /** Item quantity (1 when unknown). */
  quantity: number;
  /** Names of items that are part of this one and are unavailable with it. */
  alsoBlocks: string[];
}

export const UNKNOWN_ITEM_LABEL = "Equipment no longer in this gym";

/** One row per mark, soonest expiry first. Tolerates marks whose item is not in the inventory. */
export function buildStatusRows(inventory: EquipmentItem[], marks: AvailabilityMark[]): StatusRow[] {
  const byId = new Map(inventory.map((i) => [i.id, i] as const));
  return marks
    .map((mark) => {
      const item = byId.get(mark.equipmentItemId);
      return {
        mark,
        label: item ? equipmentLabel(item) : UNKNOWN_ITEM_LABEL,
        quantity: item ? Math.max(1, Math.floor(item.quantity) || 1) : 1,
        alsoBlocks: item
          ? inventory.filter((c) => c.parentItemId === item.id && c.id !== item.id && !c.removed).map(equipmentLabel)
          : [],
      };
    })
    .sort(
      (a, b) =>
        Date.parse(a.mark.expiresAt) - Date.parse(b.mark.expiresAt) ||
        (a.mark.id < b.mark.id ? -1 : a.mark.id > b.mark.id ? 1 : 0),
    );
}
