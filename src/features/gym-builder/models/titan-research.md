# Titan Fitness: research log (retrieved 2026-12-15)

## How pages were read

- **Discovery:** `curl -sL "https://titan.fitness/products.json?limit=250&page=N"` (pages 1-11; Shopify catalogue JSON, 2,564 products). Used ONLY to find product handles and one SKU (401280, T-3 82"/24" black). Its `body_html` holds the overview paragraphs but not the spec table, so it is not cited.
- **Every cited fact:** `curl -sL https://titan.fitness/products/<handle>` (default user agent, HTTP 200 for all pages below), tags stripped to text, read between "Product Overview" and "Additional Info" (overview paragraphs, feature blocks, "Specifications" table, "Details" bullets). Raw HTML + stripped text are in the scratch dir `models-titan/raw/`.
- **WebFetch:** tried once on the T-3 page as a cross-read; it returned `HTTP 429 Too Many Requests`. No WebFetch summary was used anywhere. Nothing in the file comes from a model-written summary or from memory.
- **PDF manuals:** every page links "View Product Manual"; none was opened.
- **Quoting convention:** the spec table prints label and value in adjacent cells; they are quoted as `Label: value`. `[...]` marks skipped text; `;` separates "Details" bullets. A script (`models-titan/verify.py`) checked every evidence fragment (540) against the stripped text of the cited page(s); the only non-matches are my own bracketed commentary in the T-3 Y-Dip evidence and two quotes where the page has a space before a comma around a link ("safeties , reinforced").

## Models included (28)

Source for each is its own product page unless noted. Spec lines relied on are quoted in `titan.ts` (`evidence` fields); the key ones are repeated here.

### Racks (type `squat-rack`, no loadSpec, `ratedCapacity` = "Rackable Capacity")

| id | pages read (raw curl) | key lines | mapping decisions |
|---|---|---|---|
| titan-t-3-power-rack | t-3-series-power-rack-82-24, -82-36, -91-24, -91-36 (all four) | "Rackable Capacity 1,100 lb." / "Whole Rack Capacity 4,400 lb." on all four; "1.25" Single Pull-Up Bar included", "2" Fat Pull-Up Bar included"; J-hooks "rated at a combined 1,000 LB" | Two built-in `pull-up-bar` parts (front 1.25", rear 2" fat). Rated capacity = rackable capacity (1,100), with the lower J-hook figure as a note. |
| titan-x-3-bolt-down-power-rack | x-3-series-bolt-down-power-rack-80-24, -90-36 | "Rackable Capacity 1,650 lb." / "Whole Rack Capacity 6,170 lb." on both | Same pattern as T-3. 80x36 and 90x24 pages not read. |
| titan-x-3-flat-foot-power-rack | x3-series-flat-foot-power-rack | "Rackable Capacity 1,650 lb."; both pull-up bars "included" | Only the landmine is listed as attachment (its page names the Flat Foot rack). Lat tower and Smith attachment pages say they do NOT fit it (note). |
| titan-titan-series-power-rack | titan-series-power-rack-90-36, -100-42 | "Rackable Capacity 2,000 lb." / "Whole Rack Capacity 10,000 lb." on both; "1.25" Pull-Up Bar (Included)"; "2" Fat Pull-Up Bar (Optional)" | Only the 1.25" bar is built in; the 2" fat bar is a purchase option, so it is an attachment. 90x42 and 100x36 pages not read. |
| titan-t-2-power-rack | t2-series-power-rack | "Rackable Capacity 850 lb."; "1.25" Single pull-up bar" | Medium: only the default (71") spec table read; an 83" model is mentioned on the lat tower page. |
| titan-t-3-folding-power-rack | t3-series-folding-power-rack | "Weight Capacity 1,100 lb."; "1.25" single pull-up bar included" | Medium: four height/depth options, default variant's table read. No attachments: page says only "T-3 Series attachment compatible". |
| titan-t-3-tall-squat-stand | t-3-series-tall-squat-stand | "Weight Capacity 1,000 lb."; "1.25" adjustable pull-up bar" | Landmine listed because the stand's page names "the Rack-Mounted Landmine". |
| titan-titan-series-squat-stand | titan-series-squat-stand | "Rackable Capacity 1,500 lb."; "bolt-on pull-up bar" | No attachments: none named for the stand. |

### Rack attachments (each page read by raw curl; compatibility line quoted in the part's evidence)

| attachment page | mapped as | compatibility / spec lines |
|---|---|---|
| t-3-series-dip-bars, x-3-series-dip-bars, t-2-series-dip-bars | `dip-station` | "Compatible with T-3 [X-3 / T-2] Series Power Racks"; "880 LB weight capacity" |
| t-3-series-y-dip-attachment, x-3-series-y-dip-attachment, titan-series-y-dip-attachment | `dip-station` | "Compatible with ... Series Power Racks". T-3 page: "Not compatible with T-3 Series Racks purchased before October 2021". **T-3 page is internally inconsistent: "supports up to 500 LB" / "Weight Capacity 500 lb." vs Details "550 LB weight capacity"** (both recorded in the evidence, no number used). |
| t-3-or-3-series-dip-bar-attachment (X-Dip Bar) | `dip-station` | "transform your T-3 or X-3 Series Power Rack into a fully adjustable dip station"; clips onto the Pin and Pipe Safety Set; "Weight Capacity 440 lb." |
| lat-tower-rack-attachment-t3-x3-series-bolt-down-power-racks | `lat-pulldown-machine` + `seated-cable-row-machine`, each `{lb, plate_loaded}` with no numbers | "Fits T-3 and X-3 Series Bolt-Down Power Racks"; "Cable system includes lat pull down and low row positions"; "weight plate capacity of 300 LB". 300 is a plate capacity, not a published max total or starting resistance, so no `max`. Not for racks bought before October 2021 nor Flat Foot racks. |
| titan-series-lat-tower-power-rack-attachment | same two types, `{lb, plate_loaded}` | "Compatible with the TITAN Series Bolt-Down Power Racks"; "push up to 400 LB"; needs a Crossmember Nameplate or Stabilizer Bar. |
| t2-series-lat-tower-power-rack-attachment | same two types | "Compatible with the T-2 Series Power Racks"; "weight plate capacity of 300 LB"; only racks bought after September 2020. |
| rack-mounted-landmine | `t-bar-row` | "Compatible with T-2, T-3, and X-3 Series"; "Not compatible with TITAN Series Racks"; "Weight Capacity 315 lb." |
| titan-series-rack-mounted-landmine | `t-bar-row` | "Fits TITAN Series power racks"; "Weight Capacity 1,000 lb." |
| t2-t2-x3-series-multi-grip-pull-up-bar | `pull-up-bar` | "compatible with the T-2, T-3, or X-3 Series Power Racks"; not T-2 before October 2020 / T-3 before September 2022. |
| t-3- / x-3- / titan-series-smith-machine-power-rack-attachment | `smith-machine`, `{lb, plate_loaded, baseWeight: 40}` | "Barbell Weight 40 lb."; "Weight Capacity 500 lb." (not used as `max`: unclear whether it includes the bar). X-3 version does not fit the Flat Foot rack. |
| selectorized-wall-and-rack-mounted-pulley-towers | `cable-single`, `{lb, stack, min 10, max 200, increment 10}` | "can be bolted to your wall or T-3, X-3, and TITAN Series power rack"; "Starting Resistance 10 lb."; "Full Weight Stack 200 lb."; "200 LB weight stack in 10 LB Increments"; "1:2 single cable ratio", "1:1 double cable ratio". **Unsure:** one adjustable trolley with two D-handle straps; mapped to single adjustable column. The spec table also prints "Cable Tower Pulley Ratio 2:1" next to "Independent Pulley Ratio 1:2" (not interpreted). |
| rack-mounted-squatmax-md | `belt-squat-machine`, `{lb, plate_loaded}` no numbers | Titan calls it a "Rack mounted squat belt machine"; "Compatible with the X-3 and TITAN Series Power Racks; Mounts in the center", "Compatible with the T-3 Series Power Rack; Mounts on the side". Capacities (belt 1,000 lb., loading pin 1,300 lb.) quoted, not used as load numbers. **Unsure:** justified as belt squat because the manufacturer describes it as such and it is a complete platform + loading pin + belt; orchestrator may prefer `unmappedFeatures`. |

Read but NOT mapped (recorded as `unmappedFeatures`): T-3 Series Complete Pulley Package (also read: t-3-series-rack-mounted-pulley-system, -tricep-and-lat-pulley-system, -low-pulley-add-on; loading-pin pulleys, "weight capacity of 440-pounds"), Rack Mounted Leg Curl and Extension (T-3/X-3 and TITAN versions), Lever Arm Leg Press (needs separately sold lever arms), Rack Mounted Leg Roller, Stealth Leg Press (multi-use). Read and left out entirely: Vertical Leg Press Attachment (requires the Smith attachment).

### Benches (no loadSpec, `ratedCapacity`)

| id | page | key lines |
|---|---|---|
| titan-titan-series-single-post-flat-bench (`flat-bench`) | titan-series-single-post-flat-bench | "Weight Capacity 1,200 lb." |
| titan-elite-series-single-post-flat-bench (`flat-bench`) | elite-series-single-post-flat-bench | "Weight Capacity 1,000 lb." |
| titan-titan-series-adjustable-bench (`adjustable-bench`) | titan-series-adjustable-bench | "Flat Weight Capacity 1,000 lb." / "Angled Weight Capacity 600 lb."; rated capacity records the flat figure, the incline figure is a note. Minor page inconsistency: positions listed to 85 degrees, a Details bullet says "up to an 86-degree angle" (the listed 85 is used). |
| titan-elite-series-adjustable-fid-bench (`adjustable-bench`) | single-post-adjustable-fid-bench | "Flat Weight Capacity 1,000 lb." / "Angled Weight Capacity 500 lb." |
| titan-performance-series-adjustable-bench (`adjustable-bench`) | performance-series-adjustable-bench | "Weight Capacity 650 lb."; "650 LB weight capacity at any angle" |

Read, not included (to keep the set tight, nothing wrong with the source): TITAN Series Adjustable FID Bench (max-adjustable-fid-bench, "Weight Capacity 600 lb.").

### Bars (`plate_loaded`, `baseWeight` = "Product Weight"; no `max`)

| id | page | bar weight line | capacity line (note only) |
|---|---|---|---|
| titan-elite-series-olympic-barbell (`barbell`) | elite-series-olympic-barbell | "Product Weight 20 KG (45 lb.)" | "Weight Capacity 1,500 lb." |
| titan-performance-series-olympic-barbell (`barbell`) | performance-series-olympic-barbell | "Product Weight 20 KG (45 lb.)" | "700 lb." |
| titan-titan-series-power-bar (`barbell`) | titan-series-power-bar | "Product Weight 20 KG (45 lb.)" | "2,000 lb." |
| titan-performance-series-olympic-ez-curl-barbell (`ez-curl-bar`) | olympic-ez-curl-barbell | "Product Weight 20 lb." | "200 lb." |
| titan-elite-series-rackable-ez-curl-bar (`ez-curl-bar`) | ez-curl-bar-rackable | "Product Weight 30 lb." | "400 lb." |
| titan-olympic-hex-weight-bar (`trap-bar`) | olympic-hex-weight-bar | "Product Weight 44 lb." | "500 lb." |
| titan-rackable-hex-trap-bar (`trap-bar`) | rackable-hex-trap-bar | "Product Weight 60 lb." | "800 lb." Page inconsistency: "28mm neutral handles" in the text vs "Handle Diameter 32mm" in the table (noted). |
| titan-open-trap-bar (`trap-bar`) | open-trap-bar | "Product Weight 65 lb." | "1,500 lb." |

- **Unit choice (unsure):** the three 20 kg bars print "20 KG (45 lb.)". Both numbers are in the quote; the spec uses `unit: "lb", baseWeight: 45` because every other figure on those pages (capacity) is in lb. No conversion was done by me.
- **No `max`:** no bar page says whether "Weight Capacity" includes the bar, so per the rules it is a note.
- Read, not included: EZ Load Hex Bar (ez-load-hex-bar, "Product Weight 54 lb.", "Weight Capacity 500 lb.").

### Cable machines and leg press

| id | type | page | key lines | notes on mapping |
|---|---|---|---|---|
| titan-functional-trainer | `cable-crossover`, stack 20-200 by 10 (per side) | functional-trainer | "Starting Resistance 20 lb."; "Full Weight Stack 200 lb."; "Total Dual Weight Stack 400 lb."; "Dual 200 LB fully enclosed weight stacks in 10 LB increments"; "Pulley Ratio 2:1" | Built-in `pull-up-bar` ("Multi-grip pull-up handles"). |
| titan-nemesis-300-lb-functional-trainer | `cable-crossover`, stack 10-300 by 10 | nemesis-300-lb-functional-trainer | "Starting Resistance 10 lb."; "Full Weight Stack 300 lb."; "in 10 LB increments"; "4:1 ratio when cables used separately", "2:1 ratio when cables connected" | Medium: single stack, two independent arms; typed as dual adjustable cable. |
| titan-plate-loaded-functional-trainer | `cable-crossover`, `{lb, plate_loaded}` | plate-loaded-functional-trainer | "Weight Plate Capacity 660 lb."; "Individual Handle Capacity 220 lb."; "Single upright pulley handle 1:2 ratio (100 LB feels like 50 LB)"; "1:1 Low Row ratio"; "1:1 Lat Pull Down ratio"; "Multi-grip pull-up bar" | Medium. Built-ins: pull-up bar, lat pulldown, low row (page: "comes with a multi-grip pull-up bar, lat bar, dual stirrups, and a low row station"). **Unsure** about lat pulldown / low row as built-in parts: the page does not describe a seat or thigh pad. |
| titan-cable-crossover-machine | `cable-crossover`, `{lb, plate_loaded}` | cable-crossover-machine | "Weight Capacity 220 lb. each side"; "2:1 Ratio (20 LB feels like 10 LB)" | The Details also say "Lat, row, and pulldown cables" but no station is described, so no built-ins. |
| titan-lat-tower-300-lb-selector | `lat-pulldown-machine`, stack 10-300 by 10 | lat-tower-10-300-lb-selector | "Starting Resistance 10 lb."; "Full Weight Stack 300 lb."; "300 LB single weight stack in 10 LB increments"; "1:1 lat pulldown and low row" | Built-in `seated-cable-row-machine` (same stack; "Low row handle sold separately"). The page says it is "compatible with attachments like landmines, plate pegs, and Y-Dips" but names no specific products, so no attachments recorded. |
| titan-plate-loaded-lat-tower | `lat-pulldown-machine`, `{lb, plate_loaded}` | plate-loaded-lat-tower | "Weight Ratio 1 to 1"; "Weight Capacity 400 lb."; "plate-loaded lat pulldown and low row station combo" | Medium. **Type choice:** a cable lat tower loaded with plates. I used the cable type `lat-pulldown-machine` with `kind: "plate_loaded"` rather than `plate-loaded-pulldown` (which I read as the lever-arm machine). Orchestrator may want to flip this. Built-in low row. |
| titan-leg-press-hack-squat-machine | `leg-press-machine`, `{lb, plate_loaded}` | leg-press-hack-squat-machine | "2-in-1 Plate-loaded leg press and hack squat machine"; "45-degree angle weight carriage"; "Carriage Bar Weight 80 lb."; "Weight Capacity 1,000 lb." | Medium. Built-in `hack-squat-machine`. The 80 lb carriage weight is NOT used as `baseWeight` (it is a part weight on a 45-degree rail, not a published starting resistance); it is a note. |

Seen in the catalogue listing but not fetched: Cable Tower 10-320 LB Selector (`cable-tower-10-320-lb-selector`), Cable Tower 10-440 LB Plate-Loaded (`plate-loaded-cable-tower`), Preacher Curl Bench, Chest-Supported T-Bar Row, Plate-Loaded Assisted Pull-Up and Dip Machine, Plate-Loaded Seated Dip Machine, half racks, space-saving racks, short squat stands. Good candidates for a later pass.

## No canonical type (not entries)

- Leg Extension & Hamstring Curl Machine (`leg-extension-curl-machine`, page fetched): combination unit.
- Selectorized Leg Extension and Curl Machine (listing only): combination unit.
- Rack Mounted Leg Curl and Extension (T-3/X-3 and TITAN Series): combination, plate-loaded, rack-mounted; "Weight Plate Capacity 275 lb.". Recorded as unmapped feature.
- Inverted Vertical Leg Press Machine (`vertical-leg-press`): "Weight Holder Bar Weight 17 lb.", "Weight Capacity 400 lb."; vertical press is neither pin nor 45-degree sled.
- Stealth Leg Press: rack-mounted leg press / arm press / kickback / dip / sled in one.
- Lever Arm Leg Press: footplate for lever arms.

## Taxonomy requests for the orchestrator

| suggested id | name | category | where seen |
|---|---|---|---|
| `leg-extension-curl-combo` | Leg extension / leg curl combo (plate-loaded or selectorized) | plate_loaded (or selectorized) | Titan Leg Extension & Hamstring Curl Machine; Selectorized Leg Extension and Curl Machine; rack-mounted versions for T-3/X-3 and TITAN Series. Recurs four times at Titan alone. |
| `rack-pulley-system` | Rack-mounted pulley (loading pin, high/low) | cable | T-3 Series Tricep and Lat Pulley System, Low Pulley Add-On, Complete Pulley Package. |
| `lever-arms` | Rack lever arms / jammer arms (and lever-arm leg press plate) | plate_loaded | T-3 page ("Adjustable Lever Arms"); Lever Arm Leg Press – Fits T-3 & X-3. |
| `vertical-leg-press` | Vertical leg press | plate_loaded | Inverted Vertical Leg Press Machine; Vertical Leg Press Attachment for the Smith attachments. |
| `leg-roller` | Rack-mounted leg roller (split-squat pad) | accessory | Rack Mounted Leg Roller (T-2, T-3/X-3, TITAN versions). |

## Pages that failed / limits

- WebFetch `https://titan.fitness/products/t-3-series-power-rack-82-24`: HTTP 429. Not retried; raw curl of the same URL returned 200 and is the source.
- No product page was blocked to curl.
- Prices, sale banners and review counts on the pages were ignored.
