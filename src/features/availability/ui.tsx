"use client";
/**
 * Availability ("taken") UI.
 *
 *  - TakenControl      rendered by the planner next to each exercise in /plan
 *  - GymStatusList     rendered in /gym: every current mark with a clear button
 *  - useAvailabilityNow  marks + a clock for pages that re-plan when marks change or expire
 *
 * Containers (hooks + store calls) sit on top of pure views (`TakenControlView`,
 * `GymStatusListView`) that take everything as props and never read the clock or storage,
 * so they can be rendered to a string in tests. The views take callbacks and Dates, so they
 * are for Client Components and tests, not for rendering straight from a Server Component.
 *
 * Hydration: the clock is null on the server and during hydration, so nothing that depends
 * on the time or on localStorage renders until after mount (a neutral "Taken" button does).
 */
import { useEffect, useId, useMemo, useReducer, useState, useSyncExternalStore } from "react";
import { gymBuilder } from "@/features/gym-builder";
import { Badge, Button, Card } from "@/shared/ui";
import type { AvailabilityMark, EquipmentItem, EquipmentItemId, GymId } from "@/shared/types";
import {
  CLOSED,
  NOW_TTL_CHOICES,
  UNTIL_QUICK_MINUTES,
  buildControlItems,
  buildStatusRows,
  effectiveUnits,
  isAffected,
  markStatusText,
  parentBlockText,
  planMark,
  resolveUntil,
  sheetItemId,
  sheetReducer,
  statusAnnouncement,
  statusText,
  statusTone,
  unitsText,
  type ControlItem,
  type SheetAction,
  type SheetState,
  type StatusRow,
} from "./control-state";
import { formatClock, isMarkActive } from "./core";
import {
  DEFAULT_NOW_TTL_MIN,
  clearMark,
  clearMarksForItem,
  getMarksSnapshot,
  getNowTtlMinutes,
  mark,
  setNowTtlMinutes,
  subscribe,
  subscribeSettings,
} from "./store";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

// =======================================================================================
// Clock + marks hooks
// =======================================================================================

const EMPTY_MARKS: AvailabilityMark[] = [];
const EMPTY_INVENTORY: EquipmentItem[] = [];
/** What `useAvailabilityNow` reports as `now` before mount, so server and first client render match. */
const PRE_MOUNT_NOW = new Date(2000, 0, 1, 0, 0, 0, 0);

const getServerMarks = () => EMPTY_MARKS;
const getServerClock = (): Date | null => null;
const getServerTtl = () => DEFAULT_NOW_TTL_MIN;

/**
 * One shared clock for the page. Its value is refreshed when marks change and, while at
 * least one component holds a tick, once per second. Only the components holding a tick
 * are re-rendered by the interval.
 */
let clockValue: Date | null = null;
const clockListeners = new Set<() => void>();
const tickListeners = new Set<() => void>();
let tickTimer: ReturnType<typeof setInterval> | undefined;
let offMarks: (() => void) | undefined;

function touchClock(): void {
  clockValue = new Date();
  clockListeners.forEach((l) => l());
}
function getClock(): Date {
  return (clockValue ??= new Date());
}
function subscribeClock(listener: () => void): () => void {
  clockListeners.add(listener);
  if (clockListeners.size === 1) offMarks = subscribe(touchClock);
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0) {
      offMarks?.();
      offMarks = undefined;
    }
  };
}
function holdTick(listener: () => void): () => void {
  tickListeners.add(listener);
  if (tickListeners.size === 1) {
    tickTimer = setInterval(() => {
      clockValue = new Date();
      tickListeners.forEach((l) => l());
    }, 1000);
  }
  touchClock();
  return () => {
    tickListeners.delete(listener);
    if (tickListeners.size === 0 && tickTimer !== undefined) {
      clearInterval(tickTimer);
      tickTimer = undefined;
    }
  };
}

/** Active marks of one gym at the shared clock. `now` is null until mounted. */
function useMarksAt(gymId: GymId): { marks: AvailabilityMark[]; now: Date | null } {
  const snapshot = useSyncExternalStore(subscribe, getMarksSnapshot, getServerMarks);
  const now = useSyncExternalStore(subscribeClock, getClock, getServerClock);
  // The set of active marks only changes when the snapshot changes or a mark expires, so key
  // the array on the active ids: `marks` keeps its identity while the clock ticks.
  const activeKey = now
    ? snapshot
        .filter((m) => m.gymId === gymId && isMarkActive(m, now))
        .map((m) => m.id)
        .join("|")
    : "";
  const marks = useMemo(() => {
    if (!activeKey) return EMPTY_MARKS;
    const ids = new Set(activeKey.split("|"));
    return snapshot.filter((m) => ids.has(m.id));
  }, [snapshot, activeKey]);
  return { marks, now };
}

/** Re-renders the calling component once per second while `active`; clears on unmount. */
function useSecondTick(active: boolean): void {
  const [, bump] = useReducer((n: number) => n + 1, 0);
  useEffect(() => (active ? holdTick(bump) : undefined), [active]);
}

/**
 * Current marks for a gym plus the clock they were resolved at. Re-renders when marks
 * change, when a mark expires, and (only while there are active marks) once per second.
 * `marks` keeps the same array identity between changes, so it is safe as an effect
 * dependency. Before mount: `{ marks: [], now: <fixed constant> }`.
 */
export function useAvailabilityNow(gymId: GymId): { marks: AvailabilityMark[]; now: Date } {
  const { marks, now } = useMarksAt(gymId);
  useSecondTick(marks.length > 0);
  return { marks, now: now ?? PRE_MOUNT_NOW };
}

/** gym-builder's inventory (a new array per call there), read into state after mount. */
function useInventory(gymId: GymId): { inventory: EquipmentItem[]; loaded: boolean } {
  const [state, setState] = useState<{ gymId: GymId; inventory: EquipmentItem[] } | null>(null);
  useEffect(() => {
    const read = () => setState({ gymId, inventory: gymBuilder.getInventory(gymId) });
    read();
    return gymBuilder.subscribe(read);
  }, [gymId]);
  const loaded = state !== null && state.gymId === gymId;
  return { inventory: loaded ? state.inventory : EMPTY_INVENTORY, loaded };
}

// =======================================================================================
// TakenControl
// =======================================================================================

export interface TakenControlProps {
  gymId: GymId;
  /** Inventory items the current exercise could use; the control lets the user mark any of them. */
  equipmentItemIds: EquipmentItemId[];
  compact?: boolean;
}

export interface TakenControlViewProps {
  /** false before mount: only the neutral trigger is rendered. */
  ready: boolean;
  /** The requested items that exist in the inventory, with their availability at `now`. */
  items: ControlItem[];
  now: Date;
  sheet: SheetState;
  /** Minutes a "Just now" mark lasts. */
  nowTtlMinutes: number;
  compact?: boolean;
  /** Trigger pressed: open when closed, close when open. */
  onToggle: () => void;
  /** Sheet navigation (pick item, units, until, back, close...). */
  onSheetAction: (action: SheetAction) => void;
  onSetNowTtl: (minutes: number) => void;
  /** Mark the sheet's current item. */
  onMarkNow: () => void;
  onMarkUntil: () => void;
  onMarkDay: () => void;
  onConfirmRemove: () => void;
  /** One-tap undo. */
  onFree: (itemId: EquipmentItemId) => void;
  onPutBack: (itemId: EquipmentItemId) => void;
}

const TAP = "min-h-11"; // 44px touch target
const NO_EQUIPMENT_MESSAGE = "No equipment to mark for this exercise";

function StatusBadge({ item }: { item: ControlItem }) {
  return <Badge tone={statusTone(item.detail)}>{statusAnnouncement(item.detail)}</Badge>;
}

/**
 * Status line with undo. The ticking text is hidden from assistive tech and a stable
 * equivalent sits in the polite live region, so a countdown is not announced every second.
 */
function StatusLine({
  item,
  now,
  showLabel,
  onFree,
  onPutBack,
}: {
  item: ControlItem;
  now: Date;
  showLabel: boolean;
  onFree: (id: EquipmentItemId) => void;
  onPutBack: (id: EquipmentItemId) => void;
}) {
  const { detail } = item;
  const removed = detail.status === "removed";
  const hasMarks = detail.activeMarks.length > 0 || !!item.parent;
  const prefix = showLabel ? `${item.label}: ` : "";
  // Blocked by the item it is part of: say so, and undo acts on that parent.
  const target = item.parent ?? item;
  const suffix = item.parent ? ` · part of ${item.parent.label}` : "";
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <p aria-live="polite" className="text-sm tabular-nums text-zinc-800 dark:text-zinc-200">
        <span className="sr-only">
          {prefix}
          {statusAnnouncement(detail)}
          {suffix}
        </span>
        <span aria-hidden="true">
          {prefix}
          {statusText(detail, now)}
          {suffix}
        </span>
      </p>
      {removed ? (
        <Button
          type="button"
          variant="ghost"
          className={TAP}
          aria-label={`Put back ${target.label}`}
          onClick={() => onPutBack(target.id)}
        >
          Put back{item.parent ? ` ${item.parent.label}` : ""}
        </Button>
      ) : hasMarks ? (
        <Button
          type="button"
          variant="ghost"
          className={TAP}
          aria-label={`It's free: clear ${target.label}`}
          onClick={() => onFree(target.id)}
        >
          It&apos;s free
        </Button>
      ) : null}
    </div>
  );
}

export function TakenControlView(props: TakenControlViewProps) {
  const { ready, items, now, sheet, compact, onToggle, onSheetAction } = props;
  const uid = useId();
  const panelId = `${uid}-panel`;
  const hintId = `${uid}-hint`;

  const currentId = sheetItemId(sheet);
  const current = currentId ? items.find((i) => i.id === currentId) : undefined;
  // An item that vanished from the inventory while its sheet was open closes the sheet.
  const open = ready && items.length > 0 && sheet.step !== "closed" && (sheet.step === "pick-item" || !!current);
  const unavailable = ready && items.length === 0;
  const multi = items.length > 1;
  const shown = ready ? (compact ? items.filter((i) => isAffected(i.detail)) : items) : [];

  return (
    <div className={cx("text-left", compact ? "inline-block max-w-full align-top" : "w-full")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Button
          type="button"
          variant="secondary"
          className={cx(TAP, "shrink-0", unavailable && "cursor-not-allowed opacity-50")}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          aria-disabled={unavailable || undefined}
          aria-describedby={unavailable ? hintId : undefined}
          aria-label={
            ready && items.length > 0 ? `Taken: mark ${items.map((i) => i.label).join(" or ")} as taken` : undefined
          }
          title={unavailable ? NO_EQUIPMENT_MESSAGE : undefined}
          onClick={unavailable ? undefined : onToggle}
        >
          Taken
        </Button>
        {unavailable && (
          <span id={hintId} className="sr-only">
            {NO_EQUIPMENT_MESSAGE}
          </span>
        )}
        {shown.map((item) => (
          <StatusLine
            key={item.id}
            item={item}
            now={now}
            showLabel={multi}
            onFree={props.onFree}
            onPutBack={props.onPutBack}
          />
        ))}
      </div>

      {open && (
        <div
          id={panelId}
          role="group"
          aria-label="Mark equipment as taken"
          className="mt-2 w-full max-w-md rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {sheet.step === "pick-item" && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">Which one?</p>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.id}>
                    <Button
                      type="button"
                      variant="secondary"
                      className={cx(TAP, "w-full justify-between text-left")}
                      onClick={() => onSheetAction({ type: "pick-item", itemId: item.id })}
                    >
                      <span>{item.label}</span>
                      <StatusBadge item={item} />
                    </Button>
                  </li>
                ))}
              </ul>
              <Button type="button" variant="ghost" className={TAP} onClick={() => onSheetAction({ type: "close" })}>
                Cancel
              </Button>
            </div>
          )}
          {sheet.step === "options" && current && <OptionsStep {...props} sheet={sheet} item={current} />}
          {sheet.step === "until" && current && <UntilStep {...props} sheet={sheet} item={current} />}
          {sheet.step === "confirm-remove" && current && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">Remove {current.label} from this gym?</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                It stays removed, and any taken marks on it are cleared, until you put it back.
              </p>
              <Button type="button" variant="danger" className={TAP} onClick={props.onConfirmRemove}>
                Remove from gym
              </Button>
              <Button type="button" variant="ghost" className={TAP} onClick={() => onSheetAction({ type: "back" })}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ItemHeading({ item }: { item: ControlItem }) {
  const units = unitsText(item.detail);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-sm font-medium">{item.label}</p>
      <StatusBadge item={item} />
      {units && item.detail.status !== "available" && (
        <span className="text-xs text-zinc-600 dark:text-zinc-400">{units}</span>
      )}
      {item.parent && <p className="basis-full text-xs text-zinc-600 dark:text-zinc-400">{parentBlockText(item)}</p>}
    </div>
  );
}

function OptionsStep(
  props: TakenControlViewProps & { sheet: Extract<SheetState, { step: "options" }>; item: ControlItem },
) {
  const { item, sheet, nowTtlMinutes, onSheetAction } = props;
  const { detail } = item;
  const closeLabel = sheet.multi ? "Back" : "Cancel";

  if (detail.status === "removed") {
    return (
      <div className="flex flex-col gap-2">
        <ItemHeading item={item} />
        <Button type="button" variant="primary" className={TAP} onClick={() => props.onPutBack(item.id)}>
          Put back
        </Button>
        <Button type="button" variant="ghost" className={TAP} onClick={() => onSheetAction({ type: "back" })}>
          {closeLabel}
        </Button>
      </div>
    );
  }

  const fullyTaken = detail.freeUnits <= 0;
  const units = effectiveUnits(sheet.units, detail);
  const showStepper = detail.quantity > 1 && !fullyTaken;
  return (
    <div className="flex flex-col gap-2">
      <ItemHeading item={item} />

      {fullyTaken && (
        <>
          <Button type="button" variant="primary" className={TAP} onClick={() => props.onFree(item.id)}>
            It&apos;s free
          </Button>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Or replace the current mark:</p>
        </>
      )}

      {showStepper && (
        <div role="group" aria-label="Units taken" className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className={cx(TAP, "min-w-11")}
            aria-label="One fewer unit"
            disabled={units <= 1}
            onClick={() => onSheetAction({ type: "set-units", units: units - 1 })}
          >
            −
          </Button>
          <p className="min-w-24 text-center text-sm tabular-nums" aria-live="polite">
            Mark {units} as taken
          </p>
          <Button
            type="button"
            variant="secondary"
            className={cx(TAP, "min-w-11")}
            aria-label="One more unit"
            disabled={units >= detail.freeUnits}
            onClick={() => onSheetAction({ type: "set-units", units: units + 1 })}
          >
            +
          </Button>
          <span className="text-xs text-zinc-600 dark:text-zinc-400">
            {detail.takenUnits} of {detail.quantity} taken
          </span>
        </div>
      )}

      <Button type="button" variant="secondary" className={cx(TAP, "justify-between")} onClick={props.onMarkNow}>
        <span>Just now</span>
        <span className="text-xs text-zinc-600 dark:text-zinc-400">{nowTtlMinutes} min</span>
      </Button>
      <div role="group" aria-label="How long “Just now” lasts" className="flex flex-wrap gap-2">
        {NOW_TTL_CHOICES.map((min) => (
          <Button
            key={min}
            type="button"
            variant={min === nowTtlMinutes ? "primary" : "ghost"}
            className={cx(TAP, "min-w-11 px-2.5 text-xs")}
            aria-pressed={min === nowTtlMinutes}
            aria-label={`${min} minutes`}
            onClick={() => props.onSetNowTtl(min)}
          >
            {min} min
          </Button>
        ))}
      </div>

      <Button
        type="button"
        variant="secondary"
        className={cx(TAP, "justify-start")}
        onClick={() => onSheetAction({ type: "go-until" })}
      >
        Until…
      </Button>
      <Button type="button" variant="secondary" className={cx(TAP, "justify-start")} onClick={props.onMarkDay}>
        Rest of today
      </Button>
      <Button
        type="button"
        variant="secondary"
        className={cx(TAP, "justify-start text-red-700 dark:text-red-400")}
        onClick={() => onSheetAction({ type: "go-confirm-remove" })}
      >
        Removed from gym…
      </Button>
      <Button type="button" variant="ghost" className={TAP} onClick={() => onSheetAction({ type: "back" })}>
        {closeLabel}
      </Button>
    </div>
  );
}

function UntilStep(
  props: TakenControlViewProps & { sheet: Extract<SheetState, { step: "until" }>; item: ControlItem },
) {
  const { item, sheet, now, onSheetAction } = props;
  const uid = useId();
  const inputId = `${uid}-time`;
  const errorId = `${uid}-error`;
  const until = resolveUntil(sheet, now);
  return (
    <div className="flex flex-col gap-2">
      <ItemHeading item={item} />
      <label htmlFor={inputId} className="text-sm font-medium">
        Taken until
      </label>
      <input
        id={inputId}
        type="time"
        value={until.inputValue}
        onChange={(e) => onSheetAction({ type: "set-time", value: e.target.value })}
        aria-invalid={until.error ? true : undefined}
        aria-describedby={until.error ? errorId : undefined}
        className={cx(
          TAP,
          "w-full rounded-lg border bg-white px-3 text-base tabular-nums dark:bg-zinc-950",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600",
          until.error ? "border-red-500" : "border-zinc-300 dark:border-zinc-700",
        )}
      />
      {until.error && (
        <p id={errorId} role="alert" className="text-sm text-red-700 dark:text-red-400">
          {until.error}
        </p>
      )}
      <div role="group" aria-label="Quick times" className="flex flex-wrap gap-2">
        {UNTIL_QUICK_MINUTES.map((min) => (
          <Button
            key={min}
            type="button"
            variant={sheet.quickMinutes === min ? "primary" : "secondary"}
            className={cx(TAP, "min-w-11")}
            aria-pressed={sheet.quickMinutes === min}
            aria-label={`${min} minutes from now`}
            onClick={() => onSheetAction({ type: "set-quick", minutes: min })}
          >
            +{min} min
          </Button>
        ))}
      </div>
      <Button type="button" variant="primary" className={TAP} disabled={!until.date} onClick={props.onMarkUntil}>
        {until.date ? `Mark taken until ${formatClock(until.date)}` : "Mark taken until…"}
      </Button>
      <Button type="button" variant="ghost" className={TAP} onClick={() => onSheetAction({ type: "back" })}>
        Back
      </Button>
    </div>
  );
}

export function TakenControl({ gymId, equipmentItemIds, compact }: TakenControlProps) {
  const { inventory, loaded } = useInventory(gymId);
  const { marks, now } = useMarksAt(gymId);
  const [sheet, dispatch] = useReducer(sheetReducer, CLOSED);
  const nowTtlMinutes = useSyncExternalStore(subscribeSettings, getNowTtlMinutes, getServerTtl);

  // The parent usually passes a fresh array each render; key on its contents.
  const idsKey = equipmentItemIds.join("\u0000");
  const items = useMemo(
    () => (now ? buildControlItems(inventory, marks, now, idsKey === "" ? [] : idsKey.split("\u0000")) : []),
    [inventory, marks, now, idsKey],
  );

  // Tick only while one of this control's items is marked, or its sheet is open (the
  // "until" step validates against the clock).
  const anyMarked = items.some((i) => i.detail.activeMarks.length > 0 || !!i.parent);
  useSecondTick(anyMarked || sheet.step !== "closed");

  const currentId = sheetItemId(sheet);
  const current = currentId ? items.find((i) => i.id === currentId) : undefined;

  /** Writes a mark on the sheet's item, resolved against the clock at the moment of the tap. */
  const write = (kind: "now" | "until" | "day", until?: Date) => {
    if (!current || current.detail.status === "removed" || !("units" in sheet)) return;
    const plan = planMark(sheet.units, current.detail);
    try {
      if (plan.replaceExisting) clearMarksForItem(current.id);
      mark({ gymId, equipmentItemId: current.id, kind, until, units: plan.units });
      dispatch({ type: "close" });
    } catch {
      // The store rejected the end time (it passed between render and tap): keep the sheet
      // open; the next tick shows the inline message.
    }
  };

  return (
    <TakenControlView
      ready={now !== null && loaded}
      items={items}
      now={now ?? PRE_MOUNT_NOW}
      sheet={sheet}
      nowTtlMinutes={nowTtlMinutes}
      compact={compact}
      onToggle={() =>
        dispatch(sheet.step === "closed" ? { type: "open", itemIds: items.map((i) => i.id) } : { type: "close" })
      }
      onSheetAction={dispatch}
      onSetNowTtl={setNowTtlMinutes}
      onMarkNow={() => write("now")}
      onMarkDay={() => write("day")}
      onMarkUntil={() => {
        if (sheet.step !== "until") return;
        const until = resolveUntil(sheet, new Date()).date;
        if (until) write("until", until);
      }}
      onConfirmRemove={() => {
        if (!current) return;
        gymBuilder.setItemRemoved(current.id, true);
        clearMarksForItem(current.id);
        dispatch({ type: "close" });
      }}
      onFree={(itemId) => {
        // An item blocked by the one it is part of is freed by clearing that parent.
        const parentId = items.find((i) => i.id === itemId)?.parent?.id;
        if (parentId) clearMarksForItem(parentId);
        clearMarksForItem(itemId);
        dispatch({ type: "close" });
      }}
      onPutBack={(itemId) => {
        gymBuilder.setItemRemoved(items.find((i) => i.id === itemId)?.parent?.id ?? itemId, false);
        dispatch({ type: "close" });
      }}
    />
  );
}

// =======================================================================================
// GymStatusList
// =======================================================================================

export interface GymStatusListViewProps {
  /** false before mount: neither the rows nor the empty state are rendered. */
  ready: boolean;
  /** One row per current mark, in display order. */
  rows: StatusRow[];
  now: Date;
  onClear: (markId: string) => void;
  onClearAll: () => void;
}

export function GymStatusListView({ ready, rows, now, onClear, onClearAll }: GymStatusListViewProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Taken right now</h2>
        {ready && rows.length > 0 && (
          <Button type="button" variant="secondary" className={TAP} onClick={onClearAll}>
            Clear all
          </Button>
        )}
      </div>
      {ready && rows.length === 0 && (
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Nothing is marked as taken.</p>
      )}
      {ready && rows.length > 0 && (
        <ul className="mt-2 divide-y divide-zinc-200 dark:divide-zinc-800">
          {rows.map(({ mark: m, label, quantity, alsoBlocks }) => (
            <li key={m.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
              <div className="min-w-0">
                <p className="text-sm font-medium">{label}</p>
                <p className="text-sm tabular-nums text-zinc-600 dark:text-zinc-400">
                  {markStatusText(m, now)}
                  {quantity > 1 && ` · ${Math.min(quantity, m.units)} of ${quantity}`}
                </p>
                {alsoBlocks.length > 0 && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Built in: {alsoBlocks.join(", ")}</p>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                className={TAP}
                aria-label={`Clear: ${label} is free`}
                onClick={() => onClear(m.id)}
              >
                It&apos;s free
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function GymStatusList({ gymId }: { gymId: GymId }) {
  const { inventory, loaded } = useInventory(gymId);
  const { marks, now } = useMarksAt(gymId);
  useSecondTick(marks.length > 0);
  const rows = useMemo(() => buildStatusRows(inventory, marks), [inventory, marks]);
  return (
    <GymStatusListView
      ready={now !== null && loaded}
      rows={rows}
      now={now ?? PRE_MOUNT_NOW}
      onClear={clearMark}
      onClearAll={() => rows.forEach((r) => clearMark(r.mark.id))}
    />
  );
}
