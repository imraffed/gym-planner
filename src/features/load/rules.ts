/**
 * Every number and every piece of cited wording that drives the load lane, in one place,
 * each next to the source that backs it. "Engineering choice" = a deliberately conservative
 * value that no fetched paper states; see docs/research/load/*.md.
 */
import type { CitationId, RepRange, TrainingGoal } from "@/shared/types";

export const DISCLAIMER = "General fitness information, not medical advice.";

export const RULES = {
  /** Reported RIR above this is computed as this value: estimates are off by more than 2 reps far from failure. */
  rirCap: 4, // cut-off is an engineering choice; direction from hackett-2017-erf-accuracy, zourdos-2021-intraset-rir
  /**
   * 1RM estimate: Epley form, w x (1 + r/30). At 10 reps or fewer the common equations agree closely and have
   * small average bias, but one person can still be about 10% off (mayhew-2008-equations-women-bench);
   * linear equations should not be relied on beyond 10 reps (reynolds-2006-multiple-rm). Above this many
   * reps to failure an estimate-driven recommendation is low confidence. Choosing Epley alone (rather than
   * averaging equations) is an engineering choice: it is simple and does not blow up at high reps.
   */
  equationMaxReps: 10,
  /** /goals warns about long sets above this many reps (RIR guesses are more accurate in sets of 12 or fewer: halperin-2022-rtf-accuracy-meta). */
  longSetReps: 12,
  /** Largest single increase over the last load actually lifted (upper end of the ACSM 2-10% rule). */
  maxIncreaseFraction: 0.1,
  /** Increase used when the equipment's steps are unknown (lower end of the ACSM 2-10% rule; then rounded down). */
  minIncreaseFraction: 0.025,
  /** Decrease used when the equipment's steps are unknown and the last load was too heavy (engineering choice). */
  minDecreaseFraction: 0.05,
  /** Sets closer together than this are one session; a session this recent is still "in progress" (engineering choice). */
  sessionGapHours: 6,
  /** Sessions older than this relative to the newest one are ignored (engineering choice). */
  sessionWindowDays: 42,
  /** At most this many recent sessions feed the estimate (engineering choice). */
  maxSessionsUsed: 5,
  /** A session this many days older than the newest counts half as much (engineering choice). */
  recencyHalfLifeDays: 14,
  /** Progression trigger must be met in this many consecutive sessions (ACSM 2009 full text: two). */
  sessionsToEarnIncrease: 2,
  /** ...or beaten by this many reps in a single session, i.e. the weight is clearly too light (engineering choice). */
  repsOverForImmediateIncrease: 2,
  /** Lower the weight at once when a set misses the bottom of the range by this many reps; a smaller miss must repeat (engineering choice). */
  repsShortForImmediateDecrease: 2,
  /** No session for longer than this: repeat the last weight rather than increase (engineering choice inside the 3-week window). */
  holdDays: 14,
  /**
   * Time-off tiers. Strength holds for up to about 3 weeks without training and decays faster afterwards
   * (mcmaster-2013-decay-rates: mean loss 14.5% over breaks averaging 7.2 weeks). The 3-week threshold and
   * the ~15% anchor come from that review; the other boundaries and sizes are conservative engineering choices.
   */
  staleTiers: [
    { fromDays: 84, reduction: 0.2 },
    { fromDays: 42, reduction: 0.15 },
    { fromDays: 21, reduction: 0.1 },
  ],
  /** Ramp-up: stop at the first weight leaving at least this many reps in reserve (engineering choice; people usually have ~1 more rep than they think). */
  rampStopRir: 2,
  /** Ramp-up: at most this many sets (practice-based). */
  rampMaxSets: 5,
  /** Sessions inside the window needed before confidence can be "high" (engineering choice). */
  sessionsForHighConfidence: 3,
} as const;

/**
 * Citation ids by the rule they back. A paper's finding and this app's reasoning from it are kept apart:
 * each citation's `supports` states only what the study found; the rule built on it is the app's choice.
 * e.g. exerciseSpecificity: the papers show modality-specific strength change and different loads between
 * variants of one lift. "So do not convert a number between exercises" is OUR inference; no study tested it. Filled from docs/research/load/*.citations.json. */
export const CITE = {
  progression: ["acsm-2009-progression-models", "plotkin-2022-load-vs-reps", "chaves-2024-overload-progression"] as CitationId[],
  detraining: ["mcmaster-2013-decay-rates", "bosquet-2013-training-cessation"] as CitationId[],
  rmPrediction: ["mayhew-2008-equations-women-bench", "mayhew-1995-bench-equations-men", "nickerson-2020-epley-70pct"] as CitationId[],
  rmPredictionLimits: ["reynolds-2006-multiple-rm", "mayhew-2008-equations-women-bench", "nuzzo-2024-reps-pct1rm-metareg"] as CitationId[],
  rirScale: ["zourdos-2016-rir-rpe-scale", "halperin-2022-rtf-accuracy-meta"] as CitationId[],
  proximityToFailure: ["refalo-2023-proximity-failure-hypertrophy", "grgic-2022-failure-nonfailure-meta"] as CitationId[],
  startingLoad: [
    "acsm-2009-progression-models",
    "steele-2022-self-selected-meta",
    "halperin-2022-rtf-accuracy-meta",
    "shaw-1995-1rm-injuries-elderly",
    "ritti-dias-2011-experience-1rm",
  ] as CitationId[],
  exerciseSpecificity: [
    "haugen-2023-free-weight-vs-machine",
    "saeterbakken-2011-chest-press-stability",
    "cotterman-2005-smith-vs-free",
  ] as CitationId[],
};

export interface GoalDefault {
  label: string;
  repRange: RepRange;
  rir: number;
  /** Plain-language, source-backed description shown on /goals. */
  summary: string;
  /** Where the evidence is thin, said plainly. */
  caveat?: string;
  citationIds: CitationId[];
}

export const GOAL_DEFAULTS: Record<TrainingGoal, GoalDefault> = {
  strength: {
    label: "Strength",
    repRange: { min: 3, max: 6 },
    rir: 2,
    summary:
      "Heavier weights for fewer reps build maximal strength best. Strength gains do not depend on grinding to failure, so sets stop with a couple of reps left.",
    citationIds: [
      "currier-2023-prescription-network-meta",
      "lopez-2021-load-network-meta",
      "acsm-2009-progression-models",
      "robinson-2024-rir-dose-response",
    ],
  },
  hypertrophy: {
    label: "Muscle size",
    repRange: { min: 6, max: 12 },
    rir: 1,
    summary:
      "Muscle grows across a wide range of weights as long as sets are hard. A moderate range is simply the most time-efficient, and sets end close to failure without needing to reach it.",
    caveat:
      "Similar growth across light and heavy weights was shown with sets taken to failure; with lighter weights, finish nearer to failure.",
    citationIds: [
      "schoenfeld-2017-load-meta",
      "lopez-2021-load-network-meta",
      "schoenfeld-2021-repetition-continuum",
      "refalo-2023-proximity-failure-hypertrophy",
      "robinson-2024-rir-dose-response",
    ],
  },
  endurance: {
    label: "Muscular endurance",
    repRange: { min: 15, max: 20 },
    rir: 1,
    summary: "Lighter weights, more than 15 reps and short rests are the conventional recipe for muscular endurance.",
    caveat:
      "The evidence that high reps specifically build muscular endurance is limited and mixed. Weight estimates are also less reliable at high rep counts.",
    citationIds: ["acsm-2009-progression-models", "schoenfeld-2021-repetition-continuum"],
  },
  general: {
    label: "General fitness",
    repRange: { min: 8, max: 12 },
    rir: 2,
    summary:
      "A moderate weight for 8-12 reps is the standard starting recommendation and builds strength and muscle together. Training to failure is not required.",
    citationIds: ["acsm-2009-progression-models", "grgic-2022-failure-nonfailure-meta"],
  },
};

/** Cited explanations of the settings on /goals. */
export const EXPLAIN = {
  rir: {
    text:
      "Reps in reserve (RIR) is how many more reps you could have done when you stopped: 0 means none left, 2 means two left. " +
      "On average people have about one more rep than they think, though results vary a lot between studies, and guesses get less accurate far from failure or in long sets. " +
      "For that reason this app treats 4 or more as a rough figure.",
    citationIds: [
      "zourdos-2016-rir-rpe-scale",
      "halperin-2022-rtf-accuracy-meta",
      "hackett-2017-erf-accuracy",
      "zourdos-2021-intraset-rir",
    ] as CitationId[],
  },
  rirLoading: {
    text:
      "Choosing the weight from a rep target plus reps in reserve works at least as well for strength as fixed percentages of a one-rep max in trained lifters. " +
      "Most of this research is in young, trained men over 8-12 weeks.",
    citationIds: ["hickmott-2022-autoregulation-meta", "helms-2018-rpe-vs-percent"] as CitationId[],
  },
  longSets: {
    text:
      "In sets longer than about 12 reps, reps-in-reserve guesses get less accurate, and one-rep-max formulas are only well tested up to about 10 reps. Suggestions for long sets are marked lower confidence.",
    citationIds: ["halperin-2022-rtf-accuracy-meta", "reynolds-2006-multiple-rm"] as CitationId[],
  },
  oneRepMax: {
    text:
      "One-rep max is estimated as weight x (1 + reps / 30), counting reps in reserve as reps. Formulas like this are right on average at 10 reps or fewer, but an individual can be about 10% off, and they are mostly tested on the bench press in young adults.",
    citationIds: ["mayhew-2008-equations-women-bench", "mayhew-1995-bench-equations-men", "reynolds-2006-multiple-rm"] as CitationId[],
  },
  rirNumbers:
    "The studies show direction only (closer to failure helps muscle growth; strength is similar across a wide range). The exact default numbers here are conservative choices, not figures from a paper.",
};
