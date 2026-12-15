import { describe, expect, it } from "vitest";
import { getCitation } from "@/shared/citations";
import type { EquipmentTypeId } from "@/shared/types";
import { EXERCISES } from "./data/exercises";
import { RAW_EDGES } from "./data/edges";
import { PATTERN_EVIDENCE } from "./data/muscle-evidence";
import { RULES } from "./data/programming";
import { CITATIONS } from "./citations";
import { type RawEdge, auditGraph, buildGraph, getAlternatives, rateSubstitution, scoreEdge } from "./graph";
import { GRAPH, planner } from "./index";
import { BODYWEIGHT_ONLY, FULL_GYM, HOTEL_GYM, NON_CARDIO_TYPE_IDS } from "./test-inventories";

describe("the substitution graph (real data)", () => {
  it("(a)(b)(c)(e): every exercise has an alternative and is an alternative; every required equipment type has a way out; every non-cardio type is covered; no self/duplicate/unknown edges", () => {
    expect(auditGraph(GRAPH, NON_CARDIO_TYPE_IDS)).toEqual([]);
  });
  it("(b) through the public API: with any one required equipment type taken in a full gym, getAlternatives still returns something", () => {
    const stuck: string[] = [];
    for (const ex of EXERCISES)
      for (const t of new Set(ex.equipmentOptions.flat())) {
        const avail = new Set<EquipmentTypeId>([...FULL_GYM].filter((x) => x !== t));
        if (planner.getAlternatives(ex.id, { availableTypeIds: avail }).length === 0) stuck.push(`${ex.id} without ${t}`);
      }
    expect(stuck).toEqual([]);
  });
  it("a gym where the only machine is taken: every exercise has a no-equipment alternative, except the movements that honestly have none", () => {
    // There is no bodyweight exercise in the library for these (we do not invent one), so the
    // planner reports the gap instead. Everything else must have a zero-equipment way out.
    const NO_HONEST_BODYWEIGHT = new Set(["vertical_pull", "horizontal_pull", "elbow_flexion", "shoulder_abduction"]);
    const needsNothing = (id: string) => planner.isDoable(id, BODYWEIGHT_ONLY);
    const stuck = EXERCISES.filter((e) => !needsNothing(e.id) && !NO_HONEST_BODYWEIGHT.has(e.movementPattern) && planner.getAlternatives(e.id, { availableTypeIds: BODYWEIGHT_ONLY }).length === 0).map((e) => e.id);
    expect(stuck).toEqual([]);
  });
  it("(d): every edge cites sources that exist, at least one of them verified; rationale is one modest sentence", () => {
    const bad: string[] = [];
    for (const e of GRAPH.edges) {
      const cites = e.citationIds.map((id) => getCitation(id));
      if (e.citationIds.length === 0 || cites.some((c) => !c)) bad.push(`${e.from}->${e.to}: missing citation`);
      else if (!cites.some((c) => c!.verified)) bad.push(`${e.from}->${e.to}: no verified citation`);
      if (e.rationale.length < 25 || e.rationale.length > 320) bad.push(`${e.from}->${e.to}: rationale length ${e.rationale.length}`);
      if (/\bproven\b|\bguarantee|\bbest exercise\b|\bidentical\b/i.test(e.rationale)) bad.push(`${e.from}->${e.to}: overclaiming word`);
      if (e.score <= 0 || e.score > 1) bad.push(`${e.from}->${e.to}: score ${e.score}`);
    }
    expect(bad).toEqual([]);
  });
  it("an edge labelled as a training study or EMG cites at least one source of that kind, and anatomy-only edges say so", () => {
    const bad: string[] = [];
    const trial = new Set(["meta_analysis", "rct", "crossover", "cohort"]); // a review of EMG studies is not a training study
    const emg = new Set(["emg", "biomechanics", "systematic_review", "meta_analysis", "crossover"]);
    for (const e of GRAPH.edges) {
      const types = e.citationIds.map((id) => getCitation(id)?.studyType ?? "");
      if (e.evidence === "trial" && !types.some((t) => trial.has(t))) bad.push(`${e.from}->${e.to}: 'trial' without a trial/review source`);
      if (e.evidence === "emg" && !types.some((t) => emg.has(t))) bad.push(`${e.from}->${e.to}: 'emg' without an EMG/biomechanics source`);
    }
    expect(bad).toEqual([]);
  });
  it("every exercise's muscle claim has a verified source, and every movement pattern has evidence", () => {
    const bad = EXERCISES.filter((e) => !e.citationIds.some((id) => getCitation(id)?.verified)).map((e) => e.id);
    expect(bad).toEqual([]);
    // conditioning drills share a purpose, not prime movers: they are sourced per exercise instead
    for (const p of new Set(EXERCISES.map((e) => e.movementPattern))) if (p !== "conditioning") expect(PATTERN_EVIDENCE[p]?.length, p).toBeGreaterThan(0);
  });
  it("planner citations: unique ids, id format, verified ones carry PMID + date; programming rules are all sourced", () => {
    const ids = CITATIONS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CITATIONS) {
      expect(c.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)+$/);
      if (c.verified) {
        expect(c.pmid, c.id).toBeTruthy();
        expect(c.verifiedOn, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
    for (const [k, r] of Object.entries(RULES)) {
      expect(r.claim.length, k).toBeGreaterThan(20);
      expect(r.citationIds.some((id) => getCitation(id)?.verified), k).toBe(true);
    }
  });
  it("the graph is one connected family per body region: no exercise is an island", () => {
    // undirected reachability: from any exercise you can walk the swaps to at least 5 others
    for (const e of EXERCISES) {
      const seen = new Set([e.id]);
      const q = [e.id];
      while (q.length && seen.size < 7) {
        const id = q.pop()!;
        for (const x of [...(GRAPH.out.get(id) ?? []).map((y) => y.to), ...(GRAPH.into.get(id) ?? []).map((y) => y.from)]) if (!seen.has(x)) seen.add(x), q.push(x);
      }
      expect(seen.size, e.id).toBeGreaterThanOrEqual(6);
    }
  });
});

describe("getAlternatives", () => {
  it("ranks best first, only returns doable exercises, and honours exclude and circuitOnly", () => {
    const all = planner.getAlternatives("barbell-back-squat", { availableTypeIds: FULL_GYM });
    expect(all.length).toBeGreaterThanOrEqual(3);
    for (let i = 1; i < all.length; i++) expect(all[i - 1].score).toBeGreaterThanOrEqual(all[i].score);
    expect(all[0].quality).toBe("good");
    const hotel = planner.getAlternatives("barbell-back-squat", { availableTypeIds: HOTEL_GYM });
    expect(hotel.length).toBeGreaterThan(0);
    for (const e of hotel) expect(planner.isDoable(e.to, HOTEL_GYM)).toBe(true);
    const first = all[0].to;
    expect(planner.getAlternatives("barbell-back-squat", { availableTypeIds: FULL_GYM, exclude: [first] }).map((e) => e.to)).not.toContain(first);
    for (const e of planner.getAlternatives("barbell-back-squat", { availableTypeIds: FULL_GYM, circuitOnly: true })) expect(planner.getExercise(e.to)!.circuitFriendly).toBe(true);
    expect(planner.getAlternatives("not-an-exercise", { availableTypeIds: FULL_GYM })).toEqual([]);
  });
  it("is stable and does not mutate the graph", () => {
    const a = planner.getAlternatives("lat-pulldown", { availableTypeIds: FULL_GYM });
    const b = planner.getAlternatives("lat-pulldown", { availableTypeIds: FULL_GYM });
    expect(a).toEqual(b);
    expect(planner.listSubstitutionEdges().length).toBe(RAW_EDGES.length);
  });
  it("isDoable handles bodyweight, multi-item options and unknown ids", () => {
    expect(planner.isDoable("push-up", BODYWEIGHT_ONLY)).toBe(true);
    expect(planner.isDoable("crunch", BODYWEIGHT_ONLY)).toBe(true);
    expect(planner.isDoable("barbell-back-squat", new Set(["barbell", "weight-plates"]))).toBe(false);
    expect(planner.isDoable("barbell-back-squat", new Set(["barbell", "weight-plates", "squat-rack"]))).toBe(true);
    expect(planner.isDoable("romanian-deadlift", new Set(["dumbbells"]))).toBe(true);
    expect(planner.isDoable("nope", FULL_GYM)).toBe(false);
  });
});

describe("rateSubstitution (manual choices)", () => {
  it("returns the researched edge when one exists", () => {
    const edge = planner.getAlternatives("barbell-bench-press", { availableTypeIds: FULL_GYM })[0];
    const r = planner.rateSubstitution("barbell-bench-press", edge.to);
    expect(r).toEqual({ quality: edge.quality, reason: edge.rationale, citationIds: edge.citationIds });
  });
  it("no edge, a main muscle lost: gentle 'suboptimal' naming the muscle, never blocking language", () => {
    const r = planner.rateSubstitution("barbell-back-squat", "dumbbell-curl");
    expect(r.quality).toBe("suboptimal");
    expect(r.reason).toMatch(/quads/);
    expect(r.reason).toMatch(/glutes/);
    expect(r.reason).not.toMatch(/danger|unsafe|never|must not|cannot|can't|wrong|bad/i);
    expect(r.citationIds.length).toBeGreaterThan(0);
  });
  it("no edge, a main muscle demoted to a supporting role: says so", () => {
    const g = buildGraph(EXERCISES, []);
    const r = rateSubstitution(g, "cable-triceps-pushdown", "barbell-bench-press");
    expect(r.quality).toBe("suboptimal");
    expect(r.reason).toMatch(/triceps only as a supporting muscle/);
  });
  it("no edge but same pattern and same main muscles: 'unknown' (not graded), worded as plausible", () => {
    const g = buildGraph(EXERCISES, []);
    const r = rateSubstitution(g, "hack-squat", "pendulum-squat");
    expect(r.quality).toBe("unknown");
    expect(r.reason).toMatch(/isn't one of our researched swaps/);
  });
  it("unknown exercise ids and identity", () => {
    expect(planner.rateSubstitution("barbell-back-squat", "made-up").quality).toBe("unknown");
    expect(planner.rateSubstitution("leg-press", "leg-press").quality).toBe("good");
  });
});

describe("graph engine on a tiny synthetic graph", () => {
  const ex = EXERCISES.filter((e) => ["leg-press", "hack-squat", "goblet-squat", "leg-extension"].includes(e.id));
  const edge = (from: string, to: string, quality: RawEdge["quality"], evidence: RawEdge["evidence"] = "joint_action"): RawEdge => ({ from, to, quality, evidence, rationale: "Test edge with a long enough rationale.", citationIds: ["x"] });
  it("scores by quality, overlap, pattern and evidence tier, in that order of weight", () => {
    const lp = ex.find((e) => e.id === "leg-press")!;
    const hs = ex.find((e) => e.id === "hack-squat")!;
    const le = ex.find((e) => e.id === "leg-extension")!;
    expect(scoreEdge(edge("leg-press", "hack-squat", "good", "trial"), lp, hs)).toBe(1);
    expect(scoreEdge(edge("leg-press", "hack-squat", "good"), lp, hs)).toBeGreaterThan(scoreEdge(edge("leg-press", "hack-squat", "acceptable", "trial"), lp, hs));
    expect(scoreEdge(edge("leg-press", "leg-extension", "suboptimal"), lp, le)).toBeLessThan(0.5);
  });
  it("audit reports dead ends, islands, equipment traps, self edges and duplicates", () => {
    const g = buildGraph(ex, [edge("leg-press", "hack-squat", "good"), edge("hack-squat", "leg-press", "good"), edge("leg-press", "leg-press", "good"), edge("hack-squat", "leg-press", "good")]);
    const problems = auditGraph(g, ["leg-press-machine", "leg-extension-machine"]).join("\n");
    expect(problems).toMatch(/self edge leg-press->leg-press/);
    expect(problems).toMatch(/duplicate edge hack-squat->leg-press/);
    expect(problems).toMatch(/goblet-squat: no alternative/);
    expect(problems).toMatch(/goblet-squat: is not an alternative/);
    expect(problems).toMatch(/equipment type leg-extension-machine is not used by any fully-connected exercise/);
    const trap = buildGraph(ex, [edge("leg-press", "hack-squat", "good")]);
    expect(auditGraph(trap, []).join("\n")).not.toMatch(/leg-press: every alternative also needs/);
    expect(() => buildGraph(ex, [edge("leg-press", "nope", "good")])).toThrow(/unknown exercise/);
    expect(getAlternatives(g, "hack-squat", { availableTypeIds: new Set() })).toEqual([]);
  });
});
