import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { planner } from "@/features/planner";
import { FIXTURE_EXERCISES } from "@/shared/fixtures";
import { findCitationConflicts, getCitation } from "@/shared/citations";
import { CITATIONS } from "./citations";
import { getFormCue, listFormCueIds, tutorials } from "./index";
import { isEmbeddableVideoUrl, matchesQuery } from "./labels";
import { MEDIA } from "./media";

const all = tutorials.listTutorialExerciseIds().map((id) => tutorials.getTutorial(id)!);
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

describe("tutorial library", () => {
  it("every tutorial's exercise id exists in the planner library", () => {
    const unknown = all.filter((t) => !planner.getExercise(t.exerciseId)).map((t) => t.exerciseId);
    expect(unknown).toEqual([]);
  });

  it("covers every fixture exercise", () => {
    const missing = FIXTURE_EXERCISES.filter((e) => !tutorials.getTutorial(e.id)).map((e) => e.id);
    expect(missing).toEqual([]);
  });

  it("every cue, mistake and tutorial citation id resolves to a verified citation", () => {
    const problems: string[] = [];
    for (const t of all) {
      const ids = [
        ...t.citationIds,
        ...t.cues.flatMap((c) => c.citationIds),
        ...t.commonMistakes.flatMap((m) => m.citationIds),
      ];
      for (const id of ids) {
        const c = getCitation(id);
        if (!c) problems.push(`${t.exerciseId}: unknown citation ${id}`);
        else if (!c.verified) problems.push(`${t.exerciseId}: unverified citation ${id}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("tutorial.citationIds includes every cue and mistake citation", () => {
    for (const t of all) {
      const parts = [...t.cues.flatMap((c) => c.citationIds), ...t.commonMistakes.flatMap((m) => m.citationIds)];
      for (const id of parts) expect(t.citationIds, t.exerciseId).toContain(id);
    }
  });

  it("each tutorial has real content and stable, unique kebab-case cue and mistake ids", () => {
    for (const t of all) {
      expect(t.setup.length, t.exerciseId).toBeGreaterThanOrEqual(2);
      expect(t.execution.length, t.exerciseId).toBeGreaterThanOrEqual(2);
      expect(t.cues.length, t.exerciseId).toBeGreaterThanOrEqual(3);
      expect(t.commonMistakes.length, t.exerciseId).toBeGreaterThanOrEqual(2);
      const cueIds = t.cues.map((c) => c.id);
      const mistakeIds = t.commonMistakes.map((m) => m.id);
      expect(new Set(cueIds).size, `${t.exerciseId} duplicate cue id`).toBe(cueIds.length);
      expect(new Set(mistakeIds).size, `${t.exerciseId} duplicate mistake id`).toBe(mistakeIds.length);
      for (const id of [...cueIds, ...mistakeIds]) expect(id, t.exerciseId).toMatch(KEBAB);
      for (const text of [...t.setup, ...t.execution, ...t.cues.map((c) => c.text), ...t.commonMistakes.flatMap((m) => [m.text, m.fix])])
        expect(text.trim().length, t.exerciseId).toBeGreaterThan(10);
    }
  });

  it("every cue declares its kind: evidence cues have verified sources, coaching cues have none", () => {
    for (const t of all)
      for (const c of t.cues) {
        expect(c.kind, `${t.exerciseId}/${c.id}`).toBeDefined();
        const verified = c.citationIds.filter((id) => getCitation(id)?.verified).length;
        if (c.kind === "evidence") expect(verified, `${t.exerciseId}/${c.id}`).toBeGreaterThan(0);
        else expect(c.citationIds, `${t.exerciseId}/${c.id}`).toEqual([]);
      }
  });

  it("has a tutorial for every exercise the planner publishes", () => {
    expect(planner.listExercises().filter((e) => !tutorials.getTutorial(e.id)).map((e) => e.id)).toEqual([]);
  });

  it("cue lookup helpers for the form-check lane work", () => {
    for (const t of all) {
      expect(listFormCueIds(t.exerciseId)).toEqual(t.cues.map((c) => c.id));
      expect(getFormCue(t.exerciseId, t.cues[0].id)).toBe(t.cues[0]);
    }
    expect(getFormCue("no-such-exercise", "x")).toBeUndefined();
    expect(tutorials.getTutorial("no-such-exercise")).toBeUndefined();
  });
});

describe("tutorial citations", () => {
  it("are well-formed, unique, and verified entries carry a date and a PubMed/DOI link", () => {
    const ids = CITATIONS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CITATIONS) {
      expect(c.id).toMatch(KEBAB);
      expect(c.doi || c.pmid, c.id).toBeTruthy();
      expect(c.url, c.id).toMatch(/^https:\/\/(pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/|doi\.org\/10\.)/);
      expect(c.supports.length, c.id).toBeGreaterThan(20);
      if (c.verified) expect(c.verifiedOn, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("do not conflict with another lane's citation of the same id", () => {
    const mine = new Set(CITATIONS.map((c) => c.id));
    expect(findCitationConflicts().filter((id) => mine.has(id))).toEqual([]);
  });

  it("every tutorial citation is used by at least one tutorial", () => {
    const used = new Set(all.flatMap((t) => t.citationIds));
    expect(CITATIONS.filter((c) => c.verified && !used.has(c.id)).map((c) => c.id)).toEqual([]);
  });
});

describe("tutorial media", () => {
  it("is keyed by planner exercise ids, credited, and honest about AI generation", () => {
    for (const [exerciseId, assets] of Object.entries(MEDIA)) {
      expect(planner.getExercise(exerciseId), exerciseId).toBeTruthy();
      for (const m of assets) {
        expect(m.alt.length, m.src).toBeGreaterThan(5);
        expect(m.credit.length, m.src).toBeGreaterThan(5);
        if (m.kind === "external_video") {
          expect(m.src, exerciseId).toMatch(/^https:\/\//);
          expect(m.aiGenerated).toBe(false);
        } else {
          expect(m.src.startsWith(`/tutorials/${exerciseId}/`), m.src).toBe(true);
          expect(existsSync(path.join(process.cwd(), "public", m.src)), `${m.src} missing on disk`).toBe(true);
          if (m.aiGenerated) expect(m.credit.toLowerCase()).toContain("ai-generated");
        }
      }
    }
  });

  it("only embeds privacy-enhanced YouTube URLs", () => {
    expect(isEmbeddableVideoUrl("https://www.youtube-nocookie.com/embed/abcdefghijk")).toBe(true);
    expect(isEmbeddableVideoUrl("https://www.youtube.com/watch?v=abcdefghijk")).toBe(false);
    expect(isEmbeddableVideoUrl("https://evil.example/embed/abcdefghijk")).toBe(false);
    expect(isEmbeddableVideoUrl("https://www.youtube-nocookie.com/embed/abcdefghijk?x=<script>")).toBe(false);
  });
});

describe("library search", () => {
  it("matches every word, case-insensitively, in any order", () => {
    expect(matchesQuery("Barbell back squat", "squat bar")).toBe(true);
    expect(matchesQuery("Barbell back squat", "  ")).toBe(true);
    expect(matchesQuery("Barbell back squat", "front squat")).toBe(false);
  });
});
