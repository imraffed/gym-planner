import Link from "next/link";
import { Badge, Card, Sources } from "@/shared/ui";
import { getVerifiedCitations } from "@/shared/citations";
import { formCheck } from "@/features/form-check";
import type { CitationId, Exercise, MediaAsset, Tutorial } from "@/shared/types";
import { MUSCLE_LABELS, PHASE_LABELS } from "./labels";
import { ExternalVideo } from "./ui";

const hasEvidence = (ids: CitationId[]) => getVerifiedCitations(ids).length > 0;

/** Evidence-backed points get their sources; the rest are labelled as coaching cues, not facts. */
function EvidenceTag({ ids, kind }: { ids: CitationId[]; kind?: "evidence" | "coaching" }) {
  // An "evidence" label is only ever shown when a verified source is actually listed under it.
  const evidence = (kind ?? "evidence") === "evidence" && hasEvidence(ids);
  return evidence ? <Badge tone="good">Evidence</Badge> : <Badge>Coaching cue</Badge>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
      {steps.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ol>
  );
}

function Media({ media, exerciseName, hasText }: { media: MediaAsset[]; exerciseName: string; hasText: boolean }) {
  const images = media.filter((m) => m.kind === "image");
  const videos = media.filter((m) => m.kind === "video");
  const external = media.filter((m) => m.kind === "external_video");
  if (media.length === 0) {
    return (
      <div
        role="note"
        className="rounded-xl border border-dashed border-zinc-300 p-4 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
      >
        <strong className="font-medium">Photos and video not available yet.</strong> No demonstration media has been
        added for {exerciseName.toLowerCase()}.{hasText ? " Follow the written steps below." : ""}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {images.map((m) => (
            <figure key={m.src} className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt={m.alt} loading="lazy" className="aspect-[4/3] w-full bg-zinc-100 object-cover dark:bg-zinc-800" />
              <figcaption className="px-2 py-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                {m.aiGenerated && <Badge tone="warn">AI-generated</Badge>} {m.credit}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      {videos.map((m) => (
        <figure key={m.src} className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <video className="aspect-video w-full" src={m.src} controls playsInline preload="metadata" aria-label={m.alt} />
          <figcaption className="px-3 py-2 text-xs text-zinc-600 dark:text-zinc-400">
            {m.aiGenerated && <Badge tone="warn">AI-generated</Badge>} {m.credit}
          </figcaption>
        </figure>
      ))}
      {external.map((m) => (
        <ExternalVideo key={m.src} asset={m} />
      ))}
      {images.length === 0 && videos.length === 0 && (
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          Step photos have not been added yet. The video above is published by a third party and was not made for this
          app; where it differs from the written steps, treat both as acceptable variations.
        </p>
      )}
    </div>
  );
}

export function TutorialView({ exercise, tutorial }: { exercise: Exercise; tutorial: Tutorial | undefined }) {
  return (
    <article>
      <Media media={tutorial?.media ?? []} exerciseName={exercise.name} hasText={!!tutorial} />

      <Section title="Muscles worked">
        <div className="flex flex-wrap gap-1.5">
          {exercise.primaryMuscles.map((m) => (
            <Badge key={m} tone="good">
              {MUSCLE_LABELS[m]} (primary)
            </Badge>
          ))}
          {exercise.secondaryMuscles.map((m) => (
            <Badge key={m}>{MUSCLE_LABELS[m]}</Badge>
          ))}
        </div>
        <Sources ids={exercise.citationIds} label="Sources for muscles worked" />
      </Section>

      {!tutorial ? (
        <Section title="How to do it">
          <Card>
            <p className="text-sm">
              The written tutorial for this exercise has not been added yet. Ask a qualified coach or your gym&apos;s
              staff to show you the movement before loading it.
            </p>
          </Card>
        </Section>
      ) : (
        <>
          <Section title="Setup">
            <Steps steps={tutorial.setup} />
          </Section>

          <Section title="Execution">
            <Steps steps={tutorial.execution} />
          </Section>

          <Section title="Form cues">
            <ul className="space-y-2">
              {tutorial.cues.map((c) => (
                <li key={c.id} id={`cue-${c.id}`}>
                  <Card className="!p-3">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      {c.phase && <Badge tone="info">{PHASE_LABELS[c.phase]}</Badge>}
                      <EvidenceTag ids={c.citationIds} kind={c.kind} />
                    </div>
                    <p className="text-sm leading-relaxed">{c.text}</p>
                    <Sources ids={c.citationIds} />
                  </Card>
                </li>
              ))}
            </ul>
          </Section>

          {tutorial.commonMistakes.length > 0 && (
            <Section title="Common mistakes and fixes">
              <ul className="space-y-2">
                {tutorial.commonMistakes.map((m) => (
                  <li key={m.id} id={`mistake-${m.id}`}>
                    <Card className="!p-3">
                      <div className="mb-1">
                        <EvidenceTag ids={m.citationIds} />
                      </div>
                      <p className="text-sm font-medium leading-relaxed">{m.text}</p>
                      <p className="mt-1 text-sm leading-relaxed">
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">Fix: </span>
                        {m.fix}
                      </p>
                      <Sources ids={m.citationIds} />
                    </Card>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="About this tutorial">
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Points marked <strong>Evidence</strong> are backed by studies you can open under each point. Points marked{" "}
              <strong>Coaching cue</strong> are common teaching conventions without direct research behind them; use them
              if they help you. This is general fitness information, not medical advice. If a movement causes pain, stop
              and speak to a qualified professional.
            </p>
            <Sources ids={tutorial.citationIds} label="All sources for this tutorial" />
          </Section>
        </>
      )}

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        {formCheck.supportedExerciseIds().includes(exercise.id) && (
          <Link href={`/form-check?exercise=${encodeURIComponent(exercise.id)}`} className="underline">
            Check my form on video
          </Link>
        )}
        <Link href="/library" className="underline">
          Back to the library
        </Link>
      </div>
    </article>
  );
}
