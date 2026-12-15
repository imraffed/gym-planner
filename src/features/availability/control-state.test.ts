import { describe, expect, it } from "vitest";
import type { AvailabilityMark, EquipmentItem } from "@/shared/types";
import {
  CLOSED,
  UNKNOWN_ITEM_LABEL,
  UNTIL_PAST_MESSAGE,
  buildControlItems,
  buildStatusRows,
  effectiveUnits,
  formatCountdown,
  formatMinutesLeft,
  isAffected,
  markStatusText,
  planMark,
  resolveUntil,
  sheetItemId,
  sheetReducer,
  statusAnnouncement,
  statusText,
  statusTone,
  unitsText,
  untilFromQuickMinutes,
  untilFromTimeInput,
  type SheetAction,
  type SheetState,
} from "./control-state";
import type { ItemAvailability } from "./core";

const NOW = new Date(2026, 11, 15, 18, 0, 0);
const at = (h: number, m: number, s = 0) => new Date(2026, 11, 15, h, m, s);

const run = (actions: SheetAction[], from: SheetState = CLOSED) => actions.reduce(sheetReducer, from);

const item = (id: string, over: Partial<EquipmentItem> = {}): EquipmentItem => ({
  id,
  gymId: "g",
  typeId: "barbell",
  quantity: 1,
  removed: false,
  source: "manual",
  addedAt: at(9, 0).toISOString(),
  ...over,
});
const mk = (id: string, itemId: string, kind: AvailabilityMark["kind"], expires: Date, units = 1): AvailabilityMark => ({
  id,
  gymId: "g",
  equipmentItemId: itemId,
  kind,
  units,
  createdAt: at(17, 55).toISOString(),
  expiresAt: expires.toISOString(),
});
const detail = (over: Partial<ItemAvailability> = {}): ItemAvailability => ({
  status: "available",
  quantity: 1,
  takenUnits: 0,
  freeUnits: 1,
  clearsAt: null,
  activeMarks: [],
  ...over,
});

describe("sheetReducer", () => {
  it("opens straight to options for one item", () => {
    expect(run([{ type: "open", itemIds: ["a"] }])).toEqual({ step: "options", itemId: "a", multi: false, units: null });
  });

  it("opens to the item list for several items, and de-duplicates ids", () => {
    expect(run([{ type: "open", itemIds: ["a", "b"] }])).toEqual({ step: "pick-item" });
    expect(run([{ type: "open", itemIds: ["a", "a"] }])).toEqual({ step: "options", itemId: "a", multi: false, units: null });
  });

  it("stays closed when there is nothing to mark", () => {
    expect(run([{ type: "open", itemIds: [] }])).toBe(CLOSED);
  });

  it("ignores open while already open", () => {
    const s = run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]);
    expect(sheetReducer(s, { type: "open", itemIds: ["b"] })).toBe(s);
  });

  it("picks an item only from the list", () => {
    expect(run([{ type: "open", itemIds: ["a", "b"] }, { type: "pick-item", itemId: "b" }])).toEqual({
      step: "options",
      itemId: "b",
      multi: true,
      units: null,
    });
    expect(sheetReducer(CLOSED, { type: "pick-item", itemId: "b" })).toBe(CLOSED);
  });

  it("back from options returns to the list for several items and closes for one", () => {
    expect(run([{ type: "open", itemIds: ["a", "b"] }, { type: "pick-item", itemId: "b" }, { type: "back" }])).toEqual({
      step: "pick-item",
    });
    expect(run([{ type: "open", itemIds: ["a"] }, { type: "back" }])).toBe(CLOSED);
    expect(run([{ type: "open", itemIds: ["a", "b"] }, { type: "back" }])).toBe(CLOSED);
  });

  it("goes to the until step and back, keeping the item and units", () => {
    const s = run([{ type: "open", itemIds: ["a"] }, { type: "set-units", units: 2 }, { type: "go-until" }]);
    expect(s).toEqual({ step: "until", itemId: "a", multi: false, units: 2, timeValue: "", quickMinutes: null });
    expect(sheetReducer(s, { type: "back" })).toEqual({ step: "options", itemId: "a", multi: false, units: 2 });
  });

  it("typing a time clears the quick choice and vice versa", () => {
    const base = run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]);
    const quick = sheetReducer(base, { type: "set-quick", minutes: 30 });
    expect(quick).toMatchObject({ quickMinutes: 30, timeValue: "" });
    const typed = sheetReducer(quick, { type: "set-time", value: "18:45" });
    expect(typed).toMatchObject({ quickMinutes: null, timeValue: "18:45" });
    expect(sheetReducer(typed, { type: "set-quick", minutes: 15 })).toMatchObject({ quickMinutes: 15, timeValue: "" });
  });

  it("rejects nonsense quick minutes and units", () => {
    const until = run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]);
    expect(sheetReducer(until, { type: "set-quick", minutes: 0 })).toBe(until);
    expect(sheetReducer(until, { type: "set-quick", minutes: NaN })).toBe(until);
    const options = run([{ type: "open", itemIds: ["a"] }]);
    expect(sheetReducer(options, { type: "set-units", units: NaN })).toBe(options);
    expect(sheetReducer(options, { type: "set-units", units: 0 })).toMatchObject({ units: 1 });
    expect(sheetReducer(options, { type: "set-units", units: 2.9 })).toMatchObject({ units: 2 });
  });

  it("needs the confirm step before removing, and cancel returns to options", () => {
    const s = run([{ type: "open", itemIds: ["a"] }, { type: "go-confirm-remove" }]);
    expect(s).toEqual({ step: "confirm-remove", itemId: "a", multi: false, units: null });
    expect(sheetReducer(s, { type: "back" })).toEqual({ step: "options", itemId: "a", multi: false, units: null });
  });

  it("ignores actions that do not belong to the current step", () => {
    expect(sheetReducer(CLOSED, { type: "go-until" })).toBe(CLOSED);
    expect(sheetReducer(CLOSED, { type: "go-confirm-remove" })).toBe(CLOSED);
    expect(sheetReducer(CLOSED, { type: "set-time", value: "18:45" })).toBe(CLOSED);
    expect(sheetReducer(CLOSED, { type: "set-units", units: 2 })).toBe(CLOSED);
    const list: SheetState = { step: "pick-item" };
    expect(sheetReducer(list, { type: "go-until" })).toBe(list);
    const until = run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]);
    expect(sheetReducer(until, { type: "go-confirm-remove" })).toBe(until);
  });

  it("close works from every step", () => {
    const steps: SheetState[] = [
      { step: "pick-item" },
      run([{ type: "open", itemIds: ["a"] }]),
      run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]),
      run([{ type: "open", itemIds: ["a"] }, { type: "go-confirm-remove" }]),
    ];
    for (const s of steps) expect(sheetReducer(s, { type: "close" })).toBe(CLOSED);
    expect(sheetReducer(CLOSED, { type: "close" })).toBe(CLOSED);
  });

  it("sheetItemId reports the item being acted on", () => {
    expect(sheetItemId(CLOSED)).toBeNull();
    expect(sheetItemId({ step: "pick-item" })).toBeNull();
    expect(sheetItemId(run([{ type: "open", itemIds: ["a"] }]))).toBe("a");
    expect(sheetItemId(run([{ type: "open", itemIds: ["a"] }, { type: "go-until" }]))).toBe("a");
    expect(sheetItemId(run([{ type: "open", itemIds: ["a"] }, { type: "go-confirm-remove" }]))).toBe("a");
  });
});

describe("untilFromQuickMinutes", () => {
  it("adds minutes to now", () => {
    expect(untilFromQuickMinutes(NOW, 15)).toEqual(at(18, 15));
    expect(untilFromQuickMinutes(at(18, 0, 20), 60)).toEqual(at(19, 0, 20));
  });
  it("may cross midnight", () => {
    expect(untilFromQuickMinutes(at(23, 30), 60)).toEqual(new Date(2026, 11, 16, 0, 30, 0));
  });
});

describe("untilFromTimeInput", () => {
  it("returns today's date at that clock time when it is later than now", () => {
    expect(untilFromTimeInput(NOW, "18:45")).toEqual(at(18, 45));
    expect(untilFromTimeInput(NOW, "23:59")).toEqual(at(23, 59));
    expect(untilFromTimeInput(NOW, "18:01")).toEqual(at(18, 1));
  });
  it("accepts the seconds some browsers append", () => {
    expect(untilFromTimeInput(NOW, "18:45:00")).toEqual(at(18, 45));
  });
  it("is null for a time earlier than now (no roll to tomorrow)", () => {
    expect(untilFromTimeInput(NOW, "17:59")).toBeNull();
    expect(untilFromTimeInput(NOW, "00:15")).toBeNull();
    expect(untilFromTimeInput(at(23, 50), "00:10")).toBeNull();
  });
  it("is null for the current minute", () => {
    expect(untilFromTimeInput(NOW, "18:00")).toBeNull();
    expect(untilFromTimeInput(at(18, 0, 30), "18:00")).toBeNull();
  });
  it("is later than now when the next minute starts in a few seconds", () => {
    expect(untilFromTimeInput(at(18, 0, 59), "18:01")).toEqual(at(18, 1));
  });
  it("is null for malformed input", () => {
    for (const v of ["", "  ", "abc", "24:00", "18:60", "18", "18:5", "-1:00", "18:45pm"]) {
      expect(untilFromTimeInput(NOW, v)).toBeNull();
    }
  });
});

describe("resolveUntil", () => {
  it("an empty field is not confirmable and not an error", () => {
    expect(resolveUntil({ timeValue: "", quickMinutes: null }, NOW)).toEqual({ date: null, error: null, inputValue: "" });
  });
  it("a later time resolves", () => {
    expect(resolveUntil({ timeValue: "18:45", quickMinutes: null }, NOW)).toEqual({
      date: at(18, 45),
      error: null,
      inputValue: "18:45",
    });
  });
  it("an earlier time is an error with no date", () => {
    expect(resolveUntil({ timeValue: "17:30", quickMinutes: null }, NOW)).toEqual({
      date: null,
      error: UNTIL_PAST_MESSAGE,
      inputValue: "17:30",
    });
  });
  it("a typed time that was valid becomes invalid once the clock passes it", () => {
    expect(resolveUntil({ timeValue: "18:01", quickMinutes: null }, at(18, 1, 0)).error).toBe(UNTIL_PAST_MESSAGE);
  });
  it("a quick choice follows the clock and fills the input", () => {
    expect(resolveUntil({ timeValue: "", quickMinutes: 30 }, NOW)).toEqual({
      date: at(18, 30),
      error: null,
      inputValue: "18:30",
    });
    expect(resolveUntil({ timeValue: "", quickMinutes: 30 }, at(18, 1)).date).toEqual(at(18, 31));
  });
});

describe("formatCountdown", () => {
  it("formats minutes and seconds", () => {
    expect(formatCountdown((12 * 60 + 34) * 1000)).toBe("12:34");
    expect(formatCountdown(5_000)).toBe("0:05");
    expect(formatCountdown(60_000)).toBe("1:00");
  });
  it("formats hours", () => {
    expect(formatCountdown((3600 + 5 * 60 + 9) * 1000)).toBe("1:05:09");
    expect(formatCountdown(3_600_000)).toBe("1:00:00");
    expect(formatCountdown(3_599_000)).toBe("59:59");
  });
  it("rounds up to the whole second", () => {
    expect(formatCountdown(59_900)).toBe("1:00");
    expect(formatCountdown(1)).toBe("0:01");
    expect(formatCountdown(3_599_001)).toBe("1:00:00");
  });
  it("is never negative", () => {
    expect(formatCountdown(0)).toBe("0:00");
    expect(formatCountdown(-5_000)).toBe("0:00");
    expect(formatCountdown(NaN)).toBe("0:00");
  });
});

describe("formatMinutesLeft", () => {
  it("rounds up to the whole minute and never goes negative", () => {
    expect(formatMinutesLeft(31 * 60_000)).toBe("31 min");
    expect(formatMinutesLeft(30 * 60_000 + 1)).toBe("31 min");
    expect(formatMinutesLeft(1)).toBe("1 min");
    expect(formatMinutesLeft(0)).toBe("0 min");
    expect(formatMinutesLeft(-1)).toBe("0 min");
  });
  it("uses hours from 60 minutes", () => {
    expect(formatMinutesLeft(60 * 60_000)).toBe("1 h");
    expect(formatMinutesLeft(65 * 60_000)).toBe("1 h 5 min");
    expect(formatMinutesLeft(59 * 60_000)).toBe("59 min");
  });
});

describe("statusText", () => {
  it("free", () => {
    expect(statusText(detail(), NOW)).toBe("Free");
  });
  it("busy_now shows a countdown", () => {
    expect(statusText(detail({ status: "busy_now", takenUnits: 1, freeUnits: 0, clearsAt: at(18, 12, 34) }), NOW)).toBe(
      "Taken · free in 12:34",
    );
  });
  it("busy_until shows the clock time and minutes left", () => {
    expect(statusText(detail({ status: "busy_until", takenUnits: 1, freeUnits: 0, clearsAt: at(18, 45) }), at(18, 14))).toBe(
      "Taken until 18:45 · 31 min",
    );
  });
  it("busy_day", () => {
    expect(
      statusText(detail({ status: "busy_day", takenUnits: 1, freeUnits: 0, clearsAt: new Date(2026, 11, 16) }), NOW),
    ).toBe("Taken today");
  });
  it("removed", () => {
    expect(statusText(detail({ status: "removed", freeUnits: 0 }), NOW)).toBe("Removed from gym");
  });
  it("partially taken items stay usable and say how many are taken", () => {
    expect(statusText(detail({ quantity: 3, takenUnits: 1, freeUnits: 2 }), NOW)).toBe("1 of 3 taken");
  });
  it("does not go negative just after expiry, and survives a missing clear time", () => {
    expect(statusText(detail({ status: "busy_now", clearsAt: at(17, 59) }), NOW)).toBe("Taken · free in 0:00");
    expect(statusText(detail({ status: "busy_now", clearsAt: null }), NOW)).toBe("Taken");
  });
});

describe("statusAnnouncement", () => {
  it("has no ticking part", () => {
    const busy = detail({ status: "busy_now", takenUnits: 1, freeUnits: 0, clearsAt: at(18, 12, 34) });
    expect(statusAnnouncement(busy)).toBe("Taken until 18:12");
    expect(statusAnnouncement(detail({ status: "busy_until", clearsAt: at(18, 45) }))).toBe("Taken until 18:45");
    expect(statusAnnouncement(detail({ status: "busy_day" }))).toBe("Taken today");
    expect(statusAnnouncement(detail({ status: "removed" }))).toBe("Removed from gym");
    expect(statusAnnouncement(detail())).toBe("Free");
    expect(statusAnnouncement(detail({ quantity: 3, takenUnits: 1, freeUnits: 2 }))).toBe("1 of 3 taken");
    expect(statusAnnouncement(detail({ status: "busy_now", clearsAt: null }))).toBe("Taken");
  });
});

describe("markStatusText", () => {
  it("describes one mark by kind", () => {
    expect(markStatusText(mk("m", "a", "now", at(18, 12, 34)), NOW)).toBe("Taken · free in 12:34");
    expect(markStatusText(mk("m", "a", "until", at(18, 45)), at(18, 14))).toBe("Taken until 18:45 · 31 min");
    expect(markStatusText(mk("m", "a", "day", new Date(2026, 11, 16)), NOW)).toBe("Taken today");
  });
});

describe("unitsText / statusTone / isAffected", () => {
  it("unitsText only for multi-unit, non-removed items", () => {
    expect(unitsText({ status: "available", quantity: 1, takenUnits: 0 })).toBeNull();
    expect(unitsText({ status: "available", quantity: 3, takenUnits: 1 })).toBe("1 of 3 taken");
    expect(unitsText({ status: "busy_now", quantity: 3, takenUnits: 3 })).toBe("3 of 3 taken");
    expect(unitsText({ status: "removed", quantity: 3, takenUnits: 0 })).toBeNull();
  });
  it("statusTone", () => {
    expect(statusTone({ status: "available", takenUnits: 0 })).toBe("good");
    expect(statusTone({ status: "available", takenUnits: 1 })).toBe("warn");
    expect(statusTone({ status: "busy_now", takenUnits: 1 })).toBe("warn");
    expect(statusTone({ status: "busy_until", takenUnits: 1 })).toBe("warn");
    expect(statusTone({ status: "busy_day", takenUnits: 1 })).toBe("bad");
    expect(statusTone({ status: "removed", takenUnits: 0 })).toBe("neutral");
  });
  it("isAffected", () => {
    expect(isAffected({ status: "available", takenUnits: 0 })).toBe(false);
    expect(isAffected({ status: "available", takenUnits: 1 })).toBe(true);
    expect(isAffected({ status: "busy_day", takenUnits: 1 })).toBe(true);
    expect(isAffected({ status: "removed", takenUnits: 0 })).toBe(true);
  });
});

describe("effectiveUnits / planMark", () => {
  it("defaults to all free units", () => {
    expect(effectiveUnits(null, { freeUnits: 3, quantity: 3 })).toBe(3);
    expect(effectiveUnits(null, { freeUnits: 2, quantity: 3 })).toBe(2);
    expect(effectiveUnits(null, { freeUnits: 1, quantity: 1 })).toBe(1);
  });
  it("clamps the choice to 1..freeUnits", () => {
    expect(effectiveUnits(2, { freeUnits: 3, quantity: 3 })).toBe(2);
    expect(effectiveUnits(9, { freeUnits: 2, quantity: 3 })).toBe(2);
    expect(effectiveUnits(0, { freeUnits: 2, quantity: 3 })).toBe(1);
    expect(effectiveUnits(NaN, { freeUnits: 2, quantity: 3 })).toBe(2);
  });
  it("stacks while units are free", () => {
    expect(planMark(null, { freeUnits: 2, quantity: 3 })).toEqual({ replaceExisting: false, units: 2 });
    expect(planMark(1, { freeUnits: 2, quantity: 3 })).toEqual({ replaceExisting: false, units: 1 });
    expect(planMark(null, { freeUnits: 1, quantity: 1 })).toEqual({ replaceExisting: false, units: 1 });
  });
  it("replaces the existing marks when nothing is free", () => {
    expect(planMark(1, { freeUnits: 0, quantity: 3 })).toEqual({ replaceExisting: true, units: 3 });
    expect(planMark(null, { freeUnits: 0, quantity: 1 })).toEqual({ replaceExisting: true, units: 1 });
  });
});

describe("buildControlItems", () => {
  const inventory = [
    item("bar"),
    item("press", { typeId: "not-a-real-type", label: "Leg press" }),
    item("bench", { quantity: 3, label: "Flat bench" }),
    item("gone", { removed: true, label: "Old machine" }),
  ];
  const marks = [mk("m1", "bar", "now", at(18, 10)), mk("m2", "bench", "until", at(18, 30), 1)];

  it("keeps the requested order, drops unknown ids and duplicates, and labels each item", () => {
    const out = buildControlItems(inventory, marks, NOW, ["press", "nope", "bar", "press"]);
    expect(out.map((i) => i.id)).toEqual(["press", "bar"]);
    expect(out[0].label).toBe("Leg press");
    expect(out[1].label).toBe("Olympic barbell");
    expect(out[0].detail.status).toBe("available");
    expect(out[1].detail.status).toBe("busy_now");
    expect(out[1].detail.clearsAt).toEqual(at(18, 10));
  });
  it("carries partial and removed detail", () => {
    const out = buildControlItems(inventory, marks, NOW, ["bench", "gone"]);
    expect(out[0].detail).toMatchObject({ status: "available", quantity: 3, takenUnits: 1, freeUnits: 2 });
    expect(out[1].detail.status).toBe("removed");
  });
  it("is empty for no ids or an empty inventory", () => {
    expect(buildControlItems(inventory, marks, NOW, [])).toEqual([]);
    expect(buildControlItems([], marks, NOW, ["bar"])).toEqual([]);
  });
  it("ignores expired marks", () => {
    const out = buildControlItems(inventory, marks, at(18, 10), ["bar"]);
    expect(out[0].detail.status).toBe("available");
  });
});

describe("buildStatusRows", () => {
  it("sorts by expiry and tolerates marks whose item is unknown", () => {
    const inventory = [item("bar"), item("bench", { quantity: 3, label: "Flat bench" })];
    const rows = buildStatusRows(inventory, [
      mk("m3", "ghost", "day", new Date(2026, 11, 16)),
      mk("m2", "bench", "until", at(18, 30), 2),
      mk("m1", "bar", "now", at(18, 10)),
    ]);
    expect(rows.map((r) => r.mark.id)).toEqual(["m1", "m2", "m3"]);
    expect(rows.map((r) => r.label)).toEqual(["Olympic barbell", "Flat bench", UNKNOWN_ITEM_LABEL]);
    expect(rows.map((r) => r.quantity)).toEqual([1, 3, 1]);
  });
  it("is empty without marks", () => {
    expect(buildStatusRows([item("bar")], [])).toEqual([]);
  });
});
