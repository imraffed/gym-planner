import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { EquipmentItem } from "@/shared/types";

const { getInventory } = vi.hoisted(() => ({
  getInventory: vi.fn<(gymId: string) => EquipmentItem[]>(() => []),
}));

vi.mock("@/features/gym-builder", () => ({
  gymBuilder: {
    listGyms: () => [],
    getActiveGymId: () => null,
    getInventory,
    setItemRemoved: () => {},
    subscribe: () => () => {},
  },
}));

import { __resetMemoryStores, createStore } from "@/shared/storage";
import type { AvailabilityMark } from "@/shared/types";
import { availability } from "./index";
import {
  DEFAULT_NOW_TTL_MIN,
  MAX_NOW_TTL_MIN,
  MIN_NOW_TTL_MIN,
  clearMark,
  clearMarksForItem,
  endOfLocalDay,
  getMarksSnapshot,
  getNowTtlMinutes,
  getSettings,
  listMarks,
  mark,
  pruneExpired,
  setNowTtlMinutes,
  subscribe,
  subscribeSettings,
} from "./store";

const GYM = "gym-1";
const OTHER_GYM = "gym-2";
const ITEM = "item-1";
const ITEM2 = "item-2";
const MIN = 60_000;

/** 15 Dec 2026, 18:00:00 local. */
const T0 = new Date(2026, 11, 15, 18, 0, 0);
const plus = (d: Date, ms: number) => new Date(d.getTime() + ms);

const item = (id: string, quantity: number, gymId = GYM): EquipmentItem => ({
  id,
  gymId,
  typeId: "squat-rack" as EquipmentItem["typeId"],
  quantity,
  removed: false,
  source: "manual",
  addedAt: T0.toISOString(),
});

/** A second handle on the same storage keys: lets tests plant raw data like another tab would. */
const rawMarks = () => createStore<unknown>("availability", "marks", []);
const rawSettings = () => createStore<unknown>("availability", "settings", null);

const offs: Array<() => void> = [];
/** Subscribes and guarantees cleanup in afterEach. */
function sub(listener: () => void = vi.fn()) {
  const off = subscribe(listener);
  offs.push(off);
  return { listener: listener as ReturnType<typeof vi.fn>, off };
}

beforeEach(() => {
  __resetMemoryStores();
  getInventory.mockReset();
  getInventory.mockImplementation(() => []);
});

afterEach(() => {
  while (offs.length) offs.pop()!();
  vi.useRealTimers();
});

describe("settings: the 'now' TTL", () => {
  it("defaults to DEFAULT_NOW_TTL_MIN (15)", () => {
    expect(DEFAULT_NOW_TTL_MIN).toBe(15);
    expect(getNowTtlMinutes()).toBe(15);
    expect(getSettings()).toEqual({ nowTtlMin: 15 });
  });

  it("stores a value in range and reads it back both ways", () => {
    setNowTtlMinutes(30);
    expect(getNowTtlMinutes()).toBe(30);
    expect(getSettings()).toEqual({ nowTtlMin: 30 });
  });

  it("clamps to MIN..MAX", () => {
    setNowTtlMinutes(1);
    expect(getNowTtlMinutes()).toBe(MIN_NOW_TTL_MIN);
    setNowTtlMinutes(-10);
    expect(getNowTtlMinutes()).toBe(MIN_NOW_TTL_MIN);
    setNowTtlMinutes(0);
    expect(getNowTtlMinutes()).toBe(MIN_NOW_TTL_MIN);
    setNowTtlMinutes(1000);
    expect(getNowTtlMinutes()).toBe(MAX_NOW_TTL_MIN);
    setNowTtlMinutes(MIN_NOW_TTL_MIN);
    expect(getNowTtlMinutes()).toBe(MIN_NOW_TTL_MIN);
    setNowTtlMinutes(MAX_NOW_TTL_MIN);
    expect(getNowTtlMinutes()).toBe(MAX_NOW_TTL_MIN);
  });

  it("rounds fractional minutes", () => {
    setNowTtlMinutes(20.4);
    expect(getNowTtlMinutes()).toBe(20);
    setNowTtlMinutes(20.5);
    expect(getNowTtlMinutes()).toBe(21);
    setNowTtlMinutes(4.6); // rounds to 5 = MIN
    expect(getNowTtlMinutes()).toBe(5);
  });

  it("NaN falls back to the default", () => {
    setNowTtlMinutes(40);
    setNowTtlMinutes(Number.NaN);
    expect(getNowTtlMinutes()).toBe(DEFAULT_NOW_TTL_MIN);
  });

  it("notifies settings subscribers and stops after unsubscribe", () => {
    const l = vi.fn();
    const off = subscribeSettings(l);
    setNowTtlMinutes(20);
    expect(l).toHaveBeenCalledTimes(1);
    off();
    setNowTtlMinutes(25);
    expect(l).toHaveBeenCalledTimes(1);
  });

  it("survives corrupt persisted settings", () => {
    for (const bad of [null, {}, { nowTtlMin: "abc" }, { nowTtlMin: null }, "nope", 7, []]) {
      rawSettings().set(bad);
      const ttl = getNowTtlMinutes();
      expect(Number.isInteger(ttl), `stored ${JSON.stringify(bad)}`).toBe(true);
      expect(ttl).toBeGreaterThanOrEqual(MIN_NOW_TTL_MIN);
      expect(ttl).toBeLessThanOrEqual(MAX_NOW_TTL_MIN);
    }
    rawSettings().set({ nowTtlMin: 9999 });
    expect(getNowTtlMinutes()).toBe(MAX_NOW_TTL_MIN);
  });

  it("a changed TTL applies to later 'now' marks only", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    setNowTtlMinutes(30);
    const b = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(a.expiresAt).toBe(plus(T0, 15 * MIN).toISOString());
    expect(b.expiresAt).toBe(plus(T0, 30 * MIN).toISOString());
    expect(getMarksSnapshot().find((m) => m.id === a.id)?.expiresAt).toBe(a.expiresAt);
  });
});

describe("endOfLocalDay", () => {
  it("is the next local midnight", () => {
    const e = endOfLocalDay(T0);
    expect([e.getFullYear(), e.getMonth(), e.getDate()]).toEqual([2026, 11, 16]);
    expect([e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()]).toEqual([0, 0, 0, 0]);
  });

  it("rolls over month and year ends", () => {
    expect(endOfLocalDay(new Date(2026, 11, 31, 23, 59, 59, 999)).getTime()).toBe(new Date(2027, 0, 1).getTime());
    expect(endOfLocalDay(new Date(2027, 1, 28, 12, 0, 0)).getTime()).toBe(new Date(2027, 2, 1).getTime());
  });

  it("exactly at midnight gives the following midnight, not the same instant", () => {
    const midnight = new Date(2026, 11, 15, 0, 0, 0, 0);
    expect(endOfLocalDay(midnight).getTime()).toBe(new Date(2026, 11, 16).getTime());
  });

  it("does not mutate its argument", () => {
    const d = new Date(T0);
    endOfLocalDay(d);
    expect(d.getTime()).toBe(T0.getTime());
  });
});

describe("mark()", () => {
  it("returns a complete AvailabilityMark and persists it", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(m).toEqual({
      id: expect.any(String),
      gymId: GYM,
      equipmentItemId: ITEM,
      kind: "now",
      units: 1,
      createdAt: T0.toISOString(),
      expiresAt: plus(T0, DEFAULT_NOW_TTL_MIN * MIN).toISOString(),
    });
    expect(m.id.length).toBeGreaterThan(0);
    expect(getMarksSnapshot()).toEqual([m]);
    expect(listMarks(GYM, T0)).toEqual([m]);
    // really persisted in the shared backend, not only in module memory
    expect(rawMarks().get()).toEqual([m]);
  });

  it("kind 'now' uses the configured TTL", () => {
    setNowTtlMinutes(45);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(Date.parse(m.expiresAt) - Date.parse(m.createdAt)).toBe(45 * MIN);
  });

  it("kind 'now' ignores a stray `until`", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", until: plus(T0, 5 * 60 * MIN), at: T0 });
    expect(m.expiresAt).toBe(plus(T0, 15 * MIN).toISOString());
  });

  it("kind 'until' expires exactly at `until`", () => {
    const until = new Date(2026, 11, 15, 19, 30, 0);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until, at: T0 });
    expect(m.kind).toBe("until");
    expect(m.expiresAt).toBe(until.toISOString());
  });

  it("kind 'until' throws when until is missing, invalid, now, or in the past - and writes nothing", () => {
    const { listener } = sub();
    expect(() => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", at: T0 })).toThrow();
    expect(() => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: new Date(Number.NaN), at: T0 })).toThrow();
    expect(() => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: new Date(T0), at: T0 })).toThrow();
    expect(() => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: plus(T0, -1), at: T0 })).toThrow();
    expect(() => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: plus(T0, -60 * MIN), at: T0 })).toThrow();
    expect(getMarksSnapshot()).toEqual([]);
    expect(listener).not.toHaveBeenCalled();
  });

  it("kind 'until' accepts one millisecond in the future", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: plus(T0, 1), at: T0 });
    expect(m.expiresAt).toBe(plus(T0, 1).toISOString());
  });

  it("kind 'day' expires at the next local midnight", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at: T0 });
    const e = new Date(m.expiresAt);
    expect(e.getTime()).toBe(new Date(2026, 11, 16, 0, 0, 0, 0).getTime());
    expect([e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()]).toEqual([0, 0, 0, 0]);
    expect(e.getDate()).toBe(16);
    expect(m.expiresAt).toBe(endOfLocalDay(T0).toISOString());
  });

  it("kind 'day' made at 23:59 local lasts one minute and is gone at midnight", () => {
    const at = new Date(2026, 11, 15, 23, 59, 0);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at });
    const midnight = new Date(2026, 11, 16, 0, 0, 0, 0);
    expect(Date.parse(m.expiresAt)).toBe(midnight.getTime());
    expect(Date.parse(m.expiresAt) - at.getTime()).toBe(MIN);
    expect(listMarks(GYM, new Date(2026, 11, 15, 23, 59, 59, 999))).toHaveLength(1);
    expect(listMarks(GYM, midnight)).toHaveLength(0);
  });

  it("kind 'day' made at 23:59:59.999 still expires at that night's midnight (1 ms later)", () => {
    const at = new Date(2026, 11, 31, 23, 59, 59, 999);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at });
    expect(Date.parse(m.expiresAt)).toBe(new Date(2027, 0, 1).getTime());
    expect(listMarks(GYM, at)).toHaveLength(1);
  });

  it("kind 'day' made exactly at local midnight covers the whole new day", () => {
    const at = new Date(2026, 11, 16, 0, 0, 0, 0);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at });
    expect(Date.parse(m.expiresAt)).toBe(new Date(2026, 11, 17).getTime());
  });

  describe("units", () => {
    it("defaults to the item's quantity from the gym's inventory", () => {
      getInventory.mockImplementation((gymId) => (gymId === GYM ? [item(ITEM, 3), item(ITEM2, 2)] : []));
      expect(mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 }).units).toBe(3);
      expect(mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now", at: T0 }).units).toBe(2);
      expect(getInventory).toHaveBeenCalledWith(GYM);
    });

    it("defaults to 1 when the item is unknown (or belongs to another gym's inventory)", () => {
      getInventory.mockImplementation((gymId) => (gymId === OTHER_GYM ? [item(ITEM, 4, OTHER_GYM)] : []));
      expect(mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 }).units).toBe(1);
      expect(mark({ gymId: GYM, equipmentItemId: "ghost", kind: "now", at: T0 }).units).toBe(1);
    });

    it("clamps explicit units to 1..quantity", () => {
      getInventory.mockImplementation(() => [item(ITEM, 3)]);
      const u = (units: number) => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", units, at: T0 }).units;
      expect(u(1)).toBe(1);
      expect(u(2)).toBe(2);
      expect(u(3)).toBe(3);
      expect(u(4)).toBe(3);
      expect(u(99)).toBe(3);
      expect(u(0)).toBe(1);
      expect(u(-5)).toBe(1);
    });

    it("always stores a whole number of units within 1..quantity", () => {
      getInventory.mockImplementation(() => [item(ITEM, 3)]);
      for (const units of [0.2, 1.5, 2.9, 3.7, Number.NaN, Infinity, -Infinity]) {
        const got = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", units, at: T0 }).units;
        expect(Number.isInteger(got), `units ${units} -> ${got}`).toBe(true);
        expect(got).toBeGreaterThanOrEqual(1);
        expect(got).toBeLessThanOrEqual(3);
      }
    });

    it("explicit units on an unknown item clamp to 1", () => {
      expect(mark({ gymId: GYM, equipmentItemId: "ghost", kind: "now", units: 5, at: T0 }).units).toBe(1);
    });

    it("tolerates a bad quantity coming from gym-builder", () => {
      for (const q of [0, -2, Number.NaN, 2.9]) {
        getInventory.mockImplementation(() => [item(ITEM, q)]);
        const got = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 }).units;
        expect(Number.isInteger(got), `quantity ${q} -> ${got}`).toBe(true);
        expect(got).toBeGreaterThanOrEqual(1);
      }
    });
  });

  it("marks stack: two marks on the same item both persist with different ids", () => {
    getInventory.mockImplementation(() => [item(ITEM, 3)]);
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", units: 1, at: T0 });
    const b = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", units: 2, at: T0 });
    expect(a.id).not.toBe(b.id);
    expect(listMarks(GYM, T0)).toEqual([a, b]);
    expect(getMarksSnapshot()).toEqual([a, b]);
  });

  it("generates unique ids", () => {
    const ids = new Set<string>();
    for (let i = 0; i < 50; i++) ids.add(mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at: T0 }).id);
    expect(ids.size).toBe(50);
  });

  it("each write prunes already-expired marks (any gym) and keeps live ones", () => {
    const short = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 }); // 18:15
    const otherShort = mark({ gymId: OTHER_GYM, equipmentItemId: "x", kind: "now", at: T0 }); // 18:15
    const long = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day", at: T0 });
    expect(getMarksSnapshot()).toHaveLength(3);

    const later = plus(T0, 15 * MIN); // exactly the expiry instant: already expired
    const fresh = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: later });
    const ids = getMarksSnapshot().map((m) => m.id);
    expect(ids).toEqual([long.id, fresh.id]);
    expect(ids).not.toContain(short.id);
    expect(ids).not.toContain(otherShort.id);
  });

  it("explicit non-finite units fall back to all units", () => {
    getInventory.mockImplementation(() => [item(ITEM, 3)]);
    const u = (units: number) => mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", units, at: T0 }).units;
    expect(u(Number.NaN)).toBe(3);
    expect(u(Infinity)).toBe(3);
    expect(u(2.9)).toBe(2);
    expect(u(0.2)).toBe(1);
  });

  it("does not mutate the previous snapshot array", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const before = getMarksSnapshot();
    const copy = [...before];
    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now", at: T0 });
    expect(before).toEqual(copy);
    expect(getMarksSnapshot()).not.toBe(before);
  });

  it("uses the real clock when `at` is omitted", () => {
    const before = Date.now();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    const after = Date.now();
    expect(Date.parse(m.createdAt)).toBeGreaterThanOrEqual(before);
    expect(Date.parse(m.createdAt)).toBeLessThanOrEqual(after);
    expect(Date.parse(m.expiresAt) - Date.parse(m.createdAt)).toBe(15 * MIN);
  });

  it("recovers when the persisted marks value is not an array", () => {
    rawMarks().set({ oops: true });
    expect(getMarksSnapshot()).toEqual([]);
    expect(listMarks(GYM, T0)).toEqual([]);
    expect(pruneExpired(T0)).toBe(0);
    expect(() => clearMark("x")).not.toThrow();
    expect(() => clearMarksForItem(ITEM)).not.toThrow();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(getMarksSnapshot()).toEqual([m]);
  });
});

describe("listMarks()", () => {
  it("returns only marks of the requested gym", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const b = mark({ gymId: OTHER_GYM, equipmentItemId: ITEM2, kind: "now", at: T0 });
    expect(listMarks(GYM, T0)).toEqual([a]);
    expect(listMarks(OTHER_GYM, T0)).toEqual([b]);
    expect(listMarks("nobody", T0)).toEqual([]);
  });

  it("hides expired marks without writing (the expiry instant itself counts as expired)", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const snap = getMarksSnapshot();
    const { listener } = sub();
    expect(listMarks(GYM, plus(T0, 15 * MIN - 1))).toEqual([m]);
    expect(listMarks(GYM, plus(T0, 15 * MIN))).toEqual([]);
    expect(listMarks(GYM, plus(T0, 16 * MIN))).toEqual([]);
    // reads never write
    expect(getMarksSnapshot()).toBe(snap);
    expect(getMarksSnapshot()).toEqual([m]);
    expect(listener).not.toHaveBeenCalled();
  });

  it("defaults `at` to the current time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(listMarks(GYM)).toEqual([m]);
    vi.setSystemTime(plus(T0, 15 * MIN));
    expect(listMarks(GYM)).toEqual([]);
  });

  it("ignores stored marks whose expiresAt is unparseable", () => {
    const bad: AvailabilityMark = {
      id: "bad",
      gymId: GYM,
      equipmentItemId: ITEM,
      kind: "now",
      units: 1,
      createdAt: T0.toISOString(),
      expiresAt: "not a date",
    };
    rawMarks().set([bad]);
    expect(listMarks(GYM, T0)).toEqual([]);
    expect(pruneExpired(T0)).toBe(1);
    expect(getMarksSnapshot()).toEqual([]);
  });
});

describe("getMarksSnapshot()", () => {
  it("is empty and referentially stable before any write", () => {
    const a = getMarksSnapshot();
    expect(a).toEqual([]);
    expect(getMarksSnapshot()).toBe(a);
  });

  it("keeps the same reference between writes, including across reads", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const a = getMarksSnapshot();
    listMarks(GYM, T0);
    listMarks(GYM, plus(T0, 60 * MIN));
    pruneExpired(T0); // drops nothing -> no write
    clearMark("unknown");
    clearMarksForItem("unknown");
    getSettings();
    expect(getMarksSnapshot()).toBe(a);
    expect(getMarksSnapshot()).toBe(a);
  });

  it("changes reference after each kind of write", () => {
    const s0 = getMarksSnapshot();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const s1 = getMarksSnapshot();
    expect(s1).not.toBe(s0);
    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now", at: T0 });
    const s2 = getMarksSnapshot();
    expect(s2).not.toBe(s1);
    clearMark(m.id);
    const s3 = getMarksSnapshot();
    expect(s3).not.toBe(s2);
    expect(pruneExpired(plus(T0, 60 * MIN))).toBe(1);
    const s4 = getMarksSnapshot();
    expect(s4).not.toBe(s3);
    expect(s4).toEqual([]);
    expect(getMarksSnapshot()).toBe(s4);
  });

  it("returns the initial empty array, stably, after __resetMemoryStores()", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(getMarksSnapshot()).toHaveLength(1);
    __resetMemoryStores();
    const a = getMarksSnapshot();
    expect(a).toEqual([]);
    expect(getMarksSnapshot()).toBe(a);
    expect(listMarks(GYM, T0)).toEqual([]);
    expect(getNowTtlMinutes()).toBe(DEFAULT_NOW_TTL_MIN);
  });

  it("holds marks of every gym", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const b = mark({ gymId: OTHER_GYM, equipmentItemId: ITEM2, kind: "now", at: T0 });
    expect(getMarksSnapshot()).toEqual([a, b]);
  });

  it("is a stable snapshot inside a subscriber callback (useSyncExternalStore contract)", () => {
    const seen: AvailabilityMark[][] = [];
    sub(() => {
      seen.push(getMarksSnapshot(), getMarksSnapshot());
    });
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(seen).toHaveLength(2);
    expect(seen[0]).toBe(seen[1]);
    expect(seen[0]).toEqual([m]);
    expect(getMarksSnapshot()).toBe(seen[0]);
  });
});

describe("clearMark() / clearMarksForItem()", () => {
  it("clearMark removes only that mark", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const b = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    clearMark(a.id);
    expect(getMarksSnapshot()).toEqual([b]);
    expect(rawMarks().get()).toEqual([b]);
  });

  it("clearMark with an unknown id changes nothing and does not notify", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const { listener } = sub();
    clearMark("does-not-exist");
    clearMark("");
    expect(listener).not.toHaveBeenCalled();
    expect(getMarksSnapshot()).toEqual([a]);
  });

  it("clearMark twice notifies once", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const { listener } = sub();
    clearMark(a.id);
    clearMark(a.id);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("clearMark can remove an already-expired, not yet pruned mark", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    vi.setSystemTime(plus(T0, 60 * MIN));
    clearMark(a.id);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("clearMarksForItem removes every mark on that item, in every gym, and nothing else", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day", at: T0 });
    const keep = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now", at: T0 });
    const { listener } = sub();
    clearMarksForItem(ITEM);
    expect(getMarksSnapshot()).toEqual([keep]);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("clearMarksForItem on an item without marks does not notify", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const { listener } = sub();
    clearMarksForItem(ITEM2);
    expect(listener).not.toHaveBeenCalled();
    expect(getMarksSnapshot()).toHaveLength(1);
  });
});

describe("every write prunes already-expired marks", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
  });

  it("clearMark also drops marks that have expired meanwhile", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" }); // 18:15
    const b = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day" });
    vi.setSystemTime(plus(T0, 20 * MIN));
    clearMark(b.id);
    expect(getMarksSnapshot().some((m) => m.id === a.id)).toBe(false);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("clearMarksForItem also drops marks that have expired meanwhile", () => {
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" }); // 18:15
    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day" });
    vi.setSystemTime(plus(T0, 20 * MIN));
    clearMarksForItem(ITEM2);
    expect(getMarksSnapshot().some((m) => m.id === a.id)).toBe(false);
    expect(getMarksSnapshot()).toEqual([]);
  });
});

describe("pruneExpired()", () => {
  it("returns 0 and does not notify when nothing expired", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    const { listener } = sub();
    expect(pruneExpired(T0)).toBe(0);
    expect(pruneExpired(plus(T0, 15 * MIN - 1))).toBe(0);
    expect(listener).not.toHaveBeenCalled();
    expect(getMarksSnapshot()).toHaveLength(1);
  });

  it("returns 0 on an empty store", () => {
    const { listener } = sub();
    expect(pruneExpired(T0)).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });

  it("returns the number dropped, across gyms, and notifies exactly once", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 }); // 18:15
    mark({ gymId: OTHER_GYM, equipmentItemId: ITEM, kind: "now", at: T0 }); // 18:15
    const until = mark({
      gymId: GYM,
      equipmentItemId: ITEM2,
      kind: "until",
      until: plus(T0, 30 * MIN),
      at: T0,
    });
    const day = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day", at: T0 });
    const { listener } = sub();

    expect(pruneExpired(plus(T0, 15 * MIN))).toBe(2);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([until, day]);

    expect(pruneExpired(plus(T0, 15 * MIN))).toBe(0);
    expect(listener).toHaveBeenCalledTimes(1);

    expect(pruneExpired(plus(T0, 31 * MIN))).toBe(1);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(getMarksSnapshot()).toEqual([day]);

    expect(pruneExpired(new Date(2026, 11, 16, 0, 0, 0))).toBe(1);
    expect(getMarksSnapshot()).toEqual([]);
    expect(rawMarks().get()).toEqual([]);
  });

  it("defaults `at` to the current time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(pruneExpired()).toBe(0);
    vi.setSystemTime(plus(T0, 15 * MIN));
    expect(pruneExpired()).toBe(1);
  });
});

describe("subscribe()", () => {
  it("fires once per mark, clearMark and clearMarksForItem", () => {
    const { listener } = sub();
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(listener).toHaveBeenCalledTimes(1);
    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day", at: T0 });
    expect(listener).toHaveBeenCalledTimes(2);
    clearMark(a.id);
    expect(listener).toHaveBeenCalledTimes(3);
    clearMarksForItem(ITEM2);
    expect(listener).toHaveBeenCalledTimes(4);
  });

  it("the listener sees the already-updated store", () => {
    const seen: number[] = [];
    sub(() => seen.push(getMarksSnapshot().length));
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    clearMark(a.id);
    expect(seen).toEqual([1, 0]);
  });

  it("unsubscribing stops notifications", () => {
    const { listener, off } = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    off();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    clearMarksForItem(ITEM);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("supports several independent subscribers", () => {
    const a = sub();
    const b = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(a.listener).toHaveBeenCalledTimes(1);
    expect(b.listener).toHaveBeenCalledTimes(1);
    a.off();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(a.listener).toHaveBeenCalledTimes(1);
    expect(b.listener).toHaveBeenCalledTimes(2);
  });

  it("the same function subscribed twice is two subscriptions", () => {
    const l = vi.fn();
    const a = sub(l);
    sub(l);
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(l).toHaveBeenCalledTimes(2);
    a.off();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(l).toHaveBeenCalledTimes(3);
  });

  it("unsubscribe is idempotent", () => {
    const { listener, off } = sub();
    expect(() => {
      off();
      off();
      off();
    }).not.toThrow();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(listener).not.toHaveBeenCalled();
  });

  it("a listener may unsubscribe itself while being notified", () => {
    const other = sub();
    const self = vi.fn(() => off());
    const off = subscribe(self);
    offs.push(off);
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: T0 });
    expect(self).toHaveBeenCalledTimes(1);
    expect(other.listener).toHaveBeenCalledTimes(2);
  });

  it("does not fire for settings changes", () => {
    const { listener } = sub();
    setNowTtlMinutes(30);
    expect(listener).not.toHaveBeenCalled();
  });
});

describe("expiry timer (fake clock)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
  });

  it("schedules nothing without subscribers", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("schedules nothing for a subscriber while there are no marks", () => {
    sub();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("notifies shortly after the mark expires; the mark is then gone from listMarks and the snapshot", () => {
    const { listener } = sub();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(m.expiresAt).toBe(plus(T0, 15 * MIN).toISOString());
    expect(listener).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(15 * MIN - 1);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listMarks(GYM)).toEqual([m]);

    vi.advanceTimersByTime(1000); // "shortly after": within a second of the expiry
    expect(listener).toHaveBeenCalledTimes(2);
    expect(listMarks(GYM)).toEqual([]);
    expect(getMarksSnapshot()).toEqual([]);
    expect(getMarksSnapshot().some((x) => x.id === m.id)).toBe(false);
    expect(rawMarks().get()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);

    vi.advanceTimersByTime(24 * 60 * MIN);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("fires once for each of two marks with different expiries", () => {
    const { listener } = sub();
    const a = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" }); // +15
    const b = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "until", until: plus(T0, 30 * MIN) });
    expect(listener).toHaveBeenCalledTimes(2);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(3);
    expect(listMarks(GYM)).toEqual([b]);
    expect(getMarksSnapshot()).toEqual([b]);
    expect(getMarksSnapshot().some((x) => x.id === a.id)).toBe(false);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(15 * MIN);
    expect(listener).toHaveBeenCalledTimes(4);
    expect(listMarks(GYM)).toEqual([]);
    expect(getMarksSnapshot()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("two marks expiring at the same instant produce a single notification", () => {
    const { listener } = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    mark({ gymId: OTHER_GYM, equipmentItemId: ITEM2, kind: "now" });
    listener.mockClear();
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("notifies every subscriber once on expiry and keeps a single timer", () => {
    const a = sub();
    const b = sub();
    const c = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "day" });
    expect(vi.getTimerCount()).toBe(1);
    for (const s of [a, b, c]) s.listener.mockClear();
    vi.advanceTimersByTime(15 * MIN + 1000);
    for (const s of [a, b, c]) expect(s.listener).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(1);
  });

  it("subscribing after a mark already exists arms the timer", () => {
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(vi.getTimerCount()).toBe(0);
    const { listener } = sub();
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot().some((x) => x.id === m.id)).toBe(false);
  });

  it("subscribing when a stored mark has already expired prunes it almost immediately", () => {
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    vi.setSystemTime(plus(T0, 60 * MIN));
    expect(getMarksSnapshot()).toHaveLength(1); // reads never write
    const { listener } = sub();
    vi.advanceTimersByTime(1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("no timer is left and nothing fires after everyone unsubscribed", () => {
    const a = sub();
    const b = sub();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(vi.getTimerCount()).toBe(1);
    a.off();
    expect(vi.getTimerCount()).toBe(1); // b still subscribed
    b.off();
    expect(vi.getTimerCount()).toBe(0);

    vi.advanceTimersByTime(60 * MIN);
    expect(a.listener).toHaveBeenCalledTimes(1);
    expect(b.listener).toHaveBeenCalledTimes(1);
    expect(listMarks(GYM)).toEqual([]);
    // nobody pruned: the stale mark is still in the snapshot until the next write/subscribe
    expect(getMarksSnapshot()).toEqual([m]);

    mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now" });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("double unsubscribe does not steal another subscriber's timer", () => {
    const a = sub();
    const b = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    a.off();
    a.off();
    a.off();
    expect(vi.getTimerCount()).toBe(1);
    b.listener.mockClear();
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(b.listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
    b.off();
    expect(vi.getTimerCount()).toBe(0);
    // a fresh subscriber still works after the counter went through all that
    const c = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(vi.getTimerCount()).toBe(1);
    c.listener.mockClear();
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(c.listener).toHaveBeenCalledTimes(1);
  });

  it("clearing the only mark cancels the pending timer", () => {
    const { listener } = sub();
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(vi.getTimerCount()).toBe(1);
    clearMark(m.id);
    expect(vi.getTimerCount()).toBe(0);
    expect(listener).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(60 * MIN);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("clearMarksForItem on the only marked item cancels the pending timer", () => {
    sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day" });
    clearMarksForItem(ITEM);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("clearing the earliest mark re-arms the timer for the next one", () => {
    const { listener } = sub();
    const soon = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" }); // +15
    const later = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "until", until: plus(T0, 45 * MIN) });
    clearMark(soon.id);
    listener.mockClear();
    vi.advanceTimersByTime(44 * MIN);
    expect(listener).not.toHaveBeenCalled();
    expect(getMarksSnapshot()).toEqual([later]);
    vi.advanceTimersByTime(MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("a later mark with an earlier expiry moves the timer forward", () => {
    const { listener } = sub();
    const day = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day" }); // midnight
    const soon = mark({ gymId: GYM, equipmentItemId: ITEM2, kind: "now" }); // +15
    listener.mockClear();
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([day]);
    expect(getMarksSnapshot().some((x) => x.id === soon.id)).toBe(false);
    // and the day mark still expires at local midnight
    vi.advanceTimersByTime(new Date(2026, 11, 16).getTime() - Date.now() - 1);
    expect(listener).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1000);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("a 'day' mark made at 23:59 local frees up right after midnight", () => {
    vi.setSystemTime(new Date(2026, 11, 15, 23, 59, 0));
    const { listener } = sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day" });
    listener.mockClear();
    vi.advanceTimersByTime(MIN - 1);
    expect(listener).not.toHaveBeenCalled();
    expect(listMarks(GYM)).toHaveLength(1);
    vi.advanceTimersByTime(1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listMarks(GYM)).toEqual([]);
    expect(getMarksSnapshot()).toEqual([]);
  });

  it("handles an expiry further away than setTimeout's 2^31-1 ms limit", () => {
    const { listener } = sub();
    const DAY = 24 * 60 * MIN;
    const m = mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until", until: plus(T0, 40 * DAY) });
    listener.mockClear();
    vi.advanceTimersByTime(39 * DAY);
    expect(listener).not.toHaveBeenCalled();
    expect(getMarksSnapshot()).toEqual([m]);
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(DAY + 1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("the expiry notification hands subscribers a new, stable snapshot", () => {
    const seen: AvailabilityMark[][] = [];
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    const before = getMarksSnapshot();
    sub(() => seen.push(getMarksSnapshot()));
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(seen).toHaveLength(1);
    expect(seen[0]).not.toBe(before);
    expect(seen[0]).toEqual([]);
    expect(getMarksSnapshot()).toBe(seen[0]);
  });

  it("a listener that marks again from the expiry notification gets a new timer", () => {
    let again = true;
    const listener = vi.fn(() => {
      if (again && getMarksSnapshot().length === 0) {
        again = false;
        mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
      }
    });
    sub(listener);
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    vi.advanceTimersByTime(15 * MIN + 1000); // first expiry -> listener re-marks
    expect(getMarksSnapshot()).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(getMarksSnapshot()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("a manual pruneExpired that empties the store cancels the timer", () => {
    sub();
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(pruneExpired(plus(T0, 60 * MIN))).toBe(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("a mark whose `at` override is in the past does not leave the store stuck", () => {
    const { listener } = sub();
    // already expired relative to the (fake) real clock
    mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now", at: plus(T0, -60 * MIN) });
    listener.mockClear();
    vi.advanceTimersByTime(1000);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(getMarksSnapshot()).toEqual([]);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("availability (public contract object from index.ts)", () => {
  it("exposes the contract functions", () => {
    for (const k of ["resolveStatus", "availableTypeIds", "replanSession", "mark", "clearMark", "listMarks", "subscribe"] as const) {
      expect(typeof availability[k]).toBe("function");
    }
  });

  it("mark / listMarks / clearMark / subscribe work through the object", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    getInventory.mockImplementation(() => [item(ITEM, 2)]);
    const listener = vi.fn();
    offs.push(availability.subscribe(listener));

    const a = availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    expect(a).toMatchObject({ gymId: GYM, equipmentItemId: ITEM, kind: "now", units: 2 });
    expect(a.expiresAt).toBe(plus(T0, 15 * MIN).toISOString());
    const b = availability.mark({
      gymId: GYM,
      equipmentItemId: ITEM,
      kind: "until",
      until: plus(T0, 60 * MIN),
      units: 1,
    });
    const c = availability.mark({ gymId: OTHER_GYM, equipmentItemId: "z", kind: "day" });
    expect(c.expiresAt).toBe(new Date(2026, 11, 16).toISOString());
    expect(listener).toHaveBeenCalledTimes(3);
    expect(availability.listMarks(GYM)).toEqual([a, b]);
    expect(availability.listMarks(OTHER_GYM)).toEqual([c]);
    expect(() => availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "until" })).toThrow();

    availability.clearMark("unknown");
    expect(listener).toHaveBeenCalledTimes(3);
    availability.clearMark(b.id);
    expect(listener).toHaveBeenCalledTimes(4);
    expect(availability.listMarks(GYM)).toEqual([a]);

    // expiry reaches contract subscribers too
    vi.advanceTimersByTime(15 * MIN + 1000);
    expect(listener).toHaveBeenCalledTimes(5);
    expect(availability.listMarks(GYM)).toEqual([]);
    expect(availability.listMarks(OTHER_GYM)).toEqual([c]);
  });

  it("listMarks through the object hides expired marks using the current time", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    vi.setSystemTime(plus(T0, 15 * MIN));
    expect(availability.listMarks(GYM)).toEqual([]);
  });

  it("unsubscribe from the object stops notifications, is idempotent and leaves no timer", () => {
    vi.useFakeTimers();
    vi.setSystemTime(T0);
    const listener = vi.fn();
    const off = availability.subscribe(listener);
    offs.push(off);
    availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    off();
    off();
    expect(vi.getTimerCount()).toBe(0);
    availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "now" });
    vi.advanceTimersByTime(60 * MIN);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("works when the functions are called detached from the object", () => {
    const { mark: m, listMarks: list, clearMark: clear } = availability;
    const a = m({ gymId: GYM, equipmentItemId: ITEM, kind: "day" });
    m({ gymId: OTHER_GYM, equipmentItemId: ITEM, kind: "day" });
    expect(list(GYM)).toEqual([a]);
    clear(a.id);
    expect(list(GYM)).toEqual([]);
  });

  it("listMarks used as an array callback: the contract declares one argument, extras must not leak in as `at`", () => {
    const a = availability.mark({ gymId: GYM, equipmentItemId: ITEM, kind: "day" });
    const b = availability.mark({ gymId: OTHER_GYM, equipmentItemId: ITEM, kind: "day" });
    // AvailabilityApi.listMarks is (gymId) => marks, so this type-checks; Array#map passes (value, index, array)
    expect([GYM, OTHER_GYM].map(availability.listMarks)).toEqual([[a], [b]]);
  });
});
