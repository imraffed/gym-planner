"use client";
/**
 * /plan: pick a template and goal, see the week, run a session.
 * Inventory comes from gym-builder, "taken" marks and re-planning from availability,
 * weights and set logging from load. This file only wires them to the planner's data.
 */
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { availability } from "@/features/availability";
import { TakenControl, useAvailabilityNow } from "@/features/availability/ui";
import { gymBuilder } from "@/features/gym-builder";
import { load } from "@/features/load";
import { LoadHint, SetLogger, useGoals, useLoadRecommendation } from "@/features/load/ui";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type { ReplanChange } from "@/shared/contracts";
import type { EquipmentItem, EquipmentTypeId, Exercise, LoadSpec, Plan, SessionItem, TrainingGoal, WeightUnit, WorkoutSession } from "@/shared/types";
import { Badge, Button, Card, PageHeader, Sources } from "@/shared/ui";
import { GRAPH, MUSCLE_EVIDENCE_NOTE, MUSCLE_LABEL, RULES, WEEKLY_VOLUME, explainPlan, planner } from "../index";
import { effectivePrescription, tickDone, viewSession } from "../session-view";
import { INITIAL_STATE, type PlannerState, mapItem, plannerStore, resetWeek, swapItem } from "../store";
import { EdgeRow, QUALITY } from "./GraphView";

const NO_GYM = "no-gym";
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const GOALS: { id: TrainingGoal; label: string; blurb: string }[] = [
  { id: "hypertrophy", label: "Build muscle", blurb: "Moderate reps, sets taken close to failure, most weekly sets." },
  { id: "strength", label: "Get stronger", blurb: "Heavier loads and lower reps on the main lifts, longer rests." },
  { id: "general", label: "General fitness", blurb: "A balanced middle: moderate reps and a manageable number of sets." },
  { id: "endurance", label: "Muscular endurance", blurb: "Lighter loads, higher reps and short rests." },
];
const selectCls = "h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base dark:border-zinc-700 dark:bg-zinc-950";

// ---------- hooks ----------
function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
function usePlannerState(): PlannerState {
  return useSyncExternalStore(plannerStore.subscribe, plannerStore.get, () => INITIAL_STATE);
}
/** Re-render whenever another lane's store changes; returns a counter to key memos on. */
function useLaneVersion(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const bump = () => setV((x) => x + 1);
    const subs = [gymBuilder.subscribe(bump), load.subscribe(bump)];
    return () => subs.forEach((u) => u());
  }, []);
  return v;
}

const weekdayOf = (dayKey: string) => {
  const [y, m, d] = dayKey.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
};
const fmtRest = (sec: number) => (sec >= 60 ? `${Math.floor(sec / 60)}${sec % 60 ? `:${String(sec % 60).padStart(2, "0")}` : ""} min` : `${sec} s`);

/**
 * Inventory rows behind an exercise.
 * - `controlIds`: every row (removed ones included, so "Put back" stays reachable) of any type the
 *   shown exercise or the originally planned one can use; this is what TakenControl lists.
 * - `loadSpec` / `loadItem`: the piece that carries the weight for the shown exercise.
 */
function equipmentFor(ex: Exercise, original: Exercise | undefined, inventory: EquipmentItem[], unit: WeightUnit): { controlIds: string[]; loadSpec?: LoadSpec; loadItem?: EquipmentItem } {
  const live = inventory.filter((i) => !i.removed);
  const have = new Set(live.map((i) => i.typeId));
  const types = new Set([...ex.equipmentOptions.flat(), ...(original?.equipmentOptions.flat() ?? [])]);
  const controlIds = inventory.filter((i) => types.has(i.typeId)).map((i) => i.id);
  // Prefer an option that really uses the gym's equipment; fall back to the "needs nothing" one.
  const option = ex.equipmentOptions.find((o) => o.length > 0 && o.every((t) => have.has(t))) ?? ex.equipmentOptions.find((o) => o.every((t) => have.has(t)));
  // Nothing to load: no equipment, only a mat, or only bodyweight stations (pull-up bar, dip bars...).
  const unloaded = (t: string) => t === "exercise-mat" || EQUIPMENT_TYPES[t]?.category === "bodyweight";
  if (option && option.every(unloaded)) return { controlIds, loadSpec: { unit, kind: "bodyweight" } };
  const items = live.filter((i) => (option ?? ex.equipmentOptions.flat()).includes(i.typeId));
  const weight = (i: EquipmentItem) => (i.loadSpec ? (EQUIPMENT_TYPES[i.typeId]?.category === "rack_bench" && i.typeId !== "smith-machine" ? 1 : i.typeId === "weight-plates" ? 2 : 0) : 9);
  const loadItem = [...items].sort((a, b) => weight(a) - weight(b))[0];
  return { controlIds, loadSpec: loadItem?.loadSpec, loadItem: loadItem?.loadSpec ? loadItem : undefined };
}

// ---------- page ----------
export function PlanPage() {
  const hydrated = useHydrated();
  const state = usePlannerState();
  const version = useLaneVersion();
  const [editing, setEditing] = useState(false);

  const gymIdNow = hydrated ? gymBuilder.getActiveGymId() : null;
  // Marks and a clock that ticks while any mark is active, so expiry re-plans without a tap.
  const { marks, now } = useAvailabilityNow(gymIdNow ?? NO_GYM);
  const env = useMemo(() => {
    void version;
    if (!hydrated) return { gymId: null as string | null, inventory: [] as EquipmentItem[], owned: new Set<EquipmentTypeId>(), gymName: "" };
    const gymId = gymBuilder.getActiveGymId();
    const inventory = gymId ? gymBuilder.getInventory(gymId) : [];
    const owned = new Set(inventory.filter((i) => !i.removed).map((i) => i.typeId));
    const gymName = gymBuilder.listGyms().find((g) => g.id === gymId)?.name ?? "";
    return { gymId, inventory, owned, gymName };
  }, [hydrated, version]);

  const ownedKey = useMemo(() => [...env.owned].sort(), [env.owned]);
  const plan = state.plan;
  const planIsForThisGym = !!plan && plan.gymId === (env.gymId ?? NO_GYM);
  const stale = !!plan && (!planIsForThisGym || ownedKey.join(",") !== state.builtFor.join(","));

  const build = useCallback(
    (templateId: string, goal: TrainingGoal) => {
      const args = { gymId: env.gymId ?? NO_GYM, templateId, goal, availableTypeIds: env.owned };
      const next = planner.generatePlan(args);
      plannerStore.set((s) => ({ ...s, templateId, goal, plan: next, report: explainPlan(args), builtFor: [...env.owned].sort(), activeSessionId: null }));
      setEditing(false);
    },
    [env.gymId, env.owned],
  );

  // The stored session is never overwritten by a re-plan: what is shown is derived from it and
  // the marks in force at this moment (availability owns the policy).
  const stored = plan?.sessions.find((x) => x.id === state.activeSessionId) ?? null;
  const nowMs = now.getTime();
  const shown = useMemo(
    () => (stored && env.gymId ? viewSession({ session: stored, inventory: env.inventory, marks, at: new Date(nowMs) }) : stored ? { session: stored, changes: [] } : null),
    [stored, env.gymId, env.inventory, marks, nowMs],
  );
  const available = useMemo(() => (env.gymId ? availability.availableTypeIds(env.inventory, marks, new Date(nowMs)) : env.owned), [env.gymId, env.inventory, env.owned, marks, nowMs]);

  if (!hydrated) {
    return (
      <>
        <PageHeader title="Workout" subtitle="Loading your plan…" />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Workout"
        subtitle={env.gymId ? `Planned around the equipment at ${env.gymName || "your gym"}.` : "Planned around the equipment you have."}
        actions={
          <Link href="/plan/graph" className="text-sm underline">
            Alternatives map
          </Link>
        }
      />

      {!env.gymId && (
        <Card className="mb-4 border-amber-300 dark:border-amber-800">
          <p className="text-sm">
            <span className="font-medium">No gym set up yet.</span> Until you add your equipment, plans use bodyweight exercises only, and some muscle groups (mainly the back and biceps) can&apos;t be trained that way.{" "}
            <Link href="/gym" className="underline">
              Add your gym&apos;s equipment
            </Link>
          </p>
        </Card>
      )}
      {env.gymId && env.owned.size === 0 && (
        <Card className="mb-4 border-amber-300 dark:border-amber-800">
          <p className="text-sm">
            This gym has no equipment recorded, so the plan uses bodyweight exercises only.{" "}
            <Link href="/gym" className="underline">
              Add equipment
            </Link>
          </p>
        </Card>
      )}

      {(!plan || editing) && <Setup state={state} onBuild={build} onCancel={plan ? () => setEditing(false) : undefined} />}

      {plan && !editing && (
        <>
          {stale && (
            <Card className="mb-4 border-sky-300 dark:border-sky-800">
              <p className="text-sm">Your gym&apos;s equipment has changed since this plan was built.</p>
              <Button className="mt-2" onClick={() => build(plan.templateId, plan.goal)}>
                Rebuild the plan
              </Button>
            </Card>
          )}
          {stored && shown ? (
            <SessionView plan={plan} stored={stored} session={shown.session} changes={shown.changes} state={state} inventory={env.inventory} gymId={env.gymId} available={available} />
          ) : (
            <Week plan={plan} state={state} onEdit={() => setEditing(true)} />
          )}
        </>
      )}
      <p className="mt-8 text-xs text-zinc-500 dark:text-zinc-400">General fitness information, not medical advice. If you have an injury or a health condition, check with a qualified professional before starting.</p>
    </>
  );
}

// ---------- setup ----------
function Setup({ state, onBuild, onCancel }: { state: PlannerState; onBuild: (templateId: string, goal: TrainingGoal) => void; onCancel?: () => void }) {
  const templates = planner.listTemplates();
  const [templateId, setTemplateId] = useState(state.plan?.templateId ?? state.templateId);
  const [goal, setGoal] = useState<TrainingGoal>(() => state.plan?.goal ?? load.getGoals().goal ?? state.goal);
  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold">Choose your plan</h2>
      <fieldset className="mt-3">
        <legend className="mb-2 text-sm font-medium">Weekly layout</legend>
        <div className="space-y-2">
          {templates.map((t) => (
            <label key={t.id} className={`block cursor-pointer rounded-lg border p-3 ${templateId === t.id ? "border-emerald-600 ring-1 ring-emerald-600" : "border-zinc-200 dark:border-zinc-800"}`}>
              <span className="flex items-center gap-2">
                <input type="radio" name="template" value={t.id} checked={templateId === t.id} onChange={() => setTemplateId(t.id)} className="h-4 w-4 accent-emerald-600" />
                <span className="font-medium">{t.name}</span>
              </span>
              <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">{t.summary}</span>
              <Sources ids={t.citationIds} label="Why this layout works · sources" />
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{RULES.splits.claim}</p>
      </fieldset>
      <label className="mt-4 block text-sm">
        <span className="mb-1 block font-medium">Goal</span>
        <select className={selectCls} value={goal} onChange={(e) => setGoal(e.target.value as TrainingGoal)}>
          {GOALS.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
        </select>
        <span className="mt-1 block text-zinc-600 dark:text-zinc-400">{GOALS.find((g) => g.id === goal)?.blurb}</span>
      </label>
      <Sources ids={[...RULES.load.citationIds, ...RULES.rest.citationIds]} label="How goals change reps and rest · sources" />
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => onBuild(templateId, goal)}>{state.plan ? "Rebuild plan" : "Build my plan"}</Button>
        {onCancel && (
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
      {state.plan && <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Rebuilding replaces this week&apos;s plan, including ticks and swaps. Your logged sets are kept.</p>}
    </Card>
  );
}

// ---------- week ----------
function Week({ plan, state, onEdit }: { plan: Plan; state: PlannerState; onEdit: () => void }) {
  const template = planner.listTemplates().find((t) => t.id === plan.templateId);
  const todayDow = new Date().getDay();
  const report = state.report;
  const { target } = WEEKLY_VOLUME[plan.goal];
  return (
    <>
      <Card className="mb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">{template?.name ?? plan.templateId}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Goal: {GOALS.find((g) => g.id === plan.goal)?.label}</p>
          </div>
          <Button variant="secondary" onClick={onEdit}>
            Change plan
          </Button>
        </div>
        <Sources ids={plan.citationIds} label="What this plan is based on · sources" />
      </Card>

      <h2 className="mb-2 text-lg font-semibold">This week</h2>
      <ul className="mb-6 space-y-2">
        {plan.sessions.map((s) => {
          const done = s.items.filter((i) => i.done).length;
          const isToday = weekdayOf(s.dayKey) === todayDow;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => plannerStore.set((p) => ({ ...p, activeSessionId: s.id }))}
                className="w-full rounded-xl border border-zinc-200 bg-white p-4 text-left hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/60"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">{WEEKDAYS[weekdayOf(s.dayKey)]}</span>
                  {isToday && <Badge tone="good">Today</Badge>}
                  {s.items.length > 0 && done === s.items.length && <Badge tone="info">Done</Badge>}
                </span>
                <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">
                  {s.items.length === 0 ? "Nothing can be planned with this equipment" : s.items.map((i) => GRAPH.byId.get(i.exerciseId)?.name ?? i.exerciseId).join(" · ")}
                </span>
                {s.items.length > 0 && (
                  <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                    {done}/{s.items.length} done · {s.items.reduce((n, i) => n + i.sets, 0)} sets
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mb-6 text-xs text-zinc-500 dark:text-zinc-400">The days are a suggestion. Train the sessions in order on whichever days suit you.</p>

      {report && (report.gaps.length > 0 || report.notes.length > 0) && (
        <Card className="mb-4 border-amber-300 dark:border-amber-800">
          <h3 className="font-medium">What this equipment can&apos;t cover</h3>
          {report.notes.map((n) => (
            <p key={n} className="mt-1 text-sm">
              {n}
            </p>
          ))}
          {report.gaps.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {report.gaps.map((g, i) => (
                <li key={i}>
                  {g.sessionName}: no {g.slotLabel.toLowerCase()} ({MUSCLE_LABEL[g.target]}) option
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {report && (
        <Card className="mb-4">
          <details>
            <summary className="cursor-pointer font-medium">Weekly sets per muscle</summary>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {RULES.volume.claim} This plan aims for about {target} sets a week per muscle group for your goal. {RULES.volumeCounting.claim}
            </p>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-zinc-500 dark:text-zinc-400">
                  <th className="py-1 font-medium">Muscle</th>
                  <th className="py-1 font-medium">Sets / week</th>
                  <th className="py-1 font-medium">vs. target</th>
                </tr>
              </thead>
              <tbody>
                {report.volume.map((v) => (
                  <tr key={v.muscle} className="border-t border-zinc-100 dark:border-zinc-800">
                    <td className="py-1.5 capitalize">{MUSCLE_LABEL[v.muscle]}</td>
                    <td className="py-1.5 tabular-nums">{v.sets}</td>
                    <td className="py-1.5">{v.status === "met" ? <Badge tone="good">On target</Badge> : v.status === "below_target" ? <Badge tone="info">A little under</Badge> : <Badge tone="warn">Not covered</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Sources ids={[...RULES.volume.citationIds, ...RULES.minDose.citationIds, ...RULES.volumeCounting.citationIds]} />
          </details>
        </Card>
      )}
      <Button variant="ghost" onClick={() => plannerStore.set((p) => (p.plan ? { ...p, plan: resetWeek(p.plan) } : p))}>
        Start a new week (clear ticks)
      </Button>
    </>
  );
}

// ---------- session ----------
function SessionView({ plan, stored, session, changes, state, inventory, gymId, available }: { plan: Plan; stored: WorkoutSession; session: WorkoutSession; changes: ReplanChange[]; state: PlannerState; inventory: EquipmentItem[]; gymId: string | null; available: Set<EquipmentTypeId> }) {
  const done = session.items.filter((i) => i.done).length;
  const name = (id?: string) => (id ? (GRAPH.byId.get(id)?.name ?? id) : "");
  return (
    <>
      <div className="mb-3">
        <Button variant="ghost" onClick={() => plannerStore.set((p) => ({ ...p, activeSessionId: null }))}>
          ← Week
        </Button>
      </div>
      <h2 className="text-xl font-semibold">{session.name}</h2>
      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        {done}/{session.items.length} done · {RULES.order.claim}
      </p>
      <div className="-mt-3 mb-4">
        <Sources ids={RULES.order.citationIds} label="Sources: exercise order" />
      </div>

      {changes.length > 0 && (
        <Card className="mb-4 border-sky-300 dark:border-sky-800" role="status">
          <h3 className="font-medium">Adjusted for what&apos;s free right now</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {changes.map((c) => (
              <li key={`${c.itemId}-${c.action}`}>
                <span className="font-medium">
                  {c.action === "substituted" ? `${name(c.from)} → ${name(c.to)}` : c.action === "deferred" ? `${name(c.from)} moved later` : `${name(c.from)}: no alternative available`}
                </span>
                <span className="block text-zinc-600 dark:text-zinc-400">{c.reason}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Your plan goes back to normal as soon as the equipment is marked free or the mark runs out.</p>
        </Card>
      )}

      {session.items.length === 0 && <Card>Nothing in this session can be done with the equipment available.</Card>}
      <ol className="space-y-3">
        {session.items.map((item, idx) => (
          <li key={item.id}>
            <ItemCard goal={plan.goal} session={session} item={item} storedItem={stored.items.find((i) => i.id === item.id) ?? item} index={idx} state={state} inventory={inventory} gymId={gymId} available={available} />
          </li>
        ))}
      </ol>
    </>
  );
}

function ItemCard({ goal, session, item, storedItem, index, state, inventory, gymId, available }: { goal: TrainingGoal; session: WorkoutSession; item: SessionItem; storedItem: SessionItem; index: number; state: PlannerState; inventory: EquipmentItem[]; gymId: string | null; available: Set<EquipmentTypeId> }) {
  const [swapping, setSwapping] = useState(false);
  const goals = useGoals();
  const ex = GRAPH.byId.get(item.exerciseId);
  const original = item.substitutedFrom ? GRAPH.byId.get(item.substitutedFrom) : undefined;
  const eq = ex ? equipmentFor(ex, original, inventory, goals.unit) : { controlIds: [] as string[] };
  const rx = effectivePrescription(item, goal);
  const rir = rx.rir;
  // Hook must run on every render; the result also prefills the set logger.
  const rec = useLoadRecommendation({ exerciseId: item.exerciseId, repRange: rx.range, rir, loadSpec: eq.loadSpec, substitutedFrom: item.substitutedFrom });
  // Every edit goes to the STORED item (as generated + the user's own changes), never to the adjusted view.
  const update = (fn: (i: SessionItem) => SessionItem) => plannerStore.set((p) => (p.plan ? { ...p, plan: mapItem(p.plan, session.id, item.id, fn) } : p));
  if (!ex) return <Card>Unknown exercise ({item.exerciseId}).</Card>;

  const timed = rx.unit === "seconds";
  const reason = state.report?.items[item.id];
  const subRating = original ? planner.rateSubstitution(original.id, ex.id) : null;
  const doableNow = planner.isDoable(ex.id, available);
  const userOwnsSwap = !!storedItem.substitutedFrom; // a manual swap, or a stand-in the user ticked done
  const goalRx = `${item.sets} sets × ${rx.range.min}–${rx.range.max} ${timed ? "seconds" : "reps"}`;

  return (
    <Card className={item.done ? "opacity-70" : ""}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          aria-label={`Mark ${ex.name} done`}
          checked={!!item.done}
          onChange={(e) => update((i) => tickDone(i, item, e.target.checked))}
          className="mt-1 h-6 w-6 shrink-0 accent-emerald-600"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-base font-semibold">
              <span className="text-zinc-400">{index + 1}. </span>
              <Link href={`/library/${ex.id}`} className="underline decoration-zinc-300 underline-offset-2 dark:decoration-zinc-600">
                {ex.name}
              </Link>
            </h3>
            {item.deferred && <Badge tone="info">Moved later</Badge>}
            {original && <Badge tone={item.substitutionSource === "manual" ? "neutral" : "info"}>{item.substitutionSource === "manual" ? "Your swap" : "Swapped in"}</Badge>}
            {!doableNow && !item.done && <Badge tone="warn">Equipment not free</Badge>}
          </div>
          <p className="mt-1 text-sm font-medium tabular-nums">
            {goalRx} <span className="font-normal text-zinc-500 dark:text-zinc-400">· rest {fmtRest(item.restSec)}{!timed ? ` · stop about ${rir} rep${rir === 1 ? "" : "s"} before failure` : ""}</span>
          </p>
          <p className="mt-1 flex flex-wrap gap-1">
            {ex.primaryMuscles.map((m) => (
              <Badge key={m} tone="good">
                {MUSCLE_LABEL[m]}
              </Badge>
            ))}
            {ex.secondaryMuscles.map((m) => (
              <Badge key={m}>{MUSCLE_LABEL[m]}</Badge>
            ))}
          </p>

          {original && subRating && (
            <p className="mt-2 rounded-lg bg-zinc-50 p-2 text-sm text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
              In place of <span className="font-medium">{original.name}</span>. {subRating.reason}{" "}
              {userOwnsSwap ? (
                <button type="button" className="underline" onClick={() => update((i) => ({ ...swapItem(i, original.id, "manual"), done: false }))}>
                  Put {original.name.toLowerCase()} back
                </button>
              ) : (
                <span className="text-zinc-500 dark:text-zinc-400">{original.name} comes back by itself when its equipment is free.</span>
              )}
            </p>
          )}

          {!timed && (
            <div className="mt-3">
              <LoadHint exerciseId={ex.id} repRange={rx.range} rir={rir} loadSpec={eq.loadSpec} substitutedFrom={item.substitutedFrom} />
            </div>
          )}
          {!timed && (
            <div className="mt-2">
              <SetLogger exerciseId={ex.id} equipmentItemId={eq.loadItem?.id} defaultLoad={rec.load ?? undefined} unit={rec.unit} repRange={rx.range} loadSpec={eq.loadSpec} />
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {gymId && eq.controlIds.length > 0 && <TakenControl gymId={gymId} equipmentItemIds={eq.controlIds} compact />}
            <Button variant="secondary" onClick={() => setSwapping((s) => !s)} aria-expanded={swapping}>
              {swapping ? "Close swap" : "Swap"}
            </Button>
          </div>

          {swapping && <SwapPanel original={original ?? ex} current={ex} session={session} available={available} onPick={(to) => (update((i) => swapItem(i, to, "manual")), setSwapping(false))} />}

          <details className="mt-3 text-sm">
            <summary className="cursor-pointer select-none text-zinc-600 dark:text-zinc-400">Why this · sources</summary>
            <div className="mt-2 space-y-2 text-zinc-700 dark:text-zinc-300">
              {reason && !original && <p>{reason.why}</p>}
              {reason && <p className="text-zinc-600 dark:text-zinc-400">Slot: {reason.slotLabel.toLowerCase()} (target: {MUSCLE_LABEL[reason.target]}).</p>}
              {MUSCLE_EVIDENCE_NOTE[ex.id] && <p className="text-zinc-600 dark:text-zinc-400">{MUSCLE_EVIDENCE_NOTE[ex.id]}</p>}
              {(rx.loadClass === "no_load" || rx.loadClass === "hard_bodyweight") && (
                <p>
                  {RULES.bodyweight.claim} <span className="text-zinc-600 dark:text-zinc-400">{RULES.bodyweight.convention}</span>
                </p>
              )}
              <p>{RULES.load.claim}</p>
              <p>{RULES.rest.claim}</p>
              <p>{RULES.failure.claim}</p>
              <Sources ids={[...(original ? [] : (reason?.citationIds ?? [])), ...ex.citationIds, ...(subRating?.citationIds ?? [])]} label="Sources: muscles trained and this choice" />
              <Sources ids={[...RULES.load.citationIds, ...RULES.rest.citationIds, ...RULES.failure.citationIds, ...(rx.loadClass === "loaded" ? [] : RULES.bodyweight.citationIds)]} label="Sources: sets, reps, rest and effort" />
              <p>
                <Link className="underline" href={`/plan/graph/${ex.id}`}>
                  See everything that can replace this
                </Link>
              </p>
            </div>
          </details>
        </div>
      </div>
    </Card>
  );
}

function SwapPanel({ original, current, session, available, onPick }: { original: Exercise; current: Exercise; session: WorkoutSession; available: Set<EquipmentTypeId>; onPick: (to: string, source: "manual") => void }) {
  const [own, setOwn] = useState("");
  const inSession = session.items.map((i) => i.exerciseId).filter((id) => id !== current.id);
  const alts = planner.getAlternatives(original.id, { availableTypeIds: available, exclude: [...inSession, current.id] });
  const blocked = (GRAPH.out.get(original.id) ?? []).length - alts.length;
  const choices = useMemo(() => GRAPH.exercises.filter((e) => e.id !== current.id && e.id !== original.id).sort((a, b) => a.name.localeCompare(b.name)), [current.id, original.id]);
  const ownEx = own ? GRAPH.byId.get(own) : undefined;
  const rating = ownEx ? planner.rateSubstitution(original.id, ownEx.id) : null;
  const ownDoable = ownEx ? planner.isDoable(ownEx.id, available) : true;
  return (
    <div className="mt-3 rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
      <h4 className="text-sm font-semibold">Alternatives to {original.name.toLowerCase()}, best first</h4>
      {alts.length === 0 && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">None of the researched alternatives can be done with what&apos;s free right now. You can still choose your own below.</p>}
      <ul className="mt-2 space-y-2">
        {alts.map((edge) => (
          <EdgeRow
            key={edge.to}
            edge={GRAPH.out.get(original.id)!.find((e) => e.to === edge.to)!}
            show="to"
            action={
              <Button variant="secondary" onClick={() => onPick(edge.to, "manual")}>
                Use this
              </Button>
            }
          />
        ))}
      </ul>
      {blocked > 0 && alts.length > 0 && <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{blocked} other researched option{blocked > 1 ? "s" : ""} hidden because the equipment isn&apos;t available or it&apos;s already in this session.</p>}

      <label className="mt-4 block text-sm">
        <span className="mb-1 block font-medium">Or choose my own</span>
        <select className={selectCls} value={own} onChange={(e) => setOwn(e.target.value)}>
          <option value="">Pick any exercise…</option>
          {choices.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
      </label>
      {ownEx && rating && (
        <div className="mt-2 rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60">
          <p className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{ownEx.name}</span>
            {rating.quality === "unknown" ? <Badge>Not researched</Badge> : <Badge tone={QUALITY[rating.quality].tone}>{QUALITY[rating.quality].label}</Badge>}
          </p>
          <p className="mt-1 text-zinc-700 dark:text-zinc-300">{rating.reason}</p>
          {!ownDoable && <p className="mt-1 text-zinc-600 dark:text-zinc-400">Note: the equipment for this doesn&apos;t look free at your gym right now.</p>}
          <Sources ids={rating.citationIds} />
          <Button className="mt-2" variant={rating.quality === "suboptimal" ? "secondary" : "primary"} onClick={() => onPick(ownEx.id, "manual")}>
            {rating.quality === "suboptimal" ? "Use it anyway" : "Use this"}
          </Button>
        </div>
      )}
    </div>
  );
}
