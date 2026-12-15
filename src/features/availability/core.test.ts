/**
 * Independent, specification-derived tests for the pure availability core.
 * Expectations come from the lane specification, not from reading what core.ts happens to do.
 * A test whose name starts with "SPEC-FAIL" is a known disagreement between core.ts and the spec.
 * A test whose name starts with "AMBIGUOUS" pins one reading of an under-specified point.
 */
import { describe, expect, it, vi } from "vitest";
import type { PlannerApi, ReplanChange } from "@/shared/contracts";
import { FIXTURE_EXERCISES } from "@/shared/fixtures";
import type {
  AvailabilityMark,
  EquipmentItem,
  EquipmentTypeId,
  ExerciseId,
  MarkKind,
  SessionItem,
  SessionStyle,
  SubstitutionEdge,
  WorkoutSession,
} from "@/shared/types";
import {
  ESTIMATED_SECONDS_PER_SET,
  availableTypeIds,
  estimateItemSeconds,
  exerciseBlock,
  replanSession,
  resolveDetail,
  resolveStatus,
} from "./core";

// ---------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------

const GYM = "gym-1";
/** 18:00 local on 15 Dec 2026. Local constructor so the suite passes in any time zone. */
const AT = new Date(2026, 11, 15, 18, 0, 0);
const NEXT_MIDNIGHT = new Date(2026, 11, 16, 0, 0, 0);
const plus = (sec: number, from: Date = AT) => new Date(from.getTime() + sec * 1000);

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const v of Object.values(value as Record<string, unknown>)) deepFreeze(v);
  }
  return value;
}

function inv(typeId: EquipmentTypeId, opts: { id?: string; quantity?: number; removed?: boolean } = {}): EquipmentItem {
  return {
    id: opts.id ?? `i-${typeId}`,
    gymId: GYM,
    typeId,
    quantity: opts.quantity ?? 1,
    removed: opts.removed ?? false,
    source: "manual",
    addedAt: new Date(2026, 10, 1, 9, 0, 0).toISOString(),
  };
}

const ALL_TYPES = [
  "barbell",
  "weight-plates",
  "squat-rack",
  "leg-press-machine",
  "dumbbells",
  "kettlebells",
  "bench-press-station",
  "flat-bench",
  "adjustable-bench",
  "lat-pulldown-machine",
  "pull-up-bar",
  "seated-cable-row-machine",
] as const;

/** One row of every type; `overrides` replaces rows by type, `omit` drops types. */
function fullInventory(overrides: EquipmentItem[] = [], omit: string[] = []): EquipmentItem[] {
  const overridden = new Set(overrides.map((o) => o.typeId));
  return [...ALL_TYPES.filter((t) => !overridden.has(t) && !omit.includes(t)).map((t) => inv(t)), ...overrides];
}

let markSeq = 0;
function mark(
  itemId: string,
  kind: MarkKind,
  expiresAt: Date,
  opts: { units?: number; id?: string; createdAt?: Date } = {},
): AvailabilityMark {
  return {
    id: opts.id ?? `m-${++markSeq}`,
    gymId: GYM,
    equipmentItemId: itemId,
    kind,
    units: opts.units ?? 1,
    createdAt: (opts.createdAt ?? plus(-60)).toISOString(),
    expiresAt: expiresAt.toISOString(),
  };
}
/** "now" mark made one minute before AT: expires createdAt + 15 min = AT + 14 min. */
const NOW_LEFT_SEC = 14 * 60;
const nowMark = (itemId: string, units = 1) =>
  mark(itemId, "now", plus(15 * 60, plus(-60)), { units, createdAt: plus(-60) });
const dayMark = (itemId: string, units = 1) => mark(itemId, "day", NEXT_MIDNIGHT, { units });
const untilMark = (itemId: string, expiresAt: Date, units = 1) => mark(itemId, "until", expiresAt, { units });

function it_(id: string, exerciseId: ExerciseId, extra: Partial<SessionItem> = {}): SessionItem {
  return { id, exerciseId, sets: 3, repRange: { min: 8, max: 12 }, restSec: 120, rir: 2, ...extra };
}
/** Estimated seconds of one default item. */
const D = estimateItemSeconds({ sets: 3, restSec: 120 });

function sess(style: SessionStyle, items: SessionItem[]): WorkoutSession {
  return { id: "sess-1", gymId: GYM, dayKey: "2026-12-15", name: "Test session", style, items };
}

const EX = new Map(FIXTURE_EXERCISES.map((e) => [e.id, e]));
const EDGE_TABLE: Record<string, string[]> = {
  "barbell-back-squat": ["leg-press", "goblet-squat"],
  "leg-press": ["barbell-back-squat", "goblet-squat"],
  "goblet-squat": ["leg-press", "barbell-back-squat"],
  "lat-pulldown": ["pull-up"],
  "pull-up": ["lat-pulldown"],
  "barbell-bench-press": ["dumbbell-bench-press", "push-up"],
  "dumbbell-bench-press": ["barbell-bench-press", "push-up"],
  "seated-cable-row": [],
};
function doable(id: string, types: Set<EquipmentTypeId>): boolean {
  const e = EX.get(id);
  if (!e) return false;
  if (e.equipmentOptions.length === 0) return true;
  return e.equipmentOptions.some((o) => o.every((t) => types.has(t)));
}
type AltOpts = Parameters<PlannerApi["getAlternatives"]>[1];
function makePlanner() {
  const getExercise = vi.fn((id: ExerciseId) => EX.get(id));
  const getAlternatives = vi.fn((id: ExerciseId, opts: AltOpts): SubstitutionEdge[] =>
    (EDGE_TABLE[id] ?? [])
      .filter((to) => doable(to, opts.availableTypeIds))
      .filter((to) => !(opts.exclude ?? []).includes(to))
      .filter((to) => !opts.circuitOnly || EX.get(to)?.circuitFriendly === true)
      .map((to, i) => ({
        from: id,
        to,
        quality: "good" as const,
        score: 1 - i * 0.1,
        rationale: "test edge",
        citationIds: ["test-citation"],
      })),
  );
  return { getExercise, getAlternatives };
}

/** Spec: at + sum of sets*(ESTIMATED_SECONDS_PER_SET+restSec) over not-done items before `index`. */
function estStartMs(items: SessionItem[], index: number, at: Date): number {
  let sec = 0;
  for (let i = 0; i < index; i++) {
    const p = items[i];
    if (!p.done) sec += p.sets * (ESTIMATED_SECONDS_PER_SET + p.restSec);
  }
  return at.getTime() + sec * 1000;
}

/** Invariants the spec requires of every replan result, whatever the scenario. */
function checkInvariants(
  input: WorkoutSession,
  result: { session: WorkoutSession; changes: ReplanChange[] },
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date,
) {
  const out = result.session.items;
  const byId = new Map(input.items.map((i) => [i.id, i]));
  // never dropped, never duplicated
  expect(out.map((i) => i.id).sort()).toEqual(input.items.map((i) => i.id).sort());
  expect(result.session).toEqual({ ...input, items: out });

  const changeById = new Map<string, ReplanChange>();
  for (const c of result.changes) {
    expect(changeById.has(c.itemId), `one change per item (${c.itemId})`).toBe(false);
    changeById.set(c.itemId, c);
    expect(byId.has(c.itemId)).toBe(true);
    expect(["deferred", "substituted", "unresolved"]).toContain(c.action);
    expect(typeof c.reason).toBe("string");
    expect(c.reason.trim().length).toBeGreaterThan(0);
    expect(c.reason).not.toMatch(/NaN|undefined|Invalid|null/);
    expect(byId.get(c.itemId)!.done ?? false, "done items are never changed").toBe(false);
  }

  const inputIds = new Set<string>();
  for (const i of input.items) {
    inputIds.add(i.exerciseId);
    if (i.substitutedFrom) inputIds.add(i.substitutedFrom);
  }
  const chosen = new Set<string>();

  out.forEach((o, idx) => {
    const orig = byId.get(o.id)!;
    const change = changeById.get(o.id);
    if (!change || change.action === "unresolved") {
      expect(o, `item ${o.id} must be unchanged`).toEqual(orig);
    } else if (change.action === "deferred") {
      expect(o).toEqual({ ...orig, deferred: true });
      expect(orig.deferred ?? false, "an already-deferred item is never moved again").toBe(false);
      expect(change.from).toBe(orig.exerciseId);
    } else {
      expect(change.to).toBeDefined();
      expect(o.exerciseId).toBe(change.to);
      expect(o.substitutedFrom).toBe(orig.substitutedFrom ?? orig.exerciseId);
      expect(o.substitutionSource).toBe("auto");
      expect(o.deferred).toBeUndefined();
      expect({ id: o.id, sets: o.sets, repRange: o.repRange, restSec: o.restSec, rir: o.rir }).toEqual({
        id: orig.id,
        sets: orig.sets,
        repRange: orig.repRange,
        restSec: orig.restSec,
        rir: orig.rir,
      });
      expect(inputIds.has(o.exerciseId), `alternative ${o.exerciseId} was already in the session`).toBe(false);
      expect(chosen.has(o.exerciseId), `alternative ${o.exerciseId} handed out twice`).toBe(false);
      chosen.add(o.exerciseId);
    }
    // Whatever is still blocked afterwards must be either legitimately waiting or reported unresolved.
    const ex = EX.get(o.exerciseId);
    if (ex && !o.done) {
      const b = exerciseBlock(ex, inventory, marks, at);
      if (b.blocked) {
        if (o.deferred) {
          expect(b.waitable, `deferred item ${o.id} waits for something that never clears`).toBe(true);
          expect(estStartMs(out, idx, at), `deferred item ${o.id} starts before its clear time`).toBeGreaterThanOrEqual(
            b.clearsAt!.getTime(),
          );
        } else {
          expect(change?.action, `blocked item ${o.id} neither waits nor is reported`).toBe("unresolved");
        }
      }
    }
  });

  // Order: everything not newly deferred keeps its relative order; newly deferred items are the tail,
  // soonest-clearing first (ties: original order).
  const movedIds = result.changes.filter((c) => c.action === "deferred").map((c) => c.itemId);
  const moved = new Set(movedIds);
  const expectedOrder = [
    ...input.items.filter((i) => !moved.has(i.id)).map((i) => i.id),
    ...input.items
      .map((i, index) => {
        const b = moved.has(i.id) ? exerciseBlock(EX.get(i.exerciseId)!, inventory, marks, at) : undefined;
        return { id: i.id, index, clear: b && b.blocked && b.clearsAt ? b.clearsAt.getTime() : 0 };
      })
      .filter((x) => moved.has(x.id))
      .sort((x, y) => x.clear - y.clear || x.index - y.index)
      .map((x) => x.id),
  ];
  expect(out.map((i) => i.id)).toEqual(expectedOrder);
}

/** Runs replanSession on deep-frozen inputs, asserts immutability + invariants + determinism. */
function run(session: WorkoutSession, inventory: EquipmentItem[], marks: AvailabilityMark[], at: Date = AT) {
  const snapshot = structuredClone({ session, inventory, marks });
  const atMs = at.getTime();
  deepFreeze(session);
  deepFreeze(inventory);
  deepFreeze(marks);
  const planner = makePlanner();
  const result = replanSession({ session, inventory, marks, at, planner });
  expect({ session, inventory, marks }).toEqual(snapshot);
  expect(at.getTime()).toBe(atMs);
  checkInvariants(session, result, inventory, marks, at);
  // determinism
  const again = replanSession({ session, inventory, marks, at, planner: makePlanner() });
  expect(again).toEqual(result);
  return { result, planner };
}

function expectIdempotent(
  first: { session: WorkoutSession; changes: ReplanChange[] },
  inventory: EquipmentItem[],
  marks: AvailabilityMark[],
  at: Date = AT,
) {
  const { result: second } = run(structuredClone(first.session), inventory, marks, at);
  expect(second.session).toEqual(first.session);
  expect(second.changes.filter((c) => c.action !== "unresolved")).toEqual([]);
  expect(second.changes).toEqual(first.changes.filter((c) => c.action === "unresolved"));
}

const ids = (s: WorkoutSession) => s.items.map((i) => i.id);
const exIds = (s: WorkoutSession) => s.items.map((i) => i.exerciseId);
const statusOf = (inventory: EquipmentItem[], marks: AvailabilityMark[], at: Date = AT) =>
  Object.fromEntries(resolveStatus(inventory, marks, at));

function blockedOrThrow(b: ReturnType<typeof exerciseBlock>) {
  if (!b.blocked) throw new Error("expected the exercise to be blocked");
  return b;
}

// ---------------------------------------------------------------------------------------
// resolveStatus / resolveDetail
// ---------------------------------------------------------------------------------------

describe("resolveStatus", () => {
  const lp = inv("leg-press-machine");

  it("returns an entry for every inventory item; unmarked items are available", () => {
    const inventory = fullInventory();
    const m = resolveStatus(inventory, [], AT);
    expect(m).toBeInstanceOf(Map);
    expect(m.size).toBe(inventory.length);
    for (const i of inventory) expect(m.get(i.id)).toBe("available");
  });

  it.each([
    ["now", "busy_now", plus(NOW_LEFT_SEC)],
    ["until", "busy_until", plus(3600)],
    ["day", "busy_day", NEXT_MIDNIGHT],
  ] as const)("a full %s mark makes a quantity-1 item %s, clearing at the mark's expiry", (kind, status, exp) => {
    const marks = [mark(lp.id, kind, exp)];
    expect(statusOf([lp], marks)).toEqual({ [lp.id]: status });
    expect(resolveDetail([lp], marks, AT).get(lp.id)?.clearsAt?.getTime()).toBe(exp.getTime());
  });

  it("removed wins regardless of marks (or no marks)", () => {
    const gone = inv("leg-press-machine", { removed: true });
    expect(statusOf([gone], [])).toEqual({ [gone.id]: "removed" });
    expect(statusOf([gone], [nowMark(gone.id), dayMark(gone.id)])).toEqual({ [gone.id]: "removed" });
  });

  it("ignores expired marks; expiresAt === at counts as expired; 1 ms later is still active", () => {
    expect(statusOf([lp], [untilMark(lp.id, plus(-1))])).toEqual({ [lp.id]: "available" });
    expect(statusOf([lp], [untilMark(lp.id, AT)])).toEqual({ [lp.id]: "available" });
    expect(statusOf([lp], [dayMark(lp.id)], NEXT_MIDNIGHT)).toEqual({ [lp.id]: "available" });
    expect(statusOf([lp], [untilMark(lp.id, new Date(AT.getTime() + 1))])).toEqual({ [lp.id]: "busy_until" });
  });

  it("ignores marks for unknown items and does not invent entries for them", () => {
    const m = resolveStatus([lp], [dayMark("no-such-item")], AT);
    expect([...m.entries()]).toEqual([[lp.id, "available"]]);
  });

  it("a mark on one item does not affect another item of the same type", () => {
    const a = inv("leg-press-machine", { id: "lp-a" });
    const b = inv("leg-press-machine", { id: "lp-b" });
    expect(statusOf([a, b], [dayMark("lp-a")])).toEqual({ "lp-a": "busy_day", "lp-b": "available" });
  });

  describe("quantity > 1", () => {
    const db = inv("dumbbells", { quantity: 2 });
    const rack = inv("squat-rack", { quantity: 3 });

    it("partially marked is available", () => {
      expect(statusOf([db], [dayMark(db.id, 1)])).toEqual({ [db.id]: "available" });
      expect(statusOf([rack], [nowMark(rack.id, 1), dayMark(rack.id, 1)])).toEqual({ [rack.id]: "available" });
    });

    it("a single mark covering all units is busy", () => {
      expect(statusOf([db], [nowMark(db.id, 2)])).toEqual({ [db.id]: "busy_now" });
    });

    it("marks stack: two 1-unit marks make a quantity-2 item busy", () => {
      expect(statusOf([db], [untilMark(db.id, plus(600)), untilMark(db.id, plus(900))])).toEqual({
        [db.id]: "busy_until",
      });
    });

    it("an expired mark does not count towards the stack", () => {
      expect(statusOf([db], [untilMark(db.id, AT), dayMark(db.id, 1)])).toEqual({ [db.id]: "available" });
    });

    it("mixed kinds: 1-unit day + 1-unit now on quantity 2 is busy_now, clearing at the now-mark's expiry", () => {
      const n = nowMark(db.id, 1);
      for (const marks of [
        [dayMark(db.id, 1), n],
        [n, dayMark(db.id, 1)],
      ]) {
        expect(statusOf([db], marks)).toEqual({ [db.id]: "busy_now" });
        expect(resolveDetail([db], marks, AT).get(db.id)?.clearsAt?.getTime()).toBe(Date.parse(n.expiresAt));
      }
    });

    it("mixed kinds: 1-unit until (later) + 1-unit now (sooner) is busy_now; reversed expiries is busy_until", () => {
      const n = nowMark(db.id, 1);
      const late = untilMark(db.id, plus(3600));
      const early = untilMark(db.id, plus(60));
      expect(statusOf([db], [late, n])).toEqual({ [db.id]: "busy_now" });
      expect(statusOf([db], [n, early])).toEqual({ [db.id]: "busy_until" });
      expect(resolveDetail([db], [n, early], AT).get(db.id)?.clearsAt?.getTime()).toBe(plus(60).getTime());
    });

    it("walks by expiry until taken < quantity: three 1-unit marks on quantity 2 clear at the SECOND expiry", () => {
      const m1 = untilMark(db.id, plus(300));
      const m2 = nowMark(db.id, 1); // +840
      const m3 = dayMark(db.id, 1);
      for (const marks of [
        [m1, m2, m3],
        [m3, m2, m1],
        [m2, m3, m1],
      ]) {
        expect(statusOf([db], marks)).toEqual({ [db.id]: "busy_now" });
        expect(resolveDetail([db], marks, AT).get(db.id)?.clearsAt?.getTime()).toBe(Date.parse(m2.expiresAt));
      }
    });

    it("a 2-unit day mark plus a 1-unit now mark on quantity 2 is busy_day (the now expiry frees nothing)", () => {
      const marks = [nowMark(db.id, 1), dayMark(db.id, 2)];
      expect(statusOf([db], marks)).toEqual({ [db.id]: "busy_day" });
      expect(resolveDetail([db], marks, AT).get(db.id)?.clearsAt?.getTime()).toBe(NEXT_MIDNIGHT.getTime());
    });

    it("units over quantity clamp: a 5-unit mark on quantity 2 is busy and clears at that mark's expiry", () => {
      const big = untilMark(db.id, plus(600), 5);
      expect(statusOf([db], [big])).toEqual({ [db.id]: "busy_until" });
      expect(resolveDetail([db], [big], AT).get(db.id)?.clearsAt?.getTime()).toBe(plus(600).getTime());
      // The oversized mark alone holds every unit, so a later 1-unit day mark cannot decide the status.
      const marks = [big, dayMark(db.id, 1)];
      expect(statusOf([db], marks)).toEqual({ [db.id]: "busy_until" });
      expect(resolveDetail([db], marks, AT).get(db.id)?.clearsAt?.getTime()).toBe(plus(600).getTime());
    });

    it("an oversized mark on a quantity-1 item behaves like a full mark", () => {
      expect(statusOf([lp], [nowMark(lp.id, 4)])).toEqual({ [lp.id]: "busy_now" });
    });
  });

  it("does not mutate its inputs and is deterministic", () => {
    const inventory = deepFreeze(fullInventory([inv("dumbbells", { quantity: 2 })]));
    const marks = deepFreeze([dayMark("i-dumbbells", 1), nowMark("i-dumbbells", 1), nowMark("i-barbell")]);
    const a = resolveStatus(inventory, marks, AT);
    const b = resolveStatus(inventory, marks, AT);
    expect([...a.entries()]).toEqual([...b.entries()]);
    expect(a.get("i-dumbbells")).toBe("busy_now");
    expect(a.get("i-barbell")).toBe("busy_now");
  });
});

// ---------------------------------------------------------------------------------------
// availableTypeIds
// ---------------------------------------------------------------------------------------

describe("availableTypeIds", () => {
  it("is empty for an empty inventory and contains every type of an unmarked inventory", () => {
    expect(availableTypeIds([], [], AT).size).toBe(0);
    expect([...availableTypeIds(fullInventory(), [], AT)].sort()).toEqual([...ALL_TYPES].sort());
  });

  it.each(["now", "until", "day"] as const)("drops a type whose only item is fully marked (%s)", (kind) => {
    const set = availableTypeIds(fullInventory(), [mark("i-barbell", kind, kind === "day" ? NEXT_MIDNIGHT : plus(600))], AT);
    expect(set.has("barbell")).toBe(false);
    expect(set.size).toBe(ALL_TYPES.length - 1);
  });

  it("drops a removed type, keeps a type with a second free row, keeps a partially marked row", () => {
    const inventory = [
      inv("barbell", { removed: true }),
      inv("leg-press-machine", { id: "lp-a" }),
      inv("leg-press-machine", { id: "lp-b" }),
      inv("dumbbells", { quantity: 2 }),
      inv("kettlebells", { quantity: 2 }),
    ];
    const marks = [dayMark("lp-a"), dayMark("i-dumbbells", 1), dayMark("i-kettlebells", 1), nowMark("i-kettlebells", 1)];
    expect([...availableTypeIds(inventory, marks, AT)].sort()).toEqual(["dumbbells", "leg-press-machine"]);
  });

  it("a type comes back exactly at the mark's expiry", () => {
    const inventory = [inv("barbell")];
    const marks = [untilMark("i-barbell", plus(600))];
    expect(availableTypeIds(inventory, marks, plus(599)).has("barbell")).toBe(false);
    expect(availableTypeIds(inventory, marks, plus(600)).has("barbell")).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------
// exerciseBlock
// ---------------------------------------------------------------------------------------

describe("exerciseBlock", () => {
  const squat = EX.get("barbell-back-squat")!;
  const legPress = EX.get("leg-press")!;
  const goblet = EX.get("goblet-squat")!;
  const bench = EX.get("barbell-bench-press")!;
  const pushUp = EX.get("push-up")!;

  it("bodyweight is never blocked: [], [[]], and an option list that contains []", () => {
    const hostile = ALL_TYPES.map((t) => inv(t, { removed: true }));
    expect(exerciseBlock({ equipmentOptions: [] }, hostile, [], AT).blocked).toBe(false);
    expect(exerciseBlock(pushUp, hostile, [], AT).blocked).toBe(false);
    expect(exerciseBlock({ equipmentOptions: [["barbell"], []] }, hostile, [], AT).blocked).toBe(false);
    expect(exerciseBlock(pushUp, [], [], AT).blocked).toBe(false);
  });

  it("not blocked when the equipment is free", () => {
    expect(exerciseBlock(squat, fullInventory(), [], AT).blocked).toBe(false);
  });

  it("inventory gap is not an availability problem", () => {
    expect(exerciseBlock(squat, [], [], AT).blocked).toBe(false);
    expect(exerciseBlock(squat, [], [dayMark("i-barbell")], AT).blocked).toBe(false);
    // squat-rack is not in the gym at all; the day mark on the barbell is irrelevant.
    const noRack = fullInventory([], ["squat-rack"]);
    expect(exerciseBlock(squat, noRack, [dayMark("i-barbell")], AT).blocked).toBe(false);
    // bench: neither option fully present
    const noBarbell = fullInventory([], ["barbell"]);
    expect(exerciseBlock(bench, noBarbell, [dayMark("i-flat-bench"), nowMark("i-bench-press-station")], AT).blocked).toBe(
      false,
    );
  });

  it.each(["now", "until"] as const)("a %s mark on a required type blocks, waitable, clearing at the expiry", (kind) => {
    const exp = plus(NOW_LEFT_SEC);
    const b = blockedOrThrow(exerciseBlock(squat, fullInventory(), [mark("i-squat-rack", kind, exp)], AT));
    expect(b.waitable).toBe(true);
    expect(b.clearsAt?.getTime()).toBe(exp.getTime());
  });

  it("a day mark blocks and is not waitable", () => {
    const b = blockedOrThrow(exerciseBlock(squat, fullInventory(), [dayMark("i-weight-plates")], AT));
    expect(b.waitable).toBe(false);
  });

  it("a removed item blocks (it is present in the inventory) and is not waitable", () => {
    const b = blockedOrThrow(exerciseBlock(legPress, fullInventory([inv("leg-press-machine", { removed: true })]), [], AT));
    expect(b.waitable).toBe(false);
  });

  it("an expired mark (expiresAt === at) does not block", () => {
    expect(exerciseBlock(legPress, fullInventory(), [untilMark("i-leg-press-machine", AT)], AT).blocked).toBe(false);
  });

  it("clear time of one option is the MAX over its types", () => {
    const marks = [untilMark("i-barbell", plus(300)), untilMark("i-squat-rack", plus(900)), untilMark("i-weight-plates", plus(600))];
    const b = blockedOrThrow(exerciseBlock(squat, fullInventory(), marks, AT));
    expect(b.waitable).toBe(true);
    expect(b.clearsAt?.getTime()).toBe(plus(900).getTime());
  });

  it("one day-marked type makes a single-option exercise not waitable even if another type clears soon", () => {
    const b = blockedOrThrow(exerciseBlock(squat, fullInventory(), [nowMark("i-barbell"), dayMark("i-squat-rack")], AT));
    expect(b.waitable).toBe(false);
  });

  it("clear time of a type is the MIN over its items", () => {
    const inventory = [inv("leg-press-machine", { id: "lp-a" }), inv("leg-press-machine", { id: "lp-b" })];
    const marks = [untilMark("lp-a", plus(900)), untilMark("lp-b", plus(300))];
    const b = blockedOrThrow(exerciseBlock(legPress, inventory, marks, AT));
    expect(b.clearsAt?.getTime()).toBe(plus(300).getTime());
    const reversed = blockedOrThrow(exerciseBlock(legPress, [...inventory].reverse(), [...marks].reverse(), AT));
    expect(reversed.clearsAt?.getTime()).toBe(plus(300).getTime());
  });

  it.each([
    ["removed first", true],
    ["removed last", false],
  ])("removed / busy_day rows count as never; a now-marked sibling row makes it waitable (%s)", (_n, removedFirst) => {
    const gone = inv("leg-press-machine", { id: "lp-gone", removed: true });
    const day = inv("leg-press-machine", { id: "lp-day" });
    const busy = inv("leg-press-machine", { id: "lp-busy" });
    const inventory = removedFirst ? [gone, day, busy] : [busy, day, gone];
    const n = nowMark("lp-busy");
    const b = blockedOrThrow(exerciseBlock(legPress, inventory, [n, dayMark("lp-day")], AT));
    expect(b.waitable).toBe(true);
    expect(b.clearsAt?.getTime()).toBe(Date.parse(n.expiresAt));
  });

  it("two rows of the same type where one is free: not blocked (either order)", () => {
    const a = inv("leg-press-machine", { id: "lp-a" });
    const b = inv("leg-press-machine", { id: "lp-b" });
    expect(exerciseBlock(legPress, [a, b], [dayMark("lp-a")], AT).blocked).toBe(false);
    expect(exerciseBlock(legPress, [a, b], [dayMark("lp-b")], AT).blocked).toBe(false);
    expect(exerciseBlock(legPress, [inv("leg-press-machine", { id: "x", removed: true }), b], [], AT).blocked).toBe(false);
  });

  it("quantity 2: one unit marked is not blocked; both units marked is blocked with the first-free-unit clear time", () => {
    const inventory = [inv("leg-press-machine", { quantity: 2 })];
    expect(exerciseBlock(legPress, inventory, [dayMark("i-leg-press-machine", 1)], AT).blocked).toBe(false);
    const n = nowMark("i-leg-press-machine", 1);
    const b = blockedOrThrow(exerciseBlock(legPress, inventory, [dayMark("i-leg-press-machine", 1), n], AT));
    expect(b.waitable).toBe(true);
    expect(b.clearsAt?.getTime()).toBe(Date.parse(n.expiresAt));
  });

  describe("multi-option exercises", () => {
    it("goblet squat: dumbbells marked, kettlebells free -> not blocked", () => {
      expect(exerciseBlock(goblet, fullInventory(), [dayMark("i-dumbbells")], AT).blocked).toBe(false);
      expect(exerciseBlock(goblet, fullInventory(), [dayMark("i-kettlebells")], AT).blocked).toBe(false);
    });

    it("bench press: bench-press-station marked, squat-rack + flat-bench present -> not blocked", () => {
      expect(exerciseBlock(bench, fullInventory(), [dayMark("i-bench-press-station")], AT).blocked).toBe(false);
      expect(exerciseBlock(bench, fullInventory(), [nowMark("i-squat-rack"), dayMark("i-flat-bench")], AT).blocked).toBe(
        false,
      );
    });

    it("clear time is the MIN over options of the MAX over each option's types", () => {
      // option 1: station (+900). option 2: squat-rack (+300) & flat-bench (+600) -> +600. min = +600
      const marks = [
        untilMark("i-bench-press-station", plus(900)),
        untilMark("i-squat-rack", plus(300)),
        untilMark("i-flat-bench", plus(600)),
      ];
      const b = blockedOrThrow(exerciseBlock(bench, fullInventory(), marks, AT));
      expect(b.waitable).toBe(true);
      expect(b.clearsAt?.getTime()).toBe(plus(600).getTime());
    });

    it("one option gone for the day, the other merely busy now -> waitable at the busy option's clear time", () => {
      const n = nowMark("i-squat-rack");
      for (const marks of [
        [dayMark("i-bench-press-station"), n],
        [n, dayMark("i-bench-press-station")],
      ]) {
        const b = blockedOrThrow(exerciseBlock(bench, fullInventory(), marks, AT));
        expect(b.waitable).toBe(true);
        expect(b.clearsAt?.getTime()).toBe(Date.parse(n.expiresAt));
      }
      const removedStation = fullInventory([inv("bench-press-station", { removed: true })]);
      const b = blockedOrThrow(exerciseBlock(bench, removedStation, [n], AT));
      expect(b.waitable).toBe(true);
      expect(b.clearsAt?.getTime()).toBe(Date.parse(n.expiresAt));
    });

    it("a shared type marked for the day blocks every option -> not waitable", () => {
      const b = blockedOrThrow(exerciseBlock(bench, fullInventory(), [dayMark("i-barbell"), nowMark("i-bench-press-station")], AT));
      expect(b.waitable).toBe(false);
    });

    it("an option that is not fully present is ignored; the present one decides", () => {
      const noStation = fullInventory([], ["bench-press-station"]);
      const b = blockedOrThrow(exerciseBlock(bench, noStation, [untilMark("i-flat-bench", plus(420))], AT));
      expect(b.waitable).toBe(true);
      expect(b.clearsAt?.getTime()).toBe(plus(420).getTime());
      // goblet: no kettlebells in the gym, dumbbells gone for the day
      const noKb = fullInventory([], ["kettlebells"]);
      expect(blockedOrThrow(exerciseBlock(goblet, noKb, [dayMark("i-dumbbells")], AT)).waitable).toBe(false);
    });
  });
});

// ---------------------------------------------------------------------------------------
// estimateItemSeconds
// ---------------------------------------------------------------------------------------

describe("estimateItemSeconds", () => {
  it("is sets * (ESTIMATED_SECONDS_PER_SET + restSec)", () => {
    expect(estimateItemSeconds({ sets: 3, restSec: 120 })).toBe(3 * (ESTIMATED_SECONDS_PER_SET + 120));
    expect(estimateItemSeconds({ sets: 5, restSec: 0 })).toBe(5 * ESTIMATED_SECONDS_PER_SET);
    expect(estimateItemSeconds({ sets: 1, restSec: 45 })).toBe(ESTIMATED_SECONDS_PER_SET + 45);
  });
});

// ---------------------------------------------------------------------------------------
// replanSession
// ---------------------------------------------------------------------------------------

describe("replanSession", () => {
  const baseItems = () => [
    it_("a", "leg-press"),
    it_("b", "lat-pulldown"),
    it_("c", "seated-cable-row"),
    it_("d", "barbell-bench-press"),
  ];

  describe("policy table: mark kind / removed x session style", () => {
    const styles: SessionStyle[] = ["strength", "hypertrophy", "circuit", "hiit"];
    const states = ["now", "until", "day", "removed"] as const;
    const cases = styles.flatMap((style) => states.map((state) => ({ style, state })));

    it.each(cases)("$style session, leg press machine $state", ({ style, state }) => {
      // The three other items give 3*D seconds of work to wait behind; both marks clear within it.
      expect(3 * D).toBeGreaterThanOrEqual(NOW_LEFT_SEC);
      const inventory = state === "removed" ? fullInventory([inv("leg-press-machine", { removed: true })]) : fullInventory();
      const marks =
        state === "now"
          ? [nowMark("i-leg-press-machine")]
          : state === "until"
            ? [untilMark("i-leg-press-machine", plus(3 * D - 30))]
            : state === "day"
              ? [dayMark("i-leg-press-machine")]
              : [];
      const session = sess(style, baseItems());
      const { result, planner } = run(session, inventory, marks);
      const fast = style === "circuit" || style === "hiit";
      const waitable = state === "now" || state === "until";

      if (!fast && waitable) {
        expect(ids(result.session)).toEqual(["b", "c", "d", "a"]);
        expect(result.session.items[3]).toEqual({ ...session.items[0], deferred: true });
        expect(result.changes).toHaveLength(1);
        expect(result.changes[0]).toMatchObject({ itemId: "a", action: "deferred", from: "leg-press" });
        expect(result.changes[0].to).toBeUndefined();
        expect(planner.getAlternatives).not.toHaveBeenCalled();
      } else {
        // strength: first edge (barbell back squat). circuit/hiit: first circuit-friendly edge (goblet squat).
        const expected = fast ? "goblet-squat" : "barbell-back-squat";
        expect(ids(result.session)).toEqual(["a", "b", "c", "d"]);
        expect(result.session.items[0]).toEqual({
          ...session.items[0],
          exerciseId: expected,
          substitutedFrom: "leg-press",
          substitutionSource: "auto",
        });
        expect(result.changes).toHaveLength(1);
        expect(result.changes[0]).toMatchObject({ itemId: "a", action: "substituted", from: "leg-press", to: expected });
        expect(planner.getAlternatives).toHaveBeenCalledTimes(1);
        const [calledFor, opts] = planner.getAlternatives.mock.calls[0];
        expect(calledFor).toBe("leg-press");
        expect(opts.circuitOnly === true).toBe(fast);
        expect(opts.availableTypeIds).toEqual(availableTypeIds(inventory, marks, AT));
        expect(opts.availableTypeIds.has("leg-press-machine")).toBe(false);
        expect([...(opts.exclude ?? [])].sort()).toEqual(
          ["barbell-bench-press", "lat-pulldown", "leg-press", "seated-cable-row"].sort(),
        );
      }
      expect(result.session.items.slice(0, 3).some((i) => i.deferred)).toBe(false);
      expectIdempotent(result, inventory, marks);

      // Mark gone / expired (or item restored): the ORIGINAL session comes back untouched.
      const clearInv = fullInventory();
      const cleared = run(sess(style, baseItems()), clearInv, []);
      expect(cleared.result.session).toEqual(sess(style, baseItems()));
      expect(cleared.result.changes).toEqual([]);
      if (marks.length) {
        const later = new Date(Date.parse(marks[0].expiresAt));
        const expired = run(sess(style, baseItems()), fullInventory(), marks, later);
        expect(expired.result.session).toEqual(sess(style, baseItems()));
        expect(expired.result.changes).toEqual([]);
      }
    });

    it.each(styles)("%s session with everything available is untouched", (style) => {
      const { result, planner } = run(sess(style, baseItems()), fullInventory(), []);
      expect(result.session).toEqual(sess(style, baseItems()));
      expect(result.changes).toEqual([]);
      expect(planner.getAlternatives).not.toHaveBeenCalled();
    });
  });

  describe("what counts as blocked", () => {
    it("empty inventory: session unchanged, no changes", () => {
      for (const style of ["strength", "circuit"] as const) {
        const { result, planner } = run(sess(style, baseItems()), [], [dayMark("i-leg-press-machine")]);
        expect(result.session).toEqual(sess(style, baseItems()));
        expect(result.changes).toEqual([]);
        expect(planner.getAlternatives).not.toHaveBeenCalled();
      }
    });

    it("inventory gap (machine not in the gym) is left alone", () => {
      const inventory = fullInventory([], ["leg-press-machine"]);
      const { result } = run(sess("strength", baseItems()), inventory, []);
      expect(result.session).toEqual(sess("strength", baseItems()));
      expect(result.changes).toEqual([]);
    });

    it("multi-option: goblet squat with dumbbells marked but kettlebells free is untouched", () => {
      for (const style of ["strength", "hiit"] as const) {
        const session = sess(style, [it_("a", "goblet-squat"), it_("b", "lat-pulldown")]);
        const { result } = run(session, fullInventory(), [dayMark("i-dumbbells")]);
        expect(result.session).toEqual(session);
        expect(result.changes).toEqual([]);
      }
    });

    it("multi-option: bench press with bench-press-station marked but squat-rack + flat-bench present is untouched", () => {
      for (const style of ["hypertrophy", "circuit"] as const) {
        const session = sess(style, [it_("a", "barbell-bench-press"), it_("b", "lat-pulldown")]);
        for (const marks of [[dayMark("i-bench-press-station")], [nowMark("i-bench-press-station")]]) {
          const { result } = run(session, fullInventory(), marks);
          expect(result.session).toEqual(session);
          expect(result.changes).toEqual([]);
        }
        const removed = fullInventory([inv("bench-press-station", { removed: true })]);
        expect(run(session, removed, []).result.changes).toEqual([]);
      }
    });

    it("bodyweight is never blocked, even with every item removed or marked", () => {
      const session = sess("circuit", [it_("a", "push-up"), it_("b", "push-up")]);
      const removed = ALL_TYPES.map((t) => inv(t, { removed: true }));
      expect(run(session, removed, []).result).toEqual({ session, changes: [] });
      const marks = ALL_TYPES.map((t) => dayMark(`i-${t}`));
      expect(run(session, fullInventory(), marks).result).toEqual({ session, changes: [] });
    });

    it("unknown exercises are left untouched", () => {
      const session = sess("strength", [it_("a", "mystery-machine-curl"), it_("b", "leg-press"), it_("c", "seated-cable-row")]);
      const { result, planner } = run(session, fullInventory(), [dayMark("i-leg-press-machine")]);
      expect(result.session.items[0]).toEqual(session.items[0]);
      expect(result.changes.map((c) => c.itemId)).toEqual(["b"]);
      expect(planner.getAlternatives.mock.calls.every(([id]) => id !== "mystery-machine-curl")).toBe(true);
    });

    it("two inventory rows of the same type where one is free: untouched", () => {
      const inventory = fullInventory([inv("leg-press-machine", { id: "lp-a" })]).concat(
        inv("leg-press-machine", { id: "lp-b" }),
      );
      for (const marks of [[dayMark("lp-a")], [nowMark("lp-b")]]) {
        const { result } = run(sess("circuit", baseItems()), inventory, marks);
        expect(result.session).toEqual(sess("circuit", baseItems()));
        expect(result.changes).toEqual([]);
      }
    });

    it("quantity 2: partially marked is untouched; fully marked via stacked marks is replanned", () => {
      const inventory = fullInventory([inv("leg-press-machine", { quantity: 2 })]);
      const partial = run(sess("circuit", baseItems()), inventory, [dayMark("i-leg-press-machine", 1)]);
      expect(partial.result.changes).toEqual([]);
      expect(partial.result.session).toEqual(sess("circuit", baseItems()));

      const stacked = [dayMark("i-leg-press-machine", 1), nowMark("i-leg-press-machine", 1)];
      const circuit = run(sess("circuit", baseItems()), inventory, stacked);
      expect(circuit.result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "goblet-squat" }]);
    });

    it("quantity 2 with 1-unit day + 1-unit now is busy_now, so a strength session DEFERS (not substitutes)", () => {
      const inventory = fullInventory([inv("leg-press-machine", { quantity: 2 })]);
      const marks = [dayMark("i-leg-press-machine", 1), nowMark("i-leg-press-machine", 1)];
      const { result } = run(sess("strength", baseItems()), inventory, marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "deferred" }]);
      expect(ids(result.session)).toEqual(["b", "c", "d", "a"]);
      expectIdempotent(result, inventory, marks);
    });

    it("quantity 2 with a 5-unit day mark is busy for the day -> substituted even in a strength session", () => {
      const inventory = fullInventory([inv("leg-press-machine", { quantity: 2 })]);
      const { result } = run(sess("strength", baseItems()), inventory, [dayMark("i-leg-press-machine", 5)]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "barbell-back-squat" }]);
    });

    it("a mark that expires exactly at `at` blocks nothing", () => {
      const marks = [untilMark("i-leg-press-machine", AT), mark("i-lat-pulldown-machine", "now", AT)];
      const { result } = run(sess("hiit", baseItems()), fullInventory(), marks);
      expect(result.session).toEqual(sess("hiit", baseItems()));
      expect(result.changes).toEqual([]);
    });
  });

  describe("deferral vs substitution (strength / hypertrophy)", () => {
    it.each(["strength", "hypertrophy"] as const)(
      "%s: boundary - deferred when estimated start === clear time, substituted when 1 s short",
      (style) => {
        const items = () => [it_("a", "leg-press"), it_("b", "lat-pulldown"), it_("c", "seated-cable-row", { sets: 4, restSec: 90 })];
        const ahead = estimateItemSeconds({ sets: 3, restSec: 120 }) + estimateItemSeconds({ sets: 4, restSec: 90 });
        expect(ahead).toBe(3 * (ESTIMATED_SECONDS_PER_SET + 120) + 4 * (ESTIMATED_SECONDS_PER_SET + 90));

        const exact = [untilMark("i-leg-press-machine", plus(ahead))];
        const ok = run(sess(style, items()), fullInventory(), exact);
        expect(ok.result.changes).toMatchObject([{ itemId: "a", action: "deferred" }]);
        expect(ids(ok.result.session)).toEqual(["b", "c", "a"]);
        expect(ok.result.session.items[2].deferred).toBe(true);
        expectIdempotent(ok.result, fullInventory(), exact);

        const short = [untilMark("i-leg-press-machine", plus(ahead + 1))];
        const no = run(sess(style, items()), fullInventory(), short);
        expect(no.result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "barbell-back-squat" }]);
        expect(ids(no.result.session)).toEqual(["a", "b", "c"]);
        expect(no.result.session.items[0].deferred).toBeUndefined();
        expectIdempotent(no.result, fullInventory(), short);
      },
    );

    it("the mark outlasts the rest of the session -> substituted in place", () => {
      // one other item (D seconds) is not enough to outwait a 14-minute "now" mark
      expect(D).toBeLessThan(NOW_LEFT_SEC);
      const session = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown")]);
      const marks = [nowMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", from: "leg-press", to: "barbell-back-squat" }]);
      expect(exIds(result.session)).toEqual(["barbell-back-squat", "lat-pulldown"]);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("rest time and set count of the items ahead drive the estimate", () => {
      const marks = [nowMark("i-leg-press-machine")];
      // 6 sets * (40 + 120) = 960 s >= 840 s -> defer
      const long = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown", { sets: 6 })]);
      expect(estimateItemSeconds(long.items[1])).toBeGreaterThanOrEqual(NOW_LEFT_SEC);
      expect(run(long, fullInventory(), marks).result.changes).toMatchObject([{ itemId: "a", action: "deferred" }]);
      // 6 sets * (40 + 60) = 600 s < 840 s -> substitute
      const short = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown", { sets: 6, restSec: 60 })]);
      expect(estimateItemSeconds(short.items[1])).toBeLessThan(NOW_LEFT_SEC);
      expect(run(short, fullInventory(), marks).result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
    });

    it("the blocked item's own duration does not count towards its wait", () => {
      // The blocked item itself is long (20 sets), the only other item is short.
      const session = sess("strength", [it_("a", "leg-press", { sets: 20 }), it_("b", "lat-pulldown")]);
      const { result } = run(session, fullInventory(), [nowMark("i-leg-press-machine")]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
    });

    it("blocked item is the ONLY item -> nothing to wait behind -> substituted", () => {
      const session = sess("strength", [it_("a", "leg-press")]);
      const { result } = run(session, fullInventory(), [nowMark("i-leg-press-machine")]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "barbell-back-squat" }]);
    });

    it("blocked item is LAST among remaining items (everything before it is done) -> substituted", () => {
      const session = sess("hypertrophy", [
        it_("b", "lat-pulldown", { done: true }),
        it_("c", "seated-cable-row", { done: true }),
        it_("d", "barbell-bench-press", { done: true }),
        it_("a", "leg-press"),
      ]);
      const marks = [untilMark("i-leg-press-machine", plus(60))];
      const { result } = run(session, fullInventory(), marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "barbell-back-squat" }]);
      expect(ids(result.session)).toEqual(["b", "c", "d", "a"]);
      expect(result.session.items.slice(0, 3)).toEqual(session.items.slice(0, 3));
      expectIdempotent(result, fullInventory(), marks);
    });

    it("blocked item is last, preceded by too little undone work -> substituted", () => {
      const session = sess("strength", [it_("b", "lat-pulldown"), it_("a", "leg-press")]);
      const { result } = run(session, fullInventory(), [nowMark("i-leg-press-machine")]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
      expect(ids(result.session)).toEqual(["b", "a"]);
    });

    it("AMBIGUOUS: blocked item already last but with enough undone work ahead -> 'deferred' by the start>=clear rule", () => {
      // Spec says both "LAST among remaining -> substitute" and "deferral allowed iff estimatedStart >= clearsAt".
      // This pins the second reading: it stays last, flagged deferred, reported as deferred.
      const session = sess("strength", [it_("b", "lat-pulldown"), it_("c", "seated-cable-row"), it_("d", "barbell-bench-press"), it_("a", "leg-press")]);
      const marks = [nowMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["b", "c", "d", "a"]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "deferred" }]);
      expect(result.session.items[3].deferred).toBe(true);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("done items are not counted in the time estimate", () => {
      // If the two done items counted, the leg press could wait 3*D >= 840 s. They must not: only D is ahead.
      const session = sess("strength", [
        it_("c", "seated-cable-row", { done: true }),
        it_("a", "leg-press"),
        it_("d", "barbell-bench-press", { done: true }),
        it_("b", "lat-pulldown"),
      ]);
      const marks = [nowMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "barbell-back-squat" }]);
      expect(ids(result.session)).toEqual(["c", "a", "d", "b"]);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("done items ahead do not count, undone ones do (deferral still happens with enough undone work)", () => {
      const session = sess("strength", [
        it_("x", "romanian-deadlift", { done: true, sets: 10 }),
        it_("a", "leg-press"),
        it_("b", "lat-pulldown"),
        it_("c", "seated-cable-row"),
      ]);
      const exact = [untilMark("i-leg-press-machine", plus(2 * D))];
      const ok = run(session, fullInventory(), exact);
      expect(ok.result.changes).toMatchObject([{ itemId: "a", action: "deferred" }]);
      expect(ids(ok.result.session)).toEqual(["x", "b", "c", "a"]);
      expectIdempotent(ok.result, fullInventory(), exact);
      const short = [untilMark("i-leg-press-machine", plus(2 * D + 1))];
      expect(run(session, fullInventory(), short).result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
    });

    it("several deferred items go to the tail in their original relative order", () => {
      const session = sess("strength", baseItems()); // a leg-press, b lat-pulldown, c row, d bench
      const marks = [untilMark("i-lat-pulldown-machine", plus(300)), untilMark("i-leg-press-machine", plus(300))];
      const { result, planner } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["c", "d", "a", "b"]);
      expect(result.session.items[2]).toEqual({ ...session.items[0], deferred: true });
      expect(result.session.items[3]).toEqual({ ...session.items[1], deferred: true });
      expect(result.changes.map((c) => [c.itemId, c.action])).toEqual(
        expect.arrayContaining([
          ["a", "deferred"],
          ["b", "deferred"],
        ]),
      );
      expect(result.changes).toHaveLength(2);
      expect(planner.getAlternatives).not.toHaveBeenCalled();
      expectIdempotent(result, fullInventory(), marks);
    });

    it("two deferred items are ordered by clear time so that both can wait", () => {
      // [a, b, c]: clear(b) = 300 s, D < clear(a) <= 2*D. In original order (a before b) a would start at D,
      // too early; soonest-clearing first gives [c, b, a]: b starts at D, a at 2*D.
      const session = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown"), it_("c", "seated-cable-row")]);
      const marks = [untilMark("i-leg-press-machine", plus(D + 120)), untilMark("i-lat-pulldown-machine", plus(300))];
      const { result } = run(session, fullInventory(), marks); // invariants check start >= clear for every deferred item
      const a = result.session.items.find((i) => i.id === "a")!;
      const b = result.session.items.find((i) => i.id === "b")!;
      expect(a.deferred && b.deferred).toBe(true);
      expect(ids(result.session)).toEqual(["c", "b", "a"]);
      expect(result.changes).toHaveLength(2);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("three deferred items keep original order and are idempotent", () => {
      const session = sess("hypertrophy", [
        it_("a", "leg-press"),
        it_("r", "romanian-deadlift", { sets: 5 }),
        it_("b", "lat-pulldown"),
        it_("c", "seated-cable-row"),
        it_("d", "barbell-bench-press", { sets: 5 }),
      ]);
      const marks = [
        untilMark("i-leg-press-machine", plus(600)),
        nowMark("i-lat-pulldown-machine"),
        untilMark("i-seated-cable-row-machine", plus(900)),
      ];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["r", "d", "a", "b", "c"]);
      expect(result.changes.map((c) => c.action)).toEqual(["deferred", "deferred", "deferred"]);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("mixed: one item substituted (day mark) and another deferred (now mark)", () => {
      const session = sess("strength", baseItems());
      const marks = [dayMark("i-leg-press-machine"), nowMark("i-lat-pulldown-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["a", "c", "d", "b"]);
      expect(exIds(result.session)).toEqual(["barbell-back-squat", "seated-cable-row", "barbell-bench-press", "lat-pulldown"]);
      expect(result.session.items[0]).toEqual({
        ...session.items[0],
        exerciseId: "barbell-back-squat",
        substitutedFrom: "leg-press",
        substitutionSource: "auto",
      });
      expect(result.session.items[3]).toEqual({ ...session.items[1], deferred: true });
      const byItem = Object.fromEntries(result.changes.map((c) => [c.itemId, c]));
      expect(byItem.a).toMatchObject({ action: "substituted", from: "leg-press", to: "barbell-back-squat" });
      expect(byItem.b).toMatchObject({ action: "deferred", from: "lat-pulldown" });
      expect(result.changes).toHaveLength(2);
      expectIdempotent(result, fullInventory(), marks);

      // ... and with the marks gone the ORIGINAL session is returned untouched.
      const cleared = run(sess("strength", baseItems()), fullInventory(), []);
      expect(cleared.result).toEqual({ session: sess("strength", baseItems()), changes: [] });
    });

    it("mixed in one run: substitution because it cannot wait + deferral + unresolved", () => {
      const session = sess("strength", [
        it_("c", "seated-cable-row"), // gone for the day, no edges -> unresolved
        it_("a", "leg-press"), // until far in the future -> substituted
        it_("b", "lat-pulldown"), // now mark -> deferred behind c, a and d
        it_("d", "barbell-bench-press"),
      ]);
      const marks = [
        dayMark("i-seated-cable-row-machine"),
        untilMark("i-leg-press-machine", plus(4 * 3600)),
        nowMark("i-lat-pulldown-machine"),
      ];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["c", "a", "d", "b"]);
      const byItem = Object.fromEntries(result.changes.map((c) => [c.itemId, c.action]));
      expect(byItem).toEqual({ c: "unresolved", a: "substituted", b: "deferred" });
      expectIdempotent(result, fullInventory(), marks);
    });
  });

  describe("items that are already deferred", () => {
    it("still blocked with nothing left to wait behind -> substituted, deferred flag dropped", () => {
      const session = sess("strength", [
        it_("b", "lat-pulldown", { done: true }),
        it_("c", "seated-cable-row", { done: true }),
        it_("a", "leg-press", { deferred: true }),
      ]);
      const marks = [nowMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", from: "leg-press", to: "barbell-back-squat" }]);
      const a = result.session.items[2];
      expect(a.exerciseId).toBe("barbell-back-squat");
      expect(a.substitutedFrom).toBe("leg-press");
      expect(a.deferred).toBeUndefined();
      expect("deferred" in a && a.deferred !== undefined).toBe(false);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("boundary: kept (no change) when start at current position === clear time; substituted when 1 s short", () => {
      const items = () => [it_("c", "seated-cable-row"), it_("d", "barbell-bench-press"), it_("a", "leg-press", { deferred: true })];
      const exact = [untilMark("i-leg-press-machine", plus(2 * D))];
      const kept = run(sess("strength", items()), fullInventory(), exact);
      expect(kept.result.session).toEqual(sess("strength", items()));
      expect(kept.result.changes).toEqual([]);
      expect(kept.planner.getAlternatives).not.toHaveBeenCalled();

      const short = [untilMark("i-leg-press-machine", plus(2 * D + 1))];
      const sub = run(sess("strength", items()), fullInventory(), short);
      expect(sub.result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
      expect(ids(sub.result.session)).toEqual(["c", "d", "a"]);
      expect(sub.result.session.items[2].deferred).toBeUndefined();
    });

    it("is never moved again, even when it sits mid-session and work behind it would make the wait longer", () => {
      // 'a' is already deferred and sits second. Only 'c' (D seconds) is ahead of it; the mark needs 2*D.
      // Moving it to the end again would satisfy the wait, but the spec forbids a second move -> substitute.
      const session = sess("strength", [
        it_("c", "seated-cable-row"),
        it_("a", "leg-press", { deferred: true }),
        it_("d", "barbell-bench-press"),
        it_("r", "romanian-deadlift"),
      ]);
      const marks = [untilMark("i-leg-press-machine", plus(2 * D))];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["c", "a", "d", "r"]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
    });

    it("mid-session and far enough along: stays put; a newly deferred item lands after everything", () => {
      const session = sess("strength", [
        it_("c", "seated-cable-row"),
        it_("a", "leg-press", { deferred: true }),
        it_("b", "lat-pulldown"),
        it_("d", "barbell-bench-press"),
        it_("r", "romanian-deadlift"),
      ]);
      const marks = [untilMark("i-leg-press-machine", plus(D)), nowMark("i-lat-pulldown-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["c", "a", "d", "r", "b"]);
      expect(result.session.items[1]).toEqual(session.items[1]);
      expect(result.changes).toMatchObject([{ itemId: "b", action: "deferred" }]);
      expect(result.changes).toHaveLength(1);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("its estimated start is taken in the RESULTING order (an item moved from ahead of it no longer counts)", () => {
      // b (new) is deferred to the tail, so nothing undone is ahead of the already-deferred a any more.
      const session = sess("strength", [
        it_("b", "lat-pulldown"),
        it_("a", "leg-press", { deferred: true }),
        it_("c", "seated-cable-row"),
        it_("d", "barbell-bench-press"),
      ]);
      const marks = [untilMark("i-lat-pulldown-machine", plus(300)), untilMark("i-leg-press-machine", plus(D))];
      const { result } = run(session, fullInventory(), marks);
      const byItem = Object.fromEntries(result.changes.map((c) => [c.itemId, c.action]));
      // Either b waits and a is substituted, or b is substituted and a keeps waiting; never a waiting with start < clear.
      // (checkInvariants enforces the start >= clear rule for whatever stays deferred.)
      expect(Object.keys(byItem).length).toBeGreaterThanOrEqual(1);
      expect(ids(result.session).indexOf("a")).toBeLessThan(ids(result.session).indexOf("c"));
      expectIdempotent(result, fullInventory(), marks);
    });

    it("already deferred and now blocked for the day -> substituted", () => {
      const session = sess("strength", [it_("c", "seated-cable-row"), it_("d", "barbell-bench-press"), it_("a", "leg-press", { deferred: true })]);
      const { result } = run(session, fullInventory(), [dayMark("i-leg-press-machine")]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
      expect(result.session.items[2].deferred).toBeUndefined();
    });

    it("already deferred, no longer blocked: stays where it is, no change", () => {
      const session = sess("strength", [it_("c", "seated-cable-row"), it_("a", "leg-press", { deferred: true }), it_("d", "barbell-bench-press")]);
      const { result } = run(session, fullInventory(), []);
      expect(ids(result.session)).toEqual(["c", "a", "d"]);
      expect(result.changes).toEqual([]);
    });
  });

  describe("substitution details", () => {
    it("keeps id, sets, repRange, restSec, rir and sets substitutedFrom / substitutionSource", () => {
      const original = it_("a", "leg-press", { sets: 5, repRange: { min: 3, max: 5 }, restSec: 180, rir: 1 });
      const session = sess("strength", [original, it_("b", "lat-pulldown")]);
      const { result } = run(session, fullInventory(), [dayMark("i-leg-press-machine")]);
      expect(result.session.items[0]).toEqual({
        id: "a",
        exerciseId: "barbell-back-squat",
        sets: 5,
        repRange: { min: 3, max: 5 },
        restSec: 180,
        rir: 1,
        substitutedFrom: "leg-press",
        substitutionSource: "auto",
      });
      expect(result.changes).toEqual([
        { itemId: "a", action: "substituted", from: "leg-press", to: "barbell-back-squat", reason: expect.any(String) },
      ]);
    });

    it("skips alternatives that need equipment that is not free right now", () => {
      // leg-press -> barbell-back-squat needs the squat rack (taken for the day too) -> goblet squat
      const marks = [dayMark("i-leg-press-machine"), dayMark("i-squat-rack")];
      const session = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown")]);
      const { result } = run(session, fullInventory(), marks);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "goblet-squat" }]);
    });

    it("an alternative that is already in the session is not chosen", () => {
      const session = sess("strength", [it_("a", "leg-press"), it_("s", "barbell-back-squat"), it_("b", "lat-pulldown")]);
      const { result, planner } = run(session, fullInventory(), [dayMark("i-leg-press-machine")]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "goblet-squat" }]);
      expect(exIds(result.session)).toEqual(["goblet-squat", "barbell-back-squat", "lat-pulldown"]);
      expect(planner.getAlternatives.mock.calls[0][1].exclude).toEqual(
        expect.arrayContaining(["leg-press", "barbell-back-squat", "lat-pulldown"]),
      );
    });

    it("an alternative that only appears as a DONE item or as another item's substitutedFrom is excluded too", () => {
      const session = sess("strength", [
        it_("s", "barbell-back-squat", { done: true }),
        it_("g", "push-up", { substitutedFrom: "goblet-squat", substitutionSource: "manual" }),
        it_("a", "leg-press"),
      ]);
      const { result, planner } = run(session, fullInventory(), [dayMark("i-leg-press-machine")]);
      expect(planner.getAlternatives.mock.calls[0][1].exclude).toEqual(
        expect.arrayContaining(["barbell-back-squat", "push-up", "goblet-squat", "leg-press"]),
      );
      // both edges of leg-press are excluded -> unresolved, left in place
      expect(result.changes).toMatchObject([{ itemId: "a", action: "unresolved", from: "leg-press" }]);
      expect(result.session).toEqual(session);
    });

    it("two blocked squat-pattern items never receive the same alternative", () => {
      // squat -> [leg-press (in session), goblet]; leg-press -> [squat (in session), goblet]. Only one can have goblet.
      const session = sess("strength", [it_("s", "barbell-back-squat"), it_("a", "leg-press"), it_("b", "lat-pulldown")]);
      const marks = [dayMark("i-squat-rack"), dayMark("i-leg-press-machine")];
      const { result, planner } = run(session, fullInventory(), marks);
      const byItem = Object.fromEntries(result.changes.map((c) => [c.itemId, c]));
      expect(byItem.s).toMatchObject({ action: "substituted", to: "goblet-squat" });
      expect(byItem.a).toMatchObject({ action: "unresolved", from: "leg-press" });
      expect(byItem.a.to).toBeUndefined();
      expect(exIds(result.session)).toEqual(["goblet-squat", "leg-press", "lat-pulldown"]);
      expect(result.session.items[1]).toEqual(session.items[1]);
      // the second lookup must exclude the alternative chosen earlier in this run
      expect(planner.getAlternatives).toHaveBeenCalledTimes(2);
      expect(planner.getAlternatives.mock.calls[1][0]).toBe("leg-press");
      expect(planner.getAlternatives.mock.calls[1][1].exclude).toContain("goblet-squat");
      expectIdempotent(result, fullInventory(), marks);
    });

    it("two blocked items with the same exercise never receive the same alternative", () => {
      const session = sess("circuit", [it_("a1", "leg-press"), it_("a2", "leg-press"), it_("p", "push-up")]);
      const marks = [dayMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      const tos = result.changes.filter((c) => c.action === "substituted").map((c) => c.to);
      expect(new Set(tos).size).toBe(tos.length);
      expect(result.changes).toHaveLength(2);
      // circuit: goblet (circuit-friendly) for the first; the second has no circuit-friendly edge left,
      // so it retries without circuitOnly and takes the barbell back squat.
      expect(exIds(result.session)).toEqual(["goblet-squat", "barbell-back-squat", "push-up"]);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("second substitution keeps the first original in substitutedFrom and looks alternatives up for it", () => {
      // Planned: barbell back squat. Earlier replan swapped it for leg press. Now the leg press is taken as well.
      const session = sess("strength", [
        it_("a", "leg-press", { substitutedFrom: "barbell-back-squat", substitutionSource: "auto" }),
        it_("b", "lat-pulldown"),
      ]);
      const marks = [dayMark("i-squat-rack"), dayMark("i-leg-press-machine")];
      const { result, planner } = run(session, fullInventory(), marks);
      expect(planner.getAlternatives).toHaveBeenCalledTimes(1);
      const [calledFor, opts] = planner.getAlternatives.mock.calls[0];
      expect(calledFor).toBe("barbell-back-squat");
      expect(opts.exclude).toEqual(expect.arrayContaining(["barbell-back-squat", "leg-press", "lat-pulldown"]));
      expect(result.session.items[0]).toEqual({
        ...session.items[0],
        exerciseId: "goblet-squat",
        substitutedFrom: "barbell-back-squat",
        substitutionSource: "auto",
      });
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "goblet-squat" }]);
      expectIdempotent(result, fullInventory(), marks);
    });

    it("a manual substitute that becomes blocked is re-substituted as auto, original preserved", () => {
      const session = sess("hiit", [
        it_("a", "dumbbell-bench-press", { substitutedFrom: "barbell-bench-press", substitutionSource: "manual" }),
      ]);
      const { result, planner } = run(session, fullInventory(), [dayMark("i-dumbbells")]);
      expect(planner.getAlternatives.mock.calls[0][0]).toBe("barbell-bench-press");
      expect(result.session.items[0]).toMatchObject({
        exerciseId: "push-up",
        substitutedFrom: "barbell-bench-press",
        substitutionSource: "auto",
      });
    });

    it("planner is asked with availability's own set at `at` and all session exercise ids", () => {
      const inventory = fullInventory([inv("dumbbells", { quantity: 2 }), inv("pull-up-bar", { removed: true })]);
      const marks = [dayMark("i-leg-press-machine"), nowMark("i-dumbbells", 1), untilMark("i-kettlebells", AT)];
      const session = sess("strength", [it_("a", "leg-press"), it_("b", "lat-pulldown"), it_("u", "mystery-move")]);
      const { planner } = run(session, inventory, marks);
      const opts = planner.getAlternatives.mock.calls[0][1];
      const expected = new Set(ALL_TYPES.filter((t) => t !== "leg-press-machine" && t !== "pull-up-bar"));
      expect(opts.availableTypeIds).toEqual(expected);
      expect(opts.availableTypeIds).toEqual(availableTypeIds(inventory, marks, AT));
      expect([...(opts.exclude ?? [])].sort()).toEqual(["lat-pulldown", "leg-press", "mystery-move"]);
      expect(opts.circuitOnly === true).toBe(false);
    });
  });

  describe("circuit / hiit", () => {
    it.each(["circuit", "hiit"] as const)("%s asks for circuit-friendly alternatives first", (style) => {
      const session = sess(style, [it_("a", "leg-press"), it_("p", "push-up")]);
      const { result, planner } = run(session, fullInventory(), [nowMark("i-leg-press-machine")]);
      expect(planner.getAlternatives).toHaveBeenCalledTimes(1);
      expect(planner.getAlternatives.mock.calls[0][1].circuitOnly).toBe(true);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted", to: "goblet-squat" }]);
      expect(ids(result.session)).toEqual(["a", "p"]);
    });

    it.each(["circuit", "hiit"] as const)("%s retries without circuitOnly when nothing circuit-friendly fits", (style) => {
      // no dumbbells / kettlebells in the gym -> goblet squat impossible; leg press is not circuit-friendly
      const inventory = fullInventory([], ["dumbbells", "kettlebells"]);
      const marks = [nowMark("i-squat-rack")];
      const session = sess(style, [it_("s", "barbell-back-squat"), it_("p", "push-up")]);
      const { result, planner } = run(session, inventory, marks);
      expect(planner.getAlternatives).toHaveBeenCalledTimes(2);
      const [first, second] = planner.getAlternatives.mock.calls;
      expect(first[0]).toBe("barbell-back-squat");
      expect(first[1].circuitOnly).toBe(true);
      expect(second[0]).toBe("barbell-back-squat");
      expect(second[1].circuitOnly === true).toBe(false);
      expect(second[1].availableTypeIds).toEqual(first[1].availableTypeIds);
      expect([...(second[1].exclude ?? [])].sort()).toEqual([...(first[1].exclude ?? [])].sort());
      expect(result.changes).toMatchObject([{ itemId: "s", action: "substituted", from: "barbell-back-squat", to: "leg-press" }]);
      expectIdempotent(result, inventory, marks);
    });

    it("never defers, even with plenty of work behind which to wait", () => {
      const session = sess("circuit", [
        it_("a", "leg-press"),
        it_("p1", "push-up", { sets: 10 }),
        it_("b", "lat-pulldown", { sets: 10 }),
      ]);
      const { result } = run(session, fullInventory(), [untilMark("i-leg-press-machine", plus(30))]);
      expect(result.changes).toMatchObject([{ itemId: "a", action: "substituted" }]);
      expect(result.session.items.some((i) => i.deferred)).toBe(false);
      expect(ids(result.session)).toEqual(["a", "p1", "b"]);
    });

    it("unresolved when neither the circuit-only nor the unrestricted lookup finds anything", () => {
      const session = sess("hiit", [it_("c", "seated-cable-row"), it_("p", "push-up")]);
      const { result, planner } = run(session, fullInventory(), [nowMark("i-seated-cable-row-machine")]);
      expect(result.session).toEqual(session);
      expect(result.changes).toMatchObject([{ itemId: "c", action: "unresolved", from: "seated-cable-row" }]);
      expect(planner.getAlternatives).toHaveBeenCalledTimes(2);
    });
  });

  describe("unresolved", () => {
    it.each(["strength", "hypertrophy", "circuit", "hiit"] as const)(
      "%s: no alternative -> left in place unchanged and reported, never dropped",
      (style) => {
        const session = sess(style, [it_("b", "lat-pulldown"), it_("c", "seated-cable-row"), it_("d", "barbell-bench-press")]);
        const marks = [dayMark("i-seated-cable-row-machine")];
        const { result } = run(session, fullInventory(), marks);
        expect(result.session).toEqual(session);
        expect(result.changes).toHaveLength(1);
        expect(result.changes[0]).toMatchObject({ itemId: "c", action: "unresolved", from: "seated-cable-row" });
        expect(result.changes[0].to).toBeUndefined();
        expect(result.changes[0].reason.length).toBeGreaterThan(0);
        expectIdempotent(result, fullInventory(), marks);
      },
    );

    it("the only alternative needs equipment that is itself unavailable -> unresolved", () => {
      const inventory = fullInventory([inv("pull-up-bar", { removed: true })]);
      const session = sess("strength", [it_("b", "lat-pulldown"), it_("c", "seated-cable-row")]);
      const { result } = run(session, inventory, [dayMark("i-lat-pulldown-machine")]);
      expect(result.session).toEqual(session);
      expect(result.changes).toMatchObject([{ itemId: "b", action: "unresolved" }]);
    });

    it("regression (found by this suite): two waitable items both wait, soonest-clearing first, and a second replan changes nothing", () => {
      // [c, a, d], D seconds each. a (leg press) clears at +300 s, c (cable row, no alternatives) at D+120 s.
      // The tail is ordered by clear time: a starts at D (>= 300 s), c at 2D (>= D+120). Result [d, a*, c*].
      // An earlier version left c "unresolved" on run 1 and deferred it on run 2.
      const session = sess("strength", [it_("c", "seated-cable-row"), it_("a", "leg-press"), it_("d", "barbell-bench-press")]);
      const marks = [untilMark("i-seated-cable-row-machine", plus(D + 120)), untilMark("i-leg-press-machine", plus(300))];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["d", "a", "c"]);
      expect(Object.fromEntries(result.changes.map((ch) => [ch.itemId, ch.action]))).toEqual({ c: "deferred", a: "deferred" });
      expectIdempotent(result, fullInventory(), marks);
    });

    it("waitable but cannot be deferred far enough and no alternative -> unresolved in place, not deferred", () => {
      const session = sess("strength", [it_("c", "seated-cable-row"), it_("b", "lat-pulldown")]);
      const marks = [nowMark("i-seated-cable-row-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(result.session).toEqual(session);
      expect(result.changes).toMatchObject([{ itemId: "c", action: "unresolved" }]);
      expectIdempotent(result, fullInventory(), marks);
    });
  });

  describe("done items", () => {
    it("a done item is never changed, even when its equipment is removed / marked", () => {
      for (const style of ["strength", "circuit"] as const) {
        const session = sess(style, [
          it_("a", "leg-press", { done: true }),
          it_("b", "lat-pulldown", { done: true }),
          it_("c", "seated-cable-row"),
          it_("d", "barbell-bench-press"),
        ]);
        const inventory = fullInventory([inv("leg-press-machine", { removed: true })]);
        const { result, planner } = run(session, inventory, [nowMark("i-lat-pulldown-machine")]);
        expect(result.session).toEqual(session);
        expect(result.changes).toEqual([]);
        expect(planner.getAlternatives).not.toHaveBeenCalled();
      }
    });

    it("a fully done session is returned as is", () => {
      const session = sess("strength", baseItems().map((i) => ({ ...i, done: true })));
      const marks = ALL_TYPES.map((t) => dayMark(`i-${t}`));
      expect(run(session, fullInventory(), marks).result).toEqual({ session, changes: [] });
    });

    it("done items keep their position when other items are deferred around them", () => {
      const session = sess("strength", [
        it_("x", "romanian-deadlift", { done: true }),
        it_("a", "leg-press"),
        it_("b", "lat-pulldown"),
        it_("c", "seated-cable-row"),
        it_("d", "barbell-bench-press"),
      ]);
      const marks = [nowMark("i-leg-press-machine")];
      const { result } = run(session, fullInventory(), marks);
      expect(ids(result.session)).toEqual(["x", "b", "c", "d", "a"]);
      expect(result.session.items[0]).toEqual(session.items[0]);
      expectIdempotent(result, fullInventory(), marks);
    });
  });

  describe("purity", () => {
    it("never mutates frozen inputs (session, items, repRange, inventory, marks, at) and returns fresh containers", () => {
      const session = sess("strength", [
        it_("c", "seated-cable-row"),
        it_("a", "leg-press"),
        it_("b", "lat-pulldown"),
        it_("d", "barbell-bench-press"),
        it_("s", "barbell-back-squat", { deferred: true }),
        it_("x", "romanian-deadlift", { done: true }),
      ]);
      const inventory = fullInventory([inv("dumbbells", { quantity: 2 })]);
      const marks = [
        dayMark("i-seated-cable-row-machine"),
        dayMark("i-leg-press-machine"),
        nowMark("i-lat-pulldown-machine"),
        untilMark("i-squat-rack", plus(120)),
        nowMark("i-dumbbells", 1),
      ];
      // run() deep-freezes and compares against a structuredClone snapshot; a write to a frozen object throws in ESM.
      const { result } = run(session, inventory, marks);
      expect(result.session).not.toBe(session);
      expect(result.session.items).not.toBe(session.items);
      expect(result.changes.length).toBeGreaterThan(0);
      // the result must be freely mutable without touching the input (items are frozen, so sharing is at least safe)
      expect(Object.isFrozen(result.session)).toBe(false);
      expect(Object.isFrozen(result.session.items)).toBe(false);
      expectIdempotent(result, inventory, marks);
    });

    it("same input -> deep-equal output (also across separately built but equal inputs)", () => {
      const build = () => ({
        session: sess("hypertrophy", baseItems()),
        inventory: fullInventory(),
        marks: [
          mark("i-leg-press-machine", "day", NEXT_MIDNIGHT, { id: "m-x" }),
          mark("i-lat-pulldown-machine", "now", plus(NOW_LEFT_SEC), { id: "m-y" }),
        ],
      });
      const one = build();
      const two = build();
      const r1 = replanSession({ ...one, at: AT, planner: makePlanner() });
      const r2 = replanSession({ ...two, at: new Date(AT.getTime()), planner: makePlanner() });
      expect(r2).toEqual(r1);
      // order of marks / inventory rows must not change the outcome
      const r3 = replanSession({
        session: two.session,
        inventory: [...two.inventory].reverse(),
        marks: [...two.marks].reverse(),
        at: AT,
        planner: makePlanner(),
      });
      expect(r3).toEqual(r1);
    });
  });

  describe("change reasons", () => {
    it("every change carries a non-empty availability reason without broken interpolation", () => {
      const scenarios: [SessionStyle, AvailabilityMark[], EquipmentItem[]][] = [
        ["strength", [nowMark("i-leg-press-machine")], fullInventory()],
        ["strength", [untilMark("i-leg-press-machine", plus(86400))], fullInventory()],
        ["strength", [dayMark("i-leg-press-machine"), dayMark("i-seated-cable-row-machine")], fullInventory()],
        ["circuit", [nowMark("i-leg-press-machine"), nowMark("i-seated-cable-row-machine")], fullInventory()],
        ["hiit", [], fullInventory([inv("leg-press-machine", { removed: true }), inv("seated-cable-row-machine", { removed: true })])],
      ];
      for (const [style, marks, inventory] of scenarios) {
        const { result } = run(sess(style, baseItems()), inventory, marks);
        expect(result.changes.length).toBeGreaterThan(0);
        for (const c of result.changes) {
          expect(c.reason.trim()).not.toBe("");
          expect(c.reason).not.toMatch(/NaN|undefined|Invalid|\[object/);
          // availability only: no training / programming advice vocabulary
          expect(c.reason).not.toMatch(/hypertroph|volume|muscle|progress|overload|study|research|evidence/i);
        }
      }
    });
  });
});
