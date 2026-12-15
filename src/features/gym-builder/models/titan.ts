/**
 * Titan Fitness (titan.fitness) models. Every fact below was read on 2026-12-15 in the raw
 * HTML of the cited titan.fitness product page (plain `curl -sL`, tags stripped). Spec-table
 * rows are quoted as "Label: value" (label and value sit in adjacent table cells on the page).
 * See titan-research.md for the per-page log, what was left out and why.
 */
import type { CatalogSource } from "../types";
import type { EquipmentModel, ModelPart, ModelResearchGap } from "./types";

const BRAND = "Titan Fitness";
const src = (handle: string, title: string): CatalogSource => ({
  url: `https://titan.fitness/products/${handle}`,
  title,
  publisher: BRAND,
  retrievedOn: "2026-12-15",
});
type Unmapped = EquipmentModel["unmappedFeatures"][number];

// ---------- product pages cited by more than one model ----------
const S_T3_DIP = src("t-3-series-dip-bars", "T-3 Series Dip Bars");
const S_T3_YDIP = src("t-3-series-y-dip-attachment", "T-3 Series Y-Dip Attachment");
const S_XDIP = src("t-3-or-3-series-dip-bar-attachment", "X-Dip Bar – Fits T-3 & X-3 Series");
const S_LAT_T3X3 = src("lat-tower-rack-attachment-t3-x3-series-bolt-down-power-racks", "Lat Tower Rack Attachment – Fits T-3 & X-3 Series Bolt-Down Power Racks");
const S_LANDMINE = src("rack-mounted-landmine", "Rack-Mounted Landmine – Fits T-2, T-3, X-3 Series");
const S_MULTIGRIP = src("t2-t2-x3-series-multi-grip-pull-up-bar", "Multi-Grip Pull-Up Bar – Fits T-2, T-3, X-3 Series");
const S_T3_SMITH = src("t-3-series-smith-machine-power-rack-attachment", "T-3 Series Smith Machine Power Rack Attachment");
const S_PULLEY_TOWER = src("selectorized-wall-and-rack-mounted-pulley-towers", "Selectorized Wall and Rack Mounted Pulley Towers");
const S_SQUATMAX = src("rack-mounted-squatmax-md", "Rack Mounted SquatMax-MD – Fits T-3, X-3, TITAN Series");
const S_LEG_CURL_EXT = src("t-3-or-x-3-series-rack-mounted-leg-curl-and-extension", "Rack Mounted Leg Curl and Extension – Fits T-3 & X-3 Series");
const S_LEVER_LEG_PRESS = src("lever-arm-leg-press-attachment", "Lever Arm Leg Press – Fits T-3 & X-3 Series");
const S_LEG_ROLLER = src("rack-mounted-leg-roller-fits-t-3-and-x-3-series", "Rack Mounted Leg Roller – Fits T-3 & X-3 Series");
const S_T3_PULLEY = src("t-3-series-complete-pulley-package", "T-3 Series Complete Pulley Package");
const S_STEALTH = src("stealth-leg-press", "Stealth Leg Press");
const S_X3_DIP = src("x-3-series-dip-bars", "X-3 Series Dip Bars");
const S_X3_YDIP = src("x-3-series-y-dip-attachment", "X-3 Series Y-Dip Attachment");
const S_X3_SMITH = src("x-3-series-smith-machine-power-rack-attachment", "X-3 Series Smith Machine Power Rack Attachment");

// ---------- parts sold for more than one rack (i = index of the part's page in that model's sources) ----------
const xDip = (i: number): ModelPart => ({
  typeId: "dip-station",
  name: "X-Dip Bar (clips onto the Pin and Pipe Safety Set)",
  evidence: `The X-Dip Bar Attachment will transform your T-3 or X-3 Series Power Rack into a fully adjustable dip station. Designed to clip onto your Pin and Pipe Safety Set easily. [...] Weight Capacity: 440 lb.`,
  sourceIdx: [i],
});
const latTowerT3X3 = (i: number): ModelPart[] => [
  {
    typeId: "lat-pulldown-machine",
    name: "Lat Tower Rack Attachment (lat pulldown)",
    evidence: `This space-saving Lat Tower attachment adds lat pulldown and low row training to your existing setup [...] Fits T-3 and X-3 Series Bolt-Down Power Racks. NOTE: This item is not compatible with T-3 or X-3 Series Racks purchased prior to October 2021 or X-3 Series Flat Foot Power Racks.`,
    sourceIdx: [i],
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: `this precision-built attachment features dual weight plate sleeves and a weight plate capacity of 300 LB [...] Weight sleeve fits Olympic size plates`,
  },
  {
    typeId: "seated-cable-row-machine",
    name: "Lat Tower Rack Attachment (low row)",
    evidence: `Cable system includes lat pull down and low row positions [...] Lat bar and low pull handle included [...] Fits T-3 and X-3 Series Bolt-Down Power Racks`,
    sourceIdx: [i],
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: `this precision-built attachment features dual weight plate sleeves and a weight plate capacity of 300 LB [...] Weight sleeve fits Olympic size plates`,
  },
];
const landmine = (i: number, evidence = `Compatible with T-2, T-3, and X-3 Series Power Racks. [...] Note: Not compatible with TITAN Series Racks. [...] Weight Capacity: 315 lb.`, also?: number): ModelPart => ({
  typeId: "t-bar-row",
  name: "Rack-Mounted Landmine",
  evidence,
  sourceIdx: also === undefined ? [i] : [also, i],
});
const multiGrip = (i: number): ModelPart => ({
  typeId: "pull-up-bar",
  name: "Multi-Grip Pull-Up Bar",
  evidence: `The Multi-Grip Pull Up Bar is compatible with the T-2, T-3, or X-3 Series Power Racks. The bar features eight 32mm grip options [...] NOTE: If you purchased the T-2 Series Power Rack before October 2020 or the T-3 Series Power Rack before September 2022, this Multi-Grip Pull-Up Bar will not be compatible.`,
  sourceIdx: [i],
});
const smith = (i: number, series: string, fits: string): ModelPart => ({
  typeId: "smith-machine",
  name: `${series} Series Smith Machine Power Rack Attachment`,
  evidence: `Transform your power rack into a Smith Machine. [...] ${fits} [...] This setup comes with a Smith bar, guide rods, safety stops, spotter hooks, and mounting hardware. [...] Weight Capacity: 500 lb.`,
  sourceIdx: [i],
  loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 40 },
  loadSpecEvidence: `Barbell Weight: 40 lb.`,
});
const pulleyTower = (i: number): ModelPart => ({
  typeId: "cable-single",
  name: "Selectorized Wall and Rack Mounted Pulley Tower (200 LB stack)",
  evidence: `This pulley system has a 200 LB stack [...] it can be bolted to your wall or T-3, X-3, and TITAN Series power rack (mounting hardware not included). [...] 1:2 single cable ratio; 1:1 double cable ratio; 20 adjustable trolley positions for short; 22 adjustable trolley positions for tall`,
  sourceIdx: [i],
  loadSpec: { unit: "lb", kind: "stack", min: 10, max: 200, increment: 10 },
  loadSpecEvidence: `Starting Resistance: 10 lb. Full Weight Stack: 200 lb. [...] 200 LB weight stack in 10 LB Increments`,
});
const squatMax = (i: number, evidence: string): ModelPart => ({
  typeId: "belt-squat-machine",
  name: "Rack Mounted SquatMax-MD",
  evidence,
  sourceIdx: [i],
  loadSpec: { unit: "lb", kind: "plate_loaded" },
  loadSpecEvidence: `The loading pin is tailored for Olympic-sized weights, supporting an impressive 1,300 LB capacity. [...] Belt Weight Capacity: 1,000 lb.`,
});
const legCurlExt = (i: number): Unmapped => ({
  name: "Rack Mounted Leg Curl and Extension (plate-loaded, standing curls / seated extensions)",
  evidence: `Made to target your quads and hamstrings with standing curls and seated extensions, loading up to 275 LB of Olympic plates [...] fully compatible with T-3 and X-3 Series power racks.`,
  sourceIdx: [i],
});
const leverLegPress = (i: number): Unmapped => ({
  name: "Lever Arm Leg Press (footplate for the rack's lever arms, which are sold separately)",
  evidence: `This leg press power rack attachment [...] is compatible with the T-3, and X-3 Series Power Racks. [...] Note: The Leg Press Attachment is designed to work with your rack's lever arms, which are sold separately. [...] Weight Capacity: 1,200 lb.`,
  sourceIdx: [i],
});
const legRoller = (i: number): Unmapped => ({
  name: "Rack Mounted Leg Roller",
  evidence: `This leg roller attachment expands your training options with added leg support on T-3 and X-3 Series power racks. [...] Rated for up to 400 LB`,
  sourceIdx: [i],
});
const stealthLegPress = (i: number): Unmapped => ({
  name: "Stealth Leg Press (rack-mounted leg press that also converts to arm press, kickback, dip station and sled)",
  evidence: `Compatible with T-3, X-3, and TITAN Series Racks; Mounts directly onto J-Hooks [...] NOTE: The Stealth Leg Press requires a power rack depth of at least 36". [...] Weight Capacity: 500 lb.`,
  sourceIdx: [i],
});

const barCapacityNote = (cap: string, i = 0) => ({
  text: `Titan lists a weight capacity of ${cap} for this bar; the page does not say whether that figure includes the bar itself, so no maximum is set.`,
  evidence: `Weight Capacity: ${cap}`,
  sourceIdx: [i],
});

export const MODELS: EquipmentModel[] = [
  // ======================= RACKS =======================
  {
    id: "titan-t-3-power-rack",
    brand: BRAND,
    model: "T-3 Series Power Rack",
    aliases: ["t3", "t-3", "t3 rack", "t-3 rack", "t3 power rack", "t-3 series", "t-3 bolt down power rack", "titan t3", "401280"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1100, unit: "lb", evidence: "Rackable Capacity: 1,100 lb. Whole Rack Capacity: 4,400 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" Single Pull-Up Bar (front crossmember)`,
        evidence: `This rack comes with a standard 1.25" pull-up bar for traditional pull-ups, a 2" fat pull-up bar to challenge grip strength [...] 1.25" Single Pull-Up Bar included`,
        sourceIdx: [0],
      },
      {
        typeId: "pull-up-bar",
        name: `2" Fat Pull-Up Bar (back crossmember)`,
        evidence: `Our standard back crossmember is the T-3 Series Fat Pull-Up Bar with a 2" diameter [...] 2" Fat Pull-Up Bar included`,
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "T-3 Series Dip Bars",
        evidence: `Turn your T-3 Series Power Rack into a versatile dip station with the T-3 Series Dip Bars. [...] Compatible with T-3 Series Power Racks; J-hook style mounting system; 880 LB weight capacity`,
        sourceIdx: [2],
      },
      {
        typeId: "dip-station",
        name: "T-3 Series Y-Dip Attachment",
        evidence: `Compatible with T-3 Series Power Racks [...] NOTE: Not compatible with T-3 Series Racks purchased before October 2021. (The page prints two capacities: "supports up to 500 LB" / "Weight Capacity: 500 lb." and, in Details, "550 LB weight capacity".)`,
        sourceIdx: [3],
      },
      xDip(4),
      ...latTowerT3X3(5),
      landmine(6),
      multiGrip(7),
      smith(8, "T-3", "Designed to fit the T-3 Series power rack, it can be mounted to any pair of uprights on your rack - front, back, or extension kit uprights."),
      pulleyTower(9),
      squatMax(10, `Rack mounted squat belt machine [...] Compatible with the T-3 Series Power Rack; Mounts on the side [...] fits power racks with 3" x 3" steel uprights [...] mounts to the 3" side of T-3 Series Racks.`),
    ],
    unmappedFeatures: [
      {
        name: "T-3 Series Complete Pulley Package (rack-mounted high + low pulley, loaded via a loading pin)",
        evidence: `The Complete Pulley Package is a bolt-on pulley attachment designed to create a dynamic pulley system on your Short or Tall T-3 Series Power Rack. [...] features three rack-mounted pulley attachments, 80 and 118-inch cables [...] The setup can hold a weight capacity of 440-pounds [...] Compatible with the Loading Pin, Tricep Rope Pulldown or Triangle Grip Attachment`,
        sourceIdx: [11],
      },
      legCurlExt(12),
      leverLegPress(13),
      legRoller(14),
      stealthLegPress(15),
    ],
    notes: [
      {
        text: `Sold in 82" and 91" heights, each with 24" or 36" inside depth. Footprint 54" x 32.75" (24" depth) or 54" x 44.75" (36" depth); max pull-up bar height 78" (82" rack) or 88" (91" rack).`,
        evidence: `82"/24" page: Overall Height: 82-in. Max Pull-Up Bar Height: 78-in. Overall Footprint: 54-in x 32.75-in. Inside Depth: 24-in. | 91"/36" page: Overall Height: 91-in. Max Pull-Up Bar Height: 88-in. Overall Footprint: 54-in x 44.75-in. Inside Depth: 36-in.`,
        sourceIdx: [0, 1],
      },
      {
        text: `2" x 3" 11-gauge steel uprights, 11/16" holes; Westside hole spacing through the bench and clean pull zones, 2" spacing above and below, 6" side hole spacing.`,
        evidence: `Built with rugged 2" x 3" 11-gauge steel uprights, this bolt-together rack features Westside hole spacing through the bench and clean pull zones, 2" spacing above and below, 6" side hole spacing throughout each upright [...] Hole Size: 11/16-in.`,
        sourceIdx: [0],
      },
      {
        text: "The included J-hooks are rated at a combined 1,000 LB, below the rack's 1,100 lb rackable capacity.",
        evidence: "Our standard J-Hook features a nylon plastic core [...] They are rated at a combined 1,000 LB weight capacity.",
        sourceIdx: [0],
      },
      {
        text: "Titan recommends bolting the rack down. Several attachments (Y-Dip, Lat Tower, Multi-Grip Pull-Up Bar) do not fit older T-3 racks; see each attachment's cut-off date.",
        evidence: "NOTE: We recommend bolting down your rack for added stability",
        sourceIdx: [0],
      },
    ],
    sources: [
      src("t-3-series-power-rack-82-24", `T-3 Series Power Rack 82" 24"`),
      src("t-3-series-power-rack-91-36", `T-3 Series Power Rack 91" 36"`),
      S_T3_DIP,
      S_T3_YDIP,
      S_XDIP,
      S_LAT_T3X3,
      S_LANDMINE,
      S_MULTIGRIP,
      S_T3_SMITH,
      S_PULLEY_TOWER,
      S_SQUATMAX,
      S_T3_PULLEY,
      S_LEG_CURL_EXT,
      S_LEVER_LEG_PRESS,
      S_LEG_ROLLER,
      S_STEALTH,
    ],
    confidence: "high",
    confidenceReason:
      "Titan's own product pages. All four size variants (82/91 in. x 24/36 in.) were read and print the same 1,100 lb rackable capacity and the same included pull-up bars; only height/footprint differ. Each attachment's own page states T-3 compatibility. Older racks (pre Oct 2021 / Sep 2022) do not take some attachments.",
  },
  {
    id: "titan-x-3-bolt-down-power-rack",
    brand: BRAND,
    model: "X-3 Series Bolt Down Power Rack",
    aliases: ["x3", "x-3", "x3 rack", "x-3 rack", "x3 power rack", "x-3 series", "titan x3"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1650, unit: "lb", evidence: "Rackable Capacity: 1,650 lb. Whole Rack Capacity: 6,170 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" Single Pull-Up Bar (front crossmember)`,
        evidence: `This rack comes standard with a 1.25" pull-up bar for traditional pull-ups, a 2" fat pull-up bar to challenge grip strength [...] 1.25" Single Pull-Up Bar included`,
        sourceIdx: [0],
      },
      {
        typeId: "pull-up-bar",
        name: `2" Fat Pull-Up Bar (rear crossmember)`,
        evidence: `Included 2" Fat Pull-Up Bar: Standard rear crossmember with a 2" diameter bar [...] 2" Fat Pull-Up Bar included`,
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "X-3 Series Dip Bars",
        evidence: `Turn your X-3 Series Power Rack into a versatile dip station with the X-3 Series Dip Bars. [...] Compatible with X-3 Series Power Racks; 880 LB weight capacity`,
        sourceIdx: [2],
      },
      {
        typeId: "dip-station",
        name: "X-3 Series Y-Dip Attachment",
        evidence: `Compatible with X-3 Series Power Racks; Angled for multiple grip widths; 550 LB weight capacity; Quick-change pin mounting system`,
        sourceIdx: [3],
      },
      xDip(4),
      ...latTowerT3X3(5),
      landmine(6),
      multiGrip(7),
      smith(8, "X-3", "Designed to fit the X-3 Series power rack, it can be mounted to any pair of uprights on your rack - front, back, or extension kit uprights. [...] Fits X-3 Series Bolt-Down Power Rack"),
      pulleyTower(9),
      squatMax(10, `Rack mounted squat belt machine [...] Compatible with the X-3 and TITAN Series Power Racks; Mounts in the center [...] fits power racks with 3" x 3" steel uprights`),
    ],
    unmappedFeatures: [legCurlExt(11), leverLegPress(12), legRoller(13), stealthLegPress(14)],
    notes: [
      {
        text: `Sold in 80" and 90" heights. The 80"/24"-depth rack has a 33" x 54" footprint and 76" max pull-up bar height; the 90"/36"-depth rack has a 45" x 52.5" footprint and 85.5" max pull-up bar height.`,
        evidence: `80"/24" page: Overall Height: 80-in. Max Pull-Up Bar Height: 76-in. Overall Footprint: 33-in x 54-in. | 90"/36" page: Overall Height: 90-in. Max Pull-Up Bar Height: 85.5-in. Overall Footprint: 45-in x 52.5-in.`,
        sourceIdx: [0, 1],
      },
      {
        text: `3" x 3" 11-gauge steel uprights, 11/16" holes; Westside hole spacing through the bench and clean pull zones, 2" spacing above and below, 6" side hole spacing.`,
        evidence: `rugged 3" x 3" 11-gauge steel uprights [...] Westside hole spacing through the bench and clean pull zones, 2" spacing above and below, 6" side hole spacing throughout each upright [...] Hole Size: 11/16-in.`,
        sourceIdx: [0],
      },
      {
        text: "The included J-hooks have a combined 1,000 LB capacity, below the rack's 1,650 lb rackable capacity.",
        evidence: "UHMW-lined J-hooks help protect bar knurling and rack uprights, with a combined 1,000 LB capacity.",
        sourceIdx: [0],
      },
    ],
    sources: [
      src("x-3-series-bolt-down-power-rack-80-24", "X-3 Series Bolt Down Power Rack"),
      src("x-3-series-bolt-down-power-rack-90-36", `X-3 Series Bolt Down Power Rack 90" 36"`),
      S_X3_DIP,
      S_X3_YDIP,
      S_XDIP,
      S_LAT_T3X3,
      S_LANDMINE,
      S_MULTIGRIP,
      S_X3_SMITH,
      S_PULLEY_TOWER,
      S_SQUATMAX,
      S_LEG_CURL_EXT,
      S_LEVER_LEG_PRESS,
      S_LEG_ROLLER,
      S_STEALTH,
    ],
    confidence: "high",
    confidenceReason:
      "Titan's own product pages. Two of the four size variants (80x24 and 90x36) were read; both print the same 1,650 lb rackable capacity and included pull-up bars. The 80x36 and 90x24 pages were not read. Each attachment's own page states X-3 compatibility.",
  },
  {
    id: "titan-x-3-flat-foot-power-rack",
    brand: BRAND,
    model: "X-3 Series Flat Foot Power Rack",
    aliases: ["x3 flat foot", "x-3 flat foot", "x3 flat foot rack", "titan flat foot rack"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1650, unit: "lb", evidence: "Rackable Capacity: 1,650 lb. Whole Rack Capacity: 6,170 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" Skinny Pull-Up Bar`,
        evidence: `This power rack also comes with a 1.25" skinny pull-up bar for higher reps, a 2" fat pull-up bar to work your grip strength [...] 1.25" Skinny Pull-Up Bar included`,
        sourceIdx: [0],
      },
      { typeId: "pull-up-bar", name: `2" Fat Pull-Up Bar`, evidence: `2" Fat Pull-Up Bar included`, sourceIdx: [0] },
    ],
    attachments: [
      landmine(1, `Compatible with T-2, T-3, and X-3 Series Power Racks. When mounted to an X-3 Series Flat Foot Power Rack, the landmine can be installed as low as the 6th hole from the bottom of the front upright.`),
    ],
    unmappedFeatures: [],
    notes: [
      {
        text: `82" tall, 50" x 48" footprint, 42" inside width, 30" inside depth, 77" max pull-up bar height. Designed to be used without bolting to the floor.`,
        evidence: `This rack is built for lifters who want the strength and versatility of the X-3 Series without having to bolt the rack to the floor. [...] Overall Height: 82-in. Max Pull-Up Bar Height: 77-in. Overall Footprint: 50-in x 48-in. Inside Width: 42-in. Inside Depth: 30-in.`,
        sourceIdx: [0],
      },
      {
        text: "The T-3/X-3 Lat Tower Rack Attachment and the X-3 Smith Machine attachment do NOT fit the Flat Foot rack.",
        evidence: `Lat Tower page: "Does NOT fit Flat Foot Power Racks". Smith page: "NOTE: The Smith Machine Rack Attachment is not compatible with the X-3 Series Flat Foot Power Rack"`,
        sourceIdx: [2, 3],
      },
    ],
    sources: [src("x3-series-flat-foot-power-rack", "X-3 Series Flat Foot Power Rack"), S_LANDMINE, S_LAT_T3X3, S_X3_SMITH],
    confidence: "high",
    confidenceReason:
      "Titan's own product page states the specs for exactly this rack. Only attachments whose pages name the Flat Foot rack are listed; other X-3 attachments may fit but their pages do not say so for this model.",
  },
  {
    id: "titan-titan-series-power-rack",
    brand: BRAND,
    model: "TITAN Series Power Rack",
    aliases: ["titan series", "titan series rack", "titan series power rack", "titan series bolt down power rack", "titan rack"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 2000, unit: "lb", evidence: "Rackable Capacity: 2,000 lb. Whole Rack Capacity: 10,000 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" Single Pull-Up Bar`,
        evidence: `The rack includes oversized 1" hardware, a 1.25" pull-up bar, band pegs, and your choice of a 2" fat pull-up bar or crossmember nameplate [...] 1.25" Pull-Up Bar (Included)`,
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "pull-up-bar",
        name: `2" Fat Pull-Up Bar (optional back crossmember, chosen instead of the nameplate)`,
        evidence: `2" Fat Pull-Up Bar (Optional) [...] Optional Back Crossmember: 2-inch Fat Pull-Up Bar or Crossmember Nameplate`,
        sourceIdx: [0],
      },
      {
        typeId: "dip-station",
        name: "TITAN Series Y-Dip Attachment",
        evidence: `Compatible with TITAN Series Power Racks; Angled for multiple grip widths; 550 LB weight capacity`,
        sourceIdx: [2],
      },
      {
        typeId: "lat-pulldown-machine",
        name: "TITAN Series Lat Tower Power Rack Attachment (lat pulldown)",
        evidence: `the bolt-together design fits securely into your TITAN Series Power Rack [...] Compatible with the TITAN Series Bolt-Down Power Racks; Available in 90" and 100" Models; Lat pulldown handle included. Note: the pulley system requires one of these crossmembers [Crossmember Nameplate or Crossmember Stabilizer Bar] to install on the TITAN Series Power Rack.`,
        sourceIdx: [3],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: `dual weight sleeves let you stack plates and push up to 400 LB [...] Dual, Olympic weight sleeves [...] Weight Capacity: 400 lb.`,
      },
      {
        typeId: "seated-cable-row-machine",
        name: "TITAN Series Lat Tower Power Rack Attachment (low row)",
        evidence: `plus a built-in low row station [...] Low pull triangle handle included; Diamond-tread footplates; Compatible with the TITAN Series Bolt-Down Power Racks`,
        sourceIdx: [3],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: `dual weight sleeves let you stack plates and push up to 400 LB [...] Dual, Olympic weight sleeves [...] Weight Capacity: 400 lb.`,
      },
      {
        typeId: "t-bar-row",
        name: "TITAN Series Rack-Mounted Landmine",
        evidence: `This attachment is compatible with TITAN Series power racks. Mounted to the base of the rack, it stays locked in with a hitch pin [...] Weight Capacity: 1,000 lb.`,
        sourceIdx: [4],
      },
      smith(5, "TITAN", "Designed to fit the TITAN Series power racks, it can be mounted to any pair of uprights on your rack - front, back, or extension kit uprights. [...] Fits TITAN Series Power Rack"),
      pulleyTower(6),
      squatMax(7, `Rack mounted squat belt machine [...] Compatible with the X-3 and TITAN Series Power Racks; Mounts in the center [...] fits power racks with 3" x 3" steel uprights`),
    ],
    unmappedFeatures: [
      {
        name: "TITAN Series Rack Mounted Leg Curl and Extension (plate-loaded, standing curls / seated extensions)",
        evidence: `This rack mounted leg curl and extensions attachment targets your hamstrings and quads during standing leg curls and seated extensions [...] Compatible with TITAN Series Racks & other Metric racks; Holds up to 275 LB of weight plates`,
        sourceIdx: [8],
      },
      stealthLegPress(9),
    ],
    notes: [
      {
        text: `Sold in 90" and 100" heights and 36" or 42" depths. The 90"/36" rack has a 47" x 55.125" footprint and 84" max pull-up bar height; the 100"/42" rack has a 53" x 55.125" footprint and 94" max pull-up bar height.`,
        evidence: `90"/36" page: Overall Height: 90-in. Max Pull Up Bar Height: 84-in. Overall Footprint: 47-in x 55.125-in. | 100"/42" page: Overall Height: 100-in. Max Pull Up Bar Height: 94-in. Overall Footprint: 53-in x 55.125-in.`,
        sourceIdx: [0, 1],
      },
      {
        text: `3" x 3" 11-gauge uprights with numbered 26mm holes spaced 2" apart throughout, keyhole side spacing, 1" hardware. Four band pegs are included.`,
        evidence: `3" x 3" 11-gauge square steel uprights with laser-cut keyholes spaced 2" apart [...] Hole Size: 26mm [...] 2" hole spacing throughout the entire rack; (4) Band Pegs`,
        sourceIdx: [0],
      },
      {
        text: "The Smith Machine attachment and the TITAN Series Lifting Platform cannot be used at the same time.",
        evidence: "Please Note: The Smith Attachment and Lifting Platform cannot be used simultaneously due to bracket placement.",
        sourceIdx: [5],
      },
    ],
    sources: [
      src("titan-series-power-rack-90-36", "TITAN Series Power Rack"),
      src("titan-series-power-rack-100-42", `TITAN Series Power Rack 100" 42"`),
      src("titan-series-y-dip-attachment", "TITAN Series Y-Dip Attachment"),
      src("titan-series-lat-tower-power-rack-attachment", "TITAN Series Lat Tower Power Rack Attachment"),
      src("titan-series-rack-mounted-landmine", "TITAN Series Rack-Mounted Landmine"),
      src("titan-series-smith-machine-power-rack-attachment", "TITAN Series Smith Machine Power Rack Attachment"),
      S_PULLEY_TOWER,
      S_SQUATMAX,
      src("titan-series-rack-mounted-leg-curl-extension", "TITAN Series Rack Mounted Leg Curl and Extension"),
      S_STEALTH,
    ],
    confidence: "high",
    confidenceReason:
      "Titan's own product pages. Two of the four size variants (90x36 and 100x42) were read; both print the same 2,000 lb rackable capacity. The 90x42 and 100x36 pages were not read. J-hook type and back crossmember are purchase options, so only the 1.25 in. pull-up bar is listed as built in.",
  },
  {
    id: "titan-t-2-power-rack",
    brand: BRAND,
    model: "T-2 Series Power Rack",
    aliases: ["t2", "t-2", "t2 rack", "t-2 rack", "t2 power rack", "t-2 series", "titan t2"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 850, unit: "lb", evidence: "Rackable Capacity: 850 lb. Whole Rack Capacity: 2,200 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" Single pull-up bar`,
        evidence: `The rack includes pin/pipe safeties, reinforced J-Hooks, and a pull-up bar for added security. [...] 1.25" Single pull-up bar`,
        sourceIdx: [0],
      },
    ],
    attachments: [
      {
        typeId: "dip-station",
        name: "T-2 Series Dip Bars",
        evidence: `Turn your T-2 Series Power Rack into a versatile dip station with the T-2 Series Dip Bars. [...] Compatible with T-2 Series Power Racks; 880 LB weight capacity`,
        sourceIdx: [1],
      },
      {
        typeId: "lat-pulldown-machine",
        name: "T-2 Series Lat Tower Power Rack Attachment (lat pulldown)",
        evidence: `This space-saving attachment adds lat pulldown and low row training to your existing setup [...] Compatible with the T-2 Series Power Racks; Available in 71" and 83" Models. NOTE: The T-2 Series Lat Tower Attachment is only compatible with T-2 Series Power Racks purchased after September 2020.`,
        sourceIdx: [2],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: `this precision-built attachment features dual weight plate sleeves and a weight plate capacity of 300 LB [...] Dual, Olympic weight sleeves`,
      },
      {
        typeId: "seated-cable-row-machine",
        name: "T-2 Series Lat Tower Power Rack Attachment (low row)",
        evidence: `Includes lat pulldown handle and low row handle [...] Two smooth footplates for secure footing during low rows [...] Compatible with the T-2 Series Power Racks`,
        sourceIdx: [2],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: `this precision-built attachment features dual weight plate sleeves and a weight plate capacity of 300 LB [...] Dual, Olympic weight sleeves`,
      },
      landmine(3, `Compatible with T-2, T-3, and X-3 Series [...] 1.93" adapter tube for the T-2 Series mount [...] Weight Capacity: 315 lb.`),
      multiGrip(4),
    ],
    unmappedFeatures: [],
    notes: [
      {
        text: `The page read is the 71" rack: 57" x 50" overall footprint, 42" x 26" inside footprint, 69" max pull-up bar height. Pin and pipe safeties and two weight plate horns are included.`,
        evidence: `Overall Height: 71-in. Max Pull Up Bar Height: 69-in. Overall Footprint: 57-in x 50-in. Inside Footprint: 42-in. x 26-in. [...] (2) Pin and pipe safeties; (2) Weight plate horns`,
        sourceIdx: [0],
      },
      {
        text: `2" x 2" 14-gauge steel uprights with holes spaced 2" on center.`,
        evidence: `Built from 2" x 2" 14-gauge steel, it's strong enough for serious lifting and has 2" hole spacing [...] Hole Spacing: 2-in on the center`,
        sourceIdx: [0],
      },
    ],
    sources: [
      src("t2-series-power-rack", "T-2 Series Power Rack"),
      src("t-2-series-dip-bars", "T-2 Series Dip Bars"),
      src("t2-series-lat-tower-power-rack-attachment", "T-2 Series Lat Tower Power Rack Attachment"),
      S_LANDMINE,
      S_MULTIGRIP,
    ],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page, but the specs read are those shown for the default (71 in.) rack; the lat tower page mentions 71 in. and 83 in. models, and the taller rack's specs were not read. Attachment pages state T-2 compatibility, with cut-off dates for older racks.",
  },
  {
    id: "titan-t-3-folding-power-rack",
    brand: BRAND,
    model: "T-3 Series Folding Power Rack",
    aliases: ["t3 folding rack", "t-3 folding rack", "t3 wall mount rack", "titan folding rack"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1100, unit: "lb", evidence: "Weight Capacity: 1,100 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" single pull-up bar`,
        evidence: `Finished with reinforced J-hooks, a 1.25" single pull-up bar, and a bolt-together design [...] 1.25" single pull-up bar included`,
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: `Wall-mounted; folds to 5" from the wall. Sold in 82" or 91" heights with 21.5" or 41.5" depth. The variant read is 82.375" tall, 22.5" from the wall, 46" wide (42" inside), 80" max pull-up bar height.`,
        evidence: `Available in 82" or 91" heights with 21.5" or 41.5" depth options [...] Overall Height: 82.375-in. Max Pull-Up Bar Height: 80-in. Depth From The Wall: 22.5-in. Fold From Wall: 5-in. Overall Width: 46-in. Inside Width: 42-in.`,
        sourceIdx: [0],
      },
      {
        text: `2" x 3" 11-gauge steel with Westside hole spacing through the bench and clean pull zone, 2" spacing above and below, 6" side hole spacing; the page says it takes T-3 Series attachments without naming which.`,
        evidence: `Westside hole spacing runs through the bench and clean pull zone, with 2" spacing above and below and 6" side hole spacing throughout for versatile compatibility with T-3 Series attachments.`,
        sourceIdx: [0],
      },
      { text: "Wall mounting hardware is not included.", evidence: "Wall Mounting Hardware NOT included", sourceIdx: [0] },
    ],
    sources: [src("t3-series-folding-power-rack", "T-3 Series Folding Power Rack")],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page, but it is sold in four height/depth options and only the default variant's spec table was read. No attachments are listed because the page only says 'T-3 Series attachment compatible' without naming any.",
  },
  {
    id: "titan-t-3-tall-squat-stand",
    brand: BRAND,
    model: "T-3 Series Tall Squat Stand",
    aliases: ["t3 squat stand", "t-3 squat stand", "t3 tall squat stand", "titan squat stand"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `1.25" adjustable pull-up bar`,
        evidence: `The standard 1.25" pull-up bar provides full range of motion for pull-ups [...] 1.25" adjustable pull-up bar`,
        sourceIdx: [0],
      },
    ],
    attachments: [
      landmine(1, `Squat stand page: "Customize your squat stand with the T-3 Series Spotter Arms, T-3 Series Battle Rope Anchor, T-3 Series Barbell Holders, or the Rack-Mounted Landmine." Landmine page: "Compatible with T-2, T-3, and X-3 Series"`, 0),
    ],
    unmappedFeatures: [],
    notes: [
      {
        text: `91" uprights, 92.5" overall height, 47" x 48" base, 41" x 42" walk-in area; pull-up bar up to 89" high.`,
        evidence: `Upright Height: 91-in. Overall Height: 92.5-in. Walk-In Dimensions: 41-in x 42-in. Base Dimensions: 47-in x 48-in. Pull-Up Bar Max Height: 89-in.`,
        sourceIdx: [0],
      },
      {
        text: `2" x 3" 11-gauge steel uprights with Westside hole spacing through the bench and clean pull zones and 6" side hole spacing. A T-3 Series Short Squat Stand is sold separately (not catalogued here).`,
        evidence: `2" x 3" 11-Gauge Steel uprights; 6" side hole spacing; Westside hole spacing [...] LOOKING FOR A SHORTER SQUAT STAND? Check out the T-3 Series Short Squat Stand.`,
        sourceIdx: [0],
      },
    ],
    sources: [src("t-3-series-tall-squat-stand", "T-3 Series Tall Squat Stand"), S_LANDMINE],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this stand; the landmine is named on the stand's own page.",
  },
  {
    id: "titan-titan-series-squat-stand",
    brand: BRAND,
    model: "TITAN Series Squat Stand",
    aliases: ["titan series squat stand", "titan series squat rack", "titan squat rack"],
    market: "home",
    typeId: "squat-rack",
    ratedCapacity: { value: 1500, unit: "lb", evidence: "Rackable Capacity: 1,500 lb. Whole Rack Capacity: 2,500 lb." },
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: `Bolt-on 1.25" pull-up bar`,
        evidence: `Plus, the bolt-on pull-up bar lets you go beyond just barbell work [...] Pull-Up Bar Diameter: 1.25-in. [...] Skinny pull-up bar`,
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: `90.5" tall, 49" wide, 61.25" deep, 42" inside width. Flat-foot base with rubber feet; can be bolted down.`,
        evidence: `Overall Height: 90.5-in. Overall Width: 49-in. Overall Depth: 61.25-in. Inside Width: 42-in. [...] this heavy-duty squat rack has a solid flat-foot base and comes with two sandwich j-hooks, rubber feet, and can be bolted down for extra stability.`,
        sourceIdx: [0],
      },
      {
        text: `3" x 3" 11-gauge uprights with numbered 26mm holes and keyhole side spacing.`,
        evidence: `TITAN Series 3" x 3" uprights; 11-gauge powder-coated steel; Keyhole side spacing; Laser-cut, numbered 26mm holes`,
        sourceIdx: [0],
      },
    ],
    sources: [src("titan-series-squat-stand", "TITAN Series Squat Stand")],
    confidence: "high",
    confidenceReason:
      "Titan's own product page states the specs for exactly this stand. No attachments listed: the page names none, and TITAN Series attachment pages speak of 'TITAN Series Power Racks' without naming the squat stand.",
  },

  // ======================= BENCHES =======================
  {
    id: "titan-titan-series-single-post-flat-bench",
    brand: BRAND,
    model: "TITAN Series Single Post Flat Bench",
    aliases: ["titan series flat bench", "titan single post flat bench", "titan flat bench"],
    market: "home",
    typeId: "flat-bench",
    ratedCapacity: { value: 1200, unit: "lb", evidence: "Weight Capacity: 1,200 lb. [...] Single post design holds up to 1,200 LB" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: `17" high; pad 50" long, 14" wide, 4" thick; 26" overall width.`,
        evidence: `Overall Height: 17-in. Overall Length: 50-in. Overall Width: 26-in. Pad Length: 50-in. Pad Width: 14-in. Pad Thickness: 4-in.`,
        sourceIdx: [0],
      },
      { text: "Front knurled handle and rear wheels; stores upright.", evidence: "Front knurled handle; Rear wheels; Rubber feet; Store upright", sourceIdx: [0] },
    ],
    sources: [src("titan-series-single-post-flat-bench", "TITAN Series Single Post Flat Bench")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this bench.",
  },
  {
    id: "titan-elite-series-single-post-flat-bench",
    brand: BRAND,
    model: "Elite Series Single Post Flat Bench",
    aliases: ["elite series flat bench", "titan elite flat bench", "elite flat bench"],
    market: "home",
    typeId: "flat-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Weight Capacity: 1,000 lb. [...] Single post design holds up to 1,000 LB" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: `17" high; pad 48" long, 12" wide, 2.5" thick; 26.375" overall width.`,
        evidence: `Overall Height: 17-in. Overall Length: 48-in. Overall Width: 26.375-in. Pad Length: 48-in. Pad Width: 12-in. Pad Thickness: 2.5-in.`,
        sourceIdx: [0],
      },
      { text: "Front knurled handle and rear wheels; stores upright.", evidence: "Front knurled handle; Rear wheels; Rubber feet; Store upright", sourceIdx: [0] },
    ],
    sources: [src("elite-series-single-post-flat-bench", "Elite Series Single Post Flat Bench")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this bench.",
  },
  {
    id: "titan-titan-series-adjustable-bench",
    brand: BRAND,
    model: "TITAN Series Adjustable Bench",
    aliases: ["titan series adjustable bench", "titan adjustable bench", "titan series incline bench"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Flat Weight Capacity: 1,000 lb. Angled Weight Capacity: 600 lb." },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "The 1,000 lb rating applies flat; inclined, the bench is rated to 600 lb.",
        evidence: "1,000 LB flat / 600 LB incline capacity",
        sourceIdx: [0],
      },
      {
        text: "Nine back pad positions (0, 15, 30, 38, 45, 55, 60, 70, 85 degrees) and three seat positions (0, 15, 30 degrees). Flat, incline and upright; no decline is listed.",
        evidence: "Featuring nine back pad positions (0, 15, 30, 38, 45, 55, 60, 70, and 85 degrees) and three seat pad positions from (0, 15, and 30 degrees) [...] Flat, incline, and upright positions",
        sourceIdx: [0],
      },
      {
        text: `17" bench height; back pad 40" x 12", seat pad 12" x 12", both 2.5" thick. The back pad extends to avoid a pad gap when flat. Stores upright.`,
        evidence: `Bench Height: 17-in. [...] Back Pad Length: 40-in. Back Pad Width: 12-in. Back Pad Thickness: 2.5-in. Seat Pad Length: 12-in. Seat Pad Width: 12-in. [...] Back pad extends to avoid pad gap during flat benching; Stores upright`,
        sourceIdx: [0],
      },
    ],
    sources: [src("titan-series-adjustable-bench", "TITAN Series Adjustable Bench")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this bench. Note the capacity differs flat (1,000 lb) vs inclined (600 lb).",
  },
  {
    id: "titan-elite-series-adjustable-fid-bench",
    brand: BRAND,
    model: "Elite Series Adjustable FID Bench",
    aliases: ["elite series fid bench", "elite fid bench", "titan fid bench", "single post adjustable fid bench"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 1000, unit: "lb", evidence: "Flat Weight Capacity: 1,000 lb. Angled Weight Capacity: 500 lb." },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "The 1,000 lb rating applies flat; inclined, the bench is rated to 500 lb.",
        evidence: "1,000 LB flat weight capacity; 500 LB incline weight capacity",
        sourceIdx: [0],
      },
      {
        text: "Flat, incline and decline. Six back pad positions (0, 15, 30, 45, 60, 85 degrees) and four seat positions (0, 5, 10, 15 degrees); foam foot anchors.",
        evidence: "Flat, incline, and decline bench positions; Six back pad positions (0, 15, 30, 45, 60, 85 degrees); Four seat pad positions (0, 5, 10, 15 degrees) [...] Foam foot anchors",
        sourceIdx: [0],
      },
      {
        text: `18.25" bench height; back pad 36" x 11", seat pad 15" x 15", both 2.25" thick. Stores upright.`,
        evidence: `Bench Height: 18.25-in. [...] Back Pad Length: 36-in. Back Pad Width: 11-in. Back Pad Thickness: 2.25-in. Seat Pad Length: 15-in. Seat Pad Width: 15-in. [...] Stores upright`,
        sourceIdx: [0],
      },
    ],
    sources: [src("single-post-adjustable-fid-bench", "Elite Series Adjustable FID Bench")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this bench. Note the capacity differs flat (1,000 lb) vs inclined (500 lb).",
  },
  {
    id: "titan-performance-series-adjustable-bench",
    brand: BRAND,
    model: "Performance Series Adjustable Bench",
    aliases: ["performance series bench", "titan performance bench", "performance adjustable bench"],
    market: "home",
    typeId: "adjustable-bench",
    ratedCapacity: { value: 650, unit: "lb", evidence: "Weight Capacity: 650 lb. [...] 650 LB weight capacity at any angle" },
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Flat, incline and upright. Seven back pad positions (0, 15, 30, 45, 60, 75, 85 degrees) and three seat positions (0, 10, 20 degrees).",
        evidence: "Flat, incline, and upright bench positions; Seven back pad positions (0, 15, 30, 45, 60, 75, 85-degrees); Three seat pad positions (0, 10, 20-degrees)",
        sourceIdx: [0],
      },
      {
        text: `17.25" bench height; back pad 34" x 12.25", seat pad 14" x 12.25", both 2.5" thick. Stores upright.`,
        evidence: `Bench Height: 17.25-in. [...] Back Pad Length: 34-in. Back Pad Width: 12.25-in. Back Pad Thickness: 2.5-in. Seat Pad Length: 14-in. Seat Pad Width: 12.25-in. [...] Stores upright`,
        sourceIdx: [0],
      },
    ],
    sources: [src("performance-series-adjustable-bench", "Performance Series Adjustable Bench")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this bench.",
  },

  // ======================= BARS =======================
  {
    id: "titan-elite-series-olympic-barbell",
    brand: BRAND,
    model: "Elite Series Olympic Barbell",
    aliases: ["elite series barbell", "titan elite bar", "elite olympic bar", "titan olympic bar"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 45 },
    loadSpecEvidence: "Product Weight: 20 KG (45 lb.)",
    loadSpecNote: "Titan gives the bar weight as 20 KG (45 lb.). Weight capacity is listed as 1,500 lb. without saying whether it includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("1,500 lb."),
      {
        text: `28mm shaft, no center knurl, dual knurl marks, medium volcano knurling, eight needle bearings; 86.6" long with 16.25" loadable sleeves.`,
        evidence: `Shaft Diameter: 28mm [...] Overall Length: 86.6-in. Loadable Sleeve Length: 16.25-in. [...] Knurling: Medium Volcano Texture. Center Knurl: No. Knurl Marks: Dual Multipurpose [...] Eight needle bearings`,
        sourceIdx: [0],
      },
    ],
    sources: [src("elite-series-olympic-barbell", "Elite Series Olympic Barbell")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-performance-series-olympic-barbell",
    brand: BRAND,
    model: "Performance Series Olympic Barbell",
    aliases: ["performance series barbell", "titan performance bar", "performance olympic bar"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 45 },
    loadSpecEvidence: "Product Weight: 20 KG (45 lb.)",
    loadSpecNote: "Titan gives the bar weight as 20 KG (45 lb.). Weight capacity is listed as 700 lb. without saying whether it includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("700 lb."),
      {
        text: `28mm shaft, no center knurl, dual knurl marks, medium volcanic knurling, bronze bushings; 86.6" long with 16.25" loadable sleeves.`,
        evidence: `Shaft Diameter: 28mm [...] Overall Length: 86.6-in. Loadable Sleeve Length: 16.25-in. [...] Knurling: Medium Volcanic. Center Knurl: No. Knurl Marks: Dual Multipurpose [...] Bushing/Bearings: Bronze Bushing`,
        sourceIdx: [0],
      },
    ],
    sources: [src("performance-series-olympic-barbell", "Performance Series Olympic Barbell")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-titan-series-power-bar",
    brand: BRAND,
    model: "TITAN Series Power Bar",
    aliases: ["titan series power barbell", "titan power bar", "titan series barbell"],
    market: "home",
    typeId: "barbell",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 45 },
    loadSpecEvidence: "Product Weight: 20 KG (45 lb.)",
    loadSpecNote: "Titan gives the bar weight as 20 KG (45 lb.). Weight capacity is listed as 2,000 lb. without saying whether it includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("2,000 lb."),
      {
        text: `28.5mm shaft with aggressive knurling, a 5" center knurl and single powerlifting knurl marks; bronze bushings; 86.75" long with 15.25" loadable sleeves.`,
        evidence: `Shaft Diameter: 28.5 mm [...] Overall Length: 86.75-in. Loadable Sleeve Length: 15.25-in. [...] Knurling: Aggressive Texture. Center Knurl: 5-in. Center Knurl. Knurl Marks: Single Powerlifting [...] Bushing/Bearings: Bronze Bushings`,
        sourceIdx: [0],
      },
    ],
    sources: [src("titan-series-power-bar", "TITAN Series Power Bar")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-performance-series-olympic-ez-curl-barbell",
    brand: BRAND,
    model: "Performance Series Olympic EZ Curl Barbell",
    aliases: ["titan ez curl bar", "performance ez curl bar", "olympic ez curl barbell", "titan ez bar"],
    market: "home",
    typeId: "ez-curl-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 20 },
    loadSpecEvidence: "Product Weight: 20 lb.",
    loadSpecNote: "Weight capacity is listed as 200 lb. without saying whether it includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("200 lb."),
      {
        text: `47.125" long with 6.5" loadable sleeves that take Olympic plates; 28mm shaft, medium knurling, bronze bushings. Too short to rack (Titan sells a separate rackable EZ curl bar).`,
        evidence: `Shaft Diameter: 28mm. Sleeve Diameter: 50mm. Overall Length: 47.125-in. Loadable Sleeve Length: 6.5-in. [...] Fits Olympic weight plates; Medium volcano knurling; Bronze bushings`,
        sourceIdx: [0],
      },
    ],
    sources: [src("olympic-ez-curl-barbell", "Performance Series Olympic EZ Curl Barbell")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-elite-series-rackable-ez-curl-bar",
    brand: BRAND,
    model: "Elite Series Rackable EZ Curl Bar",
    aliases: ["rackable ez curl bar", "titan rackable ez bar", "elite ez curl bar"],
    market: "home",
    typeId: "ez-curl-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 30 },
    loadSpecEvidence: "Product Weight: 30 lb.",
    loadSpecNote: "Weight capacity is listed as 400 lb. ('400 LB load capacity') without saying whether it includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("400 lb."),
      {
        text: `71.25" long, 52" between sleeves, 8.75" loadable sleeves; 28mm grip with center knurl; racks on most standard power racks and squat stands.`,
        evidence: `Grip Diameter: 28mm [...] Overall Length: 71.25-in. Loadable Sleeve Length: 8.75-in. Sleeve to Sleeve Length: 52-in. [...] Center Knurl: Yes [...] Rackable on most standard power racks and squat stands`,
        sourceIdx: [0],
      },
    ],
    sources: [src("ez-curl-bar-rackable", "Elite Series Rackable EZ Curl Bar")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-olympic-hex-weight-bar",
    brand: BRAND,
    model: "Olympic Hex Weight Bar",
    aliases: ["titan hex bar", "titan trap bar", "olympic hex bar", "ol hex trap bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 44 },
    loadSpecEvidence: "Product Weight: 44 lb.",
    loadSpecNote: "Rated for up to 500 lb. without saying whether that includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("500 lb."),
      {
        text: `Two sets of 25mm knurled neutral handles (standard and raised; flip the bar to switch); raised handles stand 6" from the floor. 56" long with 9.75" loadable sleeves.`,
        evidence: `sits 6” off the ground, and has two sets of 25mm medium knurled neutral handles [...] Flip the bar to switch between handle sets [...] Overall Length: 56-in. Loadable Sleeve Length: 9.75-in. Handle Spread: 24.5-in.`,
        sourceIdx: [0],
      },
    ],
    sources: [src("olympic-hex-weight-bar", "Olympic Hex Weight Bar")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },
  {
    id: "titan-rackable-hex-trap-bar",
    brand: BRAND,
    model: "Rackable Hex Trap Bar",
    aliases: ["titan rackable hex bar", "titan rackable trap bar", "rackable trap bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 60 },
    loadSpecEvidence: "Product Weight: 60 lb.",
    loadSpecNote: "Rated for up to 800 lb. without saying whether that includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("800 lb."),
      {
        text: `85" long so it fits in most power racks on J-hooks; 16" loadable sleeves; standard and raised neutral handles (flip to switch), raised handles put the bar 8" off the floor.`,
        evidence: `Overall Length: 85-in. [...] Loadable Sleeve Length: 16-in. [...] Rackable frame fits most standard power racks using J-hooks; Dual-handle design with standard and raised neutral grips; Raised handles position the bar 8" off the floor`,
        sourceIdx: [0],
      },
      {
        text: "The page prints two handle diameters: 28mm in the description and 32mm in the spec table.",
        evidence: `"standard and raised 28mm neutral handles" vs "Handle Diameter: 32mm"`,
        sourceIdx: [0],
      },
    ],
    sources: [src("rackable-hex-trap-bar", "Rackable Hex Trap Bar")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar (handle diameter is inconsistent on the page and is flagged in a note).",
  },
  {
    id: "titan-open-trap-bar",
    brand: BRAND,
    model: "Open Trap Bar",
    aliases: ["titan open trap bar", "titan open hex bar", "open hex bar"],
    market: "home",
    typeId: "trap-bar",
    loadSpec: { unit: "lb", kind: "plate_loaded", baseWeight: 65 },
    loadSpecEvidence: "Product Weight: 65 lb.",
    loadSpecNote: "Rated 1,500 LB capacity without saying whether that includes the bar, so no maximum is set.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      barCapacityNote("1,500 lb."),
      {
        text: `Open-ended frame with a built-in bar jack; rackable on most standard power racks. 88.5" long with 16" loadable sleeves; 23" between grips.`,
        evidence: `Overall Width: 88.5-in. [...] Distance Between Grips: 23-in. [...] Loadable Sleeve Length: 16-in. [...] Open-ended frame; Rackable on most standard power racks; Built-in bar jack`,
        sourceIdx: [0],
      },
      {
        text: "Two fixed handle pairs: 32mm (higher) and 38mm (lower), medium diamond knurl.",
        evidence: "The dual handles feature two offset grip diameters of 32mm (skinny) and 38mm (fat) with a medium diamond knurled grip. The handles are fixed to the hex frame with the skinny handles higher than the fat grips.",
        sourceIdx: [0],
      },
    ],
    sources: [src("open-trap-bar", "Open Trap Bar")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the weight and dimensions for exactly this bar.",
  },

  // ======================= CABLE MACHINES =======================
  {
    id: "titan-functional-trainer",
    brand: BRAND,
    model: "Functional Trainer",
    aliases: ["titan functional trainer", "titan dual stack functional trainer", "titan cable machine", "functional trainer cable machine"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "stack", min: 20, max: 200, increment: 10 },
    loadSpecEvidence: "Starting Resistance: 20 lb. Full Weight Stack: 200 lb. Total Dual Weight Stack: 400 lb. [...] Dual 200 LB fully enclosed weight stacks in 10 LB increments",
    loadSpecNote: "Per side: two separate 200 lb stacks (400 lb total). Titan states a 2:1 pulley ratio.",
    builtIn: [
      {
        typeId: "pull-up-bar",
        name: "Multi-grip pull-up handles",
        evidence: "plus integrated pull-up handles for even more variety [...] Multi-grip pull-up handles",
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "2:1 pulley ratio, as stated by Titan.", evidence: "Pulley Ratio: 2:1 [...] 2:1 split weight cabling for increased cable travel", sourceIdx: [0] },
      { text: "20 vertical pulley height positions per side, numbered.", evidence: "Adjust the pulleys across 20 vertical height positions [...] while numbered positions make for quick transitions.", sourceIdx: [0] },
      { text: `82" tall with a 64" W x 44" D base.`, evidence: `this functional trainer stands 82" tall with a base footprint of 64" W x 44" D.`, sourceIdx: [0] },
      {
        text: "Ships with tricep rope, ankle strap, D-handle grips and straps, long bar, short bar and triangle D-row.",
        evidence: "Includes tricep rope, ankle strap, d-handle grips, d-handle straps, long bar, short bar, and triangle d-row",
        sourceIdx: [0],
      },
    ],
    sources: [src("functional-trainer", "Functional Trainer")],
    confidence: "high",
    confidenceReason: "Titan's own product page states stack weight, increment, starting resistance and pulley ratio for exactly this machine.",
  },
  {
    id: "titan-nemesis-300-lb-functional-trainer",
    brand: BRAND,
    model: "Nemesis 300 LB Single Stack Functional Trainer",
    aliases: ["nemesis", "titan nemesis", "nemesis functional trainer", "titan single stack functional trainer"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "stack", min: 10, max: 300, increment: 10 },
    loadSpecEvidence: "Starting Resistance: 10 lb. Full Weight Stack: 300 lb. [...] 300 LB fully enclosed weight stack in 10 LB increments",
    loadSpecNote: "One 300 lb stack shared by both arms. Titan states a 4:1 ratio when the cables are used separately and 2:1 when connected.",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "4:1 pulley ratio when the cables are used separately; 2:1 when both cables are connected (as stated by Titan).",
        evidence: "4:1 ratio when cables used separately; 2:1 ratio when cables connected",
        sourceIdx: [0],
      },
      {
        text: `Two independent pivoting arms (30 to 165 degrees, eight locking positions) on separate trolleys; 18 cable height positions in 3" increments.`,
        evidence: `Each arm pivots from 30 to 165 degrees with eight rock-solid locking positions [...] Each column has 18 adjustable cable positions in 3" increments and 54" of vertical trolley travel`,
        sourceIdx: [0],
      },
      {
        text: `83.75" tall, 58.5" wide (65" with arms open), 51" deep.`,
        evidence: `Overall Height: 83.75-in. Overall Width: 58.5-in. Overall Width Arm Open: 65-in. Overall Depth: 51-in.`,
        sourceIdx: [0],
      },
    ],
    sources: [src("nemesis-300-lb-functional-trainer", "Nemesis 300 LB Single Stack Functional Trainer")],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page states the stack and ratios for exactly this machine, but mapping is a judgement: it is a single-stack trainer with two independent adjustable arms, catalogued as the dual adjustable cable type.",
  },
  {
    id: "titan-plate-loaded-functional-trainer",
    brand: BRAND,
    model: "Plate-Loaded Functional Trainer",
    aliases: ["titan plate loaded functional trainer", "plate loaded functional trainer", "titan plate loaded cable machine"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: "features dual Olympic weight sleeves that hold up to 660 LB [...] Weight Plate Capacity: 660 lb. Individual Handle Capacity: 220 lb.",
    loadSpecNote: "No starting resistance is published. Plate capacity 660 lb; individual handle capacity 220 lb. A single upright handle runs at a 1:2 ratio; paired handles, low row and lat pulldown at 1:1.",
    builtIn: [
      { typeId: "pull-up-bar", name: "Multi-grip pull-up bar", evidence: "comes with a multi-grip pull-up bar, lat bar, dual stirrups, and a low row station [...] Multi-grip pull-up bar", sourceIdx: [0] },
      {
        typeId: "lat-pulldown-machine",
        name: "Lat pulldown cable (lat bar included)",
        evidence: "Lat, row, and pulldown cables [...] 1:1 Lat Pull Down ratio [...] Includes tricep rope, ankle strap, d-handle straps, lat bar handle, and low-row handle",
        sourceIdx: [0],
      },
      {
        typeId: "seated-cable-row-machine",
        name: "Low row station (low row handle included)",
        evidence: "comes with a multi-grip pull-up bar, lat bar, dual stirrups, and a low row station [...] 1:1 Low Row ratio",
        sourceIdx: [0],
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      {
        text: "Cable ratios as stated by Titan: single upright pulley handle 1:2 (100 LB feels like 50 LB); paired upright handles 1:1; low row 1:1; lat pulldown 1:1.",
        evidence: "Single upright pulley handle 1:2 ratio (100 LB feels like 50 LB); Pair upright pulley handles 1:1 ratio; 1:1 Low Row ratio; 1:1 Lat Pull Down ratio",
        sourceIdx: [0],
      },
      { text: `81" tall, 61" wide, 53" deep.`, evidence: `Overall Height: 81-in. Overall Width: 61-in. Overall Depth: 53-in.`, sourceIdx: [0] },
    ],
    sources: [src("plate-loaded-functional-trainer", "Plate-Loaded Functional Trainer")],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page for exactly this machine, but the page does not publish a starting resistance, and the lat pulldown / low row are listed as built in from the page's wording ('low row station', 'Lat Pull Down ratio') without the page describing a seat or thigh pad.",
  },
  {
    id: "titan-cable-crossover-machine",
    brand: BRAND,
    model: "Cable Crossover Machine",
    aliases: ["titan cable crossover", "titan plate loaded cable crossover", "titan crossover"],
    market: "home",
    typeId: "cable-crossover",
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: "Equipped with four 9.75\" Olympic plate sleeves, it holds up to 220 LB per side [...] Weight Capacity: 220 lb. each side",
    loadSpecNote: "Plate-loaded; no starting resistance is published. Plate capacity 220 lb per side. Titan states a 2:1 ratio (20 LB feels like 10 LB).",
    builtIn: [],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "2:1 cable ratio, as stated by Titan: 20 LB feels like 10 LB.", evidence: "2:1 Ratio (20 LB feels like 10 LB)", sourceIdx: [0] },
      {
        text: `83.5" tall, 113" wide, 36" deep; fits rooms with an 8 FT ceiling.`,
        evidence: `Overall Height: 83.5-in. Overall Width: 113-in. Overall Depth: 36-in. [...] Unit fits in rooms with an 8 FT ceiling`,
        sourceIdx: [0],
      },
      { text: "Includes dual D-handle straps.", evidence: "Includes dual D-Handle straps", sourceIdx: [0] },
    ],
    sources: [src("cable-crossover-machine", "Cable Crossover Machine")],
    confidence: "high",
    confidenceReason: "Titan's own product page states the specs for exactly this machine; it publishes plate capacity and ratio but no starting resistance, so the load spec carries no numbers.",
  },
  {
    id: "titan-lat-tower-300-lb-selector",
    brand: BRAND,
    model: "Lat Tower Pulldown & Cable Row Machine | 10 - 300 LB Selector",
    aliases: ["titan lat tower", "titan selectorized lat tower", "titan lat pulldown", "lat tower 300 lb"],
    market: "home",
    typeId: "lat-pulldown-machine",
    loadSpec: { unit: "lb", kind: "stack", min: 10, max: 300, increment: 10 },
    loadSpecEvidence: "Starting Resistance: 10 lb. Full Weight Stack: 300 lb. [...] 300 LB single weight stack in 10 LB increments",
    loadSpecNote: "Titan states a 1:1 ratio for both the lat pulldown and the low row.",
    builtIn: [
      {
        typeId: "seated-cable-row-machine",
        name: "Low row station (low row handle sold separately)",
        evidence: "combining lat pulldown and low row functions into one compact unit [...] Low Row Station: Easily switch from seated pulldowns to low cable rows without removing the handles. [...] *Low row handle sold separately.",
        sourceIdx: [0],
        loadSpec: { unit: "lb", kind: "stack", min: 10, max: 300, increment: 10 },
        loadSpecEvidence: "Starting Resistance: 10 lb. Full Weight Stack: 300 lb. [...] 300 LB single weight stack in 10 LB increments [...] 1:1 lat pulldown and low row",
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "1:1 pulley ratio on both the lat pulldown and the low row, as stated by Titan.", evidence: "A 1:1 pulley ratio delivers consistent tension [...] 1:1 lat pulldown and low row", sourceIdx: [0] },
      { text: "Adjustable thigh pad and footplate; integrated band pegs. The low row handle is sold separately.", evidence: "Adjustable thigh pad and footplate [...] Integrated band pegs [...] *Low Row Handle sold separately", sourceIdx: [0] },
      { text: `87" tall, 41" wide, 57" deep.`, evidence: `Overall Height: 87-in. Overall Width: 41-in. Overall Depth: 57-in.`, sourceIdx: [0] },
    ],
    sources: [src("lat-tower-10-300-lb-selector", "Lat Tower Pulldown & Cable Row Machine | 10 - 300 LB Selector")],
    confidence: "high",
    confidenceReason: "Titan's own product page states stack weight, increment, starting resistance and ratio for exactly this machine.",
  },
  {
    id: "titan-plate-loaded-lat-tower",
    brand: BRAND,
    model: "Plate-Loaded Lat Pull Down & Cable Row Machine",
    aliases: ["titan plate loaded lat tower", "plate loaded lat tower", "titan plate loaded lat pulldown"],
    market: "home",
    typeId: "lat-pulldown-machine",
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: "This plate-loaded lat pulldown and low row station combo delivers serious upper-body training with 13\" of loadable sleeve length and a 400 LB weight capacity. [...] Weight Ratio: 1 to 1",
    loadSpecNote: "Plate-loaded cable tower; no starting resistance is published. Weight capacity 400 lb; weight ratio 1 to 1.",
    builtIn: [
      {
        typeId: "seated-cable-row-machine",
        name: "Low row station (low row handle included)",
        evidence: "This plate-loaded lat pulldown and low row station combo [...] comes with a lat bar, low row handle, and thigh pads with four adjustable positions",
        sourceIdx: [0],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: "plate-loaded lat pulldown and low row station combo [...] 400 LB weight capacity",
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "Weight ratio 1 to 1, as stated by Titan.", evidence: "Weight Ratio: 1 to 1", sourceIdx: [0] },
      { text: `Dual 13" weight posts for Olympic plates; thigh pads with four positions.`, evidence: `Dual 13" weight posts; Fits Olympic weight plates; Four adjustable thigh pad positions`, sourceIdx: [0] },
      { text: `85" tall, 47" wide, 57" deep.`, evidence: `Overall Height: 85-in. Overall Width: 47-in. Overall Depth: 57-in.`, sourceIdx: [0] },
    ],
    sources: [src("plate-loaded-lat-tower", "Plate-Loaded Lat Pull Down & Cable Row Machine")],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page for exactly this machine. Medium because of the type choice: it is a cable lat pulldown tower loaded with plates, catalogued as the cable lat pulldown type with a plate-loaded load spec (not the lever-style plate-loaded pulldown type), and no starting resistance is published.",
  },

  // ======================= LEG PRESS =======================
  {
    id: "titan-leg-press-hack-squat-machine",
    brand: BRAND,
    model: "Leg Press Hack Squat Machine",
    aliases: ["titan leg press", "titan hack squat", "titan leg press hack squat", "titan leg sled"],
    market: "home",
    typeId: "leg-press-machine",
    loadSpec: { unit: "lb", kind: "plate_loaded" },
    loadSpecEvidence: "2-in-1 Plate-loaded leg press and hack squat machine; Fits Olympic weight plates; 1,000 LB weight capacity; 45-degree angle weight carriage",
    loadSpecNote: "45-degree plate-loaded sled. Titan lists 'Carriage Bar Weight: 80 lb.' and a 1,000 lb weight capacity; it does not publish a starting resistance, so neither is used as a load setting.",
    builtIn: [
      {
        typeId: "hack-squat-machine",
        name: "Hack squat (flip-and-lock backrest and footplates convert the same carriage)",
        evidence: "Quickly switch between leg press and hack squat movements [...] 2-in-1 Plate-loaded leg press and hack squat machine; Quick flip-and-lock backrest and footplates",
        sourceIdx: [0],
        loadSpec: { unit: "lb", kind: "plate_loaded" },
        loadSpecEvidence: "2-in-1 Plate-loaded leg press and hack squat machine; Fits Olympic weight plates",
      },
    ],
    attachments: [],
    unmappedFeatures: [],
    notes: [
      { text: "The carriage bar weighs 80 lb and the machine takes up to 1,000 lb of Olympic plates.", evidence: "Carriage Bar Weight: 80 lb. Weight Capacity: 1,000 lb. [...] this machine handles up to 1,000 LB of Olympic plates", sourceIdx: [0] },
      { text: "Three lockout positions for both movements, set with the fold-in handrails; four hack squat footplate positions.", evidence: "Both the leg press and hack squat have three lockout positions controlled by the athlete. [...] Hack Squat Footplate Positions: 4", sourceIdx: [0] },
      { text: `84" long, 40" wide, 53" tall.`, evidence: `Overall Height: 53-in. Overall Length: 84-in. Overall Width: 40-in.`, sourceIdx: [0] },
    ],
    sources: [src("leg-press-hack-squat-machine", "Leg Press Hack Squat Machine")],
    confidence: "medium",
    confidenceReason:
      "Titan's own product page for exactly this machine. Medium because it is a 2-in-1: catalogued as a 45-degree leg press with the hack squat as a built-in part, and no starting resistance is published.",
  },
];

export const GAPS: ModelResearchGap[] = [
  {
    brand: BRAND,
    what: "Leg extension / leg curl machines (Leg Extension & Hamstring Curl Machine; Selectorized Leg Extension and Curl Machine; rack-mounted Leg Curl and Extension attachments)",
    reason: "All are combination leg extension + leg curl units; the taxonomy has only separate leg-extension / seated-leg-curl / lying-leg-curl types, so none is an entry. The rack-mounted ones are recorded as unmapped features on the racks.",
    tried: [
      "https://titan.fitness/products/leg-extension-curl-machine",
      "https://titan.fitness/products/t-3-or-x-3-series-rack-mounted-leg-curl-and-extension",
      "https://titan.fitness/products/titan-series-rack-mounted-leg-curl-extension",
    ],
  },
  {
    brand: BRAND,
    what: "Inverted Vertical Leg Press Machine",
    reason: "Specs are published (weight holder bar 17 lb., capacity 400 lb.) but a vertical leg press is neither a selectorized nor a 45-degree sled leg press; not forced onto leg-press-machine.",
    tried: ["https://titan.fitness/products/vertical-leg-press"],
  },
  {
    brand: BRAND,
    what: "Starting resistance of plate-loaded cable machines (Plate-Loaded Functional Trainer, Cable Crossover Machine, Plate-Loaded Lat Tower, rack lat tower attachments) and of the Leg Press Hack Squat sled",
    reason: "Product pages publish plate capacity and cable ratio only; no starting resistance / carriage resistance figure. Load specs for these carry no numbers.",
    tried: [
      "https://titan.fitness/products/plate-loaded-functional-trainer",
      "https://titan.fitness/products/cable-crossover-machine",
      "https://titan.fitness/products/plate-loaded-lat-tower",
      "https://titan.fitness/products/lat-tower-rack-attachment-t3-x3-series-bolt-down-power-racks",
      "https://titan.fitness/products/leg-press-hack-squat-machine",
    ],
  },
  {
    brand: BRAND,
    what: "Maximum load for bars as a logged total",
    reason: "Every bar page prints a 'Weight Capacity' but none says whether it includes the bar's own weight, so no loadSpec.max is set; the capacity is kept as a note.",
    tried: ["https://titan.fitness/products/elite-series-olympic-barbell", "https://titan.fitness/products/olympic-hex-weight-bar"],
  },
  {
    brand: BRAND,
    what: "Unread size variants: X-3 Bolt Down 80x36 and 90x24, TITAN Series 90x42 and 100x36, T-2 83 in., T-3 Folding 91 in. / 41.5 in. depth, T-3 Short Squat Stand, X-3 squat stands and half racks, T-3 Space Saving Racks",
    reason: "Not fetched in this pass; dimensions for those variants are therefore not recorded. Capacities were identical on every variant page that was read.",
    tried: ["https://titan.fitness/products.json (catalogue listing only)"],
  },
  {
    brand: BRAND,
    what: "Product manuals (PDF) and a WebFetch cross-read",
    reason: "Manuals were not opened. A WebFetch of the T-3 page returned HTTP 429, so every fact comes from the raw curl HTML only (no second, summarised reading).",
    tried: ["https://titan.fitness/products/t-3-series-power-rack-82-24 (WebFetch: 429 Too Many Requests)"],
  },
];
