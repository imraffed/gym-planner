# Rogue Fitness: research log (2026-12-15)

## How pages were read

- `www.roguefitness.com` (US site): **blocked**. Plain `curl -sL` returned HTTP 403 with a bot-challenge shell (`<title>Just a moment...`) for the product page, `sitemap.xml` and a `.json` variant; WebFetch on the same product URL also returned 403. `www.rogueeurope.eu` also 403. No evasion was attempted. **roguefitness.com is not a source for anything in `rogue.ts`.**
- `www.roguecanada.ca` (Rogue's own Canadian storefront; same products, "Made in U.S.A.", specs printed in inches / LB / KG): plain `curl -sL` returned HTTP 200 with full server-rendered HTML. **Every fact in `rogue.ts` was read in this raw HTML**, stripped to text with a small local script (scripts/styles removed, tags dropped), plus two direct looks at the raw HTML (the Slinger compatibility tables, whose Yes/No cells needed the markup, and the RML-390 configurator data).
- **No WebFetch summary was used for any fact** (WebFetch was only tried once, on the blocked US URL). No PDFs were used.
- Raw HTML and stripped text are in `/private/tmp/claude-501/s/392119085134/scratchpad/models-rogue/` (`ca-*.html`, `ca-*.txt`, `core-*.txt`).
- Prices on the pages are CAD and were ignored.

All URLs below are `https://www.roguecanada.ca/<path>`, fetched with curl (raw).

## Models

### rogue-r-3-power-rack (`squat-rack`, high)
- `/rogue-r-3-power-rack` (title "Rogue Bolt-Together R-3 Power Rack"). The URL serves the **Bolt-Together** R-3 (R-3BT); the entry is named accordingly.
- Lines relied on: "A 43” Fat/Skinny Pull-Up Bar, along with sets of Infinity J-Cups, Pin/Pipe Safeties, and Band Pegs, are included with the package."; "24” inside depth, 53” x 34” footprint"; "Made with 2 x 3" 11-Gauge Steel"; "5/8” Bolts and Fasteners"; "West Side Hole Pattern – 1” through bench and clean pull zone then 2” spacing above and below"; "Unique 1.25” and 2” Pull-up bar at 7’ 6” Height"; "Important: This rack must be bolted to the floor before use."; Gear Specs "Height 90 3/8"", "Foot Print 34" or 40" x 53"".
- Built-in: pull-up bar (included sentence). J-cups, pin/pipe safeties, band pegs: not equipment types, skipped.
- Attachments: Infinity Matador -> `dip-station` (`/rogue-infinity-matador`: "Will mount to the uprights of any Rogue S2 or S3 Squat Stand, R-3, R-4, or R-6 Rack, and any Infinity Rig or Wallmount system."). Landmine -> `t-bar-row` (`/landmines`: "will mount directly to your Infinity or Monster Lite rack, rig, or squat stand using the included 5/8" hardware"; series-level, the R-3 page says it is part of the Infinity Series).
- Left out: weight capacity (not printed). The Matador's "Weight Capacity: Tested at 500LB" and the Landmine's "Weight Capacity: 315LB" were not turned into load specs (a dip station takes no loadSpec; for the landmine it is unclear whether the figure includes the bar). The R-3/R-4/R-6 comparison table prints "Product Weight 200LB" for the R-3 (not used).

### rogue-rml-390f-flat-foot-monster-lite-rack (`squat-rack`, high)
- `/rml-390f-flat-foot-monster-lite-rack`.
- Lines: "Customers can choose between a Single Skinny or Fat/Skinny 43" Pull-up Bar, and all orders come standard with a pair of Monster Lite J-Cups and a pin/pipe safety system."; "Leaving just a 48" x 49" footprint, the unit still creates a substantial 30" of inside depth."; "features 3x3" 11-gauge steel uprights, 2x3" 11-gauge steel bases with Westside hole spacing and 5/8" bolts and fasteners"; "self-stabilizing base means you won't need to bolt it to the ground"; "Please Note: Band Pegs and Safety Spotter Arms should NOT be used with the Flat Foot Rack."; Gear Specs "Height 92.25"", "Product Weight 295LB", "Monster Lite Compatible Yes".
- Attachments: Monster Lite Matador -> `dip-station` (`/rogue-monster-lite-matador`: "Compatible ONLY with the Rogue Monster Lite Rig or Rack*, NOT compatible with SML-1"); Landmine Single -> `t-bar-row` ("Landmine Single: Compatible with Monster Lite and Infinity"). **Both are series-level statements; neither page names the RML-390F.** Unsure point: the 390F page warns against band pegs and spotter arms on the flat-foot base but says nothing about the Matador.
- **Slinger deliberately NOT listed**: the Monster Lite Slinger compatibility table (raw HTML) has the row `RML-390F` -> `<strong>No</strong>`. Recorded as a note.
- Left out: weight capacity (not printed).

### rogue-rml-390-power-rack-3-0 (`squat-rack`, medium)
- `/rml-390c-power-rack-3-0` (title "Rogue RML-390C Power Rack 3.0", heading "Rogue RML-390 Power Rack 3.0").
- Lines: "Optional 24” or 30” interior depth"; "Uprights: 3x3” 11-Gauge Steel - 80.375" or 90.375” Height"; "Footprint: 34” x 53” or 40” x 53”"; "5/8” Bolts and Fasteners"; "West Side Hole Pattern – ..."; "Holes in top/bottom of crossmembers for Slinger compatibility"; "Important: Unit must be bolted to floor."
- Built-in pull-up bar, **unsure point**: the visible page text never says "pull-up bar included". Evidence used: (a) Slinger page compatibility table, RML-390 row: "Yes* — *Racks include Slinger compatible crossmembers and are compatible with re-arrangment of the crossmember and Fat/Skinny Pull-Up Bar"; (b) the rack page's embedded configurator data contains a required option group titled "Top Crossmember:" with a single value whose product is `"Rogue 43\" Fat/Skinny Pullup Bar"` (SKU RA0201). Hence medium confidence.
- Attachments: Monster Lite Slinger -> `lat-pulldown-machine` (`/rogue-monster-lite-slinger`: "rack-mounted cable-pulley system designed to deliver the same training benefits of a traditional Lat Pulldown Machine", "compatible exclusively with our Monster Lite Power Racks", table row RML-390 Yes*). No loadSpec: resistance is one of three kits (band / plate-load / weight stack) and the page does not call any one standard. Published kit numbers kept as a note: "Pull Ratio: 1:1", "300 LB Adjustable Stack in 10 LB increments", "Loading Pin: ... Weight unloaded = 7.5lbs."
  Lat Pulldown Seat + Low Row Kit -> `seated-cable-row-machine` (`/monster-lite-rack-mount-lat-pulldown-seat-low-row-kit`: "mounts to any Rogue Monster Lite Series rack", "All of these options require a Monster Lite Slinger attachment (sold separately), and the Low Row Kit requires a Monster Lite Lat Pulldown Seat", "Compatible Only with Rogue Monster Lite Racks (90" & 100" only, not compatible with 108" uprights) and Rogue Monster Lite Slinger"). The seat alone is not a separate type (it completes the Slinger's pulldown), so only the low row is a second part.
  Monster Lite Matador -> `dip-station`; Landmine Single -> `t-bar-row` (series-level, as above).
- Unmapped: Monster Lite LT-1 50 CAL Trolley 2.0 & Lever Arm Kit (`/monster-lite-lt-1-50-cal-trolley-2-0-and-lever-arm-kit`: "Compatible with any Rogue Monster Lite rig or rack"); Monster Lite Rack Mount Leg Roller (`/rogue-monster-lite-rack-mount-leg-roller`: "Compatible ONLY with Monster Lite racks/rigs/stands*").
- Left out: weight capacity (not printed). Slinger weight-stack caveat ("only compatible with Monster Lite 3.0 Crossmembers", "may NOT be compatible with rack heights above 90”") not recorded as a note.

### rogue-rm-3-monster-rack-2-0 (`squat-rack`, medium)
- `/rm-3-bolt-together-monster-rack-2-0` (heading "Rogue RM-3 Monster Rack 2.0"). Note: my first guess `/rogue-rm-3-bolt-together-monster-rack-2-0` redirected to a category page and was discarded.
- Lines: "Constructed from 3x3” 11-gauge steel and reinforced with oversized 1” hardware"; "Choose from four upright heights (80", 90”, 100”, and 108”) and two depth options (24” and 30”)"; Rack Comparison table (Foot Print 36" x 53" at 24" depth, 40" x 53" at 30" depth; "Max Pull-Up Bar Height" 74"/84"/94"/102"); FAQ "The Monster series uses oversized 1" hardware, comes standard with numbered uprights, 2" hole spacing"; FAQ "Yes. Due to the small footprint of the RM-3, it is required to be bolted to the floor"; FAQ "The RM-3 is compatible with all Monster series attachments."
- Built-in pull-up bar, **unsure point**: taken from the configurator group "Front Pull-up Bar: (8) XM-431 Monster 43" Single Pull-up Bar" (8 choices, default a single pull-up bar) and the "Max Pull-Up Bar Height" rows. There is no "pull-up bar included" sentence, and I did not enumerate the 8 choices.
- Attachments: Monster Matador -> `dip-station` (`/rogue-monster-matador`; page title is "Monster Matador Hanger", product heading "Rogue Monster Matador": "Will mount to the uprights of any Rogue Monster Rack or Rig"). Monster Landmine 2.0 -> `t-bar-row` (`/rogue-monster-landmine-2-0`: "Mounts ONLY to 3x3” uprights of Rogue Monster Series rack/rigs/stands"). Monster Slinger -> `lat-pulldown-machine` (`/rogue-monster-slinger`: table row RM-3 `Yes`; note the spec list says "Compatible ONLY with Rogue Monster Rack 2.0"). Lat Pulldown Seat + Low Row Kit -> `seated-cable-row-machine` (`/monster-rack-mount-lat-pulldown-seat-low-row-kit`).
- Unmapped: Monster Rhino Belt Squat Drop-In (`/rogue-monster-rhino-belt-squat-drop-in`: "designed exclusively for use with our Monster Series Power Racks and Fortis Racks"). Not mapped to `belt-squat-machine`: it is a rack drop-in, and I did not read its load specs. Monster LT-1 Trolley & Lever Arm Kit (`/monster-lt-1-50-cal-trolley-2-0-and-lever-arm-kit`: "Compatible with any Rogue Monster Series rig or rack").
- Left out: weight capacity (not printed).

### rogue-sml-2-monster-lite-squat-stand (`squat-rack`, high)
- `/sml-2-rogue-90-monster-lite-squat-stand`.
- Lines: "Weight Capacity: 1,000LB+" and "The unit has a weight capacity of 1,000 LBS, but creates just a 49" x 48" footprint" (the second is the ratedCapacity quote; value 1000 lb, the "+" is noted in the quote); "Total Height: 92.25"*"; "Footprint: 49" x 48""; "(2) 3x3" 11-gauge Steel Uprights"; "Westside Hole Pattern ..."; "your choice of either a Fat/Skinny or Single Pull-Up Bar"; "*Max Pull-up Bar Height for Fat/Skinny Bar: 80.5" / Single Skinny Bar: 88"".
- Mapped to `squat-rack` (squat stand is an alias of that type).
- Attachment: Landmine Single (series-level: "Infinity or Monster Lite rack, rig, or squat stand"). Unmapped: Monster Lite Leg Roller ("racks/rigs/stands").
- Left out: Monster Lite Matador (page says "Rig or Rack", excludes only the SML-1; no positive statement for the SML-2) -> logged in GAPS. Spotter arms, wheel bracket, floor feet: not equipment types.

### Bars
- **rogue-ohio-bar** (`barbell`, high): `/rogue-ohio-bar-black-oxide`. "Diameter: 28.5MM", "Weight: 20KG", "Dual Knurl Marks for Oly and Power lifts", "No Center Knurl", "190,000 PSI Tensile Strength Steel", "Bronze Bushings for Reliable Spin", "16.40" loadable sleeve length", FAQ "Exact length is 86.75"", "The Ohio Bar weighs 20KG or 44lbs.", "51-7/8" shaft length between the sleeves". loadSpec kg, baseWeight 20, no max: FAQ "You won't find a static weight rating on any of our barbells". (`/the-ohio-bar-black-zinc` was also fetched but is not cited.)
- **rogue-ohio-power-bar-45lb** (`barbell`, high): `/rogue-45lb-ohio-power-bar-bare-steel`. "Weight: 45LB", "29MM Diameter and 205,000 PSI tensile strength", "More aggressive knurling for powerlifting", "Center knurl ...", "Exact length is 86.52"", "51-1/2" shaft length between the sleeves". loadSpec lb, baseWeight 45. A 20KG Ohio Power Bar was not looked up.
- **rogue-bella-bar-2-0** (`barbell`, high): `/rogue-bella-bar-2-0-black-zinc`. "The Bella Bar weighs 15KG or 33lbs.", "the 25MM Bella Bar has no center knurl and features the same Rogue signature dual knurl marks", "Exact length is 79.13"", "51-7/8" shaft length between the sleeves". loadSpec kg, baseWeight 15.
- **rogue-curl-bar** (`ez-curl-bar`, high): `/rogue-curl-bar`. "Weight: 30LB" / "Bar Weight 30LB", "Shaft: 28.5MM diameter", "Loadable Sleeve Length:10.50"", "Distance between sleeves: 31.50" (Bar is NOT Rackable)", "Bar Length 54.50"", "Cambered for reducing stress on wrists during curls". Mapped to `ez-curl-bar` because the page describes a cambered curl bar; the page does not use the words "EZ bar" (minor unsure point).
- **rogue-tb-2-trap-bar** (`trap-bar`, high): `/rogue-tb-2-trap-bar`. "Product Weight 60LB" (and page title "60LB Hex Bar"), "Two Sets of Knurled Handles: 1.34” diameter, spaced 25” on center", "Schedule 80 Pipe Sleeves: 1.91” diameter (Oly compatible), 16” loadable length", "Length 88.5"", "We recommend using Axle Collars with this barbell."

### Benches
- **rogue-flat-utility-bench-2-0** (`flat-bench`, high): `/rogue-flat-utility-bench-2-0`. "Bench Pad Width: 12”", "Bench Pad Height: 18”", "Footprint: 47" x 14"", "just 49 pounds", "ships fully assembled", "Pad Thickness- 2.5"". No capacity printed ("heavy-duty enough for a tank to sit on it" is not a spec).
- **rogue-adjustable-bench-3-0** (`adjustable-bench`, high): `/rogue-adjustable-bench-3-0`. "(10) Back Adjustment Positions: 0, 15, 30, 37.5, 45, 52.5, 60, 67.5, 75, and 85 degrees", "(3) Seat Adjustment Positions: 0, 15, 30 degrees", "Pad Height: 17.5" Flat , 55.75" at 85 degrees", "Foot Print: 24.75" Rear Foot Width x 56.5" Length at Base", "Unit Weight: 125 LBS", "Built-In Vertical Storage Stand", "1” Gap between Seat/Back Pad", "Wheels & Handle for mobility". No capacity printed.

### Other
- **rogue-abram-ghd-2-0** (`glute-ham-raise`, high): `/rogue-abram-glute-ham-developer-2-0`. "Product Weight 222LB", "Overall Footprint: 73” x 44-1/2"", "10 slots for adjusting distance between hip and foot pads", "Wheels and Handles for easy mobility", "Split Pad Design ...", "Holes for Band Pegs (sold separately)". No loadSpec (bodyweight station; nothing published). `/rogue-echo-ghd` was fetched but not catalogued.
- **rogue-dog-sled-1-2** (`sled`, high): `/dog-sled` (heading "Rogue Dog Sled 1.2"; my first guess `/rogue-dog-sled-1-2` redirected to a category page and was discarded). "Product Weight 103LB", "Footprint: 40” x 24”", "Skid Width: 4”", "a pair of 3-foot upright push bars", "Each Dog Sled ships with (1) carabiner", "Push poles are removable". loadSpec lb plate_loaded baseWeight 103; no capacity printed.
- **rogue-echo-dog-sled** (`sled`, high): `/rogue-echo-dog-sled`. "Weight: 87LB, 450+LB weight capacity", "The provided 17" weight post has a load capacity of 450+LB pounds in steel plates", "Foot Print: 36.5" x 25"", "Includes (2) Push Poles ...". loadSpec baseWeight 87; **no max** because the figure is an open-ended plate capacity ("450+"), not a total.
- **rogue-echo-bike-v3** (`air-bike`, medium): `/rogue-echo-bike` (title "Rogue Echo Bike V3.0"). "Weight: 123LB", "Max User Weight: 330LB", "Footprint: 44.5” x 23.75”", "Belt Driven Steel Fan", "Adjustable Seat with 11 height and 5 front/back settings", "LCD Console Display (5" wide x 8" tall) ... Bluetooth / ANT+ compatible". No loadSpec (air resistance; nothing to publish). Medium because the page covers V3.0 only.
- **rogue-flat-pack-games-box** (`plyo-box`, high): `/rogue-flat-pack-games-box`. "Dimensions: 30” x 24” x 20” (can be turned on any side)", "the same 20”, 24”, and 30” height options", "CNC Machined A/C grade plywood", "This box ships unassembled."

## Pages that failed or were discarded
- `https://www.roguefitness.com/rogue-r-3-power-rack` (curl 403, WebFetch 403), `/sitemap.xml` (403), `/rogue-r-3-power-rack.json` (403).
- `https://www.rogueeurope.eu/rogue-r-3-power-rack-eu` (403). `https://www.rogueaustralia.com.au/rogue-r-3-power-rack-au` (404, guessed URL).
- roguecanada.ca guessed URLs that returned 404 or a category page (not used): `/rogue-rml-390f-flat-foot-monster-lite-rack`, `/rogue-sml-2-rogue-90-monster-lite-squat-stand`, `/rogue-ohio-power-bar-bare-steel`, `/the-bella-bar-2-0-black-zinc`, `/rogue-abram-ghd-2-0`, `/rogue-matador`, `/monster-lite-matador`, `/rogue-monster-lite-landmine-2-0`, `/rogue-wood-plyo-box`, `/rogue-dog-sled-1-2`, `/rogue-rm-3-bolt-together-monster-rack-2-0`, `/rogue-landmines`. Correct URLs were then taken from links on Rogue Canada category pages.

## Not covered
- Standard welded R-3, R-4/R-6, RM-4/RM-6, RM-390F, HR-2, SML-1/SML-3, Echo GHD, Rackable Curl Bar, other bar finishes, stand-alone machines (Monster Lat Pulldown/Low Row, Rhino Belt Squat, etc.): not researched or not catalogued (see GAPS).

## No canonical type
- None of the standalone products researched lacked a type. Rack add-ons with no type are listed under `unmappedFeatures`.

## Taxonomy requests for the orchestrator
- **Lever arms / jammer arms** (rack-mounted, plate-loaded): suggested id `rack-lever-arms`, name "Rack lever arms (jammer arms)", category `plate_loaded`. Seen: Rogue Monster and Monster Lite LT-1 50 CAL Trolley & Lever Arm Kit.
- **Rack-mounted leg roller**: suggested id `rack-leg-roller`, name "Rack-mount leg roller", category `accessory`. Seen: Rogue Monster Lite Rack Mount Leg Roller (a Monster Single Leg Roller 2.0 also appears in the Monster accessories list; page not read).
- **Rack drop-in belt squat**: either allow `belt-squat-machine` as a rack attachment or add `rack-belt-squat-attachment`. Seen: Rogue Monster Rhino Belt Squat Drop-In.
- Observation, not a request: a rack-mounted single high pulley (Slinger) was mapped to `lat-pulldown-machine` because Rogue describes it as a lat pulldown system; it only becomes a seated pulldown with the separate Lat Pulldown Seat.
