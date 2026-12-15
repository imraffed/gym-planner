/**
 * Turns rule results into the stored report: templated wording, the "couldn't tell" list and
 * the limitations that are always stated. Pure; adds no finding of its own.
 */
import { listFormCueIds } from "@/features/tutorials";
import type { CitationId, ExerciseId } from "@/shared/types";
import { EXERCISE_LIMITATIONS, FIXED_LIMITATIONS } from "./catalog";
import { getAnalysable } from "./exercises";
import {
  ANALYSER_VERSION,
  type CatalogCheck,
  type FormCheckFinding,
  type FormCheckReport,
  type QualityResult,
  type RawFinding,
  type Rep,
  type RuleResult,
} from "./types";

export const MEDICAL_LINE = "General fitness information, not medical advice.";
export const ESTIMATE_LINE =
  "This is an automated estimate from one camera. It is not a coach's or clinician's assessment.";
export const PUSH_UP_UNTESTED_LINE =
  "Push-up analysis has been tried on only one real video; treat its results as rough.";

/** A cue that implies a judgement about the spine is never linked, whatever a catalog entry lists. */
const NEVER_LINKED_CUES = new Set(["neutral-spine"]);

const SEVERITY_ORDER: Record<FormCheckFinding["severity"], number> = { major: 0, minor: 1, good: 2 };

function roundFor(unit: CatalogCheck["unit"], value: number): number {
  if (unit === "deg") return Math.round(value);
  if (unit === "s") return Math.round(value * 10) / 10;
  return Math.round(value * 100) / 100;
}

function fill(template: string, raw: RawFinding, shown: number | undefined): string {
  return template
    .replaceAll("{value}", shown === undefined ? "?" : String(shown))
    .replaceAll("{n}", String(raw.n))
    .replaceAll("{N}", String(raw.total));
}

function toFinding(raw: RawFinding, cueIds: Set<string>): FormCheckFinding {
  const { entry } = raw;
  const isGood = raw.outcome === "good" && entry.good !== undefined;
  const shown =
    raw.value !== undefined && Number.isFinite(raw.value) ? roundFor(entry.check.unit, raw.value) : undefined;
  const relatedCueId = entry.preferredCueIds.find((id) => cueIds.has(id) && !NEVER_LINKED_CUES.has(id));
  // A good finding that makes a claim keeps the entry's sources when it lists none of its own.
  const citationIds: CitationId[] = isGood ? (entry.good?.citationIds ?? entry.citationIds) : entry.citationIds;

  return {
    catalogId: isGood && entry.good ? entry.good.id : entry.id,
    severity: raw.severity,
    title: isGood && entry.good ? entry.good.title : entry.title,
    detail: fill(isGood && entry.good ? entry.good.detail : entry.detailFault, raw, shown),
    kind: entry.evidenceClass === "convention" ? "coaching" : "evidence",
    evidenceClass: entry.evidenceClass,
    confidence: raw.confidence,
    citationIds: [...citationIds],
    ...(raw.atSec !== undefined ? { atSec: raw.atSec } : {}),
    ...(relatedCueId !== undefined ? { relatedCueId } : {}),
    ...(shown !== undefined ? { measured: { label: entry.check.label, value: shown, unit: entry.check.unit } } : {}),
  };
}

export function buildSummary(repCount: number, findings: FormCheckFinding[], checked: number, undecided = 0): string {
  const reps = `Counted ${repCount} ${repCount === 1 ? "rep" : "reps"}.`;
  const faults = findings.filter((f) => f.severity !== "good");
  // "Not flagged" must not read as a pass when some checks could not be decided.
  const cantTell = undecided > 0 ? ` ${undecided} of them couldn't be judged from this video.` : "";
  if (faults.length === 0) {
    return `${reps} None of the ${checked} things this view can check were flagged.${cantTell}`;
  }
  return `${reps} Flagged: ${faults.map((f) => f.title).join("; ")}.${undecided > 0 ? ` ${undecided} other ${undecided === 1 ? "check" : "checks"} couldn't be judged from this video.` : ""}`;
}

export function buildReport(args: {
  exerciseId: ExerciseId;
  reps: Rep[];
  rules: RuleResult;
  quality: QualityResult;
  /** "Analyse anyway" was used. */
  forced: boolean;
  now: Date;
  id: string;
}): FormCheckReport {
  const { exerciseId, reps, rules, quality, forced, now, id } = args;
  const exercise = getAnalysable(exerciseId);
  // Looked up at run time: the tutorials lane decides which cues exist.
  const cueIds = new Set(listFormCueIds(exerciseId));

  const findings = rules.findings
    .map((raw) => toFinding(raw, cueIds))
    // Stable sort: catalog order is kept within a severity.
    .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);

  const qualityIssues = quality.gates.filter((g) => !g.passed).map((g) => g.message);

  const limitations = [
    ESTIMATE_LINE,
    ...(exercise ? FIXED_LIMITATIONS[exercise.family] : []),
    ...(EXERCISE_LIMITATIONS[exerciseId] ?? []),
    ...(exercise?.family === "push_up" ? [PUSH_UP_UNTESTED_LINE] : []),
    ...(forced ? qualityIssues : []),
  ];

  return {
    id,
    exerciseId,
    repsDetected: reps.length,
    findings,
    limitations,
    createdAt: now.toISOString(),
    view: "side",
    qualityIssues,
    undecided: rules.undecided.map((u) => u.text),
    summary: buildSummary(reps.length, findings, rules.checked, rules.undecided.length),
    checkedCount: rules.checked,
    wording: "template",
    analyserVersion: ANALYSER_VERSION,
  };
}
