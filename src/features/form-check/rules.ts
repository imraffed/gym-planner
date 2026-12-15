/**
 * The rule engine: per-rep measurements + catalog entries -> findings, "couldn't tell" lines
 * and the count of checks that applied. Pure.
 *
 * Three zones per value, for a threshold T and band B (shown for direction "above"):
 *   value >  T + B  -> fault
 *   value <= T - B  -> clear pass
 *   otherwise       -> undecided
 * A value that is missing, not finite, or seen with too little visibility is "unmeasured",
 * which can only ever lead to "couldn't tell": never to a pass and never to a fault.
 */
import { DISPLAY_METRIC } from "./catalog";
import type {
  CatalogCheck,
  CatalogEntry,
  Confidence,
  RawFinding,
  RepMetrics,
  RuleContext,
  RuleResult,
  SetMetrics,
} from "./types";

type Zone = "fault" | "undecided" | "pass";
type RepStatus = Zone | "unmeasured";

const DEFAULT_MIN_VISIBILITY = 0.5;
const HIGH_VISIBILITY = 0.8;
const LOW_VISIBILITY = 0.6;

const RANK: Record<Confidence, number> = { low: 0, medium: 1, high: 2 };
const minConfidence = (a: Confidence, b: Confidence): Confidence => (RANK[a] <= RANK[b] ? a : b);

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/** How far the value is into the fault side of the threshold (negative = on the good side). */
function pastThreshold(check: CatalogCheck, value: number): number {
  return check.direction === "above" ? value - check.threshold : check.threshold - value;
}

function zoneOf(check: CatalogCheck, value: number): Zone {
  const d = pastThreshold(check, value);
  if (d > check.band) return "fault";
  if (d <= -check.band) return "pass";
  return "undecided";
}

function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

interface RepEval {
  rep: RepMetrics;
  status: RepStatus;
  value: number | null;
  visibility: number;
}

function evalRep(check: CatalogCheck, rep: RepMetrics): RepEval {
  const value = rep.values[check.metric];
  const visibility = rep.visibility[check.metric];
  // A missing visibility entry is treated as not visible: fail closed.
  if (!isNum(value) || !isNum(visibility) || visibility < (check.minVisibility ?? DEFAULT_MIN_VISIBILITY)) {
    return { rep, status: "unmeasured", value: null, visibility: isNum(visibility) ? visibility : 0 };
  }
  return { rep, status: zoneOf(check, value), value, visibility };
}

function confidenceFor(args: {
  entry: CatalogEntry;
  ctx: RuleContext;
  /** Lowest visibility among the reps behind the outcome (1 for set-level values). */
  visibility: number;
  /** Distance of the representative value from the threshold, on the outcome's side. */
  distance: number;
  /** Share of all reps where the outcome applied. */
  share: number;
}): Confidence {
  const { entry, ctx, visibility, distance, share } = args;
  let c: Confidence;
  if (!ctx.gatesPassed || visibility < LOW_VISIBILITY || share < 0.5) c = "low";
  else if (visibility >= HIGH_VISIBILITY && distance > 2 * entry.check.band && share >= 0.75) c = "high";
  else c = "medium";
  c = minConfidence(c, ctx.confidenceCap);
  if (entry.maxConfidence) c = minConfidence(c, entry.maxConfidence);
  return c;
}

function faultSeverity(entry: CatalogEntry, ctx: RuleContext, confidence: Confidence, value: number): "minor" | "major" {
  // Convention entries, low confidence and "Analyse anyway" are never more than minor.
  if (entry.evidenceClass !== "evidence" || confidence !== "high" || !ctx.gatesPassed) return "minor";
  if (entry.severity === "major") return "major";
  const { majorBeyond, direction } = entry.check;
  // majorBeyond is an absolute value of the metric (45 degrees of thigh angle), not an offset.
  if (majorBeyond !== undefined && (direction === "above" ? value > majorBeyond : value < majorBeyond)) return "major";
  return "minor";
}

function makeFinding(args: {
  entry: CatalogEntry;
  ctx: RuleContext;
  outcome: "fault" | "good";
  /** The value that decided the outcome. */
  decided: number;
  /** The value to show (usually the same). */
  shown: number;
  visibility: number;
  n: number;
  total: number;
  atSec?: number;
}): RawFinding {
  const { entry, ctx, outcome, decided, shown, visibility, n, total, atSec } = args;
  const distance = Math.abs(pastThreshold(entry.check, decided));
  const confidence = confidenceFor({ entry, ctx, visibility, distance, share: total > 0 ? n / total : 0 });
  const severity = outcome === "good" ? "good" : faultSeverity(entry, ctx, confidence, decided);
  return { entry, outcome, severity, confidence, value: shown, n, total, ...(atSec !== undefined ? { atSec } : {}) };
}

type EntryOutcome = { kind: "finding"; finding: RawFinding } | { kind: "undecided" } | { kind: "nothing" };

function evaluateRepEntry(entry: CatalogEntry, metrics: SetMetrics, ctx: RuleContext): EntryOutcome {
  const evals = metrics.reps.map((rep) => evalRep(entry.check, rep));
  const total = evals.length;
  if (total === 0) return { kind: "undecided" };

  const faults = evals.filter((e) => e.status === "fault");
  const measured = evals.filter((e) => e.status !== "unmeasured");
  const lastIsFault = evals[total - 1].status === "fault";
  // Half of the reps that could be evaluated, or the last rep plus one other (fatigue).
  const fires =
    faults.length > 0 && (faults.length * 2 >= measured.length || (lastIsFault && faults.length >= 2));

  if (fires) {
    const value = median(faults.map((e) => e.value as number));
    return {
      kind: "finding",
      finding: makeFinding({
        entry,
        ctx,
        outcome: "fault",
        decided: value,
        shown: value,
        visibility: Math.min(...faults.map((e) => e.visibility)),
        n: faults.length,
        total,
        atSec: faults[0].rep.bottomT,
      }),
    };
  }

  // "Good" and "nothing to report" both need every single rep measured and clearly passing.
  const allPass = evals.every((e) => e.status === "pass");
  if (!allPass) return { kind: "undecided" };
  if (!entry.good) return { kind: "nothing" };

  const value = median(evals.map((e) => e.value as number));
  return {
    kind: "finding",
    finding: makeFinding({
      entry,
      ctx,
      outcome: "good",
      decided: value,
      shown: value,
      visibility: Math.min(...evals.map((e) => e.visibility)),
      n: total,
      total,
    }),
  };
}

function evaluateSetEntry(entry: CatalogEntry, metrics: SetMetrics, ctx: RuleContext): EntryOutcome {
  const total = metrics.reps.length;
  const value = metrics.set[entry.check.metric];
  if (!isNum(value)) return { kind: "undecided" };

  const zone = zoneOf(entry.check, value);
  if (zone === "undecided") return { kind: "undecided" };
  if (zone === "pass" && !entry.good) return { kind: "nothing" };

  const displayKey = DISPLAY_METRIC[entry.id];
  const display = displayKey ? metrics.set[displayKey] : value;
  // Never show the deciding value under the shown value's label: no shown value, no finding.
  if (!isNum(display)) return { kind: "undecided" };
  return {
    kind: "finding",
    finding: makeFinding({
      entry,
      ctx,
      outcome: zone === "fault" ? "fault" : "good",
      decided: value,
      shown: display,
      // Set-level values carry no visibility of their own.
      visibility: 1,
      n: total,
      total,
    }),
  };
}

export function evaluateRules(entries: CatalogEntry[], metrics: SetMetrics, ctx: RuleContext): RuleResult {
  const findings: RawFinding[] = [];
  const undecided: { catalogId: string; text: string }[] = [];
  let checked = 0;

  for (const entry of entries) {
    const { check } = entry;
    // Under minReps a set-level check does not apply at all: it is not one of the things checked.
    if (check.scope === "set" && check.minReps !== undefined && metrics.reps.length < check.minReps) continue;
    checked += 1;

    const outcome =
      check.scope === "set" ? evaluateSetEntry(entry, metrics, ctx) : evaluateRepEntry(entry, metrics, ctx);
    if (outcome.kind === "finding") findings.push(outcome.finding);
    else if (outcome.kind === "undecided") undecided.push({ catalogId: entry.id, text: entry.undecidedText });
  }

  return { findings, undecided, checked };
}
