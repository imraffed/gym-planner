import { describe, expect, it } from "vitest";
import type { SessionItem } from "@/shared/types";
import { buildPlan } from "./generate";
import { GRAPH } from "./index";
import { mapItem, resetWeek, swapItem } from "./store";
import { FULL_GYM } from "./test-inventories";

const item: SessionItem = { id: "i1", exerciseId: "leg-press", sets: 3, repRange: { min: 8, max: 12 }, restSec: 120, rir: 2, deferred: true };

describe("plan editing helpers", () => {
  it("swapItem records the original and source, clears 'deferred', and never mutates", () => {
    const a = swapItem(item, "hack-squat", "manual");
    expect(a).toMatchObject({ exerciseId: "hack-squat", substitutedFrom: "leg-press", substitutionSource: "manual" });
    expect(a.deferred).toBeUndefined();
    expect(item.exerciseId).toBe("leg-press");
    const b = swapItem(a, "goblet-squat", "manual");
    expect(b.substitutedFrom).toBe("leg-press"); // keeps the ORIGINAL, not the intermediate swap
    const back = swapItem(b, "leg-press", "manual");
    expect(back.substitutedFrom).toBeUndefined();
    expect(back.substitutionSource).toBeUndefined();
  });
  it("mapItem / resetWeek touch only what they should", () => {
    const { plan } = buildPlan(GRAPH, { gymId: "g", templateId: "full-body-3", goal: "general", availableTypeIds: FULL_GYM }, new Date(2026, 11, 15));
    const s = plan.sessions[0];
    const ticked = mapItem(plan, s.id, s.items[0].id, (i) => ({ ...i, done: true }));
    expect(ticked.sessions[0].items[0].done).toBe(true);
    expect(ticked.sessions[0].items[1].done).toBeUndefined();
    expect(plan.sessions[0].items[0].done).toBeUndefined();
    expect(resetWeek(ticked).sessions.flatMap((x) => x.items).every((i) => i.done === false)).toBe(true);
    // a stand-in baked in by ticking it done while a machine was taken goes back to the planned lift
    const original = s.items[1].exerciseId;
    const baked = mapItem(plan, s.id, s.items[1].id, (i) => ({ ...swapItem(i, "push-up", "auto"), done: true }));
    expect(resetWeek(baked).sessions[0].items[1]).toMatchObject({ exerciseId: original, done: false });
    expect(resetWeek(baked).sessions[0].items[1].substitutedFrom).toBeUndefined();
    // the user's own swap is kept
    const mine = mapItem(plan, s.id, s.items[1].id, (i) => swapItem(i, "push-up", "manual"));
    expect(resetWeek(mine).sessions[0].items[1].exerciseId).toBe("push-up");
  });
});
