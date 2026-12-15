/**
 * REP Fitness (repfitness.com) models.
 *
 * Every fact below was read on 2026-12-15 in the raw HTML of the cited repfitness.com product
 * page (plain `curl -sL`, tags stripped). Evidence strings are quotes from that text; where a
 * quote comes from the page's "Tech Specs" table it is written as "Label: value".
 * See rep-research.md for the per-page log.
 */
import type { CatalogSource } from "../types";
import type { EquipmentModel, ModelPart, ModelResearchGap } from "./types";

const BRAND = "REP Fitness";

const src = (slug: string, title: string): CatalogSource => ({
  url: `https://repfitness.com/products/${slug}`,
  title,
  publisher: "REP Fitness",
  retrievedOn: "2026-12-15",
});

/* ---------- Rack attachments shared by the 4000 / 5000 series (sourceIdx filled per model) ---------- */

const SEL_LAT_EVIDENCE =
  "This pulley system is compatible with the PR-4000, PR-5000, Omni, and Apollo racks [...] The system features a 200lbs weight stack with 1:1 ratio, meaning 10lbs feels like 10lbs.";
const SEL_LAT_SPEC_EVIDENCE =
  "The system features a 200lbs weight stack with 1:1 ratio, meaning 10lbs feels like 10lbs. [...] Quickly move between 10lbs weight increments with the magnetic pin.";
const PL_LAT_EVIDENCE =
  "This pulley system attaches to a PR-4000, PR-5000, Omni, or Apollo half rack to add cable exercises, including lat pull-down variations and seated rows.";
const PL_LAT_SPEC_EVIDENCE =
  "The system features a 1:1 ratio, which means a 10-pound weight will produce 10 pounds of actual resistance. | Weight Horn Capacity: Max load ~ 600lbs Of Iron Plates Or ~300lbs Of Bumpers";

/** Selectorized + plate-loaded Lat Pulldown & Low Row (4000/5000 Series): four parts. */
const latLowRowParts = (selIdx: number, plIdx: number): ModelPart[] => [
  {
    typeId: "lat-pulldown-machine",
    name: "Selectorized Lat Pulldown & Low Row (4000/5000 Series): lat pulldown",
    evidence: SEL_LAT_EVIDENCE,
    sourceIdx: [selIdx],
    loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 },
    loadSpecEvidence: SEL_LAT_SPEC_EVIDENCE,
  },
  {
    typeId: "seated-cable-row-machine",
    name: "Selectorized Lat Pulldown & Low Row (4000/5000 Series): low row",
    evidence: SEL_LAT_EVIDENCE,
    sourceIdx: [selIdx],
    loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 },
    loadSpecEvidence: SEL_LAT_SPEC_EVIDENCE,
  },
  {
    typeId: "lat-pulldown-machine",
    name: "Plate-Loaded Lat Pulldown & Low Row (4000/5000 Series): lat pulldown",
    evidence: PL_LAT_EVIDENCE,
    sourceIdx: [plIdx],
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: PL_LAT_SPEC_EVIDENCE,
  },
  {
    typeId: "seated-cable-row-machine",
    name: "Plate-Loaded Lat Pulldown & Low Row (4000/5000 Series): low row",
    evidence: PL_LAT_EVIDENCE,
    sourceIdx: [plIdx],
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: PL_LAT_SPEC_EVIDENCE,
  },
];

const ARES_EVIDENCE =
  "Only the PR-4000 and PR-5000 power racks are compatible with the Ares™ 2.0 attachment. [...] The Ares™ 2.0 system completely replaces our current plate-loaded or selectorized lat pulldown and low row attachment with a selectorized lat pulldown and seated row and functional trainer system all in one.";

/** Ares 2.0 (functional trainer + lat pulldown + seated row), Athena, Smith attachment. PR-4000 / PR-5000 only. */
const cableAndSmithParts = (aresIdx: number, athenaIdx: number, smithIdx: number): ModelPart[] => [
  {
    typeId: "cable-crossover",
    name: "Ares 2.0 cable attachment: dual adjustable trolleys (functional trainer)",
    evidence: ARES_EVIDENCE,
    sourceIdx: [aresIdx],
    loadSpec: { unit: "lb", kind: "stack", max: 260 },
    loadSpecEvidence:
      "The weight stacks are 260lbs each with the option to upgrade them to 310lbs each. [...] It utilizes a 2:1 cable ratio, which means 100lbs feels like 50lbs",
  },
  {
    typeId: "lat-pulldown-machine",
    name: "Ares 2.0 cable attachment: integrated lat pulldown",
    evidence: "The Ares™ 2.0 attachment features an integrated lat pulldown feature, as well as a seated row, which is new for the 2.0.",
    sourceIdx: [aresIdx],
  },
  {
    typeId: "seated-cable-row-machine",
    name: "Ares 2.0 cable attachment: seated row",
    evidence: "The Ares™ 2.0 attachment features an integrated lat pulldown feature, as well as a seated row, which is new for the 2.0.",
    sourceIdx: [aresIdx],
  },
  {
    typeId: "cable-crossover",
    name: "Athena side-mount functional trainer (dual-sided setup)",
    evidence:
      "The Athena® side-mount functional trainer is a low-profile cable attachment that integrates into the side of your PR-4000 or PR-5000 series power rack. [...] choosing either a left, right, or dual-sided setup. [...] The Athena® is not compatible with any flat-footed rack configuration (OMNI, Apollo, or the original HR-5000) or with a 4-post PR-4000.",
    sourceIdx: [athenaIdx],
  },
  {
    typeId: "cable-single",
    name: "Athena side-mount functional trainer (single-sided setup, left or right)",
    evidence:
      "The Athena® gives you the freedom to customize your rack's functionality by choosing either a left, right, or dual-sided setup. [...] The Athena® features a 2:1 pulley ratio, which means 20lbs feels like 10lbs. Choose between a plate-loaded or selectorized version.",
    sourceIdx: [athenaIdx],
  },
  {
    typeId: "smith-machine",
    name: "REP Smith Machine Rack Attachment",
    evidence:
      "Now you can integrate this compact Smith machine attachment directly onto your current PR-5000 or PR-4000 power cage [...] It is not compatible with the Omni™ Rack or the Apollo™ Half Rack.",
    sourceIdx: [smithIdx],
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 33 },
    loadSpecEvidence: "Barbell Starting Weight: 33lb / 15kg",
  },
];

const BELT_SQUAT_EVIDENCE =
  "Simply attach this equipment to the Lat Pulldown and Low Row attachment or Ares attachment inside a PR-4000 or PR-5000 power rack [...] The Belt Squat features a 1:1 ratio [...] It has a maximum capacity of 600lbs.";
const ISO_ARMS_EVIDENCE =
  "These plate-loaded arms replicate the moveable handle found on other gym machines. Simply attach the arms to the outside of a compatible REP rack [...] Hole Size: 4000 Series: 5/8\" & 5000 Series: 1\"";

export const MODELS: EquipmentModel[] = [
  /* ============================== RACKS ============================== */
  {
    id: "rep-pr-1100-power-rack",
    brand: BRAND,
    model: "PR-1100 Power Rack",
    aliases: ["pr-1100", "pr1100", "pr 1100", "rep 1100", "pr-1100 home gym power rack", "1000 series rack"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 700, unit: "lb", evidence: "Rackable Capacity: 700lbs" },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Multi-grip pull-up bar",
        evidence:
          "This rack comes equipped with a multi-grip pull-up arch (traditional, neutral, close, and wide-grip, plus a standard 1.25” bar in front and a 2” bar in back).",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Dip Station (1000 Series)",
        evidence: "It’s durable with a capacity of 400lbs. The attachment is available for the PR-1000, PR-1050, and PR-1100.",
        sourceIdx: [1],
      },
      {
        typeId: "lat-pulldown-machine",
        name: "Selectorized Lat Pulldown and Low Row (1000 Series): lat pulldown",
        evidence:
          "This pulley system is compatible with the PR-1000 and PR-1100 racks and brings the functionality of cable movements to your set-up.",
        sourceIdx: [2],
        loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 },
        loadSpecEvidence:
          "The system features a 200lb weight stack with a 1:1 ratio, meaning 10lbs feels like 10lbs. [...] the weight stack can be upgraded to 250lbs. Quickly move between 10lb weight increments with the magnetic pin.",
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Selectorized Lat Pulldown and Low Row (1000 Series): low row",
        evidence:
          "This pulley system is compatible with the PR-1000 and PR-1100 racks and brings the functionality of cable movements to your set-up.",
        sourceIdx: [2],
        loadSpec: { unit: "lb", kind: "stack", max: 200, increment: 10 },
        loadSpecEvidence:
          "The system features a 200lb weight stack with a 1:1 ratio, meaning 10lbs feels like 10lbs. [...] the weight stack can be upgraded to 250lbs. Quickly move between 10lb weight increments with the magnetic pin.",
      },
      {
        typeId: "lat-pulldown-machine",
        name: "Plate-Loaded Lat Pulldown and Low Row (1000 Series): lat pulldown",
        evidence:
          "This pulley system attaches to a PR-1000 or PR-1100 to accommodate cable exercises, such as seated lat pull-downs, tricep pushdowns, and low rows.",
        sourceIdx: [3],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence:
          "The system features a 1:1 ratio, which means a 10-pound weight will feel like 10 pounds of resistance. [...] The weight horn can handle 450lbs.",
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Plate-Loaded Lat Pulldown and Low Row (1000 Series): low row",
        evidence:
          "This pulley system attaches to a PR-1000 or PR-1100 to accommodate cable exercises, such as seated lat pull-downs, tricep pushdowns, and low rows.",
        sourceIdx: [3],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence:
          "The system features a 1:1 ratio, which means a 10-pound weight will feel like 10 pounds of resistance. [...] The weight horn can handle 450lbs.",
      },
      {
        typeId: "t-bar-row",
        name: "Landmine (5000/1000 version)",
        evidence:
          "Add attachments: dip, lat and low row, weight storage, landmine, weight horns, cannonball grips, pin-pipe (extended) safeties, and standard J-cups. (Landmine page variants: \"4000\", \"5000/1000\")",
        sourceIdx: [0, 4],
      },
    ],
    unmappedFeatures: [],
    notes: [
      { text: "Rack is 85\" high, 58.1\" wide, 48.5\" deep; working area 44\" W x 24\" D x 79\" H.", evidence: "Rack Height: 85\" | Rack Width: 58.1\" | Rack Depth: 48.5\" | Working Area: 44\" W 24\" D 79\" H", sourceIdx: [0] },
      { text: "2x2\" 14-gauge steel uprights with 3\" hole spacing and 1\" holes.", evidence: "Material: 2x2\" 14-Gauge Steel | Hole Spacing: 3\" | Hole Size: 1\"", sourceIdx: [0] },
      { text: "The pull-up bar can be mounted inverted to reduce height.", evidence: "Affix it inverted to accommodate low ceilings and shorter athletes.", sourceIdx: [0] },
      { text: "No band peg holes; REP says the rack cannot be bolted down.", evidence: "band peg holes are not included. [...] No, you cannot bolt the PR-1100 Home Gym Power Rack down.", sourceIdx: [0] },
    ],
    sources: [
      src("pr-1100-power-rack", "PR-1100 Power Rack | Rep Fitness | Home Gym Equipment – REP Fitness"),
      src("dip-station-1000-series", "Dip Station (1000 Series) | REP Fitness"),
      src("selectorized-lat-pulldown-1000-series", "Selectorized Lat Pulldown and Low Row (1000 Series) – REP Fitness"),
      src("1000-series-lat-pulldown", "1000 Series Lat Pulldown | REP Fitness | Rack Attachments"),
      src("power-rack-landmine-attachment", "Power Rack Landmine Attachment | REP Fitness"),
    ],
    confidence: "high",
    confidenceReason:
      "REP's own PR-1100 product page publishes the tech specs for exactly this model (single configuration, colour only varies); each attachment's own page names the PR-1100. The landmine page has no description text: its fit rests on the PR-1100 page's attachment list and the \"5000/1000\" variant name.",
  },
  {
    id: "rep-pr-4000-power-rack",
    brand: BRAND,
    model: "PR-4000 Power Rack",
    aliases: ["pr-4000", "pr4000", "pr 4000", "rep 4000", "4000 series rack", "pr-4000 rack builder"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "The rack is made with 3x3” 11-gauge steel with a 1,000lbs rackable capacity." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Pull-up bar (1.25\" Pull-Up Bar or Multi-Grip Pull-Up Bar, per package)",
        evidence:
          "Pre-selected packages: \"Rack Uprights, Rack Crossmembers, Logo Plate Crossmember, 1.25\" Pull-Up Bar, Standard J-Cups, & Pin-Pipe Safeties\" (Entry-Level); \"... Multi-Grip Pull-Up Bar, Flat Sandwich J-Cups 2.0, & Strap Safeties\" (Intermediate).",
        sourceIdx: [1],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Dip Station (4000/5000)",
        evidence: "It’s durable with a capacity of 400lbs. The attachment is available for the PR-4000 and PR-5000 power racks.",
        sourceIdx: [2],
      },
      {
        typeId: "dip-station",
        name: "Drop-In Dip Attachment",
        evidence: "The Drop-In Dip Attachment is a stable, easy-to-use attachment for your 4000 or 5000 series power rack. [...] features a weight capacity of 810lbs.",
        sourceIdx: [3],
      },
      {
        typeId: "t-bar-row",
        name: "Landmine (4000 version)",
        evidence:
          "High-End package inclusions: \"... Flip-Down Safeties (24\", 30\" & 41\" Options), Dip Station, Landmine Attachment, & Band Pegs\". (Landmine page variants: \"4000\", \"5000/1000\")",
        sourceIdx: [1, 4],
      },
      ...latLowRowParts(5, 6),
      ...cableAndSmithParts(7, 8, 9),
    ],
    unmappedFeatures: [
      { name: "Belt Squat attachment (cable-driven, mounts to the Lat Pulldown & Low Row or Ares)", evidence: BELT_SQUAT_EVIDENCE, sourceIdx: [10] },
      { name: "ISO Arms (plate-loaded lever arms)", evidence: ISO_ARMS_EVIDENCE + " | Do the ISO Arms work with the PR-4000 Power Rack? Yes (4000 Series option).", sourceIdx: [11] },
    ],
    notes: [
      { text: "3x3\" 11-gauge steel, 5/8\" holes; 1\" hole spacing within the bench zone, 2\" elsewhere.", evidence: "Material: 3x3\" 11-gauge Steel | Hole Size: 5/8\" | Hole Spacing: 1\" Within Bench Zone, 2\" Elsewhere", sourceIdx: [0] },
      { text: "Sold as a configurable rack: 80\" or 93\" uprights; 16\", 24\", 30\" or 41\" depths; width 50.8\".", evidence: "Width: 50.8\" | Upright Height Options: 80\" & 93\" | Crossmember Depth Options: 16\", 24\", 30\", & 41\"", sourceIdx: [0] },
      { text: "REP says the rack must be bolted down, unless the Rear Base Stabilizer is added to a 41\" depth rack.", evidence: "Do I need to bolt my PR-4000 power rack down? Yes. If you add the Rear Base Stabilizer onto a 41\" depth PR-4000, you don't have to.", sourceIdx: [0] },
      { text: "The Lat Pulldown & Low Row attachments require the Rear Base Stabilizer and come in 80\" and 93\" versions to match the rack height.", evidence: "Note: This attachment requires the Rear Base Stabilizer, which serves as the anchor point to the rack. [...] If you order an 80” rack, the 93” Selectorized Lat and Low Row Attachment will not be compatible.", sourceIdx: [5] },
    ],
    sources: [
      src("pr-4000-rack-builder", "PR-4000 Rack Builder | REP Fitness | Home Gym Equipment"),
      src("pr-4000-power-rack-pre-selected", "PR-4000 Power Rack (Pre-Selected) | REP Fitness"),
      src("dip-station", "Dip Station | REP Fitness | Rack Attachments"),
      src("drop-in-dip-attachment", "Drop-In Dip Attachment | REP Fitness | Rack Attachments"),
      src("power-rack-landmine-attachment", "Power Rack Landmine Attachment | REP Fitness"),
      src("4000-5000-series-lat-pulldown", "Selectorized Lat Pulldown & Low Row (4000/5000 Series) | REP Fitness"),
      src("lat-and-low-attachment-4000-5000", "4000/5000 Series Plate-Loaded Lat Pulldown | REP Fitness"),
      src("ares-2-0-builder", "Ares™ - 2.0 Cable Machine Attachment | REP Fitness"),
      src("athena-builder", "Athena® Builder | REP Fitness | Home Gym Equipment"),
      src("smith-machine-rack-attachment", "REP® Smith Machine Rack Attachment | REP Fitness"),
      src("belt-squat", "Belt Squat | REP Fitness | Rack Attachments"),
      src("iso-arms", "ISO Arms | REP Fitness | Rack Attachments"),
    ],
    confidence: "medium",
    confidenceReason:
      "REP's own PR-4000 pages state the specs, but the rack is sold as a builder (half / 4-post / 6-post, two heights, four depths) so dimensions and attachment fit vary by configuration. The pull-up bar is listed as built-in because every pre-selected package includes one; a rack configured in the Rack Builder has whichever PR-4000 pull-up bar the buyer chose. Athena does not fit a 4-post PR-4000, Ares 2.0 needs the 16\" crossmembers with vertical holes, and the Smith attachment has restrictions with 4-post cable setups (all per REP's pages).",
  },
  {
    id: "rep-pr-5000-power-rack",
    brand: BRAND,
    model: "PR-5000 Power Rack",
    aliases: ["pr-5000", "pr5000", "pr 5000", "rep 5000", "5000 series rack", "pr-5000 v2", "pr-5000 rack builder"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "The rack is made with 3x3” 11-gauge steel with a 1,000lbs rackable capacity." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Pull-up bar (1.25\" Pull-Up Bar or Multi-Grip Pull-Up Bar, per package)",
        evidence:
          "Pre-selected packages: \"Rack Uprights, Rack Crossmembers, Logo Plate Crossmember, 1.25\" Pull-Up Bar, Standard J-Cups 2.0, & Pin-Pipe Safeties\" (Entry-Level); \"... Multi-Grip Pull-Up Bar, Flat Sandwich J-Cups 2.0, & Strap Safeties\" (Intermediate).",
        sourceIdx: [1],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Dip Station (4000/5000)",
        evidence: "It’s durable with a capacity of 400lbs. The attachment is available for the PR-4000 and PR-5000 power racks.",
        sourceIdx: [2],
      },
      {
        typeId: "dip-station",
        name: "Drop-In Dip Attachment",
        evidence: "The Drop-In Dip Attachment is a stable, easy-to-use attachment for your 4000 or 5000 series power rack. [...] features a weight capacity of 810lbs.",
        sourceIdx: [3],
      },
      {
        typeId: "dip-station",
        name: "Dip Attachment 2.0",
        evidence:
          "The Dip Attachment 2.0 is a heavy-duty dip station engineered for performance and next-level stability, designed to elevate 5000 Series power racks. [...] With a 500lb weight limit",
        sourceIdx: [12],
      },
      {
        typeId: "t-bar-row",
        name: "Landmine (5000/1000 version)",
        evidence:
          "High-End package inclusions: \"... Flip-Down Safeties (30\" & 41\" Options), Dip Station, Landmine Attachment, Band Pegs, & Dual Barbell Hanger\". (Landmine page variants: \"4000\", \"5000/1000\")",
        sourceIdx: [1, 4],
      },
      ...latLowRowParts(5, 6),
      ...cableAndSmithParts(7, 8, 9),
    ],
    unmappedFeatures: [
      { name: "Belt Squat attachment (cable-driven, mounts to the Lat Pulldown & Low Row or Ares)", evidence: BELT_SQUAT_EVIDENCE + " | It is compatible with the PR-4000 and PR-5000 V2 racks.", sourceIdx: [10] },
      { name: "ISO Arms (plate-loaded lever arms)", evidence: ISO_ARMS_EVIDENCE, sourceIdx: [11] },
    ],
    notes: [
      { text: "3x3\" 11-gauge steel with 1\" holes on 2\" spacing throughout.", evidence: "Material: 3x3\" 11-gauge Steel | Hole Size: 1\" | Hole Spacing: 2\"", sourceIdx: [0] },
      { text: "Sold as a configurable rack: 80\" or 93\" uprights; 16\", 30\" or 41\" depths; width 50.8\".", evidence: "Width: 50.8\" | Upright Height Options: 80\" & 93\" | Crossmember Depth Options: 16\", 30\", & 41\"", sourceIdx: [0] },
      { text: "REP says the rack must be bolted down, unless the Rear Base Stabilizer is added to a 41\" depth rack.", evidence: "Do I need to bolt my PR-5000 power rack down? Yes. If you add the Rear Base Stabilizer onto a 41\" depth PR-5000, you don't have to.", sourceIdx: [0] },
      { text: "REP's Lowered J-Cups give 1\" spacing across the rack.", evidence: "On the PR-5000, you can achieve 1” hole spacing on the entire rack with our Lowered J-Cups.", sourceIdx: [0] },
    ],
    sources: [
      src("pr-5000-rack-builder", "PR-5000 Rack Builder | REP Fitness | Home Gym Equipment"),
      src("pr-5000-power-rack-pre-selected", "PR-5000 Power Rack (Pre-Selected) – REP Fitness"),
      src("dip-station", "Dip Station | REP Fitness | Rack Attachments"),
      src("drop-in-dip-attachment", "Drop-In Dip Attachment | REP Fitness | Rack Attachments"),
      src("power-rack-landmine-attachment", "Power Rack Landmine Attachment | REP Fitness"),
      src("4000-5000-series-lat-pulldown", "Selectorized Lat Pulldown & Low Row (4000/5000 Series) | REP Fitness"),
      src("lat-and-low-attachment-4000-5000", "4000/5000 Series Plate-Loaded Lat Pulldown | REP Fitness"),
      src("ares-2-0-builder", "Ares™ - 2.0 Cable Machine Attachment | REP Fitness"),
      src("athena-builder", "Athena® Builder | REP Fitness | Home Gym Equipment"),
      src("smith-machine-rack-attachment", "REP® Smith Machine Rack Attachment | REP Fitness"),
      src("belt-squat", "Belt Squat | REP Fitness | Rack Attachments"),
      src("iso-arms", "ISO Arms | REP Fitness | Rack Attachments"),
      src("dip-attachment-2-0", "Dip Attachment 2.0 | REP Fitness"),
    ],
    confidence: "medium",
    confidenceReason:
      "REP's own PR-5000 pages state the specs, but the rack is sold as a builder (half / 4-post / 6-post, two heights, three depths) so dimensions and attachment fit vary by configuration. The pull-up bar is listed as built-in because every pre-selected package includes one; a rack configured in the Rack Builder has whichever pull-up bar the buyer chose. REP notes Ares 2.0 needs the updated PR-5000 (1\" holes along the upright), not the original version.",
  },
  {
    id: "rep-apollo-half-rack",
    brand: BRAND,
    model: "Apollo Half Rack",
    aliases: ["apollo", "apollo rack", "rep apollo", "apollo half rack builder"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "The rack is made with 3x3” 11-gauge steel with a 1,000lbs rackable capacity." },
    builtIn: [],
    attachments: [
      {
        typeId: "pull-up-bar",
        name: "Multi-Grip Pull-Up Bar",
        evidence: "The Multi-Grip Pull-Up Bar is compatible with the PR-4000, PR-5000, Omni, and Apollo racks.",
        sourceIdx: [1],
      },
      {
        typeId: "dip-station",
        name: "Drop-In Dip Attachment",
        evidence: "No, it is only compatible with our PR-4000, PR-5000, Omni, and Apollo racks. [...] features a weight capacity of 810lbs.",
        sourceIdx: [2],
      },
      ...latLowRowParts(3, 4),
      {
        typeId: "t-bar-row",
        name: "Landmine (5000/1000 version)",
        evidence:
          "The Apollo™ works with all 5000 Series attachments except for the Belt Squat and Ares Cable Attachment. (Landmine page variants: \"4000\", \"5000/1000\")",
        sourceIdx: [0, 5],
      },
    ],
    unmappedFeatures: [
      { name: "ISO Arms (plate-loaded lever arms)", evidence: "Is the Apollo™ compatible with ISO Arms? Yes.", sourceIdx: [0] },
    ],
    notes: [
      { text: "Flat-foot half rack, 48\" long and 52.4\" wide, 80\" or 93\" uprights; REP says it does not need bolting down.", evidence: "Base: Flat Foot Base | Length: 48\" | Width: 52.4\" | Upright Height Options: 80\" & 93\" [...] Does the Apollo™ need to be bolted down? No.", sourceIdx: [0] },
      { text: "3x3\" 11-gauge steel with 1\" holes on 2\" spacing; takes 5000 Series attachments.", evidence: "Material: 3x3\" 11-Gauge Steel | Hole Size: 1\" | Hole Spacing: 2\" | Attachment Series: 5000", sourceIdx: [0] },
      { text: "Not compatible with the Ares or Belt Squat attachments.", evidence: "No, this is not compatible with the Ares™ but is compatible with the Lat Pulldown & Low Row attachment. [...] Is the Apollo™ compatible with the Belt Squat? No.", sourceIdx: [0] },
      { text: "The Lat Pulldown & Low Row does not fit together with the Multi-Grip or Globe-Grip pull-up bar on this rack.", evidence: "Is the Apollo™ compatible with the Lat Pulldown and Low Row? Yes. However, if you choose the Multi-Grip Pull-Up Bar or the Globe-Grip Pull-Up Bar, it will not be compatible.", sourceIdx: [0] },
    ],
    sources: [
      src("apollo-rack-builder", "Apollo™ | Half Rack Builder | REP Fitness | Home Gym Equipment"),
      src("multi-grip-pull-up-bar", "Multi-Grip Pull-Up Bar | REP Fitness | Rack Attachments"),
      src("drop-in-dip-attachment", "Drop-In Dip Attachment | REP Fitness | Rack Attachments"),
      src("4000-5000-series-lat-pulldown", "Selectorized Lat Pulldown & Low Row (4000/5000 Series) | REP Fitness"),
      src("lat-and-low-attachment-4000-5000", "4000/5000 Series Plate-Loaded Lat Pulldown | REP Fitness"),
      src("power-rack-landmine-attachment", "Power Rack Landmine Attachment | REP Fitness"),
    ],
    confidence: "medium",
    confidenceReason:
      "REP's own Apollo builder page states the specs, but the rack is configured by the buyer (height, pull-up bar, storage). The page does not say a pull-up bar is included with every unit, so the pull-up bar is listed as an attachment. The landmine fit rests on the series-level statement (\"all 5000 Series attachments except...\"), not a landmine-specific line.",
  },
  {
    id: "rep-omni-rack",
    brand: BRAND,
    model: "Omni Rack",
    aliases: ["omni", "omni rack", "rep omni", "omni rack builder"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "This rack is heavy-duty, made with 3x3” 11-gauge steel with a 1,000lbs rackable capacity." },
    builtIn: [],
    attachments: [
      {
        typeId: "pull-up-bar",
        name: "Multi-Grip Pull-Up Bar",
        evidence: "The Multi-Grip Pull-Up Bar is compatible with the PR-4000, PR-5000, Omni, and Apollo racks.",
        sourceIdx: [1],
      },
      {
        typeId: "dip-station",
        name: "Drop-In Dip Attachment",
        evidence: "No, it is only compatible with our PR-4000, PR-5000, Omni, and Apollo racks. [...] features a weight capacity of 810lbs.",
        sourceIdx: [2],
      },
      ...latLowRowParts(3, 4),
    ],
    unmappedFeatures: [
      { name: "ISO Arms (plate-loaded lever arms)", evidence: "The Apollo Half Rack and Omni Rack do not need to be bolted down to use the ISO Arms.", sourceIdx: [5] },
    ],
    notes: [
      { text: "Flat-foot rack, 66.5\" long and 52.4\" wide; 80\" or 93\" uprights; 16\", 30\" or 41\" depths; REP says it does not need bolting down.", evidence: "Base: Flat Foot | Length: 66.5\" | Width: 52.4\" | Upright Height Options: 80\" & 93\" | Crossmember Depth Options: 16\", 30\", & 41\" [...] A flat foot base stabilizes the rack and eliminates the need to bolt it down.", sourceIdx: [0] },
      { text: "3x3\" 11-gauge steel with 1\" holes on 2\" spacing; takes 5000 Series attachments.", evidence: "The uprights have 2” hole spacing throughout with 1” pinholes, making it compatible with a ton of 5000 Series attachments.", sourceIdx: [0] },
      { text: "Not compatible with the Belt Squat, Ares or Athena attachments.", evidence: "Note: The Omni™ is not compatible with the Belt Squat, Ares™, or Athena™ attachment.", sourceIdx: [0] },
      { text: "With the 16\" depth and a Lat Pulldown and Low Row, the Multi-Grip Pull-Up Bar does not fit.", evidence: "Yes but if you purchase the 16\" crossmember depth and a Lat Pulldown and Low Row, the Multi-Grip Pull-Up Bar is not compatible.", sourceIdx: [0] },
    ],
    sources: [
      src("omni-rack-builder", "Omni™ | Rack Builder | REP Fitness | Home Gym Equipment"),
      src("multi-grip-pull-up-bar", "Multi-Grip Pull-Up Bar | REP Fitness | Rack Attachments"),
      src("drop-in-dip-attachment", "Drop-In Dip Attachment | REP Fitness | Rack Attachments"),
      src("4000-5000-series-lat-pulldown", "Selectorized Lat Pulldown & Low Row (4000/5000 Series) | REP Fitness"),
      src("lat-and-low-attachment-4000-5000", "4000/5000 Series Plate-Loaded Lat Pulldown | REP Fitness"),
      src("iso-arms", "ISO Arms | REP Fitness | Rack Attachments"),
    ],
    confidence: "medium",
    confidenceReason:
      "REP's own Omni builder page states the specs, but the rack is configured by the buyer (height, depth, pull-up bar). The page does not say a pull-up bar is included with every unit, so it is listed as an attachment. Only attachments whose own page names the Omni are listed.",
  },
  {
    id: "rep-sr-4000-squat-rack",
    brand: BRAND,
    model: "SR-4000 Squat Rack",
    aliases: ["sr-4000", "sr4000", "sr 4000", "rep squat stand", "sr-4000 squat rack builder"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Rackable Capacity: 1,000lbs" },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "PR-4000 pull-up bar (1.25\", 2\" or Raw, buyer's choice)",
        evidence: "The SR-4000 Squat Rack comes with your choice of PR-4000 J-cups and PR-4000 Pull-Up Bar.",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "Dip Station (4000/5000)",
        evidence: "The SR-4000 Squat Rack is compatible with most 4000 Series attachments, like the Iso Arms, Dip Station, Spotter Arms, and more.",
        sourceIdx: [0, 1],
      },
      {
        typeId: "t-bar-row",
        name: "Landmine (4000 version on the rear of the base)",
        evidence: "If you are buying an attachment, like the Landmine Attachment, and want to connect to the rear of the base, you will need the 4000 Series version.",
        sourceIdx: [0, 2],
      },
    ],
    unmappedFeatures: [
      { name: "ISO Arms (plate-loaded lever arms)", evidence: "The Squat Rack is compatible with most 4000 Series attachments, like the Iso Arms, Dip Attachment, Spotter Arms, and more.", sourceIdx: [0] },
    ],
    notes: [
      { text: "Flat-foot squat rack, 96\" or 103\" high, 52.4\" wide, 71.4\" deep; REP says it does not need bolting down.", evidence: "Rack Height Options: 96\" or 103\" | Rack Width: 52.4\" | Rack Depth: 71.4\" [...] Long, flat-footed base removes the need to bolt down the rack", sourceIdx: [0] },
      { text: "3x3\" 11-gauge steel, 5/8\" upright holes; 1\" spacing within the bench area, 2\" elsewhere.", evidence: "Material: 3x3\" 11-Gauge Steel | Hole Spacing: 1\" Within Bench Area, 2\" Elsewhere | Upright Hole Size: 5/8\"", sourceIdx: [0] },
      { text: "Not compatible with any cable rack attachment, the Multi-Grip Pull-Up Bar, safeties or the Belt Squat.", evidence: "it is not compatible with any cable rack attachment, Front Foot Extension Pair, Multi-Grip Pull-Up Bar, globe mount pull-up bars, safeties, Wall-Mount Stringer, or the Belt Squat.", sourceIdx: [0] },
    ],
    sources: [
      src("sr-4000-squat-rack-builder", "SR-4000 Squat Rack Builder | REP Fitness | Home Gym Equipment"),
      src("dip-station", "Dip Station | REP Fitness | Rack Attachments"),
      src("power-rack-landmine-attachment", "Power Rack Landmine Attachment | REP Fitness"),
    ],
    confidence: "medium",
    confidenceReason:
      "REP's own SR-4000 page publishes the specs for this model; medium because two heights and three pull-up bar choices are sold, and the dip/landmine fit comes from the SR-4000 page's own compatibility statements rather than the attachment pages.",
  },
  {
    id: "rep-altitude-power-rack",
    brand: BRAND,
    model: "Altitude Power Rack",
    aliases: ["altitude", "altitude rack", "rep altitude", "altitude all-in-one"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 700, unit: "lb", evidence: "it’s rated to a max rack capacity of 700 lb (318 kg)." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Multi-grip pull-up bar",
        evidence:
          "Rack: Your choice of upright height & color, base, logo plate crossmember, top crossmembers, multi-grip pull-up bar, flat sandwich j-cups, flip-down safeties, and four pairs of weight horns.",
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "smith-machine",
        name: "Altitude Smith machine attachment",
        evidence:
          "Power Rack with Smith Machine: Your choice of upright height & color, base, logo plate crossmember, top crossmembers, multi-grip pull-up bar, flat sandwich j-cups, flip-down safeties, four pairs of weight horns, and the Smith machine attachment.",
        sourceIdx: [0],
      },
    ],
    unmappedFeatures: [
      {
        name: "Altitude cable attachment (rack-integrated cable system; its exact type, stack and ratio were not read on its own page)",
        evidence:
          "Power Rack with Cable System: [...] four pairs of weight horns, the cable attachment, a lat pulldown bar, two clips to connect them to the stack cables, REP® x Kleva Built® Atlas™ close-grip cable and landmine attachment, and two fully knurled D-handle attachment.",
        sourceIdx: [0],
      },
      { name: "Altitude Leg Roller", evidence: "Optional Additional Attachment: Leg Roller", sourceIdx: [0] },
    ],
    notes: [
      { text: "6-post rack sold in 83\" and 90\" heights.", evidence: "Its 6-post design, numbered uprights [...] Available in two heights (83\" & 90\") and multiple color options", sourceIdx: [0] },
      { text: "2\"x2\" 14-gauge steel uprights with a 2\"x3\" base.", evidence: "The Altitude™ Series is built with 2”x2” (50mm x 50mm) uprights (with a 2”x3” base) using 14-gauge steel", sourceIdx: [0] },
      { text: "Sold as rack only, rack + Smith machine, rack + cable attachment, or rack + both.", evidence: "Rack | Rack + Smith Machine + Cable Attachment | Rack + Smitch Machine | Rack + Cable Attachment", sourceIdx: [0] },
    ],
    sources: [src("altitude-power-rack", "Altitude™ Power Rack | REP Fitness")],
    confidence: "medium",
    confidenceReason:
      "REP's own Altitude rack page states the capacity, steel and inclusions, but the rack is sold in four configurations and the Smith and cable attachments' own pages (stack weight, ratio, bar weight) were not read, so those parts carry no load spec and the cable attachment is left unmapped.",
  },

  /* ============================== BENCHES ============================== */
  {
    id: "rep-fb-5000-competition-flat-bench",
    brand: BRAND,
    model: "FB-5000 Competition Flat Bench",
    aliases: ["fb-5000", "fb5000", "fb 5000", "rep competition bench", "rep flat bench"],
    market: "home",
    typeId: "flat-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000lbs" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "16.9\" high, 50.5\" long, 21\" wide; the bench weighs 62 lb (74 lb with the wide pad).", evidence: "Bench Weight: 62lbs | Wide Bench Weight: 74lbs | Bench Height: 16.9\" | Bench Width: 21\" | Bench Length: 50.5\"", sourceIdx: [0] },
      { text: "Pad is 12\" wide (13.75\" wide-pad option), 48\" long and 4\" thick.", evidence: "Pad Width: 12\" | Wide Pad Width: 13.75\" | Pad Length: 48\" [...] The high-density, 4” thick pad", sourceIdx: [0] },
      { text: "Three-leg (tripod) frame with a handle and wheels.", evidence: "Three-legged design leaves plenty of space for lifter's feet [...] With a steel handle and industrial wheels, it’s easy to move around the gym.", sourceIdx: [0] },
    ],
    sources: [src("fb-5000-competition-flat-bench", "FB-5000 Competition Flat Bench | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own FB-5000 product page publishes the tech specs for exactly this model; the only option is the standard vs wide pad.",
  },
  {
    id: "rep-fb-3000-flat-bench",
    brand: BRAND,
    model: "FB-3000 Flat Bench",
    aliases: ["fb-3000", "fb3000", "fb 3000"],
    market: "home",
    typeId: "flat-bench",
    ratedCapacity: { value: 700, unit: "lb", evidence: "Weight Capacity: 700lbs" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "18\" high, 47.2\" long, 17.7\" wide; the bench weighs 40 lb.", evidence: "Bench Weight: 40lbs | Bench Height: 18\" | Bench Width: 17.7\" | Bench Length: 47.2\"", sourceIdx: [0] },
      { text: "Pad is 11.8\" wide and 47.2\" long; four-leg frame.", evidence: "Pad Width: 11.8\" | Pad Length: 47.2\" [...] Wide, four-legged frame", sourceIdx: [0] },
    ],
    sources: [src("fb-3000-flat-bench", "FB-3000 Flat Bench | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own FB-3000 product page publishes the tech specs for exactly this model.",
  },
  {
    id: "rep-ab-3000-2-0-adjustable-bench",
    brand: BRAND,
    model: "AB-3000 2.0 FID Adjustable Bench",
    aliases: ["ab-3000", "ab3000", "ab 3000", "ab-3000 2.0", "ab-3000 fid"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000lbs" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Flat / incline / decline: back pad angles -12, 0, 15, 30, 45, 60, 70, 85; seat pad angles 0, 5, 10, 15, 20.", evidence: "Back Pad Angles: -12, 0, 15, 30, 45, 60, 70, 85 | Seat Pad Angles: 0, 5, 10, 15, 20", sourceIdx: [0] },
      { text: "Built-in leg rollers with 6 positions for the decline position.", evidence: "Built-in leg rollers and an adjustable pin assure you’re comfortable and secure in the decline position. | Number of Leg Roller Positions: 6", sourceIdx: [0] },
      { text: "17.1\" high, 56.6\" long, 25.8\" wide; weighs 89.3 lb; 2.1\" pad gap.", evidence: "Bench Weight: 89.3lbs | Bench Height: 17.1” | Bench Width: 25.8” | Bench Length: 56.6” | Pad Gap: 2.1”", sourceIdx: [0] },
    ],
    sources: [src("ab-3000-fid-adjustable-bench", "AB-3000 2.0 FID Adjustable Weight Bench | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own product page publishes the tech specs for the current AB-3000 2.0. The original (pre-2.0) AB-3000 is not covered.",
  },
  {
    id: "rep-ab-5200-2-0-adjustable-bench",
    brand: BRAND,
    model: "AB-5200 2.0 Adjustable Bench",
    aliases: ["ab-5200", "ab5200", "ab 5200", "ab-5200 2.0"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000lbs" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Back pad angles 0, 20, 30, 37.5, 45, 52.5, 60, 67.5, 75, 85; seat pad angles 0, 8, 20, 30.", evidence: "Back Pad Angles: 0, 20, 30, 37.5, 45, 52.5, 60, 67.5, 75, 85 | Seat Pad Angles: 0, 8, 20, 30", sourceIdx: [0] },
      { text: "Decline (-8, -6, -4) only with the optional adjustable post; the fixed-post version is flat-incline.", evidence: "Optional Decline Back Pad Angles: -8, -6, -4 [...] Select “fixed post” and the AB-5200 2.0 works as a flat-incline bench", sourceIdx: [0] },
      { text: "17.5\" high including pad, 57.6\" long, 25.8\" wide; weighs 115 lb; 1.4\" pad gap.", evidence: "Assembled Bench Weight: 115lbs | Assembled Bench Height: 17.5” (Including Pad) | Assembled Bench Width: 25.8” | Assembled Bench Length: 57.6” | Pad Gap: 1.4”", sourceIdx: [0] },
      { text: "Stores vertically; not compatible with REP's Leg Roller Attachment.", evidence: "Store the bench vertically – and take up only 3.1SQFT of space [...] The AB-5200 2.0 is not compatible with the Spotter Platform or the Leg Roller Attachment.", sourceIdx: [0] },
    ],
    sources: [src("ab-5200-2-0", "AB-5200 2.0 Adjustable Weight Bench | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own product page publishes the tech specs for exactly the AB-5200 2.0; options (fixed vs adjustable post, pad width) are named in the notes. The original AB-5200 is not covered.",
  },
  {
    id: "rep-blackwing-adjustable-bench",
    brand: BRAND,
    model: "BlackWing Adjustable Bench",
    aliases: ["blackwing", "black wing", "blackwing bench", "rep blackwing"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000lbs" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [
      {
        name: "Leg Roller Attachment (sold separately)",
        evidence:
          "A built-in receiving post on the BlackWing™ back frame can be used with the optional Leg Roller Attachment [...] (Attachment sold separately.)",
        sourceIdx: [0],
      },
    ],
    notes: [
      { text: "Flat / incline / decline: back pad angles -8, 0, 10, 20, 30, 37.5, 45, 52.5, 60, 67.5, 75, 85; seat pad angles -10, 0, 8, 15, 30, 45.", evidence: "Back Pad Angles: -8, 0, 10, 20, 30, 37.5, 45, 52.5, 60, 67.5, 75, 85 | Seat Pad Angles: -10, 0, 8, 15, 30, 45", sourceIdx: [0] },
      { text: "Sliding seat (ZeroGap) closes the gap between seat and back pad.", evidence: "Slide the seat forward and backward to eliminate the gap between the seat and back pad in all positions.", sourceIdx: [0] },
      { text: "17.2\" high, 59.5\" long, 25.8\" wide; weighs 131 lb; stores vertically.", evidence: "Assembled Bench Weight: 131lbs | Assembled Bench Length: 59.5” | Assembled Bench Width: 25.8” | Assembled Bench Height: 17.2” | Vertically Stored Footprint: 3.1SQFT", sourceIdx: [0] },
    ],
    sources: [src("blackwing-adjustable-bench", "BlackWing™ | Adjustable Weight Bench | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own BlackWing product page publishes the tech specs for exactly this model; the only option is the standard vs wide pad.",
  },

  /* ============================== BARS ============================== */
  {
    id: "rep-colorado-bar-20kg",
    brand: BRAND,
    model: "Colorado Bar - 20kg",
    aliases: ["colorado bar", "rep colorado bar", "colorado barbell", "colorado bar 20kg"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "kg", kind: "plate_loaded", baseWeight: 20 },
    loadSpecEvidence: "Weight: 20kg (44.1lbs)",
    loadSpecNote: "REP publishes a static rating of 1,500lbs (\"Static Rating: 1,500lbs\"); it is a rating, not a stated maximum load, so no max is recorded. A 15kg Colorado Bar is sold separately.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "28.5 mm shaft, 86.6\" long, 16.1\" loadable sleeves.", evidence: "Length: 86.6\" | Loadable Sleeve Length: 16.1\" | Shaft Diameter: 28.5mm | Sleeve Diameter: 50mm", sourceIdx: [0] },
      { text: "Medium volcano knurl, no center knurl, dual (IPF & IWF) knurl marks.", evidence: "Knurl Style: Volcano/Medium | Center Knurl: No | Knurl Markings: Dual (IPF & IWF)", sourceIdx: [0] },
      { text: "Composite bushings; hard chrome or Cerakote shaft.", evidence: "Bushing/Bearing: Composite Bushing | Shaft Coating: Hard Chrome or Cerakote", sourceIdx: [0] },
    ],
    sources: [src("colorado-bar-20kg", "Colorado™ Bar - 20kg | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own product page publishes the tech specs for exactly the 20kg Colorado Bar (finish options do not change the weight).",
  },
  {
    id: "rep-curl-bar",
    brand: BRAND,
    model: "Curl Bar",
    aliases: ["rep curl bar", "rep ez curl bar", "ez bar", "ez curl bar"],
    market: "home",
    typeId: "ez-curl-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 30 },
    loadSpecEvidence: "Weight: 30lbs",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "55\" long with 10\" loadable sleeves and a 30 mm shaft; too short to rack in a standard power rack.", evidence: "Length: 55\" | Loadable Sleeve Length: 10\" | Diameter: 30mm [...] it cannot be racked in a standard-size power rack.", sourceIdx: [0] },
      { text: "Medium knurl, no center knurl; one needle bearing and one bushing per sleeve.", evidence: "Knurl: Medium | Center Knurl: No [...] With one needle bearing and one bushing per sleeve", sourceIdx: [0] },
    ],
    sources: [src("curl-bar", "Curl Bar | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own Curl Bar product page publishes the weight and dimensions for exactly this bar (hard chrome and stainless versions share the listed weight). No maximum load is published.",
  },
  {
    id: "rep-rackable-curl-bar",
    brand: BRAND,
    model: "Rackable Curl Bar",
    aliases: ["rep rackable curl bar", "rackable ez bar", "rackable ez curl bar"],
    market: "home",
    typeId: "ez-curl-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 35 },
    loadSpecEvidence: "Weight: 35lbs",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "74\" long with 51\" between sleeves, so it racks in standard-width power racks; 10\" loadable sleeves; 30 mm shaft.", evidence: "Length: 74\" | Distance Between Sleeves: 51\" | Loadable Sleeve Length: 10\" | Diameter: 30mm [...] This makes it rackable in standard-width power racks.", sourceIdx: [0] },
    ],
    sources: [src("rackable-curl-bar", "Rackable Curl Bar | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own Rackable Curl Bar product page publishes the weight and dimensions for exactly this bar. No maximum load is published.",
  },
  {
    id: "rep-trap-bar",
    brand: BRAND,
    model: "Trap Bar",
    aliases: ["rep trap bar", "rep hex bar", "hex bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 55 },
    loadSpecEvidence: "The bar itself weighs 55lbs and has a static capacity of 500lbs.",
    loadSpecNote: "REP publishes a static capacity of 500lbs; the page does not say whether that includes the bar, so no max is recorded.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Closed hexagonal frame with dual (standard and raised) handles, 25 mm diameter, medium knurl.", evidence: "Dual handles (standard and raised) create further versatility. [...] Handle Diameter: 25mm | Knurl: Medium", sourceIdx: [0] },
      { text: "71\" long with 16\" loadable sleeves; handles 28.3\" apart.", evidence: "Length: 71\" | Loadable Sleeve Length: 16\" | Distance Between Left and Right Handles: 28.3\"", sourceIdx: [0] },
    ],
    sources: [src("trap-bar", "Trap Bar | REP Fitness")],
    confidence: "high",
    confidenceReason: "REP's own Trap Bar product page publishes the weight and dimensions for exactly this bar.",
  },
  {
    id: "rep-open-trap-bar",
    brand: BRAND,
    model: "Open Trap Bar",
    aliases: ["rep open trap bar", "open hex bar", "open trap bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: "Bar Frame Weight: 58.4lbs | Handle Pair Weight: 17.2lbs (Narrow); 15.9lbs (Standard); 12.8lbs (Wide); 34.0lbs (Rotating)",
    loadSpecNote:
      "No single empty weight is published: the frame is 58.4lbs and the removable handle pair adds 17.2lbs (Narrow), 15.9lbs (Standard), 12.8lbs (Wide) or 34.0lbs (Rotating). Static Rating: 1350lbs.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Open frame with a built-in deadlift jack; rackable (50.5\" collar to collar, 84.3\" overall).", evidence: "Overall Length: 84.3\" | Length From Collar To Collar: 50.5\" [...] By tilting the bar up on its feet, the built-in deadlift jack makes it much easier to load and unload plates.", sourceIdx: [0] },
      { text: "Removable handle pairs: Narrow (23\"), Standard (25\"), Wide (27.3\"), Rotating (24.6\").", evidence: "Width From Handle To Handle: 23\" (Narrow); 25\" (Standard); 27.3\" (Wide); 24.6\" (Rotating)", sourceIdx: [0] },
    ],
    sources: [src("open-trap-bar", "Open Trap Bar | REP Fitness | Specialty Barbell")],
    confidence: "medium",
    confidenceReason: "REP's own Open Trap Bar page publishes the specs, but the empty weight depends on which handle pair is fitted, so no baseWeight is recorded.",
  },

  /* ============================== CABLE MACHINES ============================== */
  {
    id: "rep-arcadia-functional-trainer",
    brand: BRAND,
    model: "Arcadia Functional Trainer",
    aliases: ["arcadia", "rep arcadia", "arcadia ft", "rep functional trainer"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "stack", min: 20, max: 170, increment: 10 },
    loadSpecEvidence:
      "The minimum usable weight on each side is 20lbs (feels like 10lbs) and the maximum is 170lbs (feels like 85lbs) on the base stack and 220lbs (feels like 110lbs) with the upgraded stack (without add-on weights). [...] 10lb weight increases that feel like 5lbs",
    loadSpecNote:
      "Numbers are the stack weights per side as REP prints them; at the 2:1 ratio REP says the 170lbs stack feels like 85lbs. Also sold with an upgraded 220lbs stack per side. A 5lb (feels like 2.5lbs) drop-down add-on weight is included.",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Integrated multi-grip pull-up bar",
        evidence: "Challenge different grip, arm, and back muscles using multiple pull-up options integrated right into the functional trainer.",
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "2:1 cable ratio (REP: \"moving 100lbs feels like 50lbs\").", evidence: "dual weight stacks that top out at 170lbs each, for a total of 340lbs at a 2:1 ratio (moving 100lbs feels like 50lbs).", sourceIdx: [0] },
      { text: "32 cable height positions; trolley range 13\" to 68\"; 81\" cable travel.", evidence: "Number Of Height Options: 32 | Highest Trolley Point: 68\" | Lowest Trolley Point: 13\" | Cable Travel Length: 81\"", sourceIdx: [0] },
      { text: "80.8\" high (78\" with the multi-grip bar inverted), 55.3\" wide at the front, 35.8\" deep.", evidence: "Height: 80.8\" or 78\" With Multi-Grip Bar Inverted | Front Width: 55.3\" | Rear Width: 24\" | Depth: 35.8\"", sourceIdx: [0] },
      { text: "Integrated band pegs on the base and headplate.", evidence: "The integrated band pegs on the base and headplate provide the option to create added resistance with bands up to a max weight capacity of 540lbs.", sourceIdx: [0] },
    ],
    sources: [src("arcadia-functional-trainer", "Arcadia™ | Functional Trainer | REP Fitness")],
    confidence: "high",
    confidenceReason:
      "REP's own Arcadia product page publishes the stack, ratio, minimum and increment for exactly this model and names 170lbs as the base stack (220lbs is the paid upgrade).",
  },
  {
    id: "rep-arcadia-max-functional-trainer",
    brand: BRAND,
    model: "Arcadia Max Functional Trainer",
    aliases: ["arcadia max", "rep arcadia max", "arcadia max ft"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "stack", max: 220, increment: 10 },
    loadSpecEvidence: "Actual Weight Stack Per Side: 220lbs Standard (Not Including Add-On Weights) [...] 10lb increment weight stacks (feels like 5lbs) for the perfect incremental adjustments.",
    loadSpecNote:
      "Numbers are the stack weights per side as REP prints them; at the 2:1 ratio REP says the 220lbs stack feels like 110lbs. Also sold with an upgraded 270lbs stack per side. The minimum is published only as a felt weight (\"feels like 10lbs\"), so no min is recorded. An integrated 5lb drop-down add-on weight (feels like 2.5lbs) is included.",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Integrated multi-grip pull-up bar",
        evidence: "The integrated pull-up bar has multiple different grips for comfort during various exercises and to challenge different muscle groups.",
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "2:1 cable ratio (REP: 220lb stacks \"feels like 110lbs\").", evidence: "The 220lb weight stacks (feels like 110lbs at a 2:1 ratio) are made from hot-rolled steel", sourceIdx: [0] },
      { text: "36 cable height positions; trolley range 12.8\" to 77.5\"; 93.4\" cable travel.", evidence: "Number of Height Options: 36 | Highest Trolley Point: 77.5\" | Lowest Trolley Point: 12.8\" | Cable Travel Length: 93.4\"", sourceIdx: [0] },
      { text: "87.6\" high, 75.5\" wide at the front, 44\" deep.", evidence: "As a full cable machine -- 87.6\"(H) x 75.5\"(W) x 44\"(D) -- with an optimized cable length (93.4\")", sourceIdx: [0] },
      { text: "Integrated band pegs on the base and headplate.", evidence: "Located on the base and headplate, the band pegs provide the option to create added resistance with bands, up to a max resistance of 540lbs per side.", sourceIdx: [0] },
    ],
    sources: [src("arcadia-max-functional-trainer", "Arcadia™ Max Functional Trainer | REP Fitness")],
    confidence: "high",
    confidenceReason:
      "REP's own Arcadia Max product page publishes the stack, ratio and increment for exactly this model and labels 220lbs as the standard stack (270lbs is the paid upgrade).",
  },
  {
    id: "rep-adonis-cable-tower",
    brand: BRAND,
    model: "Adonis Cable Tower",
    aliases: ["adonis", "rep adonis", "adonis tower", "adonis cable tower"],
    market: "home",
    typeId: "cable-single",
    loadSpecNote:
      "Sold plate-loaded (\"built-in stainless-steel weight horns with a max loadable capacity of 360lbs\") or selectorized (\"a 210lbs weight stack\"); the page does not name one as standard, so no load spec is recorded. Ratios as printed: lat pulldown & low row 1:1, adjustable trolley 2:1.",
    builtIn: [
      {
        typeId: "lat-pulldown-machine",
        name: "Integrated lat pulldown (1:1)",
        evidence:
          "The Adonis™ cable tower is the first of its kind, featuring a 1:1 ratio (20lbs feels like 20lbs) for the lat pulldown and low row feature and a 2:1 ratio (20lbs feels like 10lbs) for the adjustable trolley.",
        sourceIdx: [0],
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Integrated low row (1:1)",
        evidence:
          "The Adonis™ cable tower is the first of its kind, featuring a 1:1 ratio (20lbs feels like 20lbs) for the lat pulldown and low row feature and a 2:1 ratio (20lbs feels like 10lbs) for the adjustable trolley.",
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Two ratios on one tower: lat pulldown & low row 1:1, adjustable trolley 2:1.", evidence: "Pulley Ratio: Lat Pulldown & Low Row: 1:1. Adjustable Trolley: 2:1", sourceIdx: [0] },
      { text: "34 trolley height positions, 14\" to 79\"; 108\" cable travel from the trolley, 54\" from the lat pulldown & low row.", evidence: "Number of Height Options: 34 | Highest Trolley Point: 79\" | Lowest Trolley Point: 14\" | Cable Travel Length From Trolley: 108\" | Cable Travel Length From Lat Pulldown & Low Row: 54\"", sourceIdx: [0] },
      { text: "92.1\" high; stands alone on a base or attaches to a 4000/5000 Series rack.", evidence: "Height: 92.1\" [...] Use this as a stand-alone unit or attach it to your 5000 or 4000 Series power rack or rig.", sourceIdx: [0] },
      { text: "Published minimum usable weight: lat pulldown & low row 20lbs, trolley 10lbs.", evidence: "Minimum Usable Weight: Lat Pulldown & Low Row: 20lbs. Trolley: 10lbs", sourceIdx: [0] },
    ],
    sources: [src("adonis-cable-tower", "Adonis™ Cable Tower | REP Fitness")],
    confidence: "medium",
    confidenceReason:
      "REP's own Adonis page states the specs, but the tower is sold in four versions (plate-loaded or selectorized, with or without base) and the spec table mixes their columns, so no load spec is recorded.",
  },

  /* ============================== OTHER ============================== */
  {
    id: "rep-ghd-glute-ham-developer",
    brand: BRAND,
    model: "Glute Ham Developer (GHD)",
    aliases: ["rep ghd", "ghd", "glute ham developer", "rep glute ham"],
    market: "home",
    typeId: "glute-ham-raise",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "13 adjustment points; 20x13\" footplate.", evidence: "13 different adjustment points means the GHD will be comfortable to use for a wide range of heights. | Footplate: 20x13”", sourceIdx: [0] },
      { text: "70\" long, 36\" wide, 42\" high to the top of the leg pads; weighs 150 lb; wheels on the back; band pegs included.", evidence: "Weight: 150lbs | Length: 70” | Width: 36” | Height: 42” (Top Of Leg Pads) [...] Wheels on the back make moving the GHD super easy. [...] the included band pegs", sourceIdx: [0] },
    ],
    sources: [src("ghd-glute-ham-developer", "Glute Ham Developer (GHD) | REP Fitness | Specialty Equipment")],
    confidence: "high",
    confidenceReason: "REP's own GHD product page publishes the dimensions for exactly this model. No weight capacity is published on the page, so none is recorded.",
  },
];

export const GAPS: ModelResearchGap[] = [
  {
    brand: BRAND,
    what: "FT-5000 / FT-3000 functional trainers",
    reason:
      "Neither has a product page in repfitness.com's product sitemap on 2026-12-15 (apparently discontinued; the Arcadia page only mentions the FT-3000 2.0 in a comparison FAQ), so no stack or ratio could be read from an official page.",
    tried: ["https://repfitness.com/sitemap.xml -> sitemap_products_1.xml (no ft-5000 / ft-3000 handle)", "https://repfitness.com/products/arcadia-functional-trainer (FAQ mention only)"],
  },
  {
    brand: BRAND,
    what: "Leg press / hack squat / selectorized single-station machines",
    reason: "REP's product sitemap lists no leg press, hack squat or pin-loaded single-station machine on 2026-12-15, so there is nothing to catalogue.",
    tried: ["https://repfitness.com/sitemap.xml -> sitemap_products_1.xml (searched handles for leg-press, hack, squat machine, selectorized)"],
  },
  {
    brand: BRAND,
    what: "PR-1000 power rack",
    reason: "Only a 'pr-1000-spares' handle exists in the product sitemap; the PR-1000's own specs appear only in a comparison FAQ on the PR-1100 page, which is not enough for an entry.",
    tried: ["https://repfitness.com/sitemap.xml -> sitemap_products_1.xml", "https://repfitness.com/products/pr-1100-power-rack (FAQ)"],
  },
  {
    brand: BRAND,
    what: "Ares 2.0 stack increment and the ratio of its lat pulldown / seated row cables; Athena stack as a load spec",
    reason:
      "The Ares 2.0 page publishes 260lbs stacks and a 2:1 ratio for the system but no plate increment and no separate ratio for the lat/row cables, so those parts carry no load spec. Athena is sold plate-loaded or selectorized (170lbs stack, 220lbs upgrade) with no standard named, so no load spec is recorded.",
    tried: ["https://repfitness.com/products/ares-2-0-builder", "https://repfitness.com/products/athena-builder"],
  },
  {
    brand: BRAND,
    what: "Altitude cable attachment and Altitude Smith attachment specs",
    reason: "Their own product pages were not fetched in this pass, so the Altitude rack entry lists them without load specs and leaves the cable attachment unmapped.",
    tried: ["https://repfitness.com/products/altitude-power-rack (rack page read; attachment pages not fetched)"],
  },
  {
    brand: BRAND,
    what: "Bar maximum loads",
    reason: "REP publishes 'Static Rating' figures (Colorado Bar 1,500lbs, Trap Bar 500lbs, Open Trap Bar 1350lbs) without saying whether they include the bar or are a usable maximum load, so no `max` is set on any bar; curl bars publish no capacity at all.",
    tried: ["https://repfitness.com/products/colorado-bar-20kg", "https://repfitness.com/products/trap-bar", "https://repfitness.com/products/open-trap-bar", "https://repfitness.com/products/curl-bar"],
  },
];
