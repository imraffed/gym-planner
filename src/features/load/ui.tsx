"use client";
/**
 * Load lane components mounted by the planner inside /plan:
 *  - LoadHint: one-line "Use about 85 lb", expandable to the reasoning, confidence and sources.
 *  - SetLogger: compact weight x reps x RIR entry, prefilled from the recommendation.
 */
import { useMemo, useState, useSyncExternalStore } from "react";
import { Badge, Button, Sources } from "@/shared/ui";
import type { EquipmentItemId, ExerciseId, LoadSpec, RepRange, SetLog, UserGoals, WeightUnit } from "@/shared/types";
import { loadHintHeadline, parseWeight, repsPlaceholder, repTargetKind, weightField } from "./display";
import { recommendLoadAt } from "./recommend";
import { DISCLAIMER } from "./rules";
import { formatLoad } from "./snap";
import { cleanGoals, DEFAULT_GOALS, EMPTY_LOGS, goalsStore, logSet, MAX_REPS, removeSetLog, setLogsStore, targetFor } from "./store";

// ---------- store hooks (stable snapshots; server render sees defaults) ----------
export function useGoals(): UserGoals {
  const raw = useSyncExternalStore(goalsStore.subscribe, goalsStore.get, () => DEFAULT_GOALS);
  return useMemo(() => cleanGoals(raw), [raw]);
}
export function useSetLogs(): SetLog[] {
  const raw = useSyncExternalStore(setLogsStore.subscribe, setLogsStore.get, () => EMPTY_LOGS);
  return Array.isArray(raw) ? raw : EMPTY_LOGS;
}
/** false during server render and hydration, true afterwards (avoids hydration mismatches on stored data). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const CONFIDENCE: Record<"high" | "medium" | "low", { label: string; tone: "good" | "info" | "warn" }> = {
  high: { label: "High confidence", tone: "good" },
  medium: { label: "Medium confidence", tone: "info" },
  low: { label: "Low confidence", tone: "warn" },
};

// ---------- LoadHint ----------
export interface LoadHintProps {
  exerciseId: ExerciseId;
  repRange: RepRange;
  rir: number;
  loadSpec?: LoadSpec;
  /** If this exercise is standing in for another, its id (to seed an estimate from that history). */
  substitutedFrom?: ExerciseId;
}

/** The recommendation for one exercise from stored logs. Exposed so the planner can prefill SetLogger. */
export function useLoadRecommendation({ exerciseId, repRange, rir, loadSpec, substitutedFrom }: LoadHintProps) {
  const logs = useSetLogs();
  const goals = useGoals();
  const { min, max } = repRange;
  return useMemo(
    () =>
      recommendLoadAt({
        exerciseId,
        repRange: { min, max },
        rir,
        loadSpec,
        unit: goals.unit,
        history: logs.filter((l) => l.exerciseId === exerciseId),
        substitutedFromHistory: substitutedFrom
          ? { exerciseId: substitutedFrom, history: logs.filter((l) => l.exerciseId === substitutedFrom) }
          : undefined,
        now: new Date(),
      }),
    [exerciseId, min, max, rir, loadSpec, substitutedFrom, logs, goals.unit],
  );
}

/** One-line "use ~X lb" recommendation with expandable explanation + sources. */
export function LoadHint(props: LoadHintProps & { /** Set when the page already shows the note once. */ hideDisclaimer?: boolean }) {
  const rec = useLoadRecommendation(props);
  const hydrated = useHydrated();
  const logs = useSetLogs();
  const kind = repTargetKind(
    props.loadSpec,
    logs.filter((l) => l.exerciseId === props.exerciseId),
  );
  if (!hydrated) return <p className="text-sm text-zinc-500 dark:text-zinc-400">Working out your weight…</p>;
  const headline = loadHintHeadline(rec, props.repRange, props.loadSpec, kind);
  const c = CONFIDENCE[rec.confidence];
  return (
    <details className="group text-sm">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-2 gap-y-1 [&::-webkit-details-marker]:hidden">
        <span className="font-medium">{headline}</span>
        {rec.load !== null && <Badge tone={c.tone}>{c.label}</Badge>}
        <span className="text-xs text-zinc-500 underline decoration-dotted underline-offset-2 dark:text-zinc-400">
          <span className="group-open:hidden">Why?</span>
          <span className="hidden group-open:inline">Hide</span>
        </span>
      </summary>
      <div className="mt-2 space-y-2 rounded-lg bg-zinc-50 p-3 text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
        <p>{rec.explanation}</p>
        {rec.howToFind && <p>{rec.howToFind}</p>}
        {rec.load !== null && !rec.snappedToEquipment && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Rounded down to a common step because this equipment&apos;s weight settings are not recorded.
          </p>
        )}
        <Sources ids={rec.citationIds} />
        {!props.hideDisclaimer && <p className="text-xs text-zinc-500 dark:text-zinc-400">{DISCLAIMER}</p>}
      </div>
    </details>
  );
}

// ---------- SetLogger ----------
export interface SetLoggerProps {
  exerciseId: ExerciseId;
  equipmentItemId?: EquipmentItemId;
  defaultLoad?: number;
  /** Unit of `defaultLoad` (optional extension; falls back to the last logged unit, then the goals unit). */
  unit?: WeightUnit;
  /** The rep range prescribed for this item; shown as the reps placeholder. Falls back to the goals range. */
  repRange?: RepRange;
  /** The equipment's load spec. For bodyweight the field becomes "Added weight (optional)", default 0. */
  loadSpec?: LoadSpec;
}

const inputCls =
  "h-10 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-1.5 text-base tabular-nums dark:border-zinc-700 dark:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-600";

const sameLocalDay = (iso: string, d: Date) => {
  const x = new Date(iso);
  return x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth() && x.getDate() === d.getDate();
};

/** Compact "weight x reps (RIR)" logger for one exercise. */
export function SetLogger({ exerciseId, equipmentItemId, defaultLoad, unit: unitProp, repRange, loadSpec }: SetLoggerProps) {
  const logs = useSetLogs();
  const goals = useGoals();
  const hydrated = useHydrated();
  const mine = useMemo(() => logs.filter((l) => l.exerciseId === exerciseId), [logs, exerciseId]);
  const lastLog = mine.length ? mine[mine.length - 1] : undefined;
  const target = targetFor(goals, exerciseId);

  // null = "not touched yet": follow the defaults as they arrive (recommendation, stored logs).
  const [loadText, setLoadText] = useState<string | null>(null);
  const [repsText, setRepsText] = useState("");
  const [rirText, setRirText] = useState("");
  const [unitChoice, setUnitChoice] = useState<WeightUnit | null>(null);
  const [error, setError] = useState<string | null>(null);

  const unit: WeightUnit = unitChoice ?? unitProp ?? loadSpec?.unit ?? (hydrated ? lastLog?.unit : undefined) ?? goals.unit;
  const field = weightField(loadSpec, defaultLoad, hydrated && lastLog && lastLog.unit === unit ? lastLog.load : undefined);
  const loadValue = loadText ?? field.initial;
  const today = hydrated ? mine.filter((l) => sameLocalDay(l.performedAt, new Date())) : [];
  const uid = `setlog-${exerciseId}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const loadNum = parseWeight(loadValue, field.optional);
    const repsNum = Number(repsText);
    if (loadNum === null) return setError(field.optional ? "Enter the added weight, or leave it at 0." : "Enter the weight you used (0 for bodyweight).");
    if (!Number.isInteger(repsNum) || repsNum < 1 || repsNum > MAX_REPS * 4) return setError("Enter the reps you completed.");
    setError(null);
    logSet({
      exerciseId,
      equipmentItemId,
      performedAt: new Date().toISOString(),
      load: loadNum,
      unit,
      reps: repsNum,
      rir: rirText === "" ? undefined : Number(rirText),
    });
    setRepsText("");
  }

  return (
    <div className="text-sm">
      <form
        onSubmit={submit}
        className="grid grid-cols-[minmax(0,1fr)_4.25rem_3.25rem_auto] items-end gap-1.5 sm:gap-2"
        aria-label="Log a set"
      >
        <div className="min-w-0">
          <label htmlFor={`${uid}-load`} className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400">
            {field.label}
          </label>
          <div className="flex">
            <input
              id={`${uid}-load`}
              className={`${inputCls} rounded-r-none`}
              inputMode="decimal"
              aria-label={`${field.label} in ${unit}`}
              value={loadValue}
              onChange={(e) => setLoadText(e.target.value.replace(",", "."))}
              placeholder="0"
            />
            <button
              type="button"
              onClick={() => setUnitChoice(unit === "lb" ? "kg" : "lb")}
              aria-label={`Unit: ${unit === "lb" ? "pounds" : "kilograms"}. Tap to switch.`}
              className="h-10 shrink-0 rounded-r-lg border border-l-0 border-zinc-300 px-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {unit}
            </button>
          </div>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${uid}-reps`} className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400">
            Reps
          </label>
          <input
            id={`${uid}-reps`}
            className={inputCls}
            inputMode="numeric"
            aria-label="Reps completed"
            value={repsText}
            onChange={(e) => setRepsText(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder={repsPlaceholder(repRange, target.repRange)}
          />
        </div>
        <div className="min-w-0">
          <label
            htmlFor={`${uid}-rir`}
            title="Reps in reserve: how many more reps you could have done"
            className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400"
          >
            Reps left
          </label>
          <select id={`${uid}-rir`} aria-label="Reps left in reserve (optional)" className={inputCls} value={rirText} onChange={(e) => setRirText(e.target.value)}>
            <option value="">–</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5+</option>
          </select>
        </div>
        <Button type="submit" className="h-10 px-2.5">
          Log
        </Button>
      </form>
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      {today.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Sets logged today">
          {today.map((l, i) => (
            <li
              key={l.id}
              className="inline-flex items-center gap-1 rounded-full bg-zinc-100 py-0.5 pl-2 pr-1 text-xs tabular-nums dark:bg-zinc-800"
            >
              <span>
                {i + 1}. {formatLoad(l.load, l.unit)} × {l.reps}
                {l.rir !== undefined ? ` (${l.rir}${l.rir >= 5 ? "+" : ""} left)` : ""}
              </span>
              <button
                type="button"
                onClick={() => removeSetLog(l.id)}
                aria-label={`Remove set ${i + 1}`}
                className="rounded-full px-1 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
