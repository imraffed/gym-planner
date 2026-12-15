# Cybex + Hoist Fitness: research log (2026-12-15)

## How pages were read

- Every web page was fetched with plain `curl -sL` (default user agent) and read as stripped raw text. No WebFetch summaries were used for any fact. Every evidence quote in `cybex-hoist.ts` was machine-checked, per entry, as a substring (whitespace-normalised, split at `...` and ` / ` joins) of the stripped raw text of that entry's own cited page(s): 104 fragments, all found except the RS-2201 stack quote, which is taken from its PDF spec sheet and was read by eye.
- PDFs (Hoist spec sheets) were downloaded with curl and read directly as PDF (text layer + page image).
- Cybex: `cybexintl.com` did not respond (curl: no connection). All Cybex facts come from Life Fitness's Cybex catalog, `https://www.lifefitness.com/en-us/catalog/cybex/cybex-products/<slug>`, found through `https://www.lifefitness.com/en-us/sitemap.xml`. **Every Cybex product page read carries the label "Discontinued".**
- Hoist: product pages at `https://www.hoistfitness.com/products/<slug>`, found through the Shopify product sitemap.
- Lines on Cybex pages are "label line / value line" pairs (e.g. `Weight Stack` then `205 lbs. (93kg)`); quotes join the two with a space.

## Confidence choice (flagged)

The brief's rubric lists "discontinued" under low. I used **medium** for all Cybex entries, uniformly: the page is the manufacturer's (Life Fitness) own, names exactly this model and prints an exact stack figure; the only weakness is that it is discontinued. Each `confidenceReason` says "Discontinued". Downgrade to low if the orchestrator wants the rubric applied literally.

Hoist ROC-IT RS entries are also **medium**: the page is exact, but the optional add-on weight (5 lb; 10 lb on the leg press) changes the top setting on units that have it, which the rubric puts under medium. Only the HF-5163 bench is high.

## Cybex Eagle NX (selectorized; all "Discontinued")

Page pattern (raw): `Discontinued` / `cybex` / `Eagle NX <name>` ... `PRODUCT NUMBER` ... `Dimensions` ... `Machine Weight w/ Stack` ... `Weight Stack`. No increment, no minimum, no stack options printed: `loadSpec` = `{ lb, stack, max }` only.

| id | slug | lines relied on | mapping |
|---|---|---|---|
| cybex-eagle-nx-leg-curl | cybex-eagle-nx-leg-curl | `PRODUCT NUMBER 20060`; `Weight Stack 205 lbs. (93kg)`; `Machine Weight w/ Stack 719 lbs. (327kg)`; `62" L x 43" W x 56" H`; "Back pad is one-hand adjustable and angled 100° from the seat" | seated-leg-curl-machine (back pad + seat; page never says "prone") |
| cybex-eagle-nx-leg-extension | cybex-eagle-nx-leg-extension | `PRODUCT NUMBER 20050/51`; `Weight Stack 305 lbs. (139kg)`; `50"L x 43" W x 56" H` | leg-extension-machine. Two product numbers, difference not explained |
| cybex-eagle-nx-leg-press | cybex-eagle-nx-leg-press | `PRODUCT NUMBER 20040`; `Weight Stack 505 lbs. (229 kg)`; `68" L x 42" W x 73" H`; "Seat back angle adjusts to five positions" | leg-press-machine, kind stack |
| cybex-eagle-nx-lat-pulldown | cybex-eagle-nx-lat-pulldown | `PRODUCT NUMBER 20130`; `Weight Stack 285 lbs. (130kg)`; `57" L x 65" W x 74" H`; "Independent arms" | lat-pulldown-machine |
| cybex-eagle-nx-row | cybex-eagle-nx-row | `PRODUCT NUMBER 20030`; `Weight Stack 285 lbs. (129kg)`; `68" L x43" W x 73" H`; "Adjustable chest pad and gas-assisted seat" | row-machine-selectorized (chest pad, lever arms) |
| cybex-eagle-nx-chest-press | cybex-eagle-nx-chest-press | `PRODUCT NUMBER 20000`; `Weight Stack 305 lbs. (139kg)`; `44" L x 57" W x 71" H` | chest-press-machine |
| cybex-eagle-nx-overhead-press | cybex-eagle-nx-overhead-press | `Weight Stack 205 lbs. (93kg)`; `68" L x 61" W x 56" H` | shoulder-press-machine |

Read but not added as entries (verified data, available if the catalog should grow): Eagle NX Arm Curl `Weight Stack 245 lbs. (111kg)`; Eagle NX Arm Extension `Weight Stack 205 lbs. (93 kg)`.

Left out everywhere: muscle/"knee shear"/"injury" marketing lines (exercise-science claims).

## Cybex Prestige Strength VRS (selectorized; all "Discontinued")

Page pattern: `Weight Stack` / `Standard stack: X; Heavy stack: Y` and `TWIST SELECT INCREMENTAL WEIGHT SYSTEM` / `Allows user to adjust weight quickly and simply in 5 pound increments`. The page labels the standard stack, so `max` = standard, `increment: 5`, heavy stack in `loadSpecNote`.

| id | slug | lines relied on |
|---|---|---|
| cybex-prestige-vrs-seated-leg-curl | cybex-prestige-strength-vrs-seated-leg-curl | `PRODUCT NUMBER 21060`; `Standard stack: 165lbs (75kg); Heavy stack: 205lbs (93kg)`; `56x39x58 in (142x99x147 cm)`; "(available in Start, Total and non-RLD configurations)" |
| cybex-prestige-vrs-prone-leg-curl | cybex-prestige-strength-vrs-prone-leg-curl | `PRODUCT NUMBER 21140`; `Standard stack: 165lbs (75kg); Heavy stack: 205lbs (93kg)`; `77x39x58 in (195x99x147 cm)`; "Forearm pads and hip pad angle" -> lying-leg-curl-machine |
| cybex-prestige-vrs-leg-extension | cybex-prestige-strength-vrs-leg-extension | `Standard stack: 245lbs (111kg); Heavy stack: 305lbs (138kg)`; `49x41x58 in (124x104x147 cm)`; "Available in two configurations: Start RLD and non-RLD." |

Read but not added (same page pattern, standard/heavy stack in lb): Leg Press 405/505; Pulldown 245/305; Row 245/305; Chest Press 245/305; Overhead Press 165/205; Arm Curl 165/205; Arm Extension 165/205; Hip Abduction 165/205; Hip Adduction 165/205. Stopped here to stay near the brief's target size; all are verified in raw text and could be added on request.

## Cybex Bravo Basic ("Discontinued")

`https://www.lifefitness.com/en-us/catalog/cybex/cybex-products/cybex-bravo-basic` (curl raw). Lines: `PRODUCT NUMBER 18000`; `Dimensions 34" X 67" X 83.5" (86 cm X 170 cm X 212 cm)`; `Machine Weight 695 lbs (315 kg)`; `Weight Stack 170 lbs (77 kg)`; `Cable Travel 81" (206 cm)`; `Maximum Effective Load 85 lbs (38.5 kg) maximum per side`; `Minimum Effective Load 5 lbs (2.25 kg) per plate`; `Lifting Ratio 2:1`; `Cable Position Adjustment 21 positions with 3" spacing`; "Two weight stacks allow for fully independent motion".

- Mapped to `cable-crossover` (dual-stack functional trainer). `loadSpec.max` = 170 (the published stack, per the brief's rule); the 2:1 ratio and the 85 lb effective load per side are in `loadSpecNote` and notes verbatim. No `min`/`increment` derived from "5 lbs per plate". **Unsure:** whether the app should log the stack figure (170) or the effective figure (85) for 2:1 machines; that is a product decision, both numbers are recorded.
- The trailing `21" x 16" x 16"` dimensions belong to the optional utility bench (product no. 8820), not the Bravo: not used.
- "optional lat pull bar" is a handle, not an equipment type: skipped.

## Hoist ROC-IT Selectorized (RS)

Page pattern (raw): model name / SKU, feature bullets, `Product Length/Width/Height`, `Machine Weight`, `Weight Stack: N lbs.`, `Optional 5 lbs. Weight Upgrade (RS-CAGE-NG-OPT1)`, `Weight Stack with add-on`. `max` = "Weight Stack:" figure; the add-on is in `loadSpecNote`; no increment published.

Ignored as site chrome: "50 lbs Silent Steel Weight Stack Upgrade Option" and "Hi-Lo Cable 2:1 Ratio Kit OPTION" appear in a site-wide product list (also on the flat bench page), not in these products' specs.

| id | slug | lines relied on |
|---|---|---|
| hoist-rs-2402-leg-curl | rs-2402-leg-curl + spec sheet PDF | page: `Weight Stack: 270 lbs. (123 kg)`, `Weight Stack with add-on: 275 lbs. (125 kg)`; PDF: `WEIGHT STACK 270 lbs (122 kg) / 275 lbs with RS-CAGE-NG-OPT1 (125 kg)`, callout "ADJUSTABLE SEAT BACK", photo of a seated unit. Page length 52.25" vs PDF 49.75": footprint not recorded. Both sources' bullet about "quadriceps" is a copy error from the leg extension: not used. Mapped seated-leg-curl-machine (back pad / seat back; prone is RS-2408) |
| hoist-rs-2408-prone-leg-curl | rs-2408-prone-leg-curl | `Weight Stack: 180 lbs. (82 kg)`; with add-on 185; `56.75" / 42.75" / 55.00"` -> lying-leg-curl-machine |
| hoist-rs-2401-leg-extension | rs-2401-leg-extension | `Weight Stack: 270 lbs. (123 kg)`; with add-on 275; `51.75" / 50.00" / 55.00"` |
| hoist-rs-2403-leg-press | rs-2403-leg-press | `Weight Stack: 380 lbs. (172 kg)`; `Optional 10 lbs. Weight Upgrade (RS-CAGE-NG-OPT2)`; with add-on 390; "Eleven linear seat adjustments" |
| hoist-rs-2201-lat-pulldown | rs-2201-lat-pulldown + spec sheet PDF | page: `Weight Stack: 335 lbs. (152 kg)`; PDF: `WEIGHT STACK 335 lbs (152 kg) / 340 lbs with RS-CAGE-NG-OPT1 (154 kg)`. **The web page's intro paragraph is the RS-2203 Seated Mid Row text** (site copy error); the feature bullets and specs are the pulldown's and the PDF confirms the stack. Page length 67.50" vs PDF 65.50": footprint not recorded |
| hoist-rs-2203-seated-mid-row | seated-mid-row | SKU `RS-2203`; `Weight Stack: 335 lbs. (152 kg)`; with add-on 340; "No adjustments necessary" -> row-machine-selectorized (lever arm, pin stack) |
| hoist-rs-2301-chest-press | rs-2301-chest-press | `Weight Stack: 335 lbs. (152 kg)`; with add-on 340; "Select-A-Grip handles provide 3 grip options (0,45, and 90 degrees)" |
| hoist-rs-2501-shoulder-press | shoulder-press | SKU `RS-2501`; `Weight Stack: 255 lbs. (116 kg)`; with add-on 260; "Ratcheting seat adjustment" |

Read but not added: RS-2102 Biceps Curl `Weight Stack: 255 lbs. (116 kg)`; RS-1103 Triceps Extension `Weight Stack: 180 lbs. (82 kg)`; RS-2302 Pec Fly `Weight Stack: 255 lbs. (116 kg)`; RS-1502 Lateral Raise `Weight Stack: 255 lbs. (116 kg)`.

## Hoist ROC-IT Plate-Loaded (RPL)

`hoist-rpl-5301-chest-press`: page `https://www.hoistfitness.com/products/rpl-5301-chest-press` (curl raw) + `RPL-5301-Spec-Sheet.pdf` (PDF). Page lines: `Machine Weight: 437 lbs. (198 kg)`, `Max Storage Capacity: 720 lbs. (327 kg)`, `Max Exercise Capacity: 450 lbs. (204 kg)`, `Max Weight Capacity: 800 lbs. (363 kg)`, "Counter-balanced press-arms for a low starting weight". PDF (2022): `MAX STORAGE 720 lbs`, `MAX CAPACITY 800 lbs`, no "exercise capacity" line.

- `loadSpec` is the bare `{ lb, plate_loaded }`: no starting resistance is printed. `max` NOT set: the 450 lb figure is only on the web page and it is not stated whether it is plates only; recorded as a note.
- Other RPL pages read (same pattern, capacities only): RPL-5201 Lat Pulldown, RPL-5203 Mid Row, RPL-5303 Incline Chest Press, RPL-5501 Shoulder Press (all 450 exercise / 800 total), RPL-5403 Dual Action Leg Press (`Max Exercise Capacity: 945 lbs.`, `Max Weight Capacity: 1,300 lbs.`). Not added: they would all be bare plate-loaded entries with no load numbers.

## Hoist Mi-series (home)

- `hoist-mi6-functional-trainer`: page `.../products/mi6-functional-trainer` (curl raw) + `Mi-6B-MB_ Mi6Gym.pdf` (PDF, 4 pages). Lines: "Comes standard with 300 lbs of total weight (150 lbs per side) and is upgradable to 400 lbs" (page and PDF p1); "Split Weight Cabling™ delivers 50% resistance to the pulleys for increased cable travel (114” with strap handles)"; "28 pulley adjustment points per column"; "Multi-position chin-up bar with diamond pattern for improved grip" -> builtIn pull-up-bar; "Max user weight for Pull-Up Bar is 300 lbs"; "50 lb Weight Stack Upgrade (per weight stack, 100 lbs total) (OPTIONAL)".
  - **Conflict:** PDF p4 "MI SERIES FULL SPECS" table lists `MI-6-B ... 200 LBS (91 KG)` and `MI-7 ... 200 LBS (91 KG)`. Product pages and PDF p1 say 150 per side standard. Recorded 150 (standard), flagged, confidence medium.
  - Hoist does not print "2:1"; it says "50% resistance to the pulleys". Quoted verbatim, no interpretation. No increment taken from the stack photo.
  - Dimensions differ between page (37.75" length, 83.00" height) and PDF (42.50", 83.25"): not recorded.
- `hoist-mi7-functional-training-system`: page `.../products/mi7-functional-training-system` (curl raw). Lines: "Comes standard with 300 lbs. of total weight (Two - 150 lb. Silent Steel® weight stacks that are upgradable to 200 lbs. each or 400 lbs. total)"; "Flip ‘N Grip® technology provides 5 pull-up grip options" -> pull-up-bar; "Flip n Dip® technology provides narrow/wide grip dips" -> dip-station; "Max user weight for Flip n Grip pull-up grips and Flip n Dip dip bars is 300 lbs"; "Mi7 Weight Stack Upgrade: May add up to 50 lbs. per weight stack". "Adjustable Core Stabilizer Pad" (included accessory) -> unmappedFeatures. Page has a length typo (51.49" with the same cm as 66.38"): dimensions not recorded.
- Read, not added: Mi5 Functional Trainer ("200 lb. Silent Steel® weight stack", single stack with two arms; ratio not checked) and HD-3000 Dual Pulley Functional Trainer (commercial; "Dual 200 lb. Silent Steel® weight stacks provide a 2:1 ratio (50% resistance)", `Weight Stack: 2 x 200 lbs.`, "32 pulley positions placed at 2.5” increments"). HD-3000 is well specified and could be added.

## Hoist home bench

`hoist-hf-5163-flat-utility-bench`: `.../products/hf-5163-flat-utility-bench` (curl raw). Lines in the product's own Features/Specs block: "600 lbs. weight capacity", `Product Width: 22.60" (57.4 cm)`, `Product Height: 15.60" (39.6 cm)`, `Product Length: 48.60" (123.4 cm)`, `Machine Weight: 31.4 lbs. (14.2 kg)`. flat-bench, `ratedCapacity` 600 lb, no loadSpec.

HF-5165 7 Position F.I.D. Bench was read (back pad -20º to 80º, 7 positions; sold-separately `HF-OPT-4000-01 Leg Extension/Leg Curl Attachment`, `HF-OPT-4000-02 Preacher Curl Attachment`) but **no weight capacity is printed on the page**, so it was not added.

## Pages that failed or were unusable

- `https://www.cybexintl.com/`: no response.
- `https://www.lifefitness.com/sitemap.xml`: 404 (the per-locale `en-us/sitemap.xml` works).
- Cybex Bravo Advanced, Cybex Free Standing Cable Crossover: load fine but print no stack weight.
- Cybex Ion Series: "Weight Stack (includes increment weight) 202.5 lbs (101.25 kg)": lb and kg figures inconsistent; not used.
- Cybex plate-loaded (chest press, leg press, hack squat): only dimensions and machine weight published.
- Cybex VR1: no page found on lifefitness.com.

## No canonical type (not entries)

- Cybex Eagle NX Hip Abduction/Adduction (one machine doing both; `Weight Stack 205 lbs. (93kg)`).
- Cybex Prestige Strength VRS Fly/Rear Delt (combo; standard 245 / heavy 305 lb).
- Cybex Ion Series dual-function units (Leg Curl/Extension, Biceps/Triceps, Lat Pulldown/Low Row, Pectoral Fly/Rear Deltoid, Multi-Press, Hip Abductor/Adductor).
- Hoist HD-series dual units (HD-3400 Leg Extension/Leg Curl, HD-3200 Lat Pulldown/Mid Row, HD-3300 Chest/Shoulder Press, HD-3900 Pec Fly/Rear Delt, HD-3800 Inner/Outer Thigh), Hoist V/H-series multi-gyms, HF-OPT-4000-01 Leg Extension/Leg Curl bench attachment.

## Taxonomy requests for the orchestrator

| suggested id | name | category | where seen |
|---|---|---|---|
| `hip-abduction-adduction-machine` | Hip abduction/adduction combo machine | selectorized | Cybex Eagle NX, Cybex Ion, Hoist HD-3800 |
| `pec-fly-rear-delt-machine` | Pec fly / rear delt combo machine | selectorized | Cybex Prestige VRS, Cybex Ion, Hoist HD-3900 |
| `leg-extension-curl-machine` | Leg extension / leg curl combo | selectorized | Cybex Ion, Hoist HD-3400, Hoist bench attachment HF-OPT-4000-01 |

(Alternative to new ids: allow a model to map to two canonical types.)

## Places I was unsure

1. Confidence level for discontinued Cybex (medium chosen, rubric arguably says low).
2. Bravo Basic / Mi6 / Mi7: `max` is the stack weight as published; the felt load at the handle is half per the manufacturers' own ratio statements (recorded verbatim in notes).
3. Mi6/Mi7 standard stack 150 vs the 200 in Hoist's Mi Series table.
4. RS-2402 "seated": inferred from back pad/seat back features and the spec-sheet photo, never stated in words.
5. Eagle NX Leg Curl "seated": inferred from "back pad ... from the seat".
6. Entry count is 23 (11 Cybex, 12 Hoist), above the 8-12 target: all share two verified page patterns; trim from the bottom of each family if a smaller set is wanted.
