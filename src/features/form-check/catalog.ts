/**
 * The fixed fault catalog. A finding can only come from an entry in this file.
 *
 * Thresholds and bands are the build brief's starting values (docs/research/form-check/
 * BUILD-BRIEF.md section 8); bump ANALYSER_VERSION in types.ts when one changes.
 * Wording rules: evidence entries say no more than their citations' `supports` sentences;
 * convention entries only describe what was seen (no risk or injury language). Nothing here
 * may mention knees passing the toes or say the back rounded or stayed flat.
 */
import type { CitationId, ExerciseId } from "@/shared/types";
import { getAnalysable } from "./exercises";
import type { CatalogEntry, Family } from "./types";

/** One wording for in-band, mixed and unmeasurable, so the line is true in every case. */
const cantTell = (topic: string) =>
  `${topic}: couldn't tell from this video. The measurement was borderline, varied between reps, or wasn't clearly visible.`;

const SQUAT: CatalogEntry[] = [
  {
    id: "squat-depth-shallow",
    family: "squat",
    // Fault above 35, good at 10 or less, between is "can't tell". Above 50 may be major.
    // The brief's values were 30 and 45. The smoothing reads the bottom of a real squat 3-5
    // degrees shallower than the raw frame, which would eat half the band on the fault side,
    // so the fault side is moved out by 5. The "good" side is unchanged (the bias works against it).
    check: {
      metric: "thighAngle",
      direction: "above",
      threshold: 22.5,
      band: 12.5,
      scope: "rep",
      majorBeyond: 50,
      unit: "deg",
      label: "Thigh above level at the bottom",
    },
    evidenceClass: "evidence",
    severity: "minor",
    title: "Stopped above parallel",
    detailFault:
      "You stopped above parallel: your thigh was about {value}° short of level at the bottom. In a 10-week training study, full-depth squats built the glutes and inner thighs more than half squats. A literature review concluded that, with good technique and gradual loading, deep squats do not raise injury risk to the knee's passive tissues compared with half squats. Advice can differ if you already have knee pain.",
    good: {
      id: "squat-depth-ok",
      title: "Reached about parallel",
      detail: "Your thigh reached about level or lower on {n} of {N} reps.",
      citationIds: ["straub-2024-squat-biomechanics", "myer-2014-back-squat-assessment"],
    },
    undecidedText: cantTell("Squat depth"),
    preferredCueIds: ["squat-depth", "full-range-of-motion"],
    citationIds: [
      "straub-2024-squat-biomechanics",
      "kubo-2019-squat-depth-muscle-volume",
      "hartmann-2013-squat-depth-knee-spine-load",
    ],
  },
  {
    id: "squat-torso-lean",
    family: "squat",
    check: {
      metric: "trunkMinusShin",
      direction: "above",
      threshold: 25,
      band: 10,
      scope: "rep",
      unit: "deg",
      label: "Torso lean beyond shin lean at the bottom",
    },
    evidenceClass: "evidence",
    severity: "minor",
    title: "Torso leaned further forward than the shins",
    // The brief's "trade-off, not a proven injury risk" is left out: neither source supports it.
    detailFault:
      "Your torso leaned further forward than your shins at the bottom. That shifts work from the thighs to the hips and lower back.",
    undecidedText: cantTell("Torso lean compared with shin lean"),
    preferredCueIds: ["brace-trunk", "torso-still"],
    citationIds: ["straub-2024-squat-biomechanics", "myer-2014-back-squat-assessment"],
  },
  {
    id: "squat-hips-rise-first",
    family: "squat",
    check: {
      metric: "ascentTrunkChange",
      direction: "above",
      threshold: 15,
      band: 5,
      scope: "rep",
      unit: "deg",
      label: "Extra torso lean on the way up",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Hips rose faster than the shoulders",
    detailFault:
      "Coming out of the bottom, your hips rose faster than your shoulders, tipping your torso forward. Coaches usually cue hips and shoulders to rise together.",
    undecidedText: cantTell("Whether hips and shoulders rose together"),
    preferredCueIds: ["brace-trunk"],
    citationIds: ["myer-2014-back-squat-assessment"],
  },
  {
    id: "squat-heel-lift",
    family: "squat",
    // The brief gives no band; 0.1 of foot length is this build's starting value.
    check: {
      metric: "heelRise",
      direction: "above",
      threshold: 0.25,
      band: 0.1,
      scope: "rep",
      minVisibility: 0.8,
      unit: "ratio",
      label: "Heel lift as a share of foot length",
    },
    evidenceClass: "convention",
    severity: "minor",
    maxConfidence: "medium",
    title: "Heels appeared to lift",
    detailFault:
      "Your heels appeared to lift at the bottom. Foot landmarks are the least reliable, so check the video yourself.",
    undecidedText: cantTell("Whether your heels stayed down"),
    preferredCueIds: ["heels-down", "feet-planted"],
    citationIds: ["myer-2014-back-squat-assessment"],
  },
  {
    id: "squat-depth-inconsistent",
    family: "squat",
    // Decided on depthSpread (SD); the value shown is depthRange (see DISPLAY_METRIC).
    check: {
      metric: "depthSpread",
      direction: "above",
      threshold: 10,
      band: 3,
      scope: "set",
      minReps: 3,
      unit: "deg",
      label: "Difference between deepest and shallowest rep",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Depth varied between reps",
    detailFault: "Your depth varied between reps (deepest and shallowest differed by about {value}°).",
    undecidedText: cantTell("Whether your depth was consistent"),
    preferredCueIds: ["squat-depth"],
    citationIds: [],
  },
];

const HINGE: CatalogEntry[] = [
  {
    id: "hinge-knee-bend-rdl",
    family: "hinge",
    appliesTo: ["romanian-deadlift"],
    check: {
      metric: "kneeFlexionBottom",
      direction: "above",
      threshold: 60,
      band: 10,
      scope: "rep",
      unit: "deg",
      label: "Knee bend at the bottom",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Knees bent a lot at the bottom",
    // Second sentence narrowed to what the Lee 2018 EMG study measured (activity, not results).
    detailFault:
      "Your knees bent a lot at the bottom (about {value}°), which turns this toward a squat. A Romanian deadlift is usually coached with the knees only slightly bent; in an EMG study it produced much less activity in a front-thigh muscle (rectus femoris) than a conventional deadlift.",
    undecidedText: cantTell("How much your knees bent at the bottom"),
    preferredCueIds: ["knee-angle-fixed", "hip-hinge-pattern"],
    citationIds: ["lee-2018-conventional-vs-romanian-deadlift"],
  },
  {
    id: "hinge-incomplete-lockout",
    family: "hinge",
    check: {
      metric: "hipAngleTop",
      direction: "below",
      threshold: 165,
      band: 10,
      scope: "rep",
      unit: "deg",
      label: "Hip angle at the top (180 is a straight line)",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Didn't stand fully upright at the top",
    detailFault: "You didn't stand fully upright at the top of each rep.",
    undecidedText: cantTell("Whether you stood fully upright at the top"),
    preferredCueIds: ["full-hip-extension", "full-lockout"],
    citationIds: [],
  },
  {
    id: "hinge-lean-back",
    family: "hinge",
    check: {
      metric: "leanBackTop",
      direction: "above",
      threshold: 15,
      band: 5,
      scope: "rep",
      unit: "deg",
      label: "Lean back past upright at the top",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Leaned back at the top",
    detailFault: "You leaned back past upright at the top. Standing tall is enough to finish the rep.",
    undecidedText: cantTell("Whether you leaned back at the top"),
    preferredCueIds: [], // "no-lumbar-hyperextension" would imply a spine judgement
    citationIds: [],
  },
];

const PUSH_UP: CatalogEntry[] = [
  {
    id: "pushup-hip-sag",
    family: "push_up",
    // hipSagDeg = 180 - bodyLineBottom when the hip is below the line: > 20 is the brief's < 160.
    check: {
      metric: "hipSagDeg",
      direction: "above",
      threshold: 20,
      band: 10,
      scope: "rep",
      unit: "deg",
      label: "Hips below the shoulder-to-ankle line at the bottom",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Hips dropped below the body line",
    detailFault:
      "Your hips dropped below the line from shoulders to ankles. Coaches cue a straight line from head to heels.",
    undecidedText: cantTell("Whether your hips dropped"),
    preferredCueIds: ["straight-body-line", "brace-trunk"],
    citationIds: [],
  },
  {
    id: "pushup-hip-pike",
    family: "push_up",
    check: {
      metric: "hipPikeDeg",
      direction: "above",
      threshold: 20,
      band: 10,
      scope: "rep",
      unit: "deg",
      label: "Hips above the shoulder-to-ankle line at the bottom",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Hips raised above the body line",
    detailFault: "Your hips were raised above the line from shoulders to ankles, which shortens the movement.",
    undecidedText: cantTell("Whether your hips were raised"),
    preferredCueIds: ["straight-body-line"],
    citationIds: [],
  },
  {
    id: "pushup-shallow",
    family: "push_up",
    check: {
      metric: "depthRatio",
      direction: "above",
      threshold: 0.35,
      band: 0.15,
      scope: "rep",
      unit: "ratio",
      label: "Shoulder height above the elbow at the bottom, as a share of upper-arm length",
    },
    evidenceClass: "evidence",
    severity: "minor",
    title: "Stopped short at the bottom",
    detailFault:
      "You stopped short at the bottom: your shoulders stayed well above elbow height. Across resistance exercises in general, a meta-analysis found fuller range of motion builds more strength; it was not specific to push-ups.",
    undecidedText: cantTell("Push-up depth"),
    preferredCueIds: ["full-range-of-motion"],
    citationIds: ["pallares-2021-range-of-motion"],
  },
  {
    id: "pushup-no-lockout",
    family: "push_up",
    check: {
      metric: "elbowAngleTop",
      direction: "below",
      threshold: 150,
      band: 15,
      scope: "rep",
      unit: "deg",
      label: "Elbow angle at the top (180 is straight)",
    },
    evidenceClass: "convention",
    severity: "minor",
    title: "Arms not straightened at the top",
    detailFault: "You didn't straighten your arms at the top.",
    undecidedText: cantTell("Whether your arms straightened at the top"),
    preferredCueIds: ["full-lockout", "full-arm-extension"],
    citationIds: [],
  },
];

const ALL: CatalogEntry[] = [
  {
    id: "tempo-info",
    family: "all",
    // Over 10 s fires, 8 s or less is the "good" line, between is "can't tell".
    check: {
      metric: "repDurationMedian",
      direction: "above",
      threshold: 9,
      band: 1,
      scope: "set",
      unit: "s",
      label: "Typical time per rep",
    },
    evidenceClass: "evidence",
    severity: "minor",
    title: "Very slow reps",
    // Says only that the reps fall outside the range the meta-analysis found similar.
    detailFault:
      "Reps took about {value} s each. Very slow reps (over 10 seconds each) appeared to be worse for muscle growth in a meta-analysis, though its authors note there are few controlled studies.",
    good: {
      id: "tempo-ok",
      title: "Rep speed",
      detail:
        "Reps took about {value} s each. In a meta-analysis, anything from about half a second to 8 seconds per rep built muscle similarly when sets were taken to failure.",
    },
    undecidedText: cantTell("Rep speed"),
    preferredCueIds: ["controlled-lowering"],
    citationIds: ["schoenfeld-2015-repetition-duration"],
  },
];

export const CATALOG: CatalogEntry[] = [...SQUAT, ...HINGE, ...PUSH_UP, ...ALL];

/**
 * Entries whose shown value is a different metric from the one that decides them.
 * (CatalogCheck has no field for this; the check's `label` describes the shown value.)
 */
export const DISPLAY_METRIC: Record<string, string> = {
  "squat-depth-inconsistent": "depthRange",
};

/** The entries that apply to one exercise: its family's and the "all" ones, filtered by appliesTo. */
export function entriesFor(exerciseId: ExerciseId): CatalogEntry[] {
  const exercise = getAnalysable(exerciseId);
  if (!exercise) return [];
  return CATALOG.filter(
    (e) => (e.family === exercise.family || e.family === "all") && (!e.appliesTo || e.appliesTo.includes(exerciseId)),
  );
}

/** Always stated for the family, after the automated-estimate line (added in report.ts). */
export const FIXED_LIMITATIONS: Record<Family, string[]> = {
  squat: [
    "This tool can't judge lower-back rounding: it tracks your shoulder and hip, not your spine.",
    "Knees caving inward and left-right balance can't be seen from the side.",
    "Bar position, bracing and foot pressure aren't visible to this analysis.",
  ],
  hinge: [
    "This tool can't judge whether your lower back rounded. Studies that measured lower-back position in lifters used X-ray video or sensors worn on the spine. This is the thing most people want checked, and this tool can't check it.",
    "How close the bar stayed to your legs isn't measured: the bar isn't tracked.",
    "Grip, bracing and left-right balance aren't visible to this analysis.",
  ],
  push_up: [
    "Elbow flare and hand width can't be seen from the side.",
    "Shoulder-blade movement isn't visible to this analysis.",
  ],
};

/** Extra limitation lines for single exercises (brief section 8). */
export const EXERCISE_LIMITATIONS: Record<ExerciseId, string[]> = {
  "barbell-back-squat": [
    "Plates and rack uprights can hide joints; if a finding looks wrong against the video, trust the video.",
  ],
};

/** Sources for the "why" behind a family's limitations (the hinge's X-ray and sensor studies). */
export const LIMITATION_SOURCES: Record<Family, CitationId[]> = {
  squat: [],
  hinge: ["cholewicki-1992-lumbar-flexion-heavy-lifts", "aasa-2022-lumbar-alignment-lifters"],
  push_up: [],
};
