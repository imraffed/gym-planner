import { PageHeader } from "@/shared/ui";
import { LibraryBrowser } from "@/features/tutorials/ui";

export const metadata = { title: "Exercise library · Gym Planner" };

export default function LibraryPage() {
  return (
    <>
      <PageHeader title="Exercise library" subtitle="How to do each movement, with the research behind the form advice." />
      <LibraryBrowser />
    </>
  );
}
