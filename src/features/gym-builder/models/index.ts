/** Brand/model catalog: aggregation and lookups. Data lives in one file per brand. */
import type { EquipmentTypeId } from "@/shared/types";
import * as cybexHoist from "./cybex-hoist";
import * as lifeFitness from "./life-fitness";
import * as matrix from "./matrix";
import * as precor from "./precor";
import * as rep from "./rep";
import * as rogue from "./rogue";
import * as technogym from "./technogym";
import * as titan from "./titan";
import type { EquipmentModel, ModelResearchGap } from "./types";

const FILES = [titan, rogue, rep, lifeFitness, technogym, matrix, precor, cybexHoist];

/**
 * Where we accept a fact from: the manufacturer's own site, its own storefronts, or its own
 * document hosts. Anything else (retailers, catalogue aggregators) is not a source here,
 * however plausible its numbers.
 */
export const OFFICIAL_SOURCE_PREFIXES = [
  "https://titan.fitness/",
  "https://www.roguefitness.com/",
  "https://www.roguecanada.ca/",
  "https://www.rogueeurope.eu/",
  "https://repfitness.com/",
  "https://www.lifefitness.com/",
  "https://www.technogym.com/",
  "https://www.matrixfitness.com/",
  // Johnson Health Tech owns Matrix; this is where Matrix's own brochure PDFs are served from.
  "https://assets.johnsonhealthtech.com/",
  "https://www.precor.com/",
  "https://static.precor.com/",
  "https://www.hoistfitness.com/",
  // Hoist's own spec-sheet buckets.
  "https://hoistfitnesscom.s3.amazonaws.com/",
  "https://storage.googleapis.com/hoist_products_public_data/",
];
export const isOfficialSource = (url: string) => OFFICIAL_SOURCE_PREFIXES.some((p) => url.startsWith(p));

/**
 * Remove unofficial sources from a model and everything that rested only on them. Returns
 * null when nothing official is left. When any source was removed we can no longer tell
 * which of the finer load numbers came from it, so only the headline figure the official
 * source prints (stack `max`) is kept; increments, minimums and starting resistances go.
 */
export function keepOfficialOnly(m: EquipmentModel): EquipmentModel | null {
  if (m.sources.every((s) => isOfficialSource(s.url))) return m;
  const remap = new Map<number, number>();
  const sources = m.sources.filter((s, i) => {
    if (!isOfficialSource(s.url)) return false;
    remap.set(i, remap.size);
    return true;
  });
  if (sources.length === 0) return null;
  const headline = (spec: NonNullable<EquipmentModel["loadSpec"]>) => {
    const out: NonNullable<EquipmentModel["loadSpec"]> = { unit: spec.unit, kind: spec.kind };
    if (spec.kind === "stack" && spec.max !== undefined) out.max = spec.max;
    return out;
  };
  const fix = <T extends { sourceIdx: number[] }>(list: T[]): T[] =>
    list.flatMap((x) => {
      const idx = x.sourceIdx.filter((i) => remap.has(i)).map((i) => remap.get(i)!);
      if (idx.length === 0) return [];
      const kept = { ...x, sourceIdx: idx } as T & { loadSpec?: EquipmentModel["loadSpec"]; loadSpecEvidence?: string };
      // Parts carry load numbers too: same rule as the model's own spec.
      if (kept.loadSpec) {
        kept.loadSpec = headline(kept.loadSpec);
        if (kept.loadSpec.max === undefined) delete kept.loadSpecEvidence;
      }
      return [kept];
    });
  const out: EquipmentModel = {
    ...m,
    sources,
    builtIn: fix(m.builtIn),
    attachments: fix(m.attachments),
    unmappedFeatures: fix(m.unmappedFeatures),
    notes: fix(m.notes),
    confidence: m.confidence === "high" ? "medium" : m.confidence,
    confidenceReason: `${m.confidenceReason} Details that came only from a retailer's copy of the spec table were left out.`,
  };
  if (m.loadSpec) {
    out.loadSpec = headline(m.loadSpec);
    if (out.loadSpec.max === undefined) delete out.loadSpecEvidence;
  }
  return out;
}

/** Models whose stack figure the page does not tie to one stack (per side vs combined). */
const AMBIGUOUS_STACK: Record<string, string> = {
  "life-fitness-dual-adjustable-pulley": "The page prints one stack figure and does not say whether it is per stack or both stacks together",
  "hammer-strength-dual-adjustable-pulley": "The page prints one stack figure and does not say whether it is per stack or both stacks together",
};

const PER_ARM = /per (work)?arm|does not say whether the starting weight is per arm/i;

/**
 * Lane-owner review rules, applied to every researched entry (the per-brand files keep what
 * the pages print; these rules decide what the app will use as a load setting):
 *  1. A starting resistance published PER ARM, or where the page does not say, is not used as
 *     `baseWeight` (LoadSpec.baseWeight is part of a logged TOTAL). The published line moves
 *     into `loadSpecNote` so the user still sees it.
 *  2. A stack figure that may be per side or combined is not used; it stays as a note.
 *  3. A discontinued line is low confidence (the page may no longer match units in gyms).
 *  4. A rack-mounted belt-squat attachment is not a belt squat machine: listed as
 *     "also available", not added (one rule for every brand).
 */
export function applyReviewRules(model: EquipmentModel): EquipmentModel {
  let m = model;
  if (/discontinued/i.test(m.confidenceReason) && m.confidence !== "low") m = { ...m, confidence: "low" };
  const beltSquat = m.attachments.filter((a) => a.typeId === "belt-squat-machine" && m.typeId !== "belt-squat-machine");
  if (beltSquat.length > 0)
    m = {
      ...m,
      attachments: m.attachments.filter((a) => !beltSquat.includes(a)),
      unmappedFeatures: [...m.unmappedFeatures, ...beltSquat.map((a) => ({ name: a.name, evidence: a.evidence, sourceIdx: a.sourceIdx }))],
    };
  const ambiguous = AMBIGUOUS_STACK[m.id];
  if (ambiguous && m.loadSpec) {
    const { loadSpec: _dropped, loadSpecEvidence, ...rest } = m;
    void _dropped;
    return { ...rest, loadSpecNote: [`Published: ${loadSpecEvidence}. ${ambiguous}, so it is not used as a weight setting.`, m.loadSpecNote].filter(Boolean).join(" ") };
  }
  if (m.loadSpec?.kind === "plate_loaded" && m.loadSpec.baseWeight !== undefined && PER_ARM.test(`${m.loadSpecEvidence ?? ""} ${m.loadSpecNote ?? ""}`)) {
    const { baseWeight: _base, ...spec } = m.loadSpec;
    void _base;
    return {
      ...m,
      loadSpec: spec,
      loadSpecEvidence: Object.keys(spec).length > 2 ? m.loadSpecEvidence : undefined,
      loadSpecNote: [`Published: ${m.loadSpecEvidence}. It is per arm (or the page does not say), so it is not used as the empty weight.`, m.loadSpecNote].filter(Boolean).join(" "),
    };
  }
  return m;
}

const RESEARCHED: EquipmentModel[] = FILES.flatMap((f) => f.MODELS);

/** Researched entries left out entirely because no official source backs them. */
export const EXCLUDED_BY_REVIEW: { id: string; brand: string; model: string; reason: string }[] = RESEARCHED.filter((m) => keepOfficialOnly(m) === null).map(
  (m) => ({ id: m.id, brand: m.brand, model: m.model, reason: `No source on the manufacturer's own site: ${m.sources.map((s) => s.url).join(", ")}` }),
);
/** Entries kept, but with retailer-only details stripped. */
export const TRIMMED_BY_REVIEW: string[] = RESEARCHED.filter((m) => {
  const kept = keepOfficialOnly(m);
  return kept !== null && kept !== m;
}).map((m) => m.id);

export const EQUIPMENT_MODELS: EquipmentModel[] = RESEARCHED.flatMap((m) => {
  const kept = keepOfficialOnly(m);
  return kept ? [applyReviewRules(kept)] : [];
});
export const MODEL_RESEARCH_GAPS: ModelResearchGap[] = FILES.flatMap((f) => f.GAPS);

const BY_ID = new Map(EQUIPMENT_MODELS.map((m) => [m.id, m]));
export const getModel = (id: string | undefined): EquipmentModel | undefined => (id ? BY_ID.get(id) : undefined);

/** Catalogued models of one equipment type, grouped by brand (brand order A-Z, models in file order). */
export function modelsForType(typeId: EquipmentTypeId, models: readonly EquipmentModel[] = EQUIPMENT_MODELS): { brand: string; models: EquipmentModel[] }[] {
  const byBrand = new Map<string, EquipmentModel[]>();
  for (const m of models) {
    if (m.typeId !== typeId) continue;
    const list = byBrand.get(m.brand);
    if (list) list.push(m);
    else byBrand.set(m.brand, [m]);
  }
  return [...byBrand.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([brand, list]) => ({ brand, models: list }));
}

export type { EquipmentModel, ModelPart, ModelResearchGap } from "./types";
