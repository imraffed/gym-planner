import type { Metadata } from "next";
import { GoalsPage } from "@/features/load/goals-page";

export const metadata: Metadata = { title: "Goals · Gym Planner" };

export default function Page() {
  return <GoalsPage />;
}
