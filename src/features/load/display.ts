/** Pure display helpers for LoadHint / SetLogger (no React), so they can be unit-tested. */
import type { LoadRecommendation, LoadSpec, RepRange, SetLog } from "@/shared/types";
import { formatLoad, tidy } from "./snap";

/** "6–10", or "8" when min and max are equal. */
export const repRangeLabel = (r: RepRange) => (r.min === r.max ? `${r.min}` : `${r.min}–${r.max}`);

/**
 * Exercises prescribed by reps rather than a weight: bodyweight or band equipment, or (with no equipment
 * spec) a history logged entirely at load 0. Same rule `recommendLoadAt` uses.
 */
export function repTargetKind(loadSpec: LoadSpec | undefined, ownHistory: Pick<SetLog, "load">[]): "bodyweight" | "bands" | null {
  if (loadSpec?.kind === "bands") return "bands";
  if (loadSpec?.kind === "bodyweight") return "bodyweight";
  if (!loadSpec && ownHistory.length > 0 && ownHistory.every((l) => l.load === 0)) return "bodyweight";
  return null;
}

/** The one-line LoadHint headline. */
export function loadHintHeadline(
  rec: Pick<LoadRecommendation, "load" | "unit">,
  repRange: RepRange,
  loadSpec: LoadSpec | undefined,
  kind: "bodyweight" | "bands" | null,
): string {
  if (rec.load !== null) return `Use about ${formatLoad(rec.load, rec.unit)}${loadSpec?.kind === "fixed_set" ? " each" : ""}`;
  if (kind === "bodyweight") return `Bodyweight: aim for ${repRangeLabel(repRange)} reps`;
  if (kind === "bands") return `Bands: aim for ${repRangeLabel(repRange)} reps`;
  return "Find your weight with a short ramp-up";
}

/** Reps placeholder: the prescribed range when the planner passes one, else the user's goals range. */
export const repsPlaceholder = (prescribed: RepRange | undefined, goalsRange: RepRange) => repRangeLabel(prescribed ?? goalsRange);

/** How SetLogger's weight field behaves for this equipment. */
export function weightField(
  loadSpec: LoadSpec | undefined,
  defaultLoad: number | undefined,
  lastLoadInUnit: number | undefined,
): { label: string; optional: boolean; initial: string } {
  if (loadSpec?.kind === "bodyweight") {
    // Added weight only: default 0 unless a default or an earlier weighted set says otherwise.
    const v = defaultLoad ?? lastLoadInUnit ?? 0;
    return { label: "Added weight (optional)", optional: true, initial: String(tidy(v)) };
  }
  const v = defaultLoad ?? lastLoadInUnit;
  return { label: "Weight", optional: false, initial: v !== undefined ? String(tidy(v)) : "" };
}

/** Parses the weight field. An empty optional field means 0; otherwise empty or invalid is null. */
export function parseWeight(text: string, optional: boolean): number | null {
  const t = text.trim().replace(",", ".");
  if (t === "") return optional ? 0 : null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : null;
}
