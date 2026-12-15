/**
 * Invariants of replanSession checked over a grid of scenarios (every mark kind x style x
 * marked machine x clock offset): no input mutation, determinism, idempotence on its own
 * output, nothing dropped or duplicated, done items untouched, sets/reps/rest preserved.
 */
import { describe, expect, it } from "vitest";
import type { PlannerApi } from "@/shared/contracts";
import { FIXTURE_EXERCISES } from "@/shared/fixtures";
import type { AvailabilityMark, EquipmentItem, MarkKind, SessionStyle, WorkoutSession } from "@/shared/types";
import { availableTypeIds, estimateItemSeconds, exerciseBlock, replanSession } from "./core";

const T0 = new Date(2026, 11, 15, 18, 0, 0);
const plusMin = (d: Date, m: number) => new Date(d.getTime() + m * 60_000);

function deepFreeze<T>(o: T): T {
  if (o && typeof o === "object" && !(o instanceof Date) && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o as object)) deepFreeze(v);
  }
  return o;
}

const TYPES = [
  "barbell", "weight-plates", "squat-rack", "leg-press-machine", "dumbbells", "kettlebells",
  "bench-press-station", "flat-bench", "lat-pulldown-machine", "pull-up-bar", "seated-cable-row-machine",
];
const inventory = (removedType?: string): EquipmentItem[] =>
  TYPES.map((typeId) => ({
    id: `item-${typeId}`, gymId: "g", typeId, quantity: typeId === "leg-press-machine" ? 2 : 1,
    removed: typeId === removedType, source: "manual" as const, addedAt: T0.toISOString(),
  }));

const EDGES: Record<string, string[]> = {
  "barbell-back-squat": ["leg-press", "goblet-squat"],
  "leg-press": ["barbell-back-squat", "goblet-squat"],
  "lat-pulldown": ["pull-up"],
  "barbell-bench-press": ["dumbbell-bench-press", "push-up"],
  "seated-cable-row": [],
  "romanian-deadlift": [],
};
const byId = new Map(FIXTURE_EXERCISES.map((e) => [e.id, e]));
const doable = (id: string, types: Set<string>) => {
  const ex = byId.get(id);
  if (!ex) return false;
  return ex.equipmentOptions.length === 0 || ex.equipmentOptions.some((o) => o.every((t) => types.has(t)));
};
const planner: Pick<PlannerApi, "getExercise" | "getAlternatives"> = {
  getExercise: (id) => byId.get(id),
  getAlternatives: (id, opts) =>
    (EDGES[id] ?? [])
      .filter((to) => doable(to, opts.availableTypeIds))
      .filter((to) => !(opts.exclude ?? []).includes(to))
      .filter((to) => !opts.circuitOnly || byId.get(to)!.circuitFriendly)
      .map((to, i) => ({ from: id, to, quality: "good" as const, score: 1 - i / 10, rationale: "mock", citationIds: ["mock"] })),
};

const session = (style: SessionStyle, doneFirst: boolean): WorkoutSession => ({
  id: "s", gymId: "g", dayKey: "2026-12-15", name: "Test", style,
  items: ["barbell-back-squat", "barbell-bench-press", "lat-pulldown", "seated-cable-row", "romanian-deadlift", "leg-press"].map(
    (exerciseId, i) => ({
      id: `i${i}`, exerciseId, sets: 3, repRange: { min: 6, max: 10 }, restSec: 120, rir: 2,
      ...(doneFirst && i === 0 ? { done: true } : {}),
    }),
  ),
});

const markFor = (typeId: string, kind: MarkKind, minutes: number, n: number): AvailabilityMark => ({
  id: `m${n}`, gymId: "g", equipmentItemId: `item-${typeId}`, kind, units: 2,
  createdAt: T0.toISOString(),
  expiresAt: (kind === "day" ? new Date(2026, 11, 16, 0, 0, 0) : plusMin(T0, minutes)).toISOString(),
});

const scenarios: { name: string; s: WorkoutSession; inv: EquipmentItem[]; marks: AvailabilityMark[]; at: Date }[] = [];
for (const style of ["strength", "hypertrophy", "circuit", "hiit"] as const)
  for (const doneFirst of [false, true])
    for (const targets of [["squat-rack"], ["lat-pulldown-machine"], ["seated-cable-row-machine"], ["leg-press-machine"], ["squat-rack", "lat-pulldown-machine"], ["barbell"], ["squat-rack", "seated-cable-row-machine", "leg-press-machine"]])
      for (const kind of ["now", "until", "day", "removed"] as const)
        for (const minutes of [5, 15, 40, 200])
          for (const atOffset of [0, 10]) {
            const removed = kind === "removed";
            scenarios.push({
              name: `${style} done=${doneFirst} ${targets.join("+")} ${kind} ${minutes}m at+${atOffset}`,
              s: session(style, doneFirst),
              inv: inventory(removed ? targets[0] : undefined),
              marks: removed ? [] : targets.map((t, n) => markFor(t, kind, minutes + n * 7, n)),
              at: plusMin(T0, atOffset),
            });
          }

describe("replanSession invariants", () => {
  it(`holds over ${scenarios.length} scenarios`, () => {
    let deferred = 0, substituted = 0, unresolved = 0;
    for (const sc of scenarios) {
      const args = deepFreeze({ session: sc.s, inventory: sc.inv, marks: sc.marks, at: sc.at, planner });
      const before = JSON.stringify([sc.s, sc.inv, sc.marks]);
      const r1 = replanSession(args);
      const r1again = replanSession(args);
      expect(JSON.stringify([sc.s, sc.inv, sc.marks]), sc.name).toBe(before);
      expect(r1again, sc.name).toEqual(r1);

      // nothing dropped or duplicated; ids, sets, reps, rest, rir preserved
      expect(r1.session.items.map((i) => i.id).sort(), sc.name).toEqual(sc.s.items.map((i) => i.id).sort());
      for (const orig of sc.s.items) {
        const out = r1.session.items.find((i) => i.id === orig.id)!;
        expect([out.sets, out.repRange, out.restSec, out.rir], sc.name).toEqual([orig.sets, orig.repRange, orig.restSec, orig.rir]);
        if (orig.done) expect(out, sc.name).toEqual(orig);
      }
      expect(new Set(r1.session.items.map((i) => i.exerciseId)).size, sc.name).toBe(sc.s.items.length);

      const avail = availableTypeIds(sc.inv, sc.marks, sc.at);
      const fast = sc.s.style === "circuit" || sc.s.style === "hiit";
      let elapsed = 0;
      for (const out of r1.session.items) {
        if (out.done) continue;
        const change = r1.changes.find((c) => c.itemId === out.id);
        const block = exerciseBlock(byId.get(out.exerciseId)!, sc.inv, sc.marks, sc.at);
        if (!change) expect(block.blocked, `${sc.name} ${out.id} silently left blocked`).toBe(false);
        else if (change.action === "substituted") {
          substituted++;
          expect(doable(out.exerciseId, avail), sc.name).toBe(true);
          expect(out.substitutionSource).toBe("auto");
          expect(out.substitutedFrom).toBe(change.from);
          expect(out.deferred).toBeUndefined();
        } else if (change.action === "deferred") {
          deferred++;
          expect(fast, `${sc.name}: circuit/hiit must never defer`).toBe(false);
          expect(out.deferred).toBe(true);
          expect(block.blocked && block.waitable, sc.name).toBe(true);
          if (block.blocked)
            expect(sc.at.getTime() + elapsed * 1000, `${sc.name}: deferred item would start before the machine clears`).toBeGreaterThanOrEqual(block.clearsAt!.getTime());
        } else {
          unresolved++;
          expect(out, sc.name).toEqual(sc.s.items.find((i) => i.id === out.id));
        }
        expect(change?.reason ?? "x", sc.name).not.toBe("");
        elapsed += estimateItemSeconds(out);
      }

      // idempotent on its own output
      const r2 = replanSession({ ...args, session: r1.session });
      expect(r2.session, `${sc.name}: second run changed the session`).toEqual(r1.session);
      expect(r2.changes.filter((c) => c.action !== "unresolved"), sc.name).toEqual([]);

      // once everything clears, the ORIGINAL session comes back untouched
      const r3 = replanSession({ ...args, inventory: inventory(), marks: [] });
      expect(r3, sc.name).toEqual({ session: sc.s, changes: [] });
    }
    // the grid must actually exercise every outcome
    expect(deferred).toBeGreaterThan(0);
    expect(substituted).toBeGreaterThan(0);
    expect(unresolved).toBeGreaterThan(0);
    console.log({ scenarios: scenarios.length, deferred, substituted, unresolved });
  });

  it("goes back to the planned exercise when its stand-in gets blocked and the original is free again", () => {
    const s = session("circuit", false);
    const inv = inventory();
    const rackTaken = [markFor("squat-rack", "now", 15, 0)];
    const r1 = replanSession({ session: s, inventory: inv, marks: rackTaken, at: T0, planner });
    const sub = r1.session.items.find((i) => i.id === "i0")!;
    expect(sub).toMatchObject({ exerciseId: "goblet-squat", substitutedFrom: "barbell-back-squat", substitutionSource: "auto" });
    // rack is free again, but the dumbbells and kettlebells the stand-in needs are now taken
    const later = [markFor("dumbbells", "now", 15, 1), markFor("kettlebells", "now", 15, 2)];
    const r2 = replanSession({ session: r1.session, inventory: inv, marks: later, at: T0, planner });
    expect(r2.session.items.find((i) => i.id === "i0")).toEqual(s.items[0]);
    expect(r2.changes).toEqual([expect.objectContaining({ itemId: "i0", action: "substituted", from: "goblet-squat", to: "barbell-back-squat" })]);
  });

  it("two deferred items keep their order and stay put on a second run", () => {
    const s = session("hypertrophy", false);
    const marks = [markFor("squat-rack", "now", 15, 0), markFor("lat-pulldown-machine", "until", 20, 1)];
    const r1 = replanSession({ session: s, inventory: inventory(), marks, at: T0, planner });
    expect(r1.session.items.map((i) => i.id)).toEqual(["i1", "i3", "i4", "i5", "i0", "i2"]);
    expect(r1.changes.map((c) => c.action)).toEqual(["deferred", "deferred"]);
    const r2 = replanSession({ session: r1.session, inventory: inventory(), marks, at: T0, planner });
    expect(r2).toEqual({ session: r1.session, changes: [] });
  });
});
