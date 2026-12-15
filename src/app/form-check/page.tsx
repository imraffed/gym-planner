import type { Metadata } from "next";
import { FormCheckPage } from "@/features/form-check/ui";

export const metadata: Metadata = { title: "Form check · Gym Planner" };

export default function Page() {
  return <FormCheckPage />;
}
