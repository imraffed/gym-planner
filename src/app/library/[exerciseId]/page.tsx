import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { planner } from "@/features/planner";
import { tutorials } from "@/features/tutorials";
import { TutorialView } from "@/features/tutorials/view";
import { PageHeader } from "@/shared/ui";

export function generateStaticParams() {
  return planner.listExercises().map((e) => ({ exerciseId: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/library/[exerciseId]">): Promise<Metadata> {
  const { exerciseId } = await params;
  const exercise = planner.getExercise(exerciseId);
  return { title: exercise ? `${exercise.name} · Gym Planner` : "Exercise not found · Gym Planner" };
}

async function ExerciseTutorial({ params }: { params: Promise<{ exerciseId: string }> }) {
  const { exerciseId } = await params;
  const exercise = planner.getExercise(exerciseId);
  if (!exercise) notFound();
  return (
    <>
      <PageHeader title={exercise.name} subtitle="Setup, execution and form cues." />
      <TutorialView exercise={exercise} tutorial={tutorials.getTutorial(exercise.id)} />
    </>
  );
}

export default function ExercisePage({ params }: PageProps<"/library/[exerciseId]">) {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-600 dark:text-zinc-400">Loading tutorial…</p>}>
      <ExerciseTutorial params={params} />
    </Suspense>
  );
}
