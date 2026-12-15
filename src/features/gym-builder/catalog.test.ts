import { describe, expect, it } from "vitest";
import { isEquipmentTypeId } from "@/shared/equipment-types";
import { CATALOG_EXCLUDED, GYM_CATALOG, getCatalogEntry, searchCatalog } from "./catalog";
import { EMPTY_STATE, cloneCatalogEntry } from "./store";
import type { CatalogConfidence } from "./types";

const CONFIDENCES: CatalogConfidence[] = ["high", "medium", "low"];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function isRealDay(day: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === day;
}

describe("gym catalog integrity", () => {
  it("has entries with unique kebab-case ids", () => {
    expect(GYM_CATALOG.length).toBeGreaterThan(0);
    const ids = GYM_CATALOG.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id, id).toMatch(KEBAB);
  });

  it.each(GYM_CATALOG.map((e) => [e.id, e] as const))("%s is well-formed", (_id, entry) => {
    expect(entry.name.trim()).not.toBe("");
    expect(entry.region.trim()).not.toBe("");
    expect(entry.summary.trim()).not.toBe("");
    expect(["chain", "membership_tier", "single_club"]).toContain(entry.kind);
    expect(CONFIDENCES).toContain(entry.confidence);
    expect(entry.confidenceReason.trim()).not.toBe("");

    // sources
    expect(entry.sources.length).toBeGreaterThanOrEqual(1);
    for (const source of entry.sources) {
      expect(source.url.startsWith("https://"), source.url).toBe(true);
      expect(() => new URL(source.url)).not.toThrow();
      expect(new URL(source.url).protocol).toBe("https:");
      expect(source.title.trim()).not.toBe("");
      expect(source.publisher.trim()).not.toBe("");
      expect(isRealDay(source.retrievedOn), source.retrievedOn).toBe(true);
    }
    expect(new Set(entry.sources.map((s) => s.url)).size).toBe(entry.sources.length);

    // equipment
    expect(entry.equipment.length).toBeGreaterThanOrEqual(1);
    const typeIds = entry.equipment.map((e) => e.typeId);
    expect(new Set(typeIds).size, `duplicate typeId in ${entry.id}`).toBe(typeIds.length);
    for (const item of entry.equipment) {
      expect(isEquipmentTypeId(item.typeId), `${entry.id}: ${item.typeId}`).toBe(true);
      expect(item.evidence.trim(), `${entry.id}: ${item.typeId} evidence`).not.toBe("");
      expect(CONFIDENCES).toContain(item.confidence);
      expect(item.sourceIdx.length).toBeGreaterThanOrEqual(1);
      expect(new Set(item.sourceIdx).size).toBe(item.sourceIdx.length);
      for (const idx of item.sourceIdx) {
        expect(Number.isInteger(idx)).toBe(true);
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(entry.sources.length);
      }
      if (item.count !== undefined) {
        expect(Number.isInteger(item.count)).toBe(true);
        expect(item.count).toBeGreaterThanOrEqual(1);
      }
      if (item.brand !== undefined) expect(item.brand.trim()).not.toBe("");
    }

    // unmapped
    for (const item of entry.unmapped) {
      expect(item.name.trim()).not.toBe("");
      expect(item.evidence.trim()).not.toBe("");
      expect(item.sourceIdx.length).toBeGreaterThanOrEqual(1);
      for (const idx of item.sourceIdx) {
        expect(Number.isInteger(idx)).toBe(true);
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(entry.sources.length);
      }
    }

    // every source is cited by something
    const cited = new Set([...entry.equipment, ...entry.unmapped].flatMap((i) => i.sourceIdx));
    entry.sources.forEach((_, idx) => expect(cited.has(idx), `${entry.id}: source ${idx} is never cited`).toBe(true));

    // caveats
    expect(entry.caveats.length).toBeGreaterThanOrEqual(1);
    for (const caveat of entry.caveats) expect(caveat.trim()).not.toBe("");
    expect(
      entry.caveats.some((c) => /varies by location/i.test(c)),
      `${entry.id} must warn that equipment varies by location`,
    ).toBe(true);
  });

  it("does not rate an item above its entry when the entry is low confidence", () => {
    for (const entry of GYM_CATALOG) {
      if (entry.confidence !== "low") continue;
      for (const item of entry.equipment) expect(item.confidence, `${entry.id}: ${item.typeId}`).toBe("low");
    }
  });

  it("records exclusions with a reason and what was tried", () => {
    expect(CATALOG_EXCLUDED.length).toBeGreaterThan(0);
    const names = CATALOG_EXCLUDED.map((x) => x.name);
    expect(new Set(names).size).toBe(names.length);
    for (const excluded of CATALOG_EXCLUDED) {
      expect(excluded.name.trim()).not.toBe("");
      expect(excluded.reason.trim()).not.toBe("");
      expect(excluded.tried.length).toBeGreaterThanOrEqual(1);
      for (const attempt of excluded.tried) expect(attempt.trim()).not.toBe("");
    }
    // An excluded chain must not also be an entry.
    const entryNames = new Set(GYM_CATALOG.map((e) => e.name.toLowerCase()));
    for (const name of names) expect(entryNames.has(name.toLowerCase())).toBe(false);
  });
});

describe("catalog lookup", () => {
  it("getCatalogEntry finds by id and returns undefined otherwise", () => {
    for (const entry of GYM_CATALOG) expect(getCatalogEntry(entry.id)).toBe(entry);
    expect(getCatalogEntry("no-such-gym")).toBeUndefined();
    expect(getCatalogEntry("")).toBeUndefined();
  });

  it("searchCatalog returns everything for an empty or blank query, as a copy", () => {
    expect(searchCatalog("")).toEqual(GYM_CATALOG);
    expect(searchCatalog("   ")).toEqual(GYM_CATALOG);
    expect(searchCatalog("")).not.toBe(GYM_CATALOG);
  });

  it("searchCatalog matches name and region, case- and accent-insensitively", () => {
    const first = GYM_CATALOG[0];
    expect(searchCatalog(first.name.toUpperCase())).toContain(first);
    expect(searchCatalog(`  ${first.name.slice(0, 4).toLowerCase()} `)).toContain(first);
    for (const entry of GYM_CATALOG) {
      expect(searchCatalog(entry.name)).toContain(entry);
      expect(searchCatalog(entry.region)).toContain(entry);
    }
    // "EōS" is findable without typing the macron.
    const eos = getCatalogEntry("eos-fitness");
    if (eos) expect(searchCatalog("eos")).toContain(eos);
    expect(searchCatalog("zzzz-not-a-gym")).toEqual([]);
  });

  it("searchCatalog requires every word to match", () => {
    const entry = GYM_CATALOG[0];
    expect(searchCatalog(`${entry.name} zzzz`)).toEqual([]);
  });
});

describe("cloning catalog entries into an inventory", () => {
  it.each(GYM_CATALOG.map((e) => [e.id, e] as const))("%s clones to one catalog item per equipment row", (_id, entry) => {
    const result = cloneCatalogEntry(EMPTY_STATE, entry);
    expect(result.gym.name).toBe(entry.name);
    expect(result.gym.catalogRef).toBe(entry.id);
    expect(result.items).toHaveLength(entry.equipment.length);
    expect(result.items.map((i) => i.typeId)).toEqual(entry.equipment.map((e) => e.typeId));
    for (const [index, item] of result.items.entries()) {
      const row = entry.equipment[index];
      expect(item.source).toBe("catalog");
      expect(item.gymId).toBe(result.gym.id);
      // Never invents a number: published count, else the minimum "it exists".
      expect(item.quantity).toBe(row.count ?? 1);
      expect(result.state.needsReview[item.id]).toBe(true);
    }
    expect(EMPTY_STATE.gyms).toHaveLength(0);
    expect(EMPTY_STATE.items).toHaveLength(0);
  });
});
