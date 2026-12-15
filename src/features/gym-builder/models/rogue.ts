/**
 * Rogue Fitness models. Every fact below was read on 2026-12-15 in the raw HTML (plain curl)
 * of Rogue's own Canadian storefront, roguecanada.ca: roguefitness.com itself answered 403
 * (bot challenge) to every request, so it is NOT a source here. Specs are quoted in the unit
 * the page prints. See rogue-research.md for the per-page log.
 */
import type { CatalogSource } from "../types";
import type { EquipmentModel, ModelResearchGap } from "./types";

const BRAND = "Rogue Fitness";
const PUBLISHER = "Rogue Fitness Canada (roguecanada.ca)";
const src = (path: string, title: string): CatalogSource => ({
  url: `https://www.roguecanada.ca/${path}`,
  title,
  publisher: PUBLISHER,
  retrievedOn: "2026-12-15",
});

// Attachment pages cited by more than one rack.
const SRC_INFINITY_MATADOR = src("rogue-infinity-matador", "The Rogue Matador - Heavy Duty Dip Station");
const SRC_ML_MATADOR = src("rogue-monster-lite-matador", "Monster Lite Matador - Dip Station");
const SRC_LANDMINE = src("landmines", "Rogue Landmines - Core Training");
const SRC_ML_SLINGER = src("rogue-monster-lite-slinger", "Rogue Monster Lite Slinger");
const SRC_ML_LAT_SEAT = src("monster-lite-rack-mount-lat-pulldown-seat-low-row-kit", "Monster Lite Rack Mount Lat Pulldown Seat");
const SRC_ML_LEG_ROLLER = src("rogue-monster-lite-rack-mount-leg-roller", "Rogue Monster Lite Rack Mount Leg Roller");
const SRC_ML_LT1 = src("monster-lite-lt-1-50-cal-trolley-2-0-and-lever-arm-kit", "Monster Lite LT-1 50 CAL Trolley 2.0 & Lever Arm Kit");

export const MODELS: EquipmentModel[] = [
  // ---------------------------------------------------------------- racks
  {
    id: "rogue-r-3-power-rack",
    brand: BRAND,
    model: "R-3 Power Rack (Bolt-Together)",
    aliases: ["r3", "r-3", "r3 rack", "r-3bt", "r3bt", "rogue r3", "infinity r-3", "bolt-together r-3"],
    market: "home",
    typeId: "squat-rack",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: '43" Fat/Skinny Pull-Up Bar',
        evidence: "A 43” Fat/Skinny Pull-Up Bar, along with sets of Infinity J-Cups, Pin/Pipe Safeties, and Band Pegs, are included with the package.",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Rogue Infinity Matador",
        evidence: "Will mount to the uprights of any Rogue S2 or S3 Squat Stand, R-3, R-4, or R-6 Rack, and any Infinity Rig or Wallmount system.",
        sourceIdx: [1],
      },
      {
        typeId: "t-bar-row",
        name: "Rogue Landmine",
        evidence: "The Rogue Landmine is manufactured in Columbus, Ohio, and will mount directly to your Infinity or Monster Lite rack, rig, or squat stand using the included 5/8\" hardware. (The R-3 page: \"As part of the Rogue Infinity Series, the R-3BT...\")",
        sourceIdx: [2, 0],
      },
    ],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Footprint 53" x 34" with 24" inside depth; a 30" depth version is also sold. Height 90 3/8".',
        evidence: "24” inside depth, 53” x 34” footprint ... Gear Specs: Height 90 3/8\"; Foot Print 34\" or 40\" x 53\"",
        sourceIdx: [0],
      },
      {
        text: 'Uprights are 2x3" 11-gauge steel with 5/8" hardware and Westside hole spacing.',
        evidence: "Made with 2 x 3\" 11-Gauge Steel; 5/8” Bolts and Fasteners; West Side Hole Pattern – 1” through bench and clean pull zone then 2” spacing above and below",
        sourceIdx: [0],
      },
      {
        text: 'The pull-up bar has a 1.25" and a 2" bar, at 7\'6" height.',
        evidence: "Unique 1.25” and 2” Pull-up bar at 7’ 6” Height",
        sourceIdx: [0],
      },
      { text: "Rogue states this rack must be bolted to the floor.", evidence: "Important: This rack must be bolted to the floor before use.", sourceIdx: [0] },
    ],
    sources: [src("rogue-r-3-power-rack", "Rogue Bolt-Together R-3 Power Rack"), SRC_INFINITY_MATADOR, SRC_LANDMINE],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for exactly the Bolt-Together R-3; the Matador page names the R-3. The page says the welded 'standard R-3' shares uprights, hardware and hole spacing, but that product's own page was not read. No weight capacity is published on the page.",
  },
  {
    id: "rogue-rml-390f-flat-foot-monster-lite-rack",
    brand: BRAND,
    model: "RML-390F Flat Foot Monster Lite Rack",
    aliases: ["rml-390f", "rml390f", "390f", "flat foot rack", "flat foot monster lite", "rogue 390f"],
    market: "home",
    typeId: "squat-rack",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: 'Single Skinny or Fat/Skinny 43" Pull-up Bar (buyer chooses one)',
        evidence: "Customers can choose between a Single Skinny or Fat/Skinny 43\" Pull-up Bar, and all orders come standard with a pair of Monster Lite J-Cups and a pin/pipe safety system.",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Rogue Monster Lite Matador",
        evidence: "Compatible ONLY with the Rogue Monster Lite Rig or Rack*, NOT compatible with SML-1 (series-level statement; the RML-390F page lists it as \"Monster Lite Compatible: Yes\")",
        sourceIdx: [1, 0],
      },
      {
        typeId: "t-bar-row",
        name: "Rogue Landmine (Single)",
        evidence: "Landmine Single: Compatible with Monster Lite and Infinity ... will mount directly to your Infinity or Monster Lite rack, rig, or squat stand using the included 5/8\" hardware. (series-level statement)",
        sourceIdx: [2],
      },
    ],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Footprint 48" x 49", 30" of inside depth, height 92.25".',
        evidence: "Leaving just a 48\" x 49\" footprint, the unit still creates a substantial 30\" of inside depth. ... Gear Specs: Height 92.25\"",
        sourceIdx: [0],
      },
      {
        text: 'Uprights are 3x3" 11-gauge steel with Westside hole spacing and 5/8" hardware.',
        evidence: "features 3x3\" 11-gauge steel uprights, 2x3\" 11-gauge steel bases with Westside hole spacing and 5/8\" bolts and fasteners",
        sourceIdx: [0],
      },
      {
        text: "Does not need to be bolted down. Rogue says band pegs and safety spotter arms should not be used with it.",
        evidence: "this rack's self-stabilizing base means you won't need to bolt it to the ground before you use it ... Please Note: Band Pegs and Safety Spotter Arms should NOT be used with the Flat Foot Rack.",
        sourceIdx: [0],
      },
      {
        text: "Rogue's compatibility table lists the Monster Lite Slinger (rack-mounted lat pulldown) as NOT compatible with the RML-390F.",
        evidence: "Monster Lite Slinger Compatibility: ... RML-390F: No",
        sourceIdx: [3],
      },
    ],
    sources: [src("rml-390f-flat-foot-monster-lite-rack", "RML-390F Flat Foot Monster Lite Rack"), SRC_ML_MATADOR, SRC_LANDMINE, SRC_ML_SLINGER],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for exactly this model. The two attachments rest on Monster Lite series-level compatibility statements, not on a line naming the RML-390F. No weight capacity is published on the page.",
  },
  {
    id: "rogue-rml-390-power-rack-3-0",
    brand: BRAND,
    model: "RML-390 Power Rack 3.0",
    aliases: ["rml-390", "rml390", "rml-390c", "rml390c", "rml-3", "monster lite rack", "rogue 390"],
    market: "home",
    typeId: "squat-rack",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: 'Rogue 43" Fat/Skinny Pullup Bar (top crossmember)',
        evidence: "Slinger compatibility table, RML-390: \"Racks include Slinger compatible crossmembers and are compatible with re-arrangment of the crossmember and Fat/Skinny Pull-Up Bar\"; the rack page's embedded configurator data has a required \"Top Crossmember:\" group whose only value is \"Rogue 43\\\" Fat/Skinny Pullup Bar\".",
        sourceIdx: [1, 0],
      },
    ],
    attachments: [
      {
        typeId: "lat-pulldown-machine",
        name: "Rogue Monster Lite Slinger (rack-mounted cable pulley; band, plate-loaded or weight-stack resistance)",
        evidence: "a rack-mounted cable-pulley system designed to deliver the same training benefits of a traditional Lat Pulldown Machine ... compatible exclusively with our Monster Lite Power Racks ... available in your choice of three different resistance formats: plate-loaded, band-loaded, or weight stack. Compatibility table: RML-390: Yes*",
        sourceIdx: [1],
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Monster Lite Rack Mount Lat Pulldown Seat + Low Row Kit (requires the Slinger)",
        evidence: "mounts to any Rogue Monster Lite Series rack ... An optional Low Row Kit is also available here ... All of these options require a Monster Lite Slinger attachment (sold separately), and the Low Row Kit requires a Monster Lite Lat Pulldown Seat. Compatible Only with Rogue Monster Lite Racks (90\" & 100\" only, not compatible with 108\" uprights)",
        sourceIdx: [2],
      },
      {
        typeId: "dip-station",
        name: "Rogue Monster Lite Matador",
        evidence: "Compatible ONLY with the Rogue Monster Lite Rig or Rack*, NOT compatible with SML-1 (series-level statement)",
        sourceIdx: [3],
      },
      {
        typeId: "t-bar-row",
        name: "Rogue Landmine (Single)",
        evidence: "Landmine Single: Compatible with Monster Lite and Infinity ... will mount directly to your Infinity or Monster Lite rack, rig, or squat stand using the included 5/8\" hardware. (series-level statement)",
        sourceIdx: [4],
      },
    ],
    unmappedFeatures: [
      {
        name: "Monster Lite LT-1 50 CAL Trolley 2.0 & Lever Arm Kit (lever arms)",
        evidence: "Compatible with any Rogue Monster Lite rig or rack (a Monster version is sold separately)",
        sourceIdx: [6],
      },
      { name: "Monster Lite Rack Mount Leg Roller", evidence: "Compatible ONLY with Monster Lite racks/rigs/stands*", sourceIdx: [5] },
    ],
    notes: [
      {
        text: 'Sold in 24" or 30" inside depth; footprint 34" x 53" or 40" x 53"; uprights 80.375" or 90.375" tall.',
        evidence: "Optional 24” or 30” interior depth; Uprights: 3x3” 11-Gauge Steel - 80.375\" or 90.375” Height; Footprint: 34” x 53” or 40” x 53”",
        sourceIdx: [0],
      },
      {
        text: 'Uprights are 3x3" 11-gauge steel with 5/8" hardware and Westside hole spacing.',
        evidence: "5/8” Bolts and Fasteners; West Side Hole Pattern – 1” through bench and clean pull zone then 2” spacing above and below",
        sourceIdx: [0],
      },
      {
        text: "The Slinger's pull ratio is stated as 1:1. Its optional weight stack is 300 LB in 10 LB increments; the plate-load kit's loading pin weighs 7.5 lbs unloaded.",
        evidence: "Pull Ratio: 1:1 ... 300 LB Adjustable Stack in 10 LB increments ... Loading Pin: 1.9\" diameter, 11.5\" loadable space. Weight unloaded = 7.5lbs.",
        sourceIdx: [1],
      },
      { text: "Rogue states this rack must be bolted to the floor.", evidence: "Important: Unit must be bolted to floor.", sourceIdx: [0] },
    ],
    sources: [
      src("rml-390c-power-rack-3-0", "Rogue RML-390C Power Rack 3.0"),
      SRC_ML_SLINGER,
      SRC_ML_LAT_SEAT,
      SRC_ML_MATADOR,
      SRC_LANDMINE,
      SRC_ML_LEG_ROLLER,
      SRC_ML_LT1,
    ],
    confidence: "medium",
    confidenceReason:
      "Rogue's own (Canadian) product page, but the rack is configurable (height, depth, uprights) and the page's visible text never says a pull-up bar is included: that rests on the Slinger page's compatibility note and on the page's embedded configurator data. Slinger compatibility names the RML-390 explicitly; Matador and Landmine are Monster Lite series-level statements. The Slinger's resistance depends on the kit bought, so no load spec is set for it. No weight capacity is published.",
  },
  {
    id: "rogue-rm-3-monster-rack-2-0",
    brand: BRAND,
    model: "RM-3 Monster Rack 2.0",
    aliases: ["rm-3", "rm3", "monster rack", "rm-3 2.0", "rogue monster rack", "rm3 monster"],
    market: "home",
    typeId: "squat-rack",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: 'Front pull-up bar (configurable; default XM-431 Monster 43" Single Pull-up Bar)',
        evidence: "Configurator: \"Front Pull-up Bar: (8) XM-431 Monster 43\" Single Pull-up Bar\"; Rack Comparison lists \"Max Pull-Up Bar Height\" for every height (e.g. 84\" on the 90\" rack).",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Rogue Monster Matador",
        evidence: "Will mount to the uprights of any Rogue Monster Rack or Rig ... Compatible ONLY with the Rogue Monster Rig or Rack*, NOT compatible with SM-1 (the RM-3 page: \"The RM-3 is compatible with all Monster series attachments.\")",
        sourceIdx: [1, 0],
      },
      {
        typeId: "t-bar-row",
        name: "Rogue Monster Landmine 2.0",
        evidence: "Mounts ONLY to 3x3” uprights of Rogue Monster Series rack/rigs/stands",
        sourceIdx: [2],
      },
      {
        typeId: "lat-pulldown-machine",
        name: "Rogue Monster Slinger (rack-mounted cable pulley; band, plate-loaded or weight-stack resistance)",
        evidence: "a rack-mounted cable-pulley system designed to deliver the same training benefits of a traditional Lat Pulldown Machine ... compatible exclusively with our Monster Series Power Racks. Compatibility table: RM-3: Yes",
        sourceIdx: [3],
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Monster Rack Mount Lat Pulldown Seat + Low Row Kit (requires the Slinger)",
        evidence: "The Monster Lat Pulldown Seat mounts to any Rogue Monster Series rack or rig ... All of these options require a Monster Slinger attachment (sold separately), and the Low Row Kit requires a Monster Lat Pulldown Seat.",
        sourceIdx: [4],
      },
    ],
    unmappedFeatures: [
      {
        name: "Rogue Monster Rhino Belt Squat - Drop-In (belt squat that drops into the rack)",
        evidence: "The drop-in version of the Rogue Monster Rhino Belt Squat is designed exclusively for use with our Monster Series Power Racks and Fortis Racks",
        sourceIdx: [5],
      },
      {
        name: "Monster LT-1 50 CAL Trolley 2.0 & Lever Arm Kit (lever arms)",
        evidence: "Compatible with any Rogue Monster Series rig or rack (a Monster Lite version version is sold separately)",
        sourceIdx: [6],
      },
    ],
    notes: [
      {
        text: 'Sold in 80", 90", 100" and 108" upright heights and 24" or 30" depth; footprint 36" x 53" (24" depth) or 40" x 53" (30" depth).',
        evidence: "Choose from four upright heights (80\", 90”, 100”, and 108”) and two depth options (24” and 30”) ... Rack depth 24\" / 30\": Foot Print 36\" x 53\" / 40\" x 53\"",
        sourceIdx: [0],
      },
      {
        text: 'Built from 3x3" 11-gauge steel with 1" hardware; Monster series uprights use 2" hole spacing.',
        evidence: "Constructed from 3x3” 11-gauge steel and reinforced with oversized 1” hardware ... The Monster series uses oversized 1\" hardware, comes standard with numbered uprights, 2\" hole spacing",
        sourceIdx: [0],
      },
      {
        text: "The Slinger's pull ratio is stated as 1:1. Its optional weight stack is 300 LB in 10 LB increments; the plate-load kit's loading pin weighs 7.5 lbs unloaded.",
        evidence: "Pull Ratio: 1:1 ... 300 LB Adjustable Stack in 10 LB increments ... Loading Pin: 1.9\" diameter, 11.5\" loadable space. Weight unloaded = 7.5lbs.",
        sourceIdx: [3],
      },
      {
        text: "Rogue states this rack must be bolted to the floor.",
        evidence: "Does the RM-3 need to be bolted to the floor? Yes. Due to the small footprint of the RM-3, it is required to be bolted to the floor for maximum stability.",
        sourceIdx: [0],
      },
    ],
    sources: [
      src("rm-3-bolt-together-monster-rack-2-0", "Rogue RM-3 Monster Rack 2.0"),
      src("rogue-monster-matador", "Monster Matador Hanger (Rogue Monster Matador product page)"),
      src("rogue-monster-landmine-2-0", "Rogue Monster Landmine 2.0 - Black"),
      src("rogue-monster-slinger", "Rogue Monster Slinger"),
      src("monster-rack-mount-lat-pulldown-seat-low-row-kit", "Monster Rack Mount Lat Pulldown Seat"),
      src("rogue-monster-rhino-belt-squat-drop-in", "Rogue Monster Rhino Belt Squat - Drop-In"),
      src("monster-lt-1-50-cal-trolley-2-0-and-lever-arm-kit", "Monster LT-1 50 CAL Trolley 2.0 & Lever Arm Kit"),
    ],
    confidence: "medium",
    confidenceReason:
      "Rogue's own (Canadian) product page, but the rack is fully configurable (4 heights, 2 depths, 8 front pull-up bar choices) so dimensions and the exact pull-up bar vary by build; the pull-up bar is inferred from the configurator's 'Front Pull-up Bar' group rather than an 'included' sentence. The page says it is compatible with all Monster series attachments and the Slinger table names the RM-3. The Slinger's resistance depends on the kit bought, so no load spec is set for it. No weight capacity is published.",
  },
  {
    id: "rogue-sml-2-monster-lite-squat-stand",
    brand: BRAND,
    model: 'SML-2 Rogue 90" Monster Lite Squat Stand',
    aliases: ["sml-2", "sml2", "sml 2", "monster lite squat stand", "rogue squat stand", "sml-2 90"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: {
      value: 1000,
      unit: "lb",
      evidence: "The unit has a weight capacity of 1,000 LBS, but creates just a 49\" x 48\" footprint in your gym (the spec list prints it as \"Weight Capacity: 1,000LB+\")",
    },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Fat/Skinny or Single Pull-Up Bar (buyer chooses one)",
        evidence: "This includes all necessary 5/8” bolts and fasteners, a pair of Monster Lite J-Cups (with protective UHMW plastic inserts), and your choice of either a Fat/Skinny or Single Pull-Up Bar.",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "t-bar-row",
        name: "Rogue Landmine (Single)",
        evidence: "Landmine Single: Compatible with Monster Lite and Infinity ... will mount directly to your Infinity or Monster Lite rack, rig, or squat stand using the included 5/8\" hardware. (series-level statement)",
        sourceIdx: [1],
      },
    ],
    unmappedFeatures: [
      { name: "Monster Lite Rack Mount Leg Roller", evidence: "Compatible ONLY with Monster Lite racks/rigs/stands*", sourceIdx: [2] },
    ],
    notes: [
      {
        text: 'Footprint 49" x 48", total height 92.25".',
        evidence: "Total Height: 92.25\"*; Footprint: 49\" x 48\"",
        sourceIdx: [0],
      },
      {
        text: 'Two 3x3" 11-gauge uprights with 5/8" holes in the Westside pattern.',
        evidence: "(2) 3x3\" 11-gauge Steel Uprights ... Westside Hole Pattern (1” through bench and clean pull zone, 2” spacing above and below)",
        sourceIdx: [0],
      },
      {
        text: 'Maximum pull-up bar height: 80.5" with the Fat/Skinny bar, 88" with the single skinny bar.',
        evidence: "*Max Pull-up Bar Height for Fat/Skinny Bar: 80.5\" *Max Pull-up Bar Height for Single Skinny Bar: 88\"",
        sourceIdx: [0],
      },
      {
        text: "Rogue sells an RML-390F Conversion Kit that turns an SML-2 into a flat-foot power rack.",
        evidence: "If you already own a Rogue SML-2 or SML-3 Monster Lite Squat Stand and want to convert it to a Flat Foot Power Rack, we offer an RML-390F Conversion Kit",
        sourceIdx: [3],
      },
    ],
    sources: [
      src("sml-2-rogue-90-monster-lite-squat-stand", 'SML-2 Rogue 90" Monster Lite Squat Stand'),
      SRC_LANDMINE,
      SRC_ML_LEG_ROLLER,
      src("rml-390f-flat-foot-monster-lite-rack", "RML-390F Flat Foot Monster Lite Rack"),
    ],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for exactly this model, including the 1,000 lb capacity. The Landmine rests on a Monster Lite series-level statement ('rack, rig, or squat stand'). The Monster Lite Matador was left out: its page only says 'Rig or Rack', not squat stands.",
  },

  // ---------------------------------------------------------------- bars
  {
    id: "rogue-ohio-bar",
    brand: BRAND,
    model: "The Ohio Bar (20KG, Black Oxide)",
    aliases: ["ohio bar", "rogue ohio bar", "the ohio bar", "ohio bar black oxide", "rogue bar"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "kg", kind: "plate_loaded", baseWeight: 20 },
    loadSpecEvidence: "Specifications: Diameter: 28.5MM; Weight: 20KG ... FAQ: The Ohio Bar weighs 20KG or 44lbs.",
    loadSpecNote:
      "Rogue publishes no weight rating for its barbells (\"You won't find a static weight rating on any of our barbells\"), so no maximum is recorded.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "28.5 mm shaft diameter.", evidence: "Diameter: 28.5MM", sourceIdx: [0] },
      { text: "Dual knurl marks, no center knurl.", evidence: "Dual Knurl Marks for Oly and Power lifts; No Center Knurl", sourceIdx: [0] },
      {
        text: 'Total length 86.75"; 16.40" loadable sleeve length; 51-7/8" between the sleeves.',
        evidence: "Exact length is 86.75\". ... 16.40\" loadable sleeve length ... The Ohio Bar has a 51-7/8\" shaft length between the sleeves",
        sourceIdx: [0],
      },
      { text: "Bronze bushings; 190,000 PSI tensile strength steel.", evidence: "190,000 PSI Tensile Strength Steel; Bronze Bushings for Reliable Spin", sourceIdx: [0] },
    ],
    sources: [src("rogue-ohio-bar-black-oxide", "The Ohio Bar - Black Oxide")],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for the Black Oxide Ohio Bar states every spec used. The Ohio Bar is sold in several other finishes on separate pages; only this finish's page is cited.",
  },
  {
    id: "rogue-ohio-power-bar-45lb",
    brand: BRAND,
    model: "45LB Ohio Power Bar (Bare Steel)",
    aliases: ["ohio power bar", "opb", "rogue power bar", "rogue opb", "45lb ohio power bar"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 45 },
    loadSpecEvidence: "Specifications: Weight: 45LB ... FAQ: The Ohio Power Bar weighs 45lbs.",
    loadSpecNote:
      "Rogue publishes no weight rating for its barbells (\"You won't find a static weight rating on any of our barbells\"), so no maximum is recorded.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "29 mm shaft diameter, 205,000 PSI tensile strength.",
        evidence: "29MM Diameter and 205,000 PSI tensile strength for greater rigidity and reduced whip",
        sourceIdx: [0],
      },
      {
        text: "More aggressive powerlifting knurl, with a center knurl.",
        evidence: "More aggressive knurling for powerlifting; Center knurl for added “stick” to the back during squats",
        sourceIdx: [0],
      },
      {
        text: 'Total length 86.52"; 51-1/2" between the sleeves.',
        evidence: "Exact length is 86.52\". ... The Ohio Power Bar has a 51-1/2\" shaft length between the sleeves",
        sourceIdx: [0],
      },
    ],
    sources: [src("rogue-45lb-ohio-power-bar-bare-steel", "Rogue 45LB Ohio Power Bar - Bare Steel")],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for exactly the 45LB Bare Steel Ohio Power Bar. Only this finish/weight page was read.",
  },
  {
    id: "rogue-bella-bar-2-0",
    brand: BRAND,
    model: "The Bella Bar 2.0 (15KG, Black Zinc)",
    aliases: ["bella bar", "bella", "rogue bella bar", "bella bar 2.0", "rogue womens bar", "15kg bar"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "kg", kind: "plate_loaded", baseWeight: 15 },
    loadSpecEvidence: "The Bella Bar weighs 15KG or 33lbs.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "25 mm shaft, no center knurl, dual knurl marks.",
        evidence: "the 25MM Bella Bar has no center knurl and features the same Rogue signature dual knurl marks and 190,000 PSI tensile strength as our flagship 20KG Ohio Bar",
        sourceIdx: [0],
      },
      {
        text: 'Total length 79.13"; 51-7/8" between the sleeves.',
        evidence: "Exact length is 79.13\". ... The Bella Bar has a 51-7/8\" shaft length between the sleeves",
        sourceIdx: [0],
      },
    ],
    sources: [src("rogue-bella-bar-2-0-black-zinc", "The Bella Bar 2.0 - Black Zinc - Women's 25mm Multipurpose Barbell")],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for the Black Zinc Bella Bar 2.0 states every spec used. Other finishes are sold on separate pages; only this one is cited.",
  },
  {
    id: "rogue-curl-bar",
    brand: BRAND,
    model: "Rogue Curl Bar",
    aliases: ["rogue curl bar", "curl bar", "rogue ez bar", "ez curl bar"],
    market: "home",
    typeId: "ez-curl-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 30 },
    loadSpecEvidence: "Additional Specifications: ... Weight: 30LB (Gear Specs: Bar Weight 30LB)",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Not rackable: 31.50" between the sleeves. Rogue sells a separate Rackable Curl Bar.',
        evidence: "the 31.50\" space between the sleeves means that this bar is NOT designed to be rackable. See Also: Rogue Rackable Curl Bar",
        sourceIdx: [0],
      },
      {
        text: '28.5 mm shaft; 10.50" loadable sleeve length; 54.50" bar length.',
        evidence: "Shaft: 28.5MM diameter; Loadable Sleeve Length:10.50\"; Bar Length 54.50\"",
        sourceIdx: [0],
      },
      { text: 'Sleeves are 1.96" in diameter (Olympic plates).', evidence: "The 1.96” diameter sleeves are compatible with most standard Olympic plates", sourceIdx: [0] },
    ],
    sources: [src("rogue-curl-bar", "Rogue Curl Bar")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this bar states the weight and dimensions. No maximum load is published.",
  },
  {
    id: "rogue-tb-2-trap-bar",
    brand: BRAND,
    model: "TB-2 Trap Bar",
    aliases: ["tb-2", "tb2", "rogue trap bar", "rogue hex bar", "tb-2 trap bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 60 },
    loadSpecEvidence: "Gear Specs: Product Weight 60LB (page title: \"Rogue TB-2 Trap Bar - 60LB Hex Bar with Knurled Handles\")",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Two sets of knurled handles (flip the bar to switch), 1.34" diameter, 25" apart.',
        evidence: "Two Sets of Knurled Handles: 1.34” diameter, spaced 25” on center ... an athlete can easily switch from one set of handles to the other simply by flipping the bar over",
        sourceIdx: [0],
      },
      {
        text: 'Sleeves are 1.91" diameter with 16" loadable length; overall length 88.5".',
        evidence: "Schedule 80 Pipe Sleeves: 1.91” diameter (Oly compatible), 16” loadable length ... Length 88.5\"",
        sourceIdx: [0],
      },
      {
        text: "Rogue says some standard barbell collars may not fit and recommends axle collars.",
        evidence: "Some standard barbell collars may not work on this specialty bar. We recommend using Axle Collars with this barbell.",
        sourceIdx: [0],
      },
    ],
    sources: [src("rogue-tb-2-trap-bar", "Rogue TB-2 Trap Bar - 60LB Hex Bar with Knurled Handles")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this bar states the weight and dimensions. No maximum load is published.",
  },

  // ---------------------------------------------------------------- benches
  {
    id: "rogue-flat-utility-bench-2-0",
    brand: BRAND,
    model: "Rogue Flat Utility Bench 2.0",
    aliases: ["flat utility bench", "rogue flat bench", "utility bench 2.0", "rogue utility bench"],
    market: "home",
    typeId: "flat-bench",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Pad is 12" wide and 18" high; footprint 47" x 14".',
        evidence: "Bench Pad Width: 12” (30.5 cm); Bench Pad Height: 18” (45.7 cm); Footprint: 47\" x 14\" (119 cm x 36 cm)",
        sourceIdx: [0],
      },
      { text: "Weighs 49 pounds and ships fully assembled.", evidence: "ships fully assembled ... While easy to maneuver at just 49 pounds", sourceIdx: [0] },
      { text: 'Pad thickness 2.5".', evidence: "Pad Width - 12\" Pad Thickness- 2.5\"", sourceIdx: [0] },
    ],
    sources: [src("rogue-flat-utility-bench-2-0", "Rogue Flat Utility Bench 2.0")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this bench. The page publishes no weight capacity, so none is recorded.",
  },
  {
    id: "rogue-adjustable-bench-3-0",
    brand: BRAND,
    model: "Rogue Adjustable Bench 3.0",
    aliases: ["adjustable bench 3.0", "rogue adjustable bench", "ab-3", "rogue incline bench"],
    market: "home",
    typeId: "adjustable-bench",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "10 back positions from 0 to 85 degrees and 3 seat positions (0, 15, 30 degrees).",
        evidence: "(10) Back Adjustment Positions: 0, 15, 30, 37.5, 45, 52.5, 60, 67.5, 75, and 85 degrees; (3) Seat Adjustment Positions: 0, 15, 30 degrees",
        sourceIdx: [0],
      },
      {
        text: 'Pad height 17.5" when flat; 1" gap between seat and back pad.',
        evidence: "Pad Height: 17.5\" Flat , 55.75\" at 85 degrees ... 1” Gap between Seat/Back Pad",
        sourceIdx: [0],
      },
      {
        text: 'Weighs 125 lb; base footprint 24.75" x 56.5"; stores upright and has wheels.',
        evidence: "Foot Print: 24.75\" Rear Foot Width x 56.5\" Length at Base; Unit Weight: 125 LBS; Built-In Vertical Storage Stand; Wheels & Handle for mobility",
        sourceIdx: [0],
      },
    ],
    sources: [src("rogue-adjustable-bench-3-0", "Rogue Adjustable Bench 3.0")],
    confidence: "high",
    confidenceReason:
      "Rogue's own (Canadian) product page for exactly this bench (the page describes Standard and Stainless versions: different adjustment rails and wheels). The page publishes no weight capacity, so none is recorded.",
  },

  // ---------------------------------------------------------------- other
  {
    id: "rogue-abram-ghd-2-0",
    brand: BRAND,
    model: "Rogue Abram GHD 2.0",
    aliases: ["abram ghd", "rogue ghd", "abram ghd 2.0", "abram glute ham developer", "ghd 2.0"],
    market: "home",
    typeId: "glute-ham-raise",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "10 slots adjust the distance between the hip pads and the foot roller assembly.",
        evidence: "10 slots for adjusting distance between hip and foot pads",
        sourceIdx: [0],
      },
      { text: 'Footprint 73" x 44-1/2"; weighs 222 lb; has wheels and handles.', evidence: "Product Weight 222LB ... Overall Footprint: 73” x 44-1/2\" ... Wheels and Handles for easy mobility", sourceIdx: [0] },
      { text: "Split hip pad; frame has holes for band pegs (sold separately).", evidence: "Split Pad Design with heavy duty moisture wicking upholstery; Holes for Band Pegs (sold separately)", sourceIdx: [0] },
    ],
    sources: [src("rogue-abram-glute-ham-developer-2-0", "Rogue Abram GHD 2.0 - Glute-Ham Developer")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this GHD. No user weight capacity is published on the page.",
  },
  {
    id: "rogue-dog-sled-1-2",
    brand: BRAND,
    model: "Rogue Dog Sled 1.2",
    aliases: ["dog sled", "rogue dog sled", "dog sled 1.2", "rogue sled", "rogue prowler"],
    market: "home",
    typeId: "sled",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 103 },
    loadSpecEvidence: "Gear Specs: Product Weight 103LB",
    loadSpecNote: "The page publishes no plate capacity for the Dog Sled 1.2. Optional plastic skis and attachments, if fitted, are not part of the 103LB.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: 'Footprint 40" x 24"; skid width 4".', evidence: "Footprint: 40” x 24”; Skid Width: 4”", sourceIdx: [0] },
      {
        text: "Two removable 3-foot upright push bars for high and low push stances; ships with one carabiner for pulling.",
        evidence: "a pair of 3-foot upright push bars designed to accommodate both high and low push stances ... Each Dog Sled ships with (1) carabiner; Push poles are removable for easier transport",
        sourceIdx: [0],
      },
      {
        text: "Optional plastic skis and bolt-on attachments (Low Bar, Double Handle, Lawn Boy, Wheelbarrow) are sold separately.",
        evidence: "compatible with a wide range of mountable attachments, including the Double Handle, Lawn Boy, Wheelbarrow, and more ... Protective Plastic Skis Can Be Added to an Order",
        sourceIdx: [0],
      },
    ],
    sources: [src("dog-sled", "Rogue Dog Sled - Push/Pull Weight Training")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly the Dog Sled 1.2 states the sled weight. No load capacity is published.",
  },
  {
    id: "rogue-echo-dog-sled",
    brand: BRAND,
    model: "Rogue Echo Dog Sled",
    aliases: ["echo dog sled", "echo sled", "rogue echo sled"],
    market: "home",
    typeId: "sled",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 87 },
    loadSpecEvidence: "Weight: 87LB, 450+LB weight capacity",
    loadSpecNote:
      "Capacity is printed as \"450+LB\" of plates on the weight post (\"The provided 17\\\" weight post has a load capacity of 450+LB pounds in steel plates\"). It is an open-ended plate figure, not a total including the sled, so no max is recorded.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: 'Footprint 36.5" x 25"; 17" loadable weight post.', evidence: "Foot Print: 36.5\" x 25\" ... Length 36.5\" , 17\" loadable length", sourceIdx: [0] },
      {
        text: "Includes two push poles that fit any of the four corner sockets, and one carabiner.",
        evidence: "Includes (1) carabiner; Includes (2) Push Poles which can be placed in any of the four sockets",
        sourceIdx: [0],
      },
      { text: "Plastic skis are optional.", evidence: "Optional Skis for Floor Protection", sourceIdx: [0] },
    ],
    sources: [src("rogue-echo-dog-sled", "Rogue Echo Dog Sled")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this sled states the sled weight and plate capacity.",
  },
  {
    id: "rogue-echo-bike-v3",
    brand: BRAND,
    model: "Rogue Echo Bike V3.0",
    aliases: ["echo bike", "rogue echo bike", "echo bike v3", "rogue bike", "echo air bike"],
    market: "home",
    typeId: "air-bike",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Belt-driven steel fan.", evidence: "Belt Driven Steel Fan", sourceIdx: [0] },
      { text: "Seat adjusts through 11 height and 5 front/back settings.", evidence: "Adjustable Seat with 11 height and 5 front/back settings", sourceIdx: [0] },
      {
        text: 'Weighs 123 lb; max user weight 330 lb; footprint 44.5" x 23.75".',
        evidence: "Weight: 123LB Max User Weight: 330LB ... Footprint: 44.5” x 23.75”",
        sourceIdx: [0],
      },
      {
        text: "LCD console with Bluetooth / ANT+; an M2 Monitor upgrade kit is sold separately.",
        evidence: "LCD Console Display (5\" wide x 8\" tall) with customizable modes - Bluetooth / ANT+ compatible. ... Optional M2 Monitor Upgrade Kit SOLD SEPARATELY",
        sourceIdx: [0],
      },
    ],
    sources: [src("rogue-echo-bike", "Rogue Echo Bike V3.0")],
    confidence: "medium",
    confidenceReason:
      "Rogue's own (Canadian) product page, but it describes Version 3.0 only; earlier Echo Bike versions that people own may differ (console, weight) and their specs were not read.",
  },
  {
    id: "rogue-flat-pack-games-box",
    brand: BRAND,
    model: "Rogue Flat Pack Games Box",
    aliases: ["games box", "rogue plyo box", "flat pack games box", "rogue wood plyo box", "3 in 1 plyo box"],
    market: "home",
    typeId: "plyo-box",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: 'Three jump heights in one wood box: 20", 24" and 30", depending on which side it stands on.',
        evidence: "Dimensions: 30” x 24” x 20” (can be turned on any side) ... the same 20”, 24”, and 30” height options",
        sourceIdx: [0],
      },
      { text: "Plywood; ships unassembled.", evidence: "CNC Machined A/C grade plywood ... This box ships unassembled. Assembly is required.", sourceIdx: [0] },
    ],
    sources: [src("rogue-flat-pack-games-box", "Rogue Flat Pack Games Box - 3 in 1 Wood Plyo Box")],
    confidence: "high",
    confidenceReason: "Rogue's own (Canadian) product page for exactly this box states its dimensions. No weight capacity is published.",
  },
];

export const GAPS: ModelResearchGap[] = [
  {
    brand: BRAND,
    what: "roguefitness.com (US site) pages for every model",
    reason: "Every request to www.roguefitness.com returned HTTP 403 with a bot-challenge page ('Just a moment...'), for both plain curl and WebFetch. All entries are therefore sourced from Rogue's own Canadian storefront (roguecanada.ca), which serves full HTML to plain curl.",
    tried: ["https://www.roguefitness.com/rogue-r-3-power-rack (curl 403; WebFetch 403)", "https://www.roguefitness.com/sitemap.xml (403)", "https://www.rogueeurope.eu/rogue-r-3-power-rack-eu (403)"],
  },
  {
    brand: BRAND,
    what: "Rated weight capacity for the R-3, RML-390F, RML-390 3.0 and RM-3 2.0 racks, the Flat Utility Bench 2.0 and the Adjustable Bench 3.0",
    reason: "None of these product pages prints a capacity (only the SML-2 page does), so ratedCapacity is omitted.",
    tried: ["roguecanada.ca product pages for each model, raw HTML searched for 'capacity' / 'rated'"],
  },
  {
    brand: BRAND,
    what: "Standard (welded) R-3 Power Rack as its own entry",
    reason: "The roguecanada.ca URL /rogue-r-3-power-rack serves the Bolt-Together R-3; the welded R-3's own page was not found/read there, so only the bolt-together version is catalogued.",
    tried: ["https://www.roguecanada.ca/rogue-r-3-power-rack"],
  },
  {
    brand: BRAND,
    what: "Maximum load for the Ohio Bar, Ohio Power Bar, Bella Bar, Curl Bar and TB-2 Trap Bar",
    reason: "Rogue states it does not publish static weight ratings for barbells; the Curl Bar and TB-2 pages print no capacity.",
    tried: ["roguecanada.ca bar pages (Ohio Bar FAQ: 'You won't find a static weight rating on any of our barbells')"],
  },
  {
    brand: BRAND,
    what: "Dip attachment (Monster Lite Matador) for the SML-2 squat stand",
    reason: "The Matador page says 'Compatible ONLY with the Rogue Monster Lite Rig or Rack, NOT compatible with SML-1'; it never states that it fits the SML-2 squat stand, so the attachment was not listed.",
    tried: ["https://www.roguecanada.ca/rogue-monster-lite-matador", "https://www.roguecanada.ca/sml-2-rogue-90-monster-lite-squat-stand"],
  },
  {
    brand: BRAND,
    what: "Plate-loaded / selectorized machines (e.g. Monster Lat Pulldown/Low Row stand-alone, Rhino Belt Squat, Iso leg press)",
    reason: "Not researched in this pass: stopped after the priority list (racks, bars, benches, GHD, sleds, bike, box) to keep every entry verified.",
    tried: ["Only link text seen on other pages (e.g. /lat-pulldown-low-row-rackmounted); pages not fetched"],
  },
];
