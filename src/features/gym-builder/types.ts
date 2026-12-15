/**
 * Lane-local types for gym-builder (not shared with other lanes).
 * Shared types (Gym, EquipmentItem, LoadSpec) live in @/shared/types.
 */
import type { DayKey, EquipmentItem, EquipmentItemId, EquipmentTypeId, Gym, GymId } from "@/shared/types";

/** Everything gym-builder persists, in one store (`createStore("gym-builder", "state", ...)`). */
export interface GymBuilderState {
  version: 1;
  gyms: Gym[];
  activeGymId: GymId | null;
  /** All gyms' items in one list, so an item can be found by id alone. */
  items: EquipmentItem[];
  /**
   * Items whose quantity/details were NOT confirmed by the user (catalog clones where the
   * source publishes no counts). The UI shows "check this" until the user edits or confirms.
   */
  needsReview: Record<EquipmentItemId, true>;
  /** Per gym: names of catalog "which kind?" prompts the user answered or dismissed. Optional (older saves lack it). */
  answeredPrompts?: Record<GymId, string[]>;
}

// ---------- Photo recognition ----------
export type DetectionFlag = "low_confidence" | "unmapped";

/** One piece of equipment the vision model reported, after server-side validation. */
export interface Detection {
  id: string;
  /** Canonical type id, or null when the model could not map it (never guessed). */
  typeId: EquipmentTypeId | null;
  /** What the model called it, in its own words (shown to the user, esp. when unmapped). */
  rawName: string;
  /** How many units are visible; >= 1. An estimate the user must confirm. */
  countEstimate: number;
  /** 0..1 */
  confidence: number;
  /** One short sentence: what in the photo led to this. */
  why: string;
  flags: DetectionFlag[];
  /** Index of the uploaded photo it was seen in, if known. */
  photoIndex?: number;
}

export interface RecognizeResponse {
  detections: Detection[];
  /** Things the model said it could not judge (blurry, cropped, too dark...). */
  notes: string[];
  model: string;
}

// ---------- Gym catalog ----------
export type CatalogConfidence = "high" | "medium" | "low";

export interface CatalogSource {
  url: string;
  title: string;
  publisher: string;
  /** Day the page was actually fetched and read during this project. */
  retrievedOn: DayKey;
}

export interface CatalogEquipment {
  typeId: EquipmentTypeId;
  /** Only when the source publishes a number. Otherwise presence only (undefined). */
  count?: number;
  /** Brand/line as the source names it, e.g. "Life Fitness Signature Series". */
  brand?: string;
  /** Short quote or paraphrase of what the source says, so a reader can check it. */
  evidence: string;
  /** Indexes into CatalogEntry.sources. Non-empty. */
  sourceIdx: number[];
  confidence: CatalogConfidence;
}

export interface CatalogEntry {
  /** kebab-case, stable; stored as Gym.catalogRef. */
  id: string;
  name: string;
  kind: "chain" | "membership_tier" | "single_club";
  region: string;
  summary: string;
  confidence: CatalogConfidence;
  /** Why that confidence level (what kind of source, how specific). */
  confidenceReason: string;
  sources: CatalogSource[];
  equipment: CatalogEquipment[];
  /** Equipment the source lists that has no canonical type id (never forced onto a near type). */
  unmapped: {
    name: string;
    evidence: string;
    sourceIdx: number[];
    /**
     * Set when the source names the equipment generically ("cable machines", "benches") and the
     * taxonomy only has specific kinds. We never pick one for the user: after cloning, the UI
     * asks which of these the gym has (one tap each).
     */
    choices?: EquipmentTypeId[];
  }[];
  /** Shown to the user, e.g. "Equipment varies by location". */
  caveats: string[];
}
