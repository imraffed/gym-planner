/** Items that are physically part of another item (`parentItemId`) follow their parent's availability. */
import { describe, expect, it } from "vitest";
import type { PlannerApi } from "@/shared/contracts";
import { FIXTURE_EXERCISES } from "@/shared/fixtures";
import type { AvailabilityMark, EquipmentItem, MarkKind, WorkoutSession } from "@/shared/types";
import { availableTypeIds, replanSession, resolveDetail, resolveStatus } from "./core";
import { buildControlItems, buildStatusRows, parentBlockText } from "./control-state";

const T0 = new Date(2026, 11, 15, 18, 0, 0);
const plusMin = (m: number) => new Date(T0.getTime() + m * 60_000);
const MIDNIGHT = new Date(2026, 11, 16, 0, 0, 0);

const item = (id: string, typeId: string, extra: Partial<EquipmentItem> = {}): EquipmentItem => ({
  id, gymId: "g", typeId, quantity: 1, removed: false, source: "manual", addedAt: T0.toISOString(), ...extra,
});
let n = 0;
const mark = (equipmentItemId: string, kind: MarkKind, minutes = 15, units = 1): AvailabilityMark => ({
  id: `m${n++}`, gymId: "g", equipmentItemId, kind, units, createdAt: T0.toISOString(),
  expiresAt: (kind === "day" ? MIDNIGHT : plusMin(minutes)).toISOString(),
});

const rack = item("rack", "squat-rack");
const bar = item("bar", "pull-up-bar", { parentItemId: "rack" });
const inv = [rack, bar];

describe("parent items", () => {
  it.each([
    ["now", "busy_now", plusMin(15)],
    ["until", "busy_until", plusMin(40)],
    ["day", "busy_day", MIDNIGHT],
  ] as const)("parent taken (%s) -> child gets %s with the parent's clear time", (kind, status, clears) => {
    const marks = [mark("rack", kind, kind === "until" ? 40 : 15)];
    expect(resolveStatus(inv, marks, T0).get("bar")).toBe(status);
    const d = resolveDetail(inv, marks, T0).get("bar")!;
    expect(d).toMatchObject({ status, freeUnits: 0, blockedByParentId: "rack", activeMarks: [] });
    expect(d.clearsAt).toEqual(clears);
    expect(availableTypeIds(inv, marks, T0)).toEqual(new Set());
  });

  it("parent removed -> child removed; child comes back when the parent does", () => {
    const removed = [{ ...rack, removed: true }, bar];
    expect(resolveStatus(removed, [], T0).get("bar")).toBe("removed");
    expect(resolveDetail(removed, [], T0).get("bar")!.blockedByParentId).toBe("rack");
    expect(availableTypeIds(removed, [], T0)).toEqual(new Set());
    expect(resolveStatus(inv, [], T0).get("bar")).toBe("available");
  });

  it("parent free or its mark expired -> child is judged on its own", () => {
    expect(resolveDetail(inv, [], T0).get("bar")).toMatchObject({ status: "available", freeUnits: 1 });
    expect(resolveDetail(inv, [], T0).get("bar")!.blockedByParentId).toBeUndefined();
    expect(resolveStatus(inv, [mark("rack", "now", 15)], plusMin(15)).get("bar")).toBe("available");
    const own = resolveDetail(inv, [mark("bar", "now", 10)], T0).get("bar")!;
    expect(own.status).toBe("busy_now");
    expect(own.blockedByParentId).toBeUndefined();
  });

  it("a mark on the child never affects the parent", () => {
    expect(resolveStatus(inv, [mark("bar", "day")], T0).get("rack")).toBe("available");
  });

  it("parent with quantity > 1 only blocks the child when every unit is taken", () => {
    const racks = [{ ...rack, quantity: 2 }, bar];
    expect(resolveStatus(racks, [mark("rack", "now", 15, 1)], T0).get("bar")).toBe("available");
    expect(resolveStatus(racks, [mark("rack", "now", 15, 2)], T0).get("bar")).toBe("busy_now");
    // stacked: the child clears when the parent's first unit frees up
    const stacked = [mark("rack", "until", 30, 1), mark("rack", "now", 10, 1)];
    const d = resolveDetail(racks, stacked, T0).get("bar")!;
    expect(d.status).toBe("busy_now");
    expect(d.clearsAt).toEqual(plusMin(10));
  });

  it("child's own marks still apply and the more restrictive wins", () => {
    const d = (marks: AvailabilityMark[], inventory = inv) => resolveDetail(inventory, marks, T0).get("bar")!;
    // child longer than parent -> own wins
    expect(d([mark("rack", "now", 10), mark("bar", "until", 30)])).toMatchObject({ status: "busy_until", clearsAt: plusMin(30) });
    expect(d([mark("rack", "now", 10), mark("bar", "until", 30)]).blockedByParentId).toBeUndefined();
    // parent longer than child -> parent wins
    expect(d([mark("rack", "until", 45), mark("bar", "now", 10)])).toMatchObject({ status: "busy_until", clearsAt: plusMin(45), blockedByParentId: "rack" });
    // day beats now/until either way round
    expect(d([mark("rack", "day"), mark("bar", "now", 10)])).toMatchObject({ status: "busy_day", blockedByParentId: "rack" });
    expect(d([mark("rack", "now", 10), mark("bar", "day")]).status).toBe("busy_day");
    // removed beats everything
    expect(d([mark("bar", "day")], [{ ...rack, removed: true }, bar]).status).toBe("removed");
    expect(d([mark("rack", "day")], [rack, { ...bar, removed: true }])).toMatchObject({ status: "removed" });
    expect(d([mark("rack", "day")], [rack, { ...bar, removed: true }]).blockedByParentId).toBeUndefined();
    // child with quantity 2, one unit marked: parent busy still blocks all of it
    expect(d([mark("rack", "now", 10), mark("bar", "now", 10, 1)], [rack, { ...bar, quantity: 2 }])).toMatchObject({ status: "busy_now", freeUnits: 0, takenUnits: 1 });
  });

  it("ignores a parentItemId that is missing, self-referential or circular", () => {
    const orphan = item("bar", "pull-up-bar", { parentItemId: "nope" });
    expect(resolveStatus([orphan], [mark("nope", "day")], T0).get("bar")).toBe("available");
    const self = item("bar", "pull-up-bar", { parentItemId: "bar" });
    expect(resolveStatus([self], [], T0).get("bar")).toBe("available");
    const a = item("a", "squat-rack", { parentItemId: "b" });
    const b = item("b", "pull-up-bar", { parentItemId: "a" });
    expect([...resolveStatus([a, b], [], T0).values()]).toEqual(["available", "available"]);
    // both links of a loop are ignored, whichever order the inventory is in
    expect(resolveStatus([a, b], [mark("a", "now")], T0).get("b")).toBe("available");
    expect(resolveStatus([b, a], [mark("a", "now")], T0).get("b")).toBe("available");
    // an item hanging off a loop still follows its own parent
    const c = item("c", "dumbbells", { parentItemId: "a" });
    expect(resolveStatus([c, a, b], [mark("a", "now")], T0).get("c")).toBe("busy_now");
  });

  it("grandchildren inherit through the chain and name the item that is actually taken", () => {
    const handle = item("handle", "cable-single", { parentItemId: "bar" });
    const d = resolveDetail([rack, bar, handle], [mark("rack", "day")], T0).get("handle")!;
    expect(d).toMatchObject({ status: "busy_day", blockedByParentId: "rack" });
  });

  it("does not mutate the inventory and leaves items without a parent exactly as before", () => {
    const frozen = inv.map((i) => Object.freeze({ ...i }));
    const marks = [Object.freeze(mark("rack", "now"))];
    expect(resolveDetail(frozen, marks, T0).get("rack")).toMatchObject({ status: "busy_now", freeUnits: 0 });
    expect(resolveDetail(frozen, marks, T0).get("rack")!.blockedByParentId).toBeUndefined();
  });

  it("replanSession treats the child like any other busy item (deferred in strength, substituted in circuit)", () => {
    const byId = new Map(FIXTURE_EXERCISES.map((e) => [e.id, e]));
    const planner: Pick<PlannerApi, "getExercise" | "getAlternatives"> = {
      getExercise: (id) => byId.get(id),
      getAlternatives: (id, o) =>
        id === "pull-up" && !(o.exclude ?? []).includes("push-up")
          ? [{ from: id, to: "push-up", quality: "acceptable", score: 0.5, rationale: "mock", citationIds: ["mock"] }]
          : [],
    };
    const session = (style: WorkoutSession["style"]): WorkoutSession => ({
      id: "s", gymId: "g", dayKey: "2026-12-15", name: "t", style,
      items: [
        { id: "i0", exerciseId: "pull-up", sets: 3, repRange: { min: 5, max: 8 }, restSec: 120 },
        { id: "i1", exerciseId: "goblet-squat", sets: 4, repRange: { min: 8, max: 12 }, restSec: 150 },
      ],
    });
    const inventory = [...inv, item("db", "dumbbells")];
    const marks = [mark("rack", "now", 10)];
    const strength = replanSession({ session: session("strength"), inventory, marks, at: T0, planner });
    expect(strength.changes).toMatchObject([{ itemId: "i0", action: "deferred" }]);
    expect(strength.changes[0].reason).toContain("Squat / power rack");
    expect(strength.session.items.map((i) => i.id)).toEqual(["i1", "i0"]);
    const circuit = replanSession({ session: session("circuit"), inventory, marks, at: T0, planner });
    expect(circuit.changes).toMatchObject([{ itemId: "i0", action: "substituted", to: "push-up" }]);
  });

  it("UI helpers: the control names the parent, the status list names what is built in", () => {
    const marks = [mark("rack", "now", 10)];
    const [child] = buildControlItems(inv, marks, T0, ["bar"]);
    expect(child.parent).toEqual({ id: "rack", label: "Squat / power rack" });
    expect(parentBlockText(child)).toContain("Squat / power rack is taken");
    const [free] = buildControlItems(inv, [], T0, ["bar"]);
    expect(free.parent).toBeUndefined();
    expect(parentBlockText(free)).toBeNull();
    const [gone] = buildControlItems([{ ...rack, removed: true }, bar], [], T0, ["bar"]);
    expect(parentBlockText(gone)).toContain("was removed from the gym");
    expect(buildStatusRows(inv, marks)[0].alsoBlocks).toEqual(["Pull-up bar"]);
  });
});
