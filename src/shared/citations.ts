/**
 * Merges every lane's citations into one registry. OWNED BY THE ORCHESTRATOR.
 * Lanes add entries to src/features/<lane>/citations.ts only.
 */
import type { Citation, CitationId } from "./types";
import { CITATIONS as gymBuilder } from "@/features/gym-builder/citations";
import { CITATIONS as availability } from "@/features/availability/citations";
import { CITATIONS as planner } from "@/features/planner/citations";
import { CITATIONS as load } from "@/features/load/citations";
import { CITATIONS as tutorials } from "@/features/tutorials/citations";
import { CITATIONS as formCheck } from "@/features/form-check/citations";

export const ALL_CITATIONS: Citation[] = [
  ...gymBuilder,
  ...availability,
  ...planner,
  ...load,
  ...tutorials,
  ...formCheck,
];

const byId = new Map<CitationId, Citation>();
for (const c of ALL_CITATIONS) if (!byId.has(c.id)) byId.set(c.id, c);

export const getCitation = (id: CitationId) => byId.get(id);

/** What the UI may show: verified sources only. */
export const getVerifiedCitations = (ids: CitationId[]) =>
  ids.map((id) => byId.get(id)).filter((c): c is Citation => !!c && c.verified);

/** Same id declared twice with a different DOI/PMID/title = a conflict to fix. */
export function findCitationConflicts(): string[] {
  const seen = new Map<CitationId, Citation>();
  const out: string[] = [];
  for (const c of ALL_CITATIONS) {
    const prev = seen.get(c.id);
    if (prev && (prev.doi !== c.doi || prev.pmid !== c.pmid || prev.title !== c.title)) out.push(c.id);
    seen.set(c.id, c);
  }
  return out;
}
