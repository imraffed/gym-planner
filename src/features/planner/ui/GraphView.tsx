"use client";
/** Browsable substitution graph: for any exercise, what replaces it and what it replaces. */
import Link from "next/link";
import { useMemo, useState } from "react";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type { Exercise, SubstitutionQuality } from "@/shared/types";
import { Badge, Card, PageHeader, Sources } from "@/shared/ui";
import { EVIDENCE_LABEL, GRAPH, MUSCLE_EVIDENCE_NOTE, MUSCLE_LABEL, type PlannedEdge } from "../index";

export const QUALITY: Record<SubstitutionQuality, { label: string; tone: "good" | "info" | "warn" }> = {
  good: { label: "Close match", tone: "good" },
  acceptable: { label: "Reasonable swap", tone: "info" },
  suboptimal: { label: "Partial swap", tone: "warn" },
};
const PATTERN_LABEL = (p: string) => p.replace(/_/g, " ");

export function equipmentText(e: Exercise): string {
  const opts = e.equipmentOptions.filter((o) => o.length > 0).map((o) => o.map((t) => EQUIPMENT_TYPES[t]?.name ?? t).join(" + "));
  const free = e.equipmentOptions.some((o) => o.length === 0);
  if (opts.length === 0) return "No equipment";
  return opts.join("  ·  or  ·  ") + (free ? "  ·  or nothing" : "");
}

export function EdgeRow({ edge, show, action }: { edge: PlannedEdge; show: "to" | "from"; action?: React.ReactNode }) {
  const other = GRAPH.byId.get(show === "to" ? edge.to : edge.from)!;
  const q = QUALITY[edge.quality];
  return (
    <li className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Link href={`/plan/graph/${other.id}`} className="font-medium underline decoration-zinc-300 underline-offset-2 dark:decoration-zinc-600">
          {other.name}
        </Link>
        <Badge tone={q.tone}>{q.label}</Badge>
        <Badge>{EVIDENCE_LABEL[edge.evidence]}</Badge>
      </div>
      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{edge.rationale}</p>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Needs: {equipmentText(other)}</p>
      <Sources ids={edge.citationIds} />
      {action && <div className="mt-2">{action}</div>}
    </li>
  );
}

export function GraphExercise({ exerciseId }: { exerciseId: string }) {
  const e = GRAPH.byId.get(exerciseId);
  if (!e) {
    return (
      <>
        <PageHeader title="Exercise not found" subtitle="That exercise isn't in the library." />
        <Link className="underline" href="/plan/graph">
          Browse all exercises
        </Link>
      </>
    );
  }
  const out = GRAPH.out.get(e.id) ?? [];
  const into = GRAPH.into.get(e.id) ?? [];
  return (
    <>
      <PageHeader title={e.name} subtitle={`${PATTERN_LABEL(e.movementPattern)} · ${e.compound ? "multi-joint" : "single-joint"}${e.unilateral ? " · one side at a time" : ""}`} />
      <Card className="mb-4">
        <p className="text-sm">
          <span className="font-medium">Main muscles:</span> {e.primaryMuscles.map((m) => MUSCLE_LABEL[m]).join(", ")}
          {e.secondaryMuscles.length > 0 && (
            <>
              {" "}
              · <span className="font-medium">also:</span> {e.secondaryMuscles.map((m) => MUSCLE_LABEL[m]).join(", ")}
            </>
          )}
        </p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Needs: {equipmentText(e)}</p>
        {MUSCLE_EVIDENCE_NOTE[e.id] && <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{MUSCLE_EVIDENCE_NOTE[e.id]}</p>}
        <Sources ids={e.citationIds} label="Sources for muscles trained" />
        <p className="mt-2 text-sm">
          <Link className="underline" href={`/library/${e.id}`}>
            How to do it
          </Link>
        </p>
      </Card>
      <section aria-labelledby="alts" className="mb-6">
        <h2 id="alts" className="mb-2 text-lg font-semibold">
          If it&apos;s taken, do one of these ({out.length})
        </h2>
        <ul className="space-y-2">
          {out.map((edge) => (
            <EdgeRow key={edge.to} edge={edge} show="to" />
          ))}
        </ul>
      </section>
      <section aria-labelledby="standsin" className="mb-6">
        <h2 id="standsin" className="mb-2 text-lg font-semibold">
          It can stand in for ({into.length})
        </h2>
        <ul className="space-y-2">
          {into.map((edge) => (
            <EdgeRow key={edge.from} edge={edge} show="from" />
          ))}
        </ul>
      </section>
      <p className="text-sm">
        <Link className="underline" href="/plan/graph">
          ← All exercises
        </Link>
      </p>
    </>
  );
}

export function GraphIndex() {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const m = new Map<string, Exercise[]>();
    for (const e of GRAPH.exercises) {
      if (needle && !`${e.name} ${e.primaryMuscles.map((x) => MUSCLE_LABEL[x]).join(" ")} ${e.movementPattern}`.toLowerCase().includes(needle)) continue;
      (m.get(e.movementPattern) ?? m.set(e.movementPattern, []).get(e.movementPattern)!).push(e);
    }
    return [...m.entries()];
  }, [q]);
  const minOut = Math.min(...GRAPH.exercises.map((e) => (GRAPH.out.get(e.id) ?? []).length));
  const minIn = Math.min(...GRAPH.exercises.map((e) => (GRAPH.into.get(e.id) ?? []).length));
  return (
    <>
      <PageHeader title="Alternatives map" subtitle="Nothing in the gym is a one-of-a-kind movement. Pick any exercise to see what can replace it, what it can replace, and the research behind each swap." />
      <Card className="mb-4 text-sm">
        <p>
          <span className="font-semibold">{GRAPH.exercises.length}</span> exercises · <span className="font-semibold">{GRAPH.edges.length}</span> pre-planned swaps.
          {minOut > 0 && minIn > 0 && (
            <>
              {" "}
              Every exercise has at least {minOut} alternative{minOut > 1 ? "s" : ""} and is itself an alternative for at least {minIn} other{minIn > 1 ? "s" : ""}.
            </>
          )}
        </p>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Each swap is labelled with the kind of evidence behind it: a training study, a muscle-activity (EMG) or biomechanics study, or shared joint action from anatomy. Muscle activity is not the same as muscle growth, so EMG-based swaps are labelled as such.
        </p>
      </Card>
      <label className="mb-4 block text-sm">
        <span className="mb-1 block font-medium">Search exercises or muscles</span>
        <input value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="e.g. leg press, lats, squat" className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base dark:border-zinc-700 dark:bg-zinc-950" />
      </label>
      {groups.length === 0 && <p className="text-sm text-zinc-500">No exercises match.</p>}
      {groups.map(([pattern, list]) => (
        <section key={pattern} className="mb-5">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{PATTERN_LABEL(pattern)}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {list.map((e) => (
              <li key={e.id}>
                <Link href={`/plan/graph/${e.id}`} className="block rounded-lg border border-zinc-200 p-3 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60">
                  <span className="font-medium">{e.name}</span>
                  <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                    {(GRAPH.out.get(e.id) ?? []).length} alternatives · stands in for {(GRAPH.into.get(e.id) ?? []).length}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
