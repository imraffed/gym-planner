"use client";
/** /goals: choose goal, rep range, reps in reserve and unit; per-exercise overrides; exercise history. */
import { useMemo, useState } from "react";
import { planner } from "@/features/planner";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { Badge, Button, Card, PageHeader, Sources } from "@/shared/ui";
import type { ExerciseId, LoadSpec, RepRange, SetLog, TrainingGoal, UserGoals } from "@/shared/types";
import { estimateOneRepMax, repsToFailureOf } from "./recommend";
import { DISCLAIMER, EXPLAIN, GOAL_DEFAULTS, RULES } from "./rules";
import { formatLoad } from "./snap";
import { goalsWithGoal, MAX_REPS, MAX_RIR, removeSetLog, setGoals, targetFor } from "./store";
import { LoadHint, SetLogger, useGoals, useHydrated, useLoadRecommendation, useSetLogs } from "./ui";

const GOAL_ORDER: TrainingGoal[] = ["strength", "hypertrophy", "endurance", "general"];
const fieldCls =
  "h-10 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2 text-base tabular-nums dark:border-zinc-700 dark:bg-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-600";
const labelCls = "mb-1 block text-xs text-zinc-600 dark:text-zinc-400";
const rangeText = (r: RepRange) => (r.min === r.max ? `${r.min}` : `${r.min}-${r.max}`);

function Stepper({ id, label, value, min, max, onChange }: { id: string; label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const set = (n: number) => onChange(Math.min(max, Math.max(min, n)));
  // Typing edits a draft; it is committed on blur or Enter so half-typed numbers ("1" on the way to "15") change nothing.
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft !== null && draft !== "" && Number.isFinite(Number(draft))) set(Number(draft));
    setDraft(null);
  };
  const btn =
    "h-10 w-10 shrink-0 border border-zinc-300 text-lg leading-none hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:hover:bg-zinc-800";
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="flex">
        <button type="button" className={`${btn} rounded-l-lg border-r-0`} onClick={() => set(value - 1)} disabled={value <= min} aria-label={`Decrease ${label}`}>
          −
        </button>
        <input
          id={id}
          className={`${fieldCls} rounded-none text-center`}
          inputMode="numeric"
          value={draft ?? value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          }}
        />
        <button type="button" className={`${btn} rounded-r-lg border-l-0`} onClick={() => set(value + 1)} disabled={value >= max} aria-label={`Increase ${label}`}>
          +
        </button>
      </div>
    </div>
  );
}

function RangeEditor({ idPrefix, repRange, rir, onChange }: { idPrefix: string; repRange: RepRange; rir: number; onChange: (next: { repRange: RepRange; rir: number }) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Stepper id={`${idPrefix}-min`} label="Fewest reps" value={repRange.min} min={1} max={MAX_REPS}
        onChange={(n) => onChange({ repRange: { min: n, max: Math.max(n, repRange.max) }, rir })} />
      <Stepper id={`${idPrefix}-max`} label="Most reps" value={repRange.max} min={1} max={MAX_REPS}
        onChange={(n) => onChange({ repRange: { min: Math.min(n, repRange.min), max: n }, rir })} />
      <div className="col-span-2 sm:col-span-1">
        <Stepper id={`${idPrefix}-rir`} label="Reps in reserve" value={rir} min={0} max={MAX_RIR} onChange={(n) => onChange({ repRange, rir: n })} />
      </div>
    </div>
  );
}

function GoalPicker({ goals }: { goals: UserGoals }) {
  return (
    <fieldset>
      <legend className="mb-2 text-base font-semibold">What are you training for?</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {GOAL_ORDER.map((g) => {
          const d = GOAL_DEFAULTS[g];
          const selected = goals.goal === g;
          return (
            <div
              key={g}
              className={`rounded-xl border p-3 ${selected ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"}`}
            >
              <label className="flex cursor-pointer items-start gap-3">
                <input type="radio" name="goal" className="mt-1 h-4 w-4 accent-emerald-600" checked={selected} onChange={() => setGoals(goalsWithGoal(goals, g))} />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{d.label}</span>
                    <Badge>{rangeText(d.repRange)} reps · {d.rir} in reserve</Badge>
                  </span>
                  <span className="mt-1 block text-sm text-zinc-700 dark:text-zinc-300">{d.summary}</span>
                  {d.caveat && <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">{d.caveat}</span>}
                </span>
              </label>
              <div className="pl-7">
                <Sources ids={d.citationIds} />
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

function Overrides({ goals }: { goals: UserGoals }) {
  const exercises = useMemo(() => [...planner.listExercises()].sort((a, b) => a.name.localeCompare(b.name)), []);
  const nameOf = (id: ExerciseId) => exercises.find((e) => e.id === id)?.name ?? id;
  const overridden = Object.keys(goals.perExercise);
  const available = exercises.filter((e) => !goals.perExercise[e.id]);
  const [pick, setPick] = useState("");
  const add = () => {
    if (!pick) return;
    setGoals({ ...goals, perExercise: { ...goals.perExercise, [pick]: { repRange: { ...goals.repRange }, rir: goals.rir } } });
    setPick("");
  };
  const remove = (id: ExerciseId) => {
    const next = { ...goals.perExercise };
    delete next[id];
    setGoals({ ...goals, perExercise: next });
  };
  return (
    <Card>
      <h2 className="text-base font-semibold">Different target for one exercise</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        For example heavier, lower-rep squats while everything else stays at {rangeText(goals.repRange)} reps.
      </p>
      {exercises.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">The exercise list is not available yet.</p>
      ) : (
        <div className="mt-3 flex items-end gap-2">
          <div className="min-w-0 flex-1">
            <label htmlFor="override-pick" className={labelCls}>
              Exercise
            </label>
            <select id="override-pick" className={fieldCls} value={pick} onChange={(e) => setPick(e.target.value)}>
              <option value="">Choose an exercise…</option>
              {available.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <Button variant="secondary" className="h-10 shrink-0" onClick={add} disabled={!pick}>
            Add
          </Button>
        </div>
      )}
      {overridden.length > 0 && (
        <ul className="mt-4 space-y-4">
          {overridden.map((id) => {
            const t = targetFor(goals, id);
            return (
              <li key={id} className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-medium">{nameOf(id)}</span>
                  <Button variant="ghost" className="px-2 py-1 text-xs" onClick={() => remove(id)} aria-label={`Remove the custom target for ${nameOf(id)}`}>
                    Use my default
                  </Button>
                </div>
                <RangeEditor
                  idPrefix={`ov-${id}`}
                  repRange={t.repRange}
                  rir={t.rir}
                  onChange={(next) => setGoals({ ...goals, perExercise: { ...goals.perExercise, [id]: next } })}
                />
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

/** True when every way of doing the exercise uses only bodyweight stations (pull-up bar, dip bars...) or nothing. */
const isBodyweightOnly = (options: string[][]) =>
  options.every((o) => o.every((typeId) => EQUIPMENT_TYPES[typeId]?.category === "bodyweight"));

/** Pick any exercise: see the suggested weight for your target and log sets outside a planned workout. */
function Lookup({ goals }: { goals: UserGoals }) {
  const exercises = useMemo(() => [...planner.listExercises()].sort((a, b) => a.name.localeCompare(b.name)), []);
  const [id, setId] = useState("");
  return (
    <Card>
      <h2 className="text-base font-semibold">What weight should I use?</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        Pick an exercise to see the suggestion for your target and log a set. During a workout this appears next to each exercise.
      </p>
      {exercises.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">The exercise list is not available yet.</p>
      ) : (
        <div className="mt-3">
          <label htmlFor="lookup-pick" className={labelCls}>
            Exercise
          </label>
          <select id="lookup-pick" className={fieldCls} value={id} onChange={(e) => setId(e.target.value)}>
            <option value="">Choose an exercise…</option>
            {exercises.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
      )}
      {id && <LookupResult key={id} exerciseId={id} goals={goals} />}
    </Card>
  );
}

function LookupResult({ exerciseId, goals }: { exerciseId: ExerciseId; goals: UserGoals }) {
  const t = targetFor(goals, exerciseId);
  const ex = planner.getExercise(exerciseId);
  // Nothing but bodyweight stations (or no equipment at all) = reps, not a weight.
  const loadSpec = useMemo<LoadSpec | undefined>(
    () => (ex && isBodyweightOnly(ex.equipmentOptions) ? { unit: goals.unit, kind: "bodyweight" } : undefined),
    [ex, goals.unit],
  );
  const rec = useLoadRecommendation({ exerciseId, repRange: t.repRange, rir: t.rir, loadSpec });
  return (
    <div className="mt-4 space-y-3">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Target: {rangeText(t.repRange)} reps with {t.rir} in reserve{t.overridden ? " (custom for this exercise)" : ""}.
      </p>
      <LoadHint exerciseId={exerciseId} repRange={t.repRange} rir={t.rir} loadSpec={loadSpec} hideDisclaimer />
      <SetLogger exerciseId={exerciseId} defaultLoad={rec.load ?? undefined} unit={rec.unit} repRange={t.repRange} loadSpec={loadSpec} />
    </div>
  );
}

const dayLabel = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
const localDay = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function History({ logs }: { logs: SetLog[] }) {
  const exercises = useMemo(() => planner.listExercises(), []);
  const nameOf = (id: ExerciseId) => exercises.find((e) => e.id === id)?.name ?? id;
  const byExercise = useMemo(() => {
    const m = new Map<ExerciseId, SetLog[]>();
    for (const l of logs) m.set(l.exerciseId, [...(m.get(l.exerciseId) ?? []), l]);
    return [...m.entries()]
      .map(([id, ls]) => ({ id, logs: ls.sort((a, b) => Date.parse(b.performedAt) - Date.parse(a.performedAt)) }))
      .sort((a, b) => Date.parse(b.logs[0].performedAt) - Date.parse(a.logs[0].performedAt));
  }, [logs]);

  return (
    <section aria-labelledby="history-h" id="history">
      <h2 id="history-h" className="text-base font-semibold">
        Exercise history
      </h2>
      {byExercise.length === 0 ? (
        <Card className="mt-2">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No sets logged yet. Log your sets during a workout and they appear here; weight suggestions start from your first logged set.
          </p>
        </Card>
      ) : (
        <>
          <ul className="mt-2 space-y-2">
            {byExercise.map(({ id, logs: ls }) => {
              const days: { day: string; sets: SetLog[] }[] = [];
              for (const l of ls) {
                const d = localDay(l.performedAt);
                const last = days[days.length - 1];
                if (last && last.day === d) last.sets.push(l);
                else days.push({ day: d, sets: [l] });
              }
              const best = ls.reduce((a, b) =>
                estimateOneRepMax(b.load, repsToFailureOf(b)) * (b.unit === ls[0].unit ? 1 : 0) > estimateOneRepMax(a.load, repsToFailureOf(a)) * (a.unit === ls[0].unit ? 1 : 0) ? b : a,
              );
              return (
                <li key={id}>
                  <Card className="p-0">
                    <details>
                      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-1 p-4">
                        <span className="font-medium">{nameOf(id)}</span>
                        <span className="text-sm tabular-nums text-zinc-600 dark:text-zinc-400">
                          {days.length} {days.length === 1 ? "session" : "sessions"} · last {formatLoad(ls[0].load, ls[0].unit)} × {ls[0].reps}
                        </span>
                      </summary>
                      <div className="border-t border-zinc-200 px-4 pb-4 dark:border-zinc-800">
                        {best.load > 0 && (
                          <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
                            Best logged set: {formatLoad(best.load, best.unit)} × {best.reps}
                            {best.rir !== undefined ? ` with ${best.rir} in reserve` : ""}, an estimated one-rep max of about{" "}
                            {formatLoad(Math.round(estimateOneRepMax(best.load, repsToFailureOf(best))), best.unit)}.
                            {repsToFailureOf(best) > RULES.equationMaxReps ? " Estimates from sets this long are rough." : ""}
                          </p>
                        )}
                        {days.map(({ day, sets }) => (
                          <div key={day} className="mt-3">
                            <h3 className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{dayLabel(sets[0].performedAt)}</h3>
                            <ul className="mt-1 divide-y divide-zinc-100 dark:divide-zinc-800">
                              {[...sets].reverse().map((l, i) => (
                                <li key={l.id} className="flex items-center justify-between gap-2 py-1.5 text-sm tabular-nums">
                                  <span>
                                    <span className="text-zinc-500 dark:text-zinc-400">Set {i + 1}</span> · {formatLoad(l.load, l.unit)} × {l.reps}
                                    {l.rir !== undefined ? ` · ${l.rir}${l.rir >= 5 ? "+" : ""} in reserve` : ""}
                                  </span>
                                  <Button variant="ghost" className="px-2 py-1 text-xs" onClick={() => removeSetLog(l.id)} aria-label={`Delete set ${i + 1} from ${dayLabel(l.performedAt)}`}>
                                    Delete
                                  </Button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  </Card>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            <p>{EXPLAIN.oneRepMax.text}</p>
            <Sources ids={EXPLAIN.oneRepMax.citationIds} />
          </div>
        </>
      )}
    </section>
  );
}

export function GoalsPage() {
  const goals = useGoals();
  const logs = useSetLogs();
  const hydrated = useHydrated();
  const d = GOAL_DEFAULTS[goals.goal];
  const isDefault = goals.repRange.min === d.repRange.min && goals.repRange.max === d.repRange.max && goals.rir === d.rir;

  if (!hydrated) {
    return (
      <>
        <PageHeader title="Goals" subtitle="Set your target and the app works out what weight to use for each exercise." />
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading your settings…</p>
      </>
    );
  }
  return (
    <div className="space-y-6">
      <PageHeader title="Goals" subtitle="Set your target and the app works out what weight to use for each exercise." />
      <GoalPicker goals={goals} />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Your target for every set</h2>
          {!isDefault && (
            <Button variant="ghost" className="px-2 py-1 text-xs" onClick={() => setGoals(goalsWithGoal(goals, goals.goal))}>
              Reset to {d.label.toLowerCase()} default
            </Button>
          )}
        </div>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {rangeText(goals.repRange)} reps, stopping with about {goals.rir} left. When you reach {goals.repRange.max} reps, the weight goes up.
        </p>
        <div className="mt-3">
          <RangeEditor idPrefix="global" repRange={goals.repRange} rir={goals.rir} onChange={(next) => setGoals({ ...goals, ...next })} />
        </div>
        {goals.repRange.max > RULES.longSetReps && (
          <div className="mt-3 text-sm text-amber-800 dark:text-amber-300">
            <p>{EXPLAIN.longSets.text}</p>
            <Sources ids={EXPLAIN.longSets.citationIds} />
          </div>
        )}
        <div className="mt-4 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
          <div>
            <p>{EXPLAIN.rir.text}</p>
            <Sources ids={EXPLAIN.rir.citationIds} />
          </div>
          <div>
            <p>{EXPLAIN.rirLoading.text}</p>
            <Sources ids={EXPLAIN.rirLoading.citationIds} />
          </div>
          <p className="text-zinc-600 dark:text-zinc-400">{EXPLAIN.rirNumbers}</p>
        </div>

        <fieldset className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <legend className="float-left mr-3 pt-1.5 text-sm font-medium">Weight unit</legend>
          <div className="inline-flex overflow-hidden rounded-lg border border-zinc-300 dark:border-zinc-700" role="radiogroup" aria-label="Weight unit">
            {(["lb", "kg"] as const).map((u) => (
              <button
                key={u}
                type="button"
                role="radio"
                aria-checked={goals.unit === u}
                onClick={() => setGoals({ ...goals, unit: u })}
                className={`h-9 px-4 text-sm font-medium ${goals.unit === u ? "bg-emerald-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}
              >
                {u}
              </button>
            ))}
          </div>
          <p className="mt-2 clear-both text-xs text-zinc-600 dark:text-zinc-400">
            Used when a machine&apos;s own unit is not recorded. Equipment set up in kg or lb keeps its own unit.
          </p>
        </fieldset>
      </Card>

      <Lookup goals={goals} />
      <Overrides goals={goals} />
      <History logs={logs} />
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{DISCLAIMER}</p>
    </div>
  );
}
