import type { FormCue, MuscleGroup } from "@/shared/types";

export const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  chest: "Chest",
  front_delts: "Front delts",
  side_delts: "Side delts",
  rear_delts: "Rear delts",
  lats: "Lats",
  upper_back: "Upper back",
  lower_back: "Lower back",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  abs: "Abs",
  obliques: "Obliques",
  glutes: "Glutes",
  quads: "Quads",
  hamstrings: "Hamstrings",
  adductors: "Adductors",
  abductors: "Abductors",
  calves: "Calves",
  hip_flexors: "Hip flexors",
};

export const PHASE_LABELS: Record<NonNullable<FormCue["phase"]>, string> = {
  setup: "Setup",
  eccentric: "Lowering",
  bottom: "Bottom",
  concentric: "Lifting",
  top: "Top",
};

/** Pure search/filter used by the library page (unit-tested). */
export function matchesQuery(name: string, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = name.toLowerCase();
  return words.every((w) => hay.includes(w));
}

const YT_EMBED = /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]{11}$/;
/** Only these URLs are ever put in an iframe; anything else is shown as a link. */
export const isEmbeddableVideoUrl = (src: string) => YT_EMBED.test(src);
