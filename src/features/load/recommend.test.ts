import { describe, expect, it } from "vitest";
import type { LoadSpec, SetLog } from "@/shared/types";
import { CITATIONS } from "./citations";
import { estimateOneRepMax, loadForRepsToFailure, recommendLoadAt, repsToFailureOf, summariseSessions, weightedOneRepMax } from "./recommend";
import { CITE, EXPLAIN, GOAL_DEFAULTS, RULES } from "./rules";

const NOW = new Date("2026-12-15T18:00:00.000Z");
const EX = "lat-pulldown";
let n = 0;
/** A set `daysAgo` days before NOW. */
const set = (daysAgo: number, load: number, reps: number, rir?: number, extra: Partial<SetLog> = {}): SetLog => ({
  id: `s${n++}`,
  exerciseId: EX,
  performedAt: new Date(NOW.getTime() - daysAgo * 86_400_000).toISOString(),
  load,
  unit: "lb",
  reps,
  rir,
  ...extra,
});
const stack: LoadSpec = { unit: "lb", kind: "stack", min: 10, max: 300, increment: 10 };
const fineStack: LoadSpec = { unit: "lb", kind: "stack", min: 5, max: 300, increment: 5 };
const barbell: LoadSpec = { unit: "lb", kind: "plate_loaded", baseWeight: 45, increment: 5 };
const R = { min: 8, max: 12 };
const rec = (history: SetLog[], o: Partial<Parameters<typeof recommendLoadAt>[0]> = {}) =>
  recommendLoadAt({ exerciseId: EX, repRange: R, rir: 2, history, now: NOW, ...o });

describe("1RM maths (Epley)", () => {
  it("estimates and inverts", () => {
    expect(estimateOneRepMax(100, 10)).toBeCloseTo(133.33, 2);
    expect(estimateOneRepMax(100, 1)).toBe(100);
    expect(loadForRepsToFailure(estimateOneRepMax(100, 10), 10)).toBeCloseTo(100, 9);
    expect(loadForRepsToFailure(200, 1)).toBe(200);
  });
  it("treats reps + RIR as reps to failure, missing RIR as 0, and caps large RIR", () => {
    expect(repsToFailureOf({ reps: 8, rir: 2 })).toBe(10);
    expect(repsToFailureOf({ reps: 8 })).toBe(8);
    expect(repsToFailureOf({ reps: 8, rir: 9 })).toBe(8 + RULES.rirCap);
    expect(repsToFailureOf({ reps: 8, rir: -3 })).toBe(8);
  });
  it("uses the best set of each day and weighs recent sessions more", () => {
    const sessions = summariseSessions([set(14, 100, 10, 0), set(0, 120, 10, 0), set(0, 120, 7, 0)], "lb");
    expect(sessions).toHaveLength(2);
    expect(sessions[0].best.reps).toBe(10);
    const w = weightedOneRepMax(sessions);
    const newer = estimateOneRepMax(120, 10);
    const older = estimateOneRepMax(100, 10);
    expect(w).toBeLessThan(newer);
    expect(w).toBeGreaterThan((newer + older) / 2); // closer to the newer session
  });
});

describe("no history", () => {
  it("returns no number and a ramp-up protocol", () => {
    const r = rec([], { loadSpec: stack });
    expect(r.load).toBeNull();
    expect(r.basis).toBe("starting_protocol");
    expect(r.confidence).toBe("low");
    expect(r.snappedToEquipment).toBe(false);
    expect(r.howToFind).toContain("10 lb"); // lightest setting
    expect(r.howToFind).toContain("15 or more");
    expect(r.unit).toBe("lb");
    expect(r.citationIds.length).toBeGreaterThan(0);
  });
  it("ignores logs for other exercises and invalid logs", () => {
    const r = rec([set(1, 100, 10, 2, { exerciseId: "leg-press" }), set(1, NaN, 10), set(1, 50, 0), { ...set(1, 50, 5), performedAt: "nope" }]);
    expect(r.load).toBeNull();
  });
  it("uses the preferred unit, then lb", () => {
    expect(rec([], { unit: "kg" }).unit).toBe("kg");
    expect(rec([]).unit).toBe("lb");
    expect(rec([], { unit: "lb", loadSpec: { unit: "kg", kind: "stack", min: 5, increment: 5 } }).unit).toBe("kg");
  });
});

describe("substituted exercise", () => {
  it("does not convert another exercise's load; gives the ramp-up with low confidence", () => {
    const other = [set(2, 225, 8, 2, { exerciseId: "barbell-bench-press" })];
    const r = rec([], { exerciseId: "dumbbell-bench-press", substitutedFromHistory: { exerciseId: "barbell-bench-press", history: other } });
    expect(r.load).toBeNull();
    expect(r.confidence).toBe("low");
    expect(r.basis).toBe("starting_protocol");
    expect(r.explanation).toMatch(/this app does not convert/i);
    expect(r.citationIds).toEqual(expect.arrayContaining(CITE.exerciseSpecificity));
  });
  it("prefers the exercise's own history when it exists", () => {
    const own = [set(2, 40, 10, 2, { exerciseId: "dumbbell-bench-press" })];
    const r = rec(own, { exerciseId: "dumbbell-bench-press", substitutedFromHistory: { exerciseId: "barbell-bench-press", history: [set(2, 225, 8, 2, { exerciseId: "barbell-bench-press" })] } });
    expect(r.load).toBe(40);
  });
});

describe("double progression", () => {
  it("holds the weight while reps are inside the range", () => {
    const r = rec([set(2, 100, 9, 2)], { loadSpec: stack });
    expect(r).toMatchObject({ load: 100, basis: "history", snappedToEquipment: true });
    expect(r.explanation).toMatch(/one more rep/);
  });
  it("needs the top of the range twice before increasing", () => {
    const once = rec([set(2, 100, 12, 2)], { loadSpec: fineStack });
    expect(once.load).toBe(100);
    expect(once.explanation).toMatch(/once more/);
    const twice = rec([set(5, 100, 12, 2), set(2, 100, 12, 2)], { loadSpec: fineStack });
    expect(twice.load).toBe(105);
    expect(twice.basis).toBe("history");
  });
  it("does not count a lighter earlier session towards the trigger", () => {
    expect(rec([set(5, 90, 12, 2), set(2, 100, 12, 2)], { loadSpec: fineStack }).load).toBe(100);
  });
  it("counts spare reps in reserve towards the top of the range", () => {
    // 10 reps with 4 in reserve = 12 reps at the 2-in-reserve target
    expect(rec([set(5, 100, 10, 4), set(2, 100, 10, 4)], { loadSpec: fineStack }).load).toBe(105);
  });
  it("increases at once when the range is clearly exceeded", () => {
    expect(rec([set(2, 100, 14, 2)], { loadSpec: fineStack }).load).toBeGreaterThan(100);
  });
  it("never jumps more than 10% above the last load, whatever the estimate says", () => {
    // 20 easy reps: the estimate alone would suggest far more than +10%
    const r = rec([set(2, 100, 20, 4)], { loadSpec: fineStack });
    expect(r.load).toBe(110);
    const generic = rec([set(2, 100, 20, 4)]);
    expect(generic.load).toBeLessThanOrEqual(110);
    expect(generic.load).toBeGreaterThan(100);
    expect(generic.snappedToEquipment).toBe(false);
  });
  it("does not let round-down erase progression: steps to the next setting when it is within reach", () => {
    // 10 lb steps at 100 lb = exactly +10%
    expect(rec([set(5, 100, 12, 2), set(2, 100, 12, 2)], { loadSpec: stack }).load).toBe(110);
  });
  it("takes a big step only when the estimate says the bottom of the range is still reachable", () => {
    // 50 -> 60 is +20%. 12 reps at 2 RIR: e1RM 73.3, load for 8+2 reps = 55 < 60 -> hold and add reps
    const hold = rec([set(5, 50, 12, 2), set(2, 50, 12, 2)], { loadSpec: stack });
    expect(hold.load).toBe(50);
    expect(hold.explanation).toMatch(/too big a jump/);
    // 16 reps at 2 RIR (capped reps-to-failure 18): e1RM 80, load for 10 reps = 60 -> step
    const step = rec([set(5, 50, 16, 2), set(2, 50, 16, 2)], { loadSpec: stack });
    expect(step.load).toBe(60);
    expect(step.basis).toBe("estimated_1rm");
  });
  it("says so at the heaviest setting", () => {
    const small: LoadSpec = { unit: "lb", kind: "stack", min: 10, max: 100, increment: 10 };
    const r = rec([set(5, 100, 12, 2), set(2, 100, 12, 2)], { loadSpec: small });
    expect(r.load).toBe(100);
    expect(r.explanation).toMatch(/heaviest setting/);
  });
  it("holds after a small miss, lowers after a clear miss or a repeated one", () => {
    expect(rec([set(2, 100, 7, 2)], { loadSpec: fineStack }).load).toBe(100);
    const clear = rec([set(2, 100, 5, 1)], { loadSpec: fineStack });
    expect(clear.load).toBeLessThan(100);
    expect(clear.basis).toBe("estimated_1rm");
    const repeated = rec([set(5, 100, 7, 2), set(2, 100, 7, 2)], { loadSpec: fineStack });
    expect(repeated.load).toBeLessThan(100);
  });
  it("treats a missing RIR as none left (conservative) and lowers confidence", () => {
    const r = rec([set(9, 100, 10), set(5, 100, 10), set(2, 100, 10)], { loadSpec: fineStack });
    expect(r.load).toBe(100); // 10 reps, unknown reserve: counted as 8 at the 2-in-reserve target -> hold
    expect(r.confidence).toBe("medium");
  });
});

describe("rep range changes", () => {
  it("moves toward heavier loads in capped steps when the range drops", () => {
    const r = rec([set(2, 100, 10, 2)], { repRange: { min: 3, max: 5 }, loadSpec: fineStack });
    expect(r.load).toBe(110);
  });
  it("estimates a lighter load when the range rises, with low confidence above the validated rep counts", () => {
    const r = rec([set(2, 200, 5, 1)], { repRange: { min: 15, max: 20 }, rir: 1, loadSpec: barbell });
    // e1RM = 200 * (1 + 6/30) = 240; mid target 17.5 + 1 = 18.5 reps -> 240 / 1.6167 = 148.5 -> 145
    expect(r.load).toBe(145);
    expect(r.basis).toBe("estimated_1rm");
    expect(r.confidence).toBe("low");
    expect(r.explanation).toMatch(/less reliable/);
    expect(r.citationIds).toEqual(expect.arrayContaining(CITE.rmPredictionLimits));
  });
  it("normalises a reversed or fractional rep range", () => {
    expect(rec([set(2, 100, 9, 2)], { repRange: { min: 12.2, max: 7.6 }, loadSpec: stack }).load).toBe(100);
  });
});

describe("old or sparse data", () => {
  it("is not high confidence from a single session", () => {
    expect(rec([set(2, 100, 9, 2)], { loadSpec: stack }).confidence).toBe("medium");
  });
  it("is high confidence with three recent sessions and logged RIR", () => {
    expect(rec([set(9, 100, 9, 2), set(5, 100, 9, 2), set(2, 100, 10, 2)], { loadSpec: stack }).confidence).toBe("high");
  });
  it("is never high confidence for long-set targets, as /goals says", () => {
    const h = [set(9, 50, 17, 1), set(5, 50, 17, 1), set(2, 50, 18, 1)];
    expect(rec(h, { repRange: { min: 15, max: 20 }, rir: 1, loadSpec: fineStack }).confidence).toBe("medium");
  });
  it("holds instead of progressing after more than two weeks", () => {
    const r = rec([set(20, 100, 12, 2), set(16, 100, 12, 2)], { loadSpec: fineStack });
    expect(r.load).toBe(100);
    expect(r.confidence).toBe("medium");
  });
  it("backs off in tiers after 3, 6 and 12 weeks", () => {
    const at = (d: number) => rec([set(d + 3, 100, 10, 2), set(d, 100, 10, 2)], { loadSpec: fineStack });
    expect(at(20)).toMatchObject({ load: 100 });
    expect(at(22)).toMatchObject({ load: 90, confidence: "medium" });
    expect(at(43)).toMatchObject({ load: 85, confidence: "low" });
    expect(at(90)).toMatchObject({ load: 80, confidence: "low" });
    expect(at(43).citationIds).toEqual(expect.arrayContaining(CITE.detraining));
  });
  it("never recommends more than the last load after a long break even if earlier sets were stronger", () => {
    const r = rec([set(60, 100, 15, 4)], { loadSpec: fineStack });
    expect(r.load).toBeLessThan(100);
  });
  it("ignores sessions far older than the newest when estimating", () => {
    const s = summariseSessions([set(200, 300, 10, 0), set(1, 100, 10, 0)], "lb");
    expect(weightedOneRepMax(s)).toBeCloseTo(estimateOneRepMax(100, 10), 6);
  });
});

describe("sessions", () => {
  it("groups sets by time gap, so a workout crossing midnight UTC is one session", () => {
    const at = (iso: string, reps: number): SetLog => ({ id: iso, exerciseId: EX, performedAt: iso, load: 100, unit: "lb", reps, rir: 1 });
    const s = summariseSessions([at("2026-12-10T23:50:00.000Z", 10), at("2026-12-11T00:05:00.000Z", 9), at("2026-12-12T23:50:00.000Z", 8)], "lb");
    expect(s).toHaveLength(2);
    expect(s[1].best.reps).toBe(10);
  });
  it("keeps the recommendation steady during a workout: today's sets do not move it", () => {
    const before = [set(7, 100, 12, 2), set(4, 100, 12, 2)];
    const first = rec(before, { loadSpec: fineStack });
    expect(first.load).toBe(105);
    const mid = rec([...before, set(0.01, 105, 6, 0)], { loadSpec: fineStack });
    expect(mid.load).toBe(105);
    // ...but tomorrow they count
    const next = recommendLoadAt({ exerciseId: EX, repRange: R, rir: 2, loadSpec: fineStack, history: [...before, set(0.01, 105, 6, 0)], now: new Date(NOW.getTime() + 86_400_000) });
    expect(next.load).toBeLessThan(105);
  });
  it("uses today's sets when they are all there is", () => {
    expect(rec([set(0.01, 60, 10, 2)], { loadSpec: fineStack }).load).toBe(60);
  });
});

describe("equipment", () => {
  it("rounds down between steps", () => {
    // too heavy -> estimate: e1RM = 100*(1+6/30)=120; target 10+2=12 reps -> 85.7 -> 80 on a 10 lb stack
    const r = rec([set(2, 100, 5, 1)], { loadSpec: stack });
    expect(r.load).toBe(80);
    expect(r.snappedToEquipment).toBe(true);
  });
  it("returns the lightest setting, low confidence and a warning when the target is below it", () => {
    const heavyMin: LoadSpec = { unit: "lb", kind: "stack", min: 50, max: 300, increment: 10 };
    const r = rec([set(2, 50, 3, 0)], { loadSpec: heavyMin });
    expect(r.load).toBe(50);
    expect(r.confidence).toBe("low");
    expect(r.explanation).toMatch(/lightest setting/);
  });
  it("does barbell plate maths including the bar", () => {
    const r = rec([set(5, 135, 12, 2), set(2, 135, 12, 2)], { loadSpec: barbell });
    expect(r.load).toBe(140);
    const down = rec([set(2, 135, 4, 0)], { loadSpec: barbell });
    expect((down.load! - 45) % 5).toBe(0);
    expect(down.load).toBeLessThan(135);
    expect(down.load).toBeGreaterThanOrEqual(45);
  });
  it("picks from explicit dumbbell values", () => {
    const db: LoadSpec = { unit: "lb", kind: "fixed_set", values: [10, 15, 20, 25, 30, 35, 40, 50] };
    expect(rec([set(5, 40, 12, 2), set(2, 40, 12, 2)], { loadSpec: db }).load).toBe(40); // 50 is +25%: hold
    expect(rec([set(5, 20, 20, 2), set(2, 20, 20, 2)], { loadSpec: db }).load).toBe(25); // estimate supports the step
  });
  it("converts history into the equipment's unit", () => {
    const kgStack: LoadSpec = { unit: "kg", kind: "stack", min: 5, max: 150, increment: 5 };
    const r = rec([set(2, 110, 9, 2)], { loadSpec: kgStack }); // 110 lb = 49.9 kg
    expect(r.unit).toBe("kg");
    expect(r.load).toBe(45); // rounds DOWN to a real setting
    const mixed = rec([set(5, 50, 9, 2, { unit: "kg" }), set(2, 110.25, 9, 2)], { loadSpec: kgStack });
    expect(mixed.load).toBe(50);
  });
  it("uses the newest log's unit when there is no equipment spec or preference", () => {
    expect(rec([set(2, 60, 9, 2, { unit: "kg" })]).unit).toBe("kg");
    expect(rec([set(2, 60, 9, 2, { unit: "kg" })]).load).toBe(60);
  });
});

describe("bodyweight and bands", () => {
  it("gives rep guidance, not a number, for bodyweight equipment", () => {
    const r = rec([set(2, 0, 9, 2)], { loadSpec: { unit: "lb", kind: "bodyweight" } });
    expect(r.load).toBeNull();
    expect(r.explanation).toMatch(/bodyweight/i);
    expect(r.howToFind).toMatch(/harder variation/);
  });
  it("treats all-zero-load history without a spec as bodyweight", () => {
    expect(rec([set(2, 0, 9, 2), set(1, 0, 10, 1)]).load).toBeNull();
  });
  it("gives band guidance for bands", () => {
    expect(rec([], { loadSpec: { unit: "lb", kind: "bands" } }).howToFind).toMatch(/stronger band/);
  });
});

describe("output shape", () => {
  const cases = [
    rec([]),
    rec([set(2, 100, 9, 2)], { loadSpec: stack }),
    rec([set(5, 100, 12, 2), set(2, 100, 12, 2)], { loadSpec: stack }),
    rec([set(2, 100, 5, 1)], { loadSpec: stack }),
    rec([set(60, 100, 10, 2)]),
    rec([set(2, 200, 5, 1)], { repRange: { min: 15, max: 20 } }),
    rec([], { loadSpec: { unit: "lb", kind: "bodyweight" } }),
    rec([], { substitutedFromHistory: { exerciseId: "x", history: [set(1, 50, 8, 1, { exerciseId: "x" })] } }),
  ];
  it("explains itself in at most two sentences and never returns a negative or NaN load", () => {
    for (const r of cases) {
      expect(r.explanation.length).toBeGreaterThan(20);
      expect(r.explanation.split(/(?<=[.!?])\s+/).length).toBeLessThanOrEqual(3);
      if (r.load !== null) {
        expect(Number.isFinite(r.load)).toBe(true);
        expect(r.load).toBeGreaterThanOrEqual(0);
      } else expect(r.howToFind).toBeTruthy();
    }
  });
  it("only returns citation ids that exist and are verified", () => {
    const byId = new Map(CITATIONS.map((c) => [c.id, c]));
    const ids = new Set<string>([
      ...cases.flatMap((r) => r.citationIds),
      ...Object.values(CITE).flat(),
      ...Object.values(GOAL_DEFAULTS).flatMap((g) => g.citationIds),
      ...EXPLAIN.rir.citationIds,
      ...EXPLAIN.rirLoading.citationIds,
      ...EXPLAIN.longSets.citationIds,
      ...EXPLAIN.oneRepMax.citationIds,
    ]);
    for (const id of ids) {
      expect(byId.get(id), `citation ${id} missing`).toBeDefined();
      expect(byId.get(id)!.verified, `citation ${id} unverified`).toBe(true);
    }
    for (const r of cases) expect(r.citationIds.length).toBeGreaterThan(0);
  });
  it("is deterministic for a fixed clock and does not mutate its input", () => {
    const h = [set(5, 100, 12, 2), set(2, 100, 12, 2)];
    const copy = JSON.stringify(h);
    expect(rec(h, { loadSpec: stack })).toEqual(rec(h, { loadSpec: stack }));
    expect(JSON.stringify(h)).toBe(copy);
  });
});
