import type { Metadata } from "next";
import { GymPage } from "@/features/gym-builder/ui/GymPage";

export const metadata: Metadata = { title: "My gym · Gym Planner" };

export default function Page() {
  return <GymPage />;
}
