/**
 * Pure load recommendation. Data in, data out; the clock is an argument (`now`).
 * Every number that drives a decision lives in ./rules.ts next to its source.
 */
import type { ExerciseId, LoadRecommendation, LoadSpec, RepRange, SetLog, WeightUnit } from "@/shared/types";
import { repTargetKind } from "./display";
import { CITE, RULES } from "./rules";
import { convertLoad, formatLoad, lightestSetting, nextStepDown, nextStepUp, snapDown, tidy } from "./snap";

export interface RecommendArgs {
  exerciseId: ExerciseId;
  repRange: RepRange;
  rir: number;
  history: SetLog[];
  loadSpec?: LoadSpec;
  substitutedFromHistory?: { exerciseId: ExerciseId; history: SetLog[] };
  /** Preferred display unit when there is no equipment spec (extension; see docs/requests/load.md). */
  unit?: WeightUnit;
  /** Clock, so the function stays pure and testable. Defaults to the current time. */
  now?: Date;
}

const DAY_MS = 86_400_000;

/** Epley: 1RM = w x (1 + r/30), where r = repetitions to failure. One rep to failure is the 1RM itself. */
export function estimateOneRepMax(load: number, repsToFailure: number): number {
  if (repsToFailure <= 1) return load;
  return load * (1 + repsToFailure / 30);
}
/** Inverse of Epley: the load expected to allow `repsToFailure` repetitions. */
export function loadForRepsToFailure(oneRepMax: number, repsToFailure: number): number {
  if (repsToFailure <= 1) return oneRepMax;
  return oneRepMax / (1 + repsToFailure / 30);
}

/** Reps the set could have gone to: reps done + reps in reserve (missing RIR counts as 0; large values are capped). */
export function repsToFailureOf(log: Pick<SetLog, "reps" | "rir">): number {
  const rir = log.rir === undefined || !Number.isFinite(log.rir) ? 0 : Math.min(Math.max(log.rir, 0), RULES.rirCap);
  return log.reps + rir;
}

interface SessionSummary {
  at: number; // ms of the session's latest set
  /** Best set of the session by estimated 1RM, in the output unit. */
  best: { load: number; reps: number; rir?: number; e1rm: number; rtf: number };
}

const validLog = (l: SetLog) =>
  Number.isFinite(l.load) && l.load >= 0 && Number.isFinite(l.reps) && l.reps >= 1 && !Number.isNaN(Date.parse(l.performedAt));

/**
 * One summary per training session, newest first. Sets less than `RULES.sessionGapHours` apart belong to the
 * same session (time-zone free, so a workout that crosses midnight is still one session).
 */
export function summariseSessions(history: SetLog[], unit: WeightUnit, exerciseId?: ExerciseId): SessionSummary[] {
  const sets = history
    .filter((l) => validLog(l) && l.load > 0 && (!exerciseId || l.exerciseId === exerciseId))
    .map((l) => ({ l, at: Date.parse(l.performedAt) }))
    .sort((a, b) => a.at - b.at);
  const out: SessionSummary[] = [];
  for (const { l, at } of sets) {
    const load = convertLoad(l.load, l.unit, unit);
    const rtf = repsToFailureOf(l);
    const best = { load, reps: l.reps, rir: l.rir, e1rm: estimateOneRepMax(load, rtf), rtf };
    const cur = out[out.length - 1];
    if (cur && at - cur.at < RULES.sessionGapHours * 3_600_000) {
      cur.at = at;
      if (best.e1rm > cur.best.e1rm) cur.best = best;
    } else out.push({ at, best });
  }
  return out.reverse();
}

/** Recency-weighted mean estimated 1RM over the most recent sessions (newer sessions count more). */
export function weightedOneRepMax(sessions: SessionSummary[]): number {
  const newest = sessions[0].at;
  let sum = 0;
  let wsum = 0;
  for (const s of sessions.slice(0, RULES.maxSessionsUsed)) {
    const ageDays = (newest - s.at) / DAY_MS;
    if (ageDays > RULES.sessionWindowDays) continue;
    const w = Math.pow(0.5, ageDays / RULES.recencyHalfLifeDays);
    sum += w * s.best.e1rm;
    wsum += w;
  }
  return sum / wsum;
}

const rangeText = (r: RepRange) => (r.min === r.max ? `${r.min}` : `${r.min}-${r.max}`);
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

function normaliseRange(r: RepRange): RepRange {
  const min = Math.max(1, Math.round(Math.min(r.min, r.max)));
  const max = Math.max(min, Math.round(Math.max(r.min, r.max)));
  return { min, max };
}

function startingProtocol(repRange: RepRange, rir: number, spec: LoadSpec | undefined, unit: WeightUnit): string {
  const lightest = lightestSetting(spec);
  const start =
    lightest !== null
      ? `Start light: the lightest setting (${formatLoad(lightest, unit)}) or a weight you are sure you could lift 15 or more times.`
      : `Start light: a weight you are sure you could lift 15 or more times.`;
  const stopAt = Math.max(rir, RULES.rampStopRir);
  return (
    `${start} Do ${repRange.min} smooth reps and judge how many more you could have done. ` +
    `If 5 or more, add about 10%; if 3-4, add about 5% or the smallest step. Rest 1-2 minutes and repeat, for at most ${RULES.rampMaxSets} sets. ` +
    `Stop at the first weight that leaves about ${stopAt} in reserve and log that set; that is your working weight. ` +
    `Never test a one-rep max for this, and stop adding weight if your technique changes or anything hurts.`
  );
}

function bodyweightRecommendation(repRange: RepRange, rir: number, unit: WeightUnit, kind: "bodyweight" | "bands"): LoadRecommendation {
  const what = kind === "bands" ? "Band resistance cannot be set to a number" : "This is a bodyweight exercise";
  return {
    load: null,
    unit,
    snappedToEquipment: false,
    basis: "starting_protocol",
    confidence: "low",
    explanation: `${what}, so the target is reps rather than a weight: ${rangeText(repRange)} reps, stopping about ${rir} short of failure.`,
    howToFind:
      kind === "bands"
        ? `Pick the band that lets you do ${rangeText(repRange)} reps with about ${rir} left. If you pass ${repRange.max} reps, move to a stronger band; if you cannot reach ${repRange.min}, use a lighter one.`
        : `Do ${rangeText(repRange)} reps with about ${rir} left. If you pass ${repRange.max} reps, use a harder variation or add weight; if you cannot reach ${repRange.min}, use an easier variation or assistance.`,
    citationIds: uniq([...CITE.proximityToFailure, ...CITE.rirScale]),
  };
}

export function recommendLoadAt(args: RecommendArgs): LoadRecommendation {
  const now = args.now ?? new Date();
  const repRange = normaliseRange(args.repRange);
  const rir = Math.min(Math.max(Math.round(Number.isFinite(args.rir) ? args.rir : 0), 0), 10);
  const spec = args.loadSpec;
  const own = args.history.filter((l) => validLog(l) && l.exerciseId === args.exerciseId);
  const newestOwn = [...own].sort((a, b) => Date.parse(b.performedAt) - Date.parse(a.performedAt))[0];
  const unit: WeightUnit = spec?.unit ?? args.unit ?? newestOwn?.unit ?? "lb";

  // --- Bodyweight / bands: no numeric load to prescribe ---
  const kind = repTargetKind(spec, own);
  if (kind) return bodyweightRecommendation(repRange, rir, unit, kind);

  let sessions = summariseSessions(own, unit);
  // Mid-workout: keep the number steady. Sets from the session in progress only count once it is over,
  // unless they are all there is (first time on this exercise).
  if (sessions.length > 1 && now.getTime() - sessions[0].at < RULES.sessionGapHours * 3_600_000) sessions = sessions.slice(1);

  // --- No usable history for this exercise ---
  if (sessions.length === 0) {
    const sub = args.substitutedFromHistory;
    const hasSubHistory = !!sub && summariseSessions(sub.history, unit, sub.exerciseId).length > 0;
    return {
      load: null,
      unit,
      snappedToEquipment: false,
      basis: "starting_protocol",
      confidence: "low",
      explanation: hasSubHistory
        ? `You have no logged sets for this exercise yet. Studies find strength gains are specific to how you train and that loads differ between versions of the same lift, so this app does not convert the number from the exercise it replaces: find your weight with a short ramp-up.`
        : `No logged sets for this exercise yet, so there is nothing to base a number on. Find your working weight with a short ramp-up.`,
      howToFind: startingProtocol(repRange, rir, spec, unit),
      citationIds: uniq([...(hasSubHistory ? CITE.exerciseSpecificity : []), ...CITE.startingLoad]),
    };
  }

  // --- History: estimate capability, then apply double progression from the last working load ---
  const last = sessions[0];
  const daysSince = Math.max(0, (now.getTime() - last.at) / DAY_MS);
  const e1rm = weightedOneRepMax(sessions);
  const midReps = (repRange.min + repRange.max) / 2;
  const estMid = loadForRepsToFailure(e1rm, midReps + rir); // load expected to give mid-range reps at the target RIR
  const estMin = loadForRepsToFailure(e1rm, repRange.min + rir); // heaviest load expected to still reach the bottom of the range

  // What a session's best set would have been at the target RIR.
  const atTarget = (x: SessionSummary) => x.best.rtf - rir;
  const repsAtTargetRir = atTarget(last);
  const prev = sessions[1];
  const lastLoad = last.best.load;
  const prevCounts = !!prev && (last.at - prev.at) / DAY_MS <= RULES.sessionWindowDays;
  // ACSM trigger: top of the range reached in two consecutive sessions (at this load or heavier),
  // or clearly exceeded in one.
  const earned =
    repsAtTargetRir >= repRange.max + RULES.repsOverForImmediateIncrease ||
    (repsAtTargetRir >= repRange.max && prevCounts && prev.best.load >= lastLoad - 1e-6 && atTarget(prev) >= repRange.max);
  const reachedTopOnce = repsAtTargetRir >= repRange.max && !earned;
  const short = repRange.min - repsAtTargetRir; // > 0 means the set missed the bottom of the range
  const tooHeavy =
    short >= RULES.repsShortForImmediateDecrease ||
    (short > 0 && prevCounts && prev.best.load >= lastLoad - 1e-6 && atTarget(prev) < repRange.min);
  const lastSnap = snapDown(lastLoad, spec, unit);
  const cap = lastLoad * (1 + RULES.maxIncreaseFraction);

  let target: number;
  let basis: LoadRecommendation["basis"];
  let why: string;
  const cites: string[] = [...CITE.progression];
  const lastText = `${formatLoad(tidy(lastLoad), unit)} x ${last.best.reps}${last.best.rir !== undefined ? ` with ${last.best.rir} in reserve` : ""}`;
  const tier = RULES.staleTiers.find((t) => daysSince >= t.fromDays);
  const hold = !tier && daysSince > RULES.holdDays;
  let progressed = false;

  if (tier) {
    // Old data: back off, do not progress.
    target = Math.min(estMid, lastLoad) * (1 - tier.reduction);
    basis = "history";
    why = `Your last logged session (${lastText}) was about ${Math.round(daysSince / 7)} weeks ago, so this is roughly ${Math.round(tier.reduction * 100)}% lighter to ease back in.`;
    cites.push(...CITE.detraining);
  } else if (tooHeavy) {
    const below = nextStepDown(lastSnap.load, spec);
    target = Math.min(estMid, below ?? lastLoad * (1 - RULES.minDecreaseFraction));
    basis = "estimated_1rm";
    why = `Last time (${lastText}) fell short of ${rangeText(repRange)} reps with ${rir} in reserve, so the weight is lowered to bring you back into the range.`;
    cites.push(...CITE.rmPrediction, ...CITE.rirScale);
  } else if (earned && !hold) {
    const up = nextStepUp(lastSnap.load, spec);
    if (up !== null) {
      if (up <= cap + 1e-9) {
        target = Math.max(up, Math.min(estMid, cap));
        basis = "history";
        progressed = true;
        why = `You reached the top of your ${rangeText(repRange)} rep range (last time ${lastText}), so go up a small step and build the reps back up.`;
      } else if (estMin >= up) {
        target = up;
        basis = "estimated_1rm";
        progressed = true;
        why = `You reached the top of your range (last time ${lastText}). The next setting is a big jump, but your recent sets suggest you can still get ${repRange.min} reps there.`;
        cites.push(...CITE.rmPrediction);
      } else {
        target = lastLoad;
        basis = "history";
        why = `You reached the top of your range (last time ${lastText}), but the next setting (${formatLoad(up, unit)}) is too big a jump. Stay here and add reps until it is within reach.`;
      }
    } else if (lightestSetting(spec) !== null) {
      target = lastLoad;
      basis = "history";
      why = `You reached the top of your range (last time ${lastText}) and this is the heaviest setting, so keep the weight and add reps.`;
    } else {
      // Unknown equipment: a percentage increase, rounded down.
      target = Math.min(Math.max(lastLoad * (1 + RULES.minIncreaseFraction), estMid), cap);
      basis = "history";
      progressed = true;
      why = `You reached the top of your ${rangeText(repRange)} rep range (last time ${lastText}), so go up slightly and build the reps back up.`;
    }
  } else {
    target = lastLoad;
    basis = "history";
    if (hold) {
      why = `Your last session (${lastText}) was ${Math.round(daysSince)} days ago, so repeat that weight before moving up.`;
      cites.push(...CITE.detraining);
    } else if (reachedTopOnce) {
      why = `Last time (${lastText}) you reached the top of your ${rangeText(repRange)} rep range. Do it once more at this weight and the weight goes up.`;
    } else if (short > 0) {
      why = `Last time (${lastText}) was just under your ${rangeText(repRange)} rep range. Stay at this weight and build the reps; if it happens again the weight comes down.`;
    } else {
      why = `Last time (${lastText}) was inside your ${rangeText(repRange)} rep range. Keep the weight and try for one more rep before adding load.`;
    }
  }

  const snap = snapDown(target, spec, unit);
  let load = snap.load;
  if (!spec || !snap.snapped) {
    // Generic rounding must not round a percentage increase away entirely or a hold below the last load.
    if (progressed && load <= lastLoad) load = tidy(lastLoad);
  }

  let confidence: LoadRecommendation["confidence"];
  const recentSessions = sessions.filter((x) => (now.getTime() - x.at) / DAY_MS <= RULES.sessionWindowDays).length;
  const extrapolating =
    basis === "estimated_1rm" && (midReps + rir > RULES.equationMaxReps || last.best.rtf > RULES.equationMaxReps);
  // RIR guesses are less accurate in long sets, so a long-set target is never "high".
  const longSets = repRange.max > RULES.longSetReps;
  const rirMissing = last.best.rir === undefined;
  const rirRough = (last.best.rir ?? 0) >= RULES.rirCap;
  if ((tier && tier.reduction > 0.1) || snap.belowMin || extrapolating || (basis === "estimated_1rm" && (rirMissing || rirRough))) confidence = "low";
  else if (tier || hold || recentSessions < RULES.sessionsForHighConfidence || rirMissing || rirRough || longSets || basis === "estimated_1rm")
    confidence = "medium";
  else confidence = "high";

  const notes: string[] = [];
  if (snap.belowMin) notes.push(`The lightest setting (${formatLoad(load, unit)}) is heavier than the estimate, so expect fewer reps and stop early if needed.`);
  if (snap.aboveMax) notes.push(`This is the heaviest setting available; add reps to keep progressing.`);
  if (extrapolating && !snap.belowMin) notes.push(`Estimates are less reliable above about ${RULES.equationMaxReps} reps, so treat this as a starting point.`);
  if (extrapolating) cites.push(...CITE.rmPredictionLimits);

  const explanation = [why, ...notes].slice(0, 2).join(" ");
  return {
    load,
    unit,
    snappedToEquipment: snap.snapped,
    basis,
    confidence,
    explanation,
    citationIds: uniq(cites),
  };
}
