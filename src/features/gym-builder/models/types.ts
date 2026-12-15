/**
 * Brand/model catalog types (lane-local). A catalogued model maps to ordinary canonical
 * inventory items: its main type, plus child items (`parentItemId`) for built-in features
 * and for the attachments the user says they have.
 *
 * SOURCING RULE: every fact here was read on a fetched manufacturer (or official retailer)
 * page during this project. A spec the page does not publish is left out; the app then falls
 * back to the typical default, labelled as such. No invented numbers.
 */
import type { EquipmentTypeId, LoadSpec } from "@/shared/types";
import type { CatalogConfidence, CatalogSource } from "../types";

/** A built-in feature or an optional attachment, expressed as a canonical equipment type. */
export interface ModelPart {
  /** Canonical type this part works as (e.g. a rack's pull-up bar -> "pull-up-bar"). */
  typeId: EquipmentTypeId;
  /** What the manufacturer calls it, e.g. "Multi-grip pull-up bar". */
  name: string;
  /** Short quote / close paraphrase from the source showing the part exists for this model. */
  evidence: string;
  /** Indexes into EquipmentModel.sources. Non-empty. */
  sourceIdx: number[];
  /**
   * ONLY when the source publishes it for this part (e.g. a lat attachment's stack).
   * Otherwise omit: a part never inherits its type's typical default silently.
   */
  loadSpec?: LoadSpec;
  /** Quote that contains every number used in `loadSpec`. Required when `loadSpec` is set. */
  loadSpecEvidence?: string;
}

export interface EquipmentModel {
  /** kebab-case, stable; stored on items as `modelRef`. e.g. "titan-t-3-power-rack". */
  id: string;
  /** Brand as people say it, e.g. "Titan Fitness". */
  brand: string;
  /** Model / product name as the manufacturer writes it. */
  model: string;
  /** Other things people type: short names, SKUs, series names. Lowercase not required. */
  aliases: string[];
  /** Where people meet it. */
  market: "home" | "commercial";
  typeId: EquipmentTypeId;
  /**
   * The model's own load settings, from published specs, in the unit the source quotes.
   * Shared semantics (src/shared/types.ts): min/max are TOTAL loads as logged; `increment`
   * is the smallest total change; plate_loaded min/max include `baseWeight`.
   *  - selectorized: kind "stack", `max` = stack weight, `increment` = plate size, `min` =
   *    lightest setting if stated. If several stack options are sold, record the STANDARD
   *    one only if the page says which is standard, and name the others in `loadSpecNote`;
   *    if it does not say, omit `loadSpec`.
   *  - bars: kind "plate_loaded", `baseWeight` = bar weight; `max` only if the page states a
   *    maximum load/capacity for the bar (as a total including the bar it is baseWeight+load;
   *    if unclear whether the figure includes the bar, leave `max` out and use a note).
   *  - plate-loaded machines: `baseWeight` = published starting resistance, if any.
   *  - racks, benches, stations: NO loadSpec (a rated capacity is not a load you set): use
   *    `ratedCapacity`.
   */
  loadSpec?: LoadSpec;
  /** Quote that contains every number used in `loadSpec`. Required when `loadSpec` is set. */
  loadSpecEvidence?: string;
  /** Plain note about the spec, e.g. "Also sold with a 400 lb stack". */
  loadSpecNote?: string;
  /** Manufacturer's rated capacity for racks / benches / stations, as published. */
  ratedCapacity?: { value: number; unit: "lb" | "kg"; evidence: string };
  /** Physically part of every unit of this model. Added as child items automatically. */
  builtIn: ModelPart[];
  /** Sold separately by the manufacturer for this model. Offered as "Does yours have…?". */
  attachments: ModelPart[];
  /** Features/attachments with no canonical type id (never forced onto a near type). */
  unmappedFeatures: { name: string; evidence: string; sourceIdx: number[] }[];
  /**
   * Short product facts useful to a lifter (footprint, hole spacing, bar diameter, pad
   * adjustments). Product facts ONLY: nothing about muscles, effectiveness or safety.
   */
  notes: { text: string; evidence: string; sourceIdx: number[] }[];
  sources: CatalogSource[];
  confidence: CatalogConfidence;
  /** Why that level: which page, how specific, anything that varies by version. */
  confidenceReason: string;
}

/** A brand a research pass could not cover, and why (shown in the report, not the UI). */
export interface ModelResearchGap {
  brand: string;
  what: string;
  reason: string;
  tried: string[];
}
