/**
 * Lane-local types for the form check. Pure types and constants only: no React, no browser APIs.
 *
 * Pipeline: PoseSequence -> Track (geometry) -> RepResult (reps) -> QualityResult (quality)
 *           -> SetMetrics (metrics) -> RuleResult (rules) -> FormCheckReport (report).
 */
import type { CitationId, ExerciseId, FormFinding, FormReport } from "@/shared/types";

/** Bump whenever a threshold, band or gate changes, so stored reports can be told apart. */
export const ANALYSER_VERSION = "1.1.0";

export type CameraView = "side"; // v1 supports side only
export type Family = "squat" | "hinge" | "push_up";
export type Confidence = "high" | "medium" | "low";
export type EvidenceClass = "evidence" | "convention";
export type Side = "left" | "right";

/** One sampled frame. x,y are normalised image coordinates (0..1, y down). */
export interface PoseFrame {
  /** Seconds into the clip. */
  t: number;
  found: boolean;
  /** 33 MediaPipe landmarks; [] when found is false. v = visibility 0..1. */
  pts: { x: number; y: number; v: number }[];
}

/** Everything the pure pipeline needs from the browser. Holds no image data. */
export interface PoseSequence {
  frames: PoseFrame[];
  /** videoWidth / videoHeight of the upright frame. */
  aspect: number;
  /** Sampling rate of `frames` (15). */
  fps: number;
}

export type Joint = "shoulder" | "elbow" | "wrist" | "hip" | "knee" | "ankle" | "heel" | "toe";
export interface Pt {
  x: number;
  y: number;
}

/**
 * Near-side landmarks, one entry per frame of the sequence (same indices as `seq.frames`).
 * Coordinates are aspect-corrected (x multiplied by `aspect`, so one unit = frame height on
 * both axes) and smoothed. An entry is null where the landmark was missing or its visibility
 * was under 0.5 and the gap was too long to interpolate.
 */
export interface Track {
  side: Side;
  aspect: number;
  t: number[];
  pts: Record<Joint, (Pt | null)[]>;
  /** Raw visibility per frame (0 where no pose was found). */
  vis: Record<Joint, number[]>;
  /** +1 when the lifter faces image-right (toe.x > heel.x), -1 image-left, 0 unknown. */
  facing: 1 | -1 | 0;
}

export interface Rep {
  index: number;
  startT: number;
  /** Time of the deepest point (squat/push-up: lowest; hinge: most trunk lean). */
  bottomT: number;
  endT: number;
}

export interface RepResult {
  reps: Rep[];
  /** 95th minus 5th percentile of the driving signal (body lengths, or degrees for hinge). */
  swing: number;
  minSwing: number;
  /** Near-side shoulder-to-ankle length in frame-height units; null when it cannot be measured. */
  bodyLength: number | null;
}

export type GateId =
  | "person_found"
  | "in_frame"
  | "big_enough"
  | "side_on"
  | "near_side_visible"
  | "reps_found"
  | "camera_still";

export interface GateResult {
  id: GateId;
  /** Short label for the checklist, e.g. "Filmed from the side". */
  label: string;
  passed: boolean;
  /** User-facing fix, shown when the gate failed. */
  message: string;
  /** The measured value behind the decision, when there is one (NaN/undefined = could not measure). */
  value?: number;
  /**
   * true = a failure of this gate can never be bypassed with "Analyse anyway" (camera view,
   * size, no reps). The gate fails closed: "could not be confirmed" counts as failed.
   */
  blocking: boolean;
}

export interface QualityResult {
  gates: GateResult[];
  /** Every gate passed. */
  passed: boolean;
  /** Some gate failed, but none of the failed ones is blocking. */
  canBypass: boolean;
  /** "medium" when the view is usable but not a clean profile; otherwise "high". */
  confidenceCap: Confidence;
}

/** Measurements for one rep. A value is null when it could not be measured. */
export interface RepMetrics {
  repIndex: number;
  bottomT: number;
  values: Record<string, number | null>;
  /** Lowest raw visibility among the landmarks used for that metric at the frames used (0..1). */
  visibility: Record<string, number>;
}

export interface SetMetrics {
  reps: RepMetrics[];
  /** Set-level values, e.g. depthSpread, depthRange, repDurationMedian. */
  set: Record<string, number | null>;
}

export interface CatalogCheck {
  /** Key in RepMetrics.values (scope "rep") or SetMetrics.set (scope "set"). */
  metric: string;
  /** "above": a fault when the value is greater than the threshold; "below": when smaller. */
  direction: "above" | "below";
  threshold: number;
  /** Tolerance band: within `band` of the threshold on either side is "can't tell". */
  band: number;
  scope: "rep" | "set";
  /** Set-scope checks: minimum number of reps before the check applies at all. */
  minReps?: number;
  /** Landmark visibility required for the check to apply (default 0.5). */
  minVisibility?: number;
  /** A fault this far past (in the fault direction) may be "major" at high confidence. */
  majorBeyond?: number;
  unit: "deg" | "s" | "ratio";
  /** Plain label for the measured value, e.g. "Thigh above level at the bottom". */
  label: string;
}

export interface CatalogEntry {
  id: string; // e.g. "squat-depth-shallow"
  family: Family | "all";
  /** When set, the entry applies only to these exercises. */
  appliesTo?: ExerciseId[];
  check: CatalogCheck;
  evidenceClass: EvidenceClass;
  /** Severity when it fires as a fault. Convention entries are always "minor". */
  severity: "minor" | "major";
  /** Highest confidence this entry may report (foot landmarks are capped at medium). */
  maxConfidence?: Confidence;
  title: string;
  /** Templated wording; {value}, {n} (reps where it applied) and {N} (reps) are replaced. */
  detailFault: string;
  /** When present, a clear pass emits a "good" finding with this id, title and wording. */
  good?: { id: string; title: string; detail: string; citationIds?: CitationId[] };
  /** What to say under "Couldn't tell" when the value is inside the band or unmeasurable. */
  undecidedText: string;
  /** Tutorial FormCue ids, priority order; the first one the exercise actually has is linked. */
  preferredCueIds: string[];
  citationIds: CitationId[];
}

export interface RawFinding {
  entry: CatalogEntry;
  outcome: "fault" | "good";
  severity: "good" | "minor" | "major";
  confidence: Confidence;
  /** Representative measured value (median over the reps where it fired / passed). */
  value?: number;
  atSec?: number;
  /** Reps where the outcome applied, and reps evaluated. */
  n: number;
  total: number;
}

export interface RuleContext {
  exerciseId: ExerciseId;
  /** false when the user chose "Analyse anyway": confidence is forced low, nothing is major. */
  gatesPassed: boolean;
  confidenceCap: Confidence;
}

export interface RuleResult {
  findings: RawFinding[];
  undecided: { catalogId: string; text: string }[];
  /** Number of catalog entries that applied to this exercise (the "N things this view can check"). */
  checked: number;
}

export interface FormCheckFinding extends FormFinding {
  catalogId: string;
  confidence: Confidence;
  evidenceClass: EvidenceClass;
  measured?: { label: string; value: number; unit: "deg" | "s" | "ratio" };
}

export interface FormCheckReport extends FormReport {
  id: string;
  findings: FormCheckFinding[];
  view: CameraView;
  /** Gates that failed, in plain words. Empty when all passed. */
  qualityIssues: string[];
  /** Things the rules checked and could not decide. */
  undecided: string[];
  /** One-paragraph overview. Templated, or reworded by the LLM (never adds facts). */
  summary: string;
  /** How many catalog checks applied to this exercise. */
  checkedCount: number;
  wording: "template" | "llm";
  analyserVersion: string;
}

/** Result of the pure pipeline for one clip. */
export type AnalysisOutcome =
  | { kind: "report"; report: FormCheckReport; quality: QualityResult; metrics: SetMetrics }
  /** A gate failed. `report` is absent: nothing is shown but the checklist and filming help. */
  | { kind: "blocked"; quality: QualityResult; canBypass: boolean };
