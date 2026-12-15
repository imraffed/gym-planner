import { Suspense } from "react";
import { planner } from "@/features/planner";
import { GraphExercise } from "@/features/planner/ui/GraphView";

export function generateStaticParams() {
  return planner.listExercises().map((e) => ({ exerciseId: e.id }));
}

async function Inner({ params }: { params: Promise<{ exerciseId: string }> }) {
  const { exerciseId } = await params;
  return <GraphExercise exerciseId={exerciseId} />;
}

export default function Page({ params }: { params: Promise<{ exerciseId: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">Loading…</p>}>
      <Inner params={params} />
    </Suspense>
  );
}
