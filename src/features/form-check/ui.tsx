"use client";
/**
 * Form check page UI. The video is decoded and measured in this browser (pose-client.ts);
 * the pure pipeline (analyse.ts) decides the findings; the optional wording call only rewords.
 */
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { planner } from "@/features/planner";
import { getFormCue } from "@/features/tutorials";
import { HAS_SERVER_API, withBase } from "@/shared/paths";
import type { ExerciseId } from "@/shared/types";
import { Badge, Button, Card, PageHeader, Sources } from "@/shared/ui";
import { analyseSequence } from "./analyse";
import { LIMITATION_SOURCES, entriesFor } from "./catalog";
import { SUPPORTED, getAnalysable, getSupported, type SupportedExercise } from "./exercises";
import {
  PoseError,
  closeEngine,
  extractPoses,
  type PoseProgress,
} from "./pose-client";
import { ESTIMATE_LINE, MEDICAL_LINE } from "./report";
import { deleteReport, reportStore, saveReport } from "./store";
import type { FormCheckFinding, FormCheckReport, PoseSequence, QualityResult } from "./types";
import { buildWordingRequest, mergeWording } from "./wording";

const muted = "text-sm text-zinc-600 dark:text-zinc-400";
const exerciseName = (id: ExerciseId) => planner.getExercise(id)?.name ?? id;
const cueText = (exerciseId: ExerciseId) => (cueId: string) => getFormCue(exerciseId, cueId)?.text;
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

type Stage =
  | { kind: "idle" }
  | { kind: "running"; progress: PoseProgress }
  | { kind: "error"; message: string }
  | { kind: "blocked"; quality: QualityResult; canBypass: boolean }
  | { kind: "report"; report: FormCheckReport; wordingNote: string | null };

const EMPTY_REPORTS: FormCheckReport[] = [];

export function FormCheckPage() {
  return (
    <>
      <PageHeader
        title="Form check"
        subtitle="Film one set from the side and get an automated estimate of a few things a camera can measure."
      />
      <Suspense fallback={<p className={muted}>Loading…</p>}>
        <FormCheck />
      </Suspense>
    </>
  );
}

function FormCheck() {
  const requested = useSearchParams().get("exercise");
  const requestedSupported = requested ? getSupported(requested) : undefined;
  const [exerciseId, setExerciseId] = useState<ExerciseId | null>(requestedSupported?.id ?? null);
  const [stage, setStage] = useState<Stage>({ kind: "idle" });
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const sequenceRef = useRef<PoseSequence | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const runIdRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const exercise = exerciseId ? getSupported(exerciseId) : undefined;

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      closeEngine();
    };
  }, []);
  useEffect(() => () => void (videoUrl && URL.revokeObjectURL(videoUrl)), [videoUrl]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    runIdRef.current++;
    sequenceRef.current = null;
    setVideoUrl(null);
    setStage({ kind: "idle" });
  }, []);

  /** Rules decide; then, if there is anything to reword, ask the optional wording route. */
  const finish = useCallback(async (id: ExerciseId, seq: PoseSequence, force: boolean) => {
    const runId = runIdRef.current;
    const outcome = analyseSequence(id, seq, { force });
    if (outcome.kind === "blocked") {
      setStage({ kind: "blocked", quality: outcome.quality, canBypass: outcome.canBypass });
      return;
    }
    // Templated report first: the result never waits on, or depends on, the AI call.
    saveReport(outcome.report);
    setStage({ kind: "report", report: outcome.report, wordingNote: null });
    requestAnimationFrame(() => resultRef.current?.focus());

    const request = buildWordingRequest(outcome.report, cueText(id));
    if (!request) return; // nothing fired, nothing to reword
    if (!HAS_SERVER_API) return; // static build: there is no wording route, so never call it
    let wordingNote = "AI wording is off; showing standard wording.";
    let report = outcome.report;
    try {
      // Any non-2xx (404, 429, 503...) just means "AI wording unavailable": keep the template.
      const res = await fetch(withBase("/api/form-check/wording"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(request), // numbers and text only; never frames or video
      });
      if (res.ok) {
        const merged = mergeWording(outcome.report, await res.json(), cueText(id));
        if (merged.wording === "llm") {
          report = merged;
          wordingNote = "Wording by Claude AI. The findings and numbers come from the measurements, not from the AI.";
          deleteReport(outcome.report.id);
          saveReport(merged);
        }
      }
    } catch {
      // keep the templated wording
    }
    if (runIdRef.current === runId) setStage({ kind: "report", report, wordingNote });
  }, []);

  const onFile = useCallback(
    async (file: File) => {
      if (!exerciseId) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      const runId = ++runIdRef.current;
      sequenceRef.current = null;
      setVideoUrl(URL.createObjectURL(file));
      setStage({ kind: "running", progress: { phase: "preparing", fraction: 0 } });
      try {
        const result = await extractPoses(file, {
          signal: controller.signal,
          onProgress: (progress) => runIdRef.current === runId && setStage({ kind: "running", progress }),
        });
        if (runIdRef.current !== runId) return;
        sequenceRef.current = result.sequence;
        if (process.env.NODE_ENV !== "production") {
          // Development aid for recording landmark fixtures; holds landmarks only.
          (window as unknown as { __formCheckLast?: unknown }).__formCheckLast = result;
        }
        await finish(exerciseId, result.sequence, false);
      } catch (err) {
        if (runIdRef.current !== runId) return;
        if (err instanceof PoseError && err.code === "cancelled") return reset();
        setStage({
          kind: "error",
          message: err instanceof PoseError ? err.message : "Something went wrong while analysing the video. Please try again.",
        });
      }
    },
    [exerciseId, finish, reset],
  );

  const seekTo = useCallback((sec: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = sec;
    v.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  return (
    <div className="space-y-4">
      <Card className="border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40">
        <p className="text-sm">
          <strong>{ESTIMATE_LINE}</strong> It checks a short, fixed list of things, says when it can&apos;t tell, and
          lists what it never checks.
        </p>
      </Card>

      {requested && !requestedSupported && (
        <Card role="status">
          <p className="text-sm font-medium">Form check doesn&apos;t support this exercise yet.</p>
          <p className={muted}>It currently works for the exercises below.</p>
        </Card>
      )}

      <ExercisePicker selected={exerciseId} onSelect={(id) => (reset(), setExerciseId(id))} disabled={stage.kind === "running"} />

      {exercise && (
        <>
          <SetupCard exercise={exercise} />
          <Card>
            <h2 className="font-medium">3. Choose your video</h2>
            <label className="mt-2 block text-sm" htmlFor="form-check-video">
              One set of {exerciseName(exercise.id).toLowerCase()}, up to 60 seconds.
            </label>
            <input
              id="form-check-video"
              type="file"
              accept="video/*"
              disabled={stage.kind === "running"}
              className="mt-2 block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:px-3.5 file:py-2 file:text-sm file:font-medium file:text-white"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = ""; // choosing the same file again should run again
                if (file) void onFile(file);
              }}
            />
            <PrivacyNote />
          </Card>
        </>
      )}

      {stage.kind === "running" && (
        <Card role="status" aria-live="polite">
          <h2 className="font-medium">
            {stage.progress.phase === "preparing" ? "Preparing the analysis engine…" : "Analysing your video on this device…"}
          </h2>
          <div
            role="progressbar"
            aria-label="Analysis progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(stage.progress.fraction * 100)}
            className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
          >
            <div className="h-full bg-emerald-600 transition-[width]" style={{ width: `${Math.round(stage.progress.fraction * 100)}%` }} />
          </div>
          <p className={`mt-2 ${muted}`}>
            {stage.progress.phase === "preparing"
              ? "The first run can take around 10 seconds."
              : `${Math.round(stage.progress.fraction * 100)}% done.`}
          </p>
          <Button variant="secondary" className="mt-3" onClick={reset}>
            Cancel
          </Button>
        </Card>
      )}

      {stage.kind === "error" && (
        <Card role="alert" className="border-red-300 dark:border-red-900">
          <h2 className="font-medium">Couldn&apos;t analyse that video</h2>
          <p className="mt-1 text-sm">{stage.message}</p>
        </Card>
      )}

      {videoUrl && (stage.kind === "report" || stage.kind === "blocked") && (
        <Card>
          <h2 className="font-medium">Your video</h2>
          <p className={muted}>Played from your device. If a result looks wrong against the video, trust the video.</p>
          <video ref={videoRef} src={videoUrl} controls muted playsInline className="mt-2 max-h-80 w-full rounded-lg bg-black" aria-label="Your video" />
        </Card>
      )}

      {stage.kind === "blocked" && exercise && (
        <BlockedView
          quality={stage.quality}
          canBypass={stage.canBypass}
          exercise={exercise}
          onBypass={() => sequenceRef.current && void finish(exercise.id, sequenceRef.current, true)}
        />
      )}

      {stage.kind === "report" && (
        <div ref={resultRef} tabIndex={-1} className="outline-none">
          <ReportView report={stage.report} wordingNote={stage.wordingNote} onSeek={videoUrl ? seekTo : undefined} />
        </div>
      )}

      <History currentId={stage.kind === "report" ? stage.report.id : null} />
      {stage.kind !== "report" && <p className={`pb-4 ${muted}`}>{MEDICAL_LINE}</p>}
    </div>
  );
}

function ExercisePicker({
  selected,
  onSelect,
  disabled,
}: {
  selected: ExerciseId | null;
  onSelect: (id: ExerciseId) => void;
  disabled: boolean;
}) {
  return (
    <Card>
      <h2 className="font-medium">1. Pick the exercise</h2>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SUPPORTED.map((ex) => {
          const active = ex.id === selected;
          return (
            <li key={ex.id}>
              <button
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => onSelect(ex.id)}
                className={`flex w-full flex-col items-start gap-1 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-50 ${
                  active
                    ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40"
                    : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                }`}
              >
                <span className="font-medium">{exerciseName(ex.id)}</span>
                <span className="flex flex-wrap gap-1">
                  <Badge>Side view</Badge>
                  {ex.limitedNote && <Badge tone="warn">{ex.limitedNote}</Badge>}
                  {ex.untested && <Badge tone="warn">Barely tested: treat as rough</Badge>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function SetupCard({ exercise }: { exercise: SupportedExercise }) {
  return (
    <Card>
      <h2 className="font-medium">2. Film it like this</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {exercise.setup.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <p className={`mt-2 ${muted}`}>{exercise.why}</p>
    </Card>
  );
}

function PrivacyNote() {
  return (
    <div className={`mt-3 space-y-1 ${muted}`}>
      <p>
        Your video and the analysis stay on this device. The video is not uploaded and not saved; only the written results are kept,
        in this browser.
      </p>
      <p>The analysis engine and its pose model (about 25 MB in total) are downloaded from this site, not from anyone else.</p>
      {HAS_SERVER_API ? (
        <p>
          If AI wording is switched on for this site, the measured numbers and finding text (never video or images) are sent to
          this site&apos;s server and on to Anthropic&apos;s Claude to be reworded.
        </p>
      ) : (
        <p>The results use standard wording written into the app. Nothing about your video or your results is sent anywhere.</p>
      )}
    </div>
  );
}

function BlockedView({
  quality,
  canBypass,
  exercise,
  onBypass,
}: {
  quality: QualityResult;
  canBypass: boolean;
  exercise: SupportedExercise;
  onBypass: () => void;
}) {
  return (
    <Card role="status" aria-live="polite" className="border-amber-300 dark:border-amber-900">
      <h2 className="font-medium">This video can&apos;t be checked reliably</h2>
      <p className={`mt-1 ${muted}`}>
        No findings are shown, because measurements from a video like this would be guesses. Here is what to fix:
      </p>
      <ul className="mt-3 space-y-2">
        {quality.gates.map((gate) => (
          <li key={gate.id} className="flex items-start gap-2 text-sm">
            <Badge tone={gate.passed ? "good" : "bad"}>{gate.passed ? "OK" : "Fix"}</Badge>
            <span>
              <span className="font-medium">{gate.label}</span>
              {!gate.passed && <span className="block">{gate.message}</span>}
            </span>
          </li>
        ))}
      </ul>
      <h3 className="mt-4 text-sm font-medium">How to film {exerciseName(exercise.id).toLowerCase()}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
        {exercise.setup.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      {canBypass && (
        <div className="mt-4">
          <Button variant="secondary" onClick={onBypass}>
            Analyse anyway
          </Button>
          <p className={`mt-1 ${muted}`}>Every result will be marked low confidence.</p>
        </div>
      )}
    </Card>
  );
}

const SEVERITY: Record<FormCheckFinding["severity"], { tone: "good" | "warn" | "bad"; label: string }> = {
  good: { tone: "good", label: "Not flagged" },
  minor: { tone: "warn", label: "Flagged" },
  major: { tone: "bad", label: "Flagged: large" },
};

/** "Thigh above level: -11°" reads badly, so a negative thigh angle is shown as "below level". */
function measuredText(finding: FormCheckFinding): string {
  const m = finding.measured;
  if (!m) return "";
  const unit = m.unit === "deg" ? "°" : m.unit === "s" ? " s" : "";
  if (finding.catalogId.startsWith("squat-depth-") && m.unit === "deg" && /thigh/i.test(m.label))
    return m.value < 0 ? `thigh about ${-m.value}° below level at the bottom` : `thigh about ${m.value}° above level at the bottom`;
  return `${m.label.toLowerCase()} about ${m.value}${unit}`;
}

function FindingCard({
  finding,
  exerciseId,
  onSeek,
}: {
  finding: FormCheckFinding;
  exerciseId: ExerciseId;
  onSeek?: (sec: number) => void;
}) {
  const severity = SEVERITY[finding.severity];
  const convention = finding.evidenceClass === "convention";
  return (
    <li className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge tone={severity.tone}>{severity.label}</Badge>
        {convention && <Badge tone="info">Coaching convention</Badge>}
        <Badge>Confidence: {finding.confidence}</Badge>
      </div>
      <h4 className="mt-2 text-sm font-medium">{finding.title}</h4>
      <p className="mt-1 text-sm">{finding.detail}</p>
      {finding.measured && (
        <p className={`mt-1 ${muted}`}>
          Measured: {measuredText(finding)}.
          {finding.measured.unit === "deg" ? " Camera estimates of angles can be off by 10° or more." : " Camera estimates are approximate."}
        </p>
      )}
      {convention && (
        <p className={`mt-1 ${muted}`}>This is a common coaching cue, not a research finding.</p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        {finding.atSec !== undefined && onSeek && (
          <button type="button" className="underline" onClick={() => onSeek(finding.atSec ?? 0)}>
            Show in video at {clock(finding.atSec)}
          </button>
        )}
        {finding.relatedCueId && (
          <Link className="underline" href={`/library/${exerciseId}#cue-${finding.relatedCueId}`}>
            Related tutorial cue
          </Link>
        )}
      </div>
      <Sources ids={finding.citationIds} label={convention ? "Background reading" : "Sources"} />
    </li>
  );
}

function FindingGroup({
  title,
  note,
  findings,
  exerciseId,
  onSeek,
}: {
  title: string;
  note?: string;
  findings: FormCheckFinding[];
  exerciseId: ExerciseId;
  onSeek?: (sec: number) => void;
}) {
  if (findings.length === 0) return null;
  return (
    <section className="mt-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      {note && <p className={muted}>{note}</p>}
      <ul className="mt-2 space-y-2">
        {findings.map((f) => (
          <FindingCard key={f.catalogId} finding={f} exerciseId={exerciseId} onSeek={onSeek} />
        ))}
      </ul>
    </section>
  );
}

function ReportView({
  report,
  wordingNote,
  onSeek,
}: {
  report: FormCheckReport;
  wordingNote?: string | null;
  onSeek?: (sec: number) => void;
}) {
  const family = getAnalysable(report.exerciseId)?.family; // history may hold held-back exercises
  const groups = useMemo(() => {
    const certain = report.findings.filter((f) => f.confidence !== "low");
    return {
      evidence: certain.filter((f) => f.evidenceClass === "evidence"),
      convention: certain.filter((f) => f.evidenceClass === "convention"),
      low: report.findings.filter((f) => f.confidence === "low"),
    };
  }, [report]);

  return (
    <Card aria-label={`Form check results for ${exerciseName(report.exerciseId)}`}>
      <h2 className="font-medium">Results: {exerciseName(report.exerciseId)}</h2>
      <p className={muted}>
        {report.repsDetected ?? 0} {report.repsDetected === 1 ? "rep" : "reps"} counted · side view ·{" "}
        {new Date(report.createdAt).toLocaleString()}
      </p>
      <p className="mt-2 text-sm">{report.summary}</p>
      <p className="mt-2 rounded-lg bg-amber-50 p-2 text-sm dark:bg-amber-950/40">{ESTIMATE_LINE}</p>
      {wordingNote && <p className={`mt-2 ${muted}`}>{wordingNote}</p>}

      {report.qualityIssues.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">Video problems (results are low confidence)</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
            {report.qualityIssues.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      )}

      <FindingGroup title="Based on research" findings={groups.evidence} exerciseId={report.exerciseId} onSeek={onSeek} />
      <FindingGroup
        title="Coaching conventions"
        note="Common coaching cues, not research findings. They describe what you did."
        findings={groups.convention}
        exerciseId={report.exerciseId}
        onSeek={onSeek}
      />
      {groups.low.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer select-none text-sm font-semibold">Less certain ({groups.low.length})</summary>
          <p className={muted}>Low confidence: the video or the measurement was not good enough to rely on these.</p>
          <ul className="mt-2 space-y-2">
            {groups.low.map((f) => (
              <FindingCard key={f.catalogId} finding={f} exerciseId={report.exerciseId} onSeek={onSeek} />
            ))}
          </ul>
        </details>
      )}

      {report.undecided.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">Couldn&apos;t tell</h3>
          <p className={muted}>Checked, but too close to call or not measurable in this video. These are not faults.</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
            {report.undecided.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-4">
        <h3 className="text-sm font-semibold">What was checked</h3>
        <p className={muted}>
          The whole list for this exercise. Anything not shown above as flagged or as &quot;couldn&apos;t tell&quot; was measured and
          not flagged.
        </p>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
          {entriesFor(report.exerciseId).map((e) => (
            <li key={e.id}>{e.check.label}</li>
          ))}
        </ul>
      </section>

      <section className="mt-4">
        <h3 className="text-sm font-semibold">Not checked</h3>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
          {report.limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        {family && <Sources ids={LIMITATION_SOURCES[family]} label="Why" />}
      </section>

      <p className={`mt-4 ${muted}`}>
        {MEDICAL_LINE} Analyser version {report.analyserVersion}.
      </p>
    </Card>
  );
}

function History({ currentId }: { currentId: string | null }) {
  const reports = useSyncExternalStore(reportStore.subscribe, reportStore.get, () => EMPTY_REPORTS);
  const past = reports.filter((r) => r.id !== currentId);
  if (past.length === 0) return null;
  return (
    <Card>
      <h2 className="font-medium">Earlier checks</h2>
      <p className={muted}>Kept in this browser only.</p>
      <ul className="mt-2 space-y-2">
        {past.map((r) => {
          const flagged = r.findings.filter((f) => f.severity !== "good").length;
          return (
            <li key={r.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800">
              <details>
                <summary className="flex cursor-pointer select-none flex-wrap items-center justify-between gap-2 p-3 text-sm">
                  <span>
                    <span className="font-medium">{exerciseName(r.exerciseId)}</span>
                    <span className={`block ${muted}`}>
                      {new Date(r.createdAt).toLocaleString()} · {r.repsDetected ?? 0} reps · {flagged} flagged
                    </span>
                  </span>
                </summary>
                <div className="p-3 pt-0">
                  <ReportView report={r} />
                  <Button
                    variant="danger"
                    className="mt-3"
                    aria-label={`Delete the ${exerciseName(r.exerciseId)} check from ${new Date(r.createdAt).toLocaleString()}`}
                    onClick={() => deleteReport(r.id)}
                  >
                    Delete
                  </Button>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
