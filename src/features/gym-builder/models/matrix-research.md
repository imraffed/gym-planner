# Matrix Fitness: model research log

Researched 2026-12-15. Output: `matrix.ts` (25 models, 5 gaps).

## How the sources were read

| Source | How read | Used for |
| --- | --- | --- |
| `https://assets.johnsonhealthtech.com/m/2f2d8d6df24e8b1/original/2026_strength_world_brochure-pdf.pdf` (Matrix "2026 strength world brochure", 29 MB, Johnson Health Tech asset host; link found on the Matrix product page) | `curl -sL`, then raw text extracted locally with macOS PDFKit (no `pdftotext` on this machine). Every brochure page cited in `matrix.ts` (PDF pages 18, 19, 20, 21, 22, 24, 25, 26, 44, 47, 49, 71, 101, 102, 103, 104, 105) was also rendered to an image with PDFKit and looked at, to confirm which title / description / table row belong together. PDF page 48 (functional trainer intro text) was read as raw text only. | Primary source for every model: model code, type, dimensions, weight stack (kg / lbs), feature lines, Smith bar weight. |
| `https://akfit.com/products/<handle>` (AKFIT, Canadian retailer selling Matrix) | `curl -sL` of the Shopify JSON (`/collections/commercial-strength-single-station/products.json`, `/collections/commercial-strength-plate-loaded/products.json`), tags stripped, raw text read. Each cited product URL was then fetched on its own with `curl -sL` (all 18 returned HTTP 200) and the quoted stack / plate-increment / starting-resistance strings were confirmed present in the raw HTML. AKFIT lists Matrix under "Featured Brands"; no statement that it is an authorized Matrix dealer was found in raw text. The product body is a copy of the Matrix spec table (it still carries the Matrix site's markup classes). | Secondary: weight plate increments, incremental-weight system, max training weight, user adjustment range (Ultra); starting resistance (Magnum). The stack weights there match the brochure for every Ultra model used. |
| `https://akfit.com/cdn/shop/files/UltraSeatedLegCurl_IntelligentTrainingItc20_66317_85967_eng_ca_ProductSellSheet.pdf` (Matrix sell sheet hosted by AKFIT, linked from its seated leg curl page) | `curl -sL` + PDFKit raw text | Cross-check only (G7-S72: "TOTAL STACK WEIGHT 90 kg / 200 lbs.", "WEIGHT PLATE INCREMENTS 4.5 kg / 10 lbs", "MAX TRAINING WEIGHT 93.4 kg / 207.5 lbs"). Not listed in `sources`. |
| `https://www.matrixfitness.com/eng/...` product pages (redirect to `world.matrixfitness.com`) | `curl -sL` returns a JavaScript shell with no spec text, so they are NOT cited. WebFetch (rendered summary) was run on five pages as a cross-check only: G7-S72, G7-S70, MG-PL62, MG-PL70, VS-S601. The summaries agreed with the numbers above. | Nothing quoted. |
| `https://www.matrixfitness.com/sitemap.xml` | `curl -sL`, raw | Product URL slugs, used to confirm code-to-name pairs (e.g. `g7-s72-seated-leg-curl`, `mg-pl70-45-degree-leg-press`). |

Not used: the site's data API. A request to it was blocked by the session's permission system and was not retried another way.

## Decisions that apply to every entry

- Unit: the sources print "kg / lbs" pairs. Every number is taken from the lbs side; nothing was converted.
- Selectorized `max` = total stack weight. `increment` = weight plate size, only where a raw-readable page prints it. The add-on incremental weights (2.5 / 5 / 7.5 lbs on Ultra) and the "max training weight" (stack plus add-on, e.g. 207.5 lbs) are in `notes` / `loadSpecNote`, not in `loadSpec`. Flag for a cross-brand ruling: should `max` be the stack or the max training weight?
- Ultra stack options: the brochure says "Choose between Standard and Heavy Weight Stacks" and names "Ultra Base G7-SxxB" and "Ultra Base Heavy Stack G7-SxxBH" versions, but prints one stack figure per G7-Sxx code. That figure is recorded for the G7-Sxx code; the Base versions are not entries. Confidence is medium for this reason.
- Plate-loaded `baseWeight` = "STARTING RESISTANCE" where printed. "MAX TRAINING WEIGHT" is never used as `max` (not stated whether it includes the starting resistance); it is quoted in `loadSpecNote`.
- Dimensions come from the brochure. AKFIT's "static" dimensions differ slightly for a few models (e.g. G7-S34 width 135.5 vs 138.5 cm, G7-S70 193 x 113 x 135 vs 206 x 113 x 152 cm); the brochure figure is used.
- Confidence: high = everything in the entry is from the Matrix brochure and the model has no stated option that changes it; medium = a number in `loadSpec` comes from the retailer copy, or stated options can change the stack.

## Lines relied on, per model

Brochure table rows are `CODE L W H (cm) L W H (in) product-weight kg lbs [stack kg lbs]`.

### Ultra Series (selectorized)
| Model | Brochure row (PDF page) | AKFIT handle and lines | Mapped type |
| --- | --- | --- | --- |
| Seated Leg Curl | `G7-S72 148.5 117 135 58.4 46 53 314.7 694 90 200` (25) | `matrix-seated-leg-curl`: TOTAL STACK WEIGHT 90 kg / 200 lbs.; WEIGHT PLATE INCREMENTS 4.5 kg / 10 lbs; MAX TRAINING WEIGHT 93.4 kg / 207.5 lbs | seated-leg-curl-machine |
| Prone Leg Curl | `G7-S73 173 112 135 68 44 53 271.5 598.5 90 200` (25) | `prone-leg-curl`: 90 kg / 200 lbs.; 4.5 kg / 10 lbs; 93.4 kg / 207.5 lbs | lying-leg-curl-machine |
| Leg Extension | `G7-S71 152.4 125.9 135 60 49.6 53 299.7 661 108 240` (24) | `matrix-leg-extension`: 108 kg / 240 lbs; 4.5 kg / 10 lbs; 111.4 kg / 247.5 lbs | leg-extension-machine |
| Leg Press | `G7-S70 206 113 152 80.9 44.3 59.9 440 970 180 400` (24) | `leg-press`: 180 kg / 400 lbs; 9 kg / 20 lbs; 186.8 kg / 415 lbs; incremental 2.3, 4.5, 6.8 kg / 5, 10, 15 lbs | leg-press-machine (kind stack) |
| Diverging Lat Pulldown | `G7-S33 152 161 195 59.6 63.1 76.7 380 838 108 240` (20) | `matrix-diverging-lat-pulldown`: 108 kg / 240 lbs; 4.5 kg / 10 lbs; 111.4 kg / 247.5 lbs | lat-pulldown-machine |
| Diverging Seated Row | `G7-S34 158 138.5 140.5 62.2 54.5 55.3 344 758.5 108 240` (20) | `matrix-diverging-seated-row`: 108 kg / 240 lbs; 4.5 kg / 10 lbs; 111.4 kg / 247.5 lbs | row-machine-selectorized ("Adjustable chest pad": chest-supported lever row, not a cable row) |
| Converging Chest Press | `G7-S13 168.5 141 135 66.3 55.4 53 343.9 758.5 108 240` (18) | `matrix-converging-chest-press`: 108 kg / 240 lbs; 4.5 kg / 10 lbs; 111.4 kg / 247.5 lbs | chest-press-machine |
| Converging Shoulder Press | `G7-S23 168 146.5 174 66.1 57.6 68.4 275.5 607.5 90 200` (19) | `matrix-converging-shoulder-press`: 90 kg / 200 lbs; 4.5 kg / 10 lbs; 93.4 kg / 207.5 lbs | shoulder-press-machine |
| Pec Fly / Rear Delt | `G7-S22 143.5 193.5 197 56.4 76.1 77.6 322.2 710.5 135 300` (19) | `matrix-rear-delt-pec-fly`: 135 kg / 300 lbs; 4.5 kg / 10 lbs; 138.4 kg / 307.5 lbs; "8 user arm start positions (4 for Pec Fly and 4 for Rear Delt)" | pec-deck-machine + built-in rear-delt-fly-machine (same stack) |
| Independent Biceps Curl | `G7-S40 135 168 135 53 66.2 53 263.6 581.5 90 200` (21) | `independent-biceps-curl`: 90 kg / 200 lbs.; 4.5 kg / 10 lbs; 93.4 kg / 207.5 lbs | biceps-curl-machine |
| Triceps Extension | `G7-S45 144.5 106.5 135 57 42 53 239.2 527.5 81 180` (22) | not listed on AKFIT: no increment recorded | triceps-extension-machine |
| Hip Abductor | `G7-S75 182 173 135 71.6 68 53 272.2 600 90 200` (26) | `hip-abductor`: 90 kg / 200 lbs; 4.5 kg / 10 lbs; 93.4 kg / 207.5 lbs | hip-abduction-machine |
| Hip Adductor | `G7-S74 182 173 135 71.6 67.8 53 270.2 596 90 200` (26) | `hip-adductor`: 90 kg / 200 lbs; 4.5 kg / 10 lbs; 93.4 kg / 207.5 lbs | hip-adduction-machine |

### Versa / MD / Aura (selectorized and cable)
- **Versa Chin / Dip Assist VS-S601** (PDF page 44): rows `VS-S601 ... 307 676 68** 150**`, `VS-S601P ... 310 682 68** 150**`, `VS-S601H ... 307 676 68** 150**`; footnote "**VS-601 comes standard with heavy weight stack". AKFIT `matrix-versa-combo-chin-dip-assist-w-205lbs`: "WEIGHT STACK 68 kg / 150 lbs.", "INCREMENTAL WEIGHT SYSTEM 5 lbs (2.3 kg)", "USER ADJUSTMENT RANGE 2 user start options". Note the AKFIT handle says "205lbs" while its spec table says 150 lbs; the spec table and brochure agree, the handle was ignored. Built-in pull-up-bar and dip-station rest on "Gas-assisted knee platform folds up for unassisted bodyweight exercises". Unsure: whether the orchestrator wants those two as built-ins.
- **Versa Functional Trainer VS-VFT-S18 / S30** (PDF page 49): rows `VS-VFT-S18 111.8 160.0 237.6 44.0 63 93.5 355 782 68 150`, `VS-VFT-S30 122.7 145.8 237.6 48.3 57.4 93.5 369 814 68 150`, `+ VS-VFT60 ... 95 210`; "1:2 pulley ratio provides smooth operation • Standard effective resistance 34 kg / 75 lbs. (per side)"; "Multi-position pull-up handles". Mapped cable-crossover with built-in pull-up-bar. Unsure: the table prints one 150 lbs stack figure and does not say "2 X" (the crossover tables do).
- **MD Adjustable Pulley MD-AP** (PDF page 47, filed under Versa Series): row `MD-AP 107.2 125 228 42.2 49.3 89.8 174 384 68 150`; "35 clearly numbered adjustment points"; "Low starting weight of 2.3 kg / 5 lbs."; "1:2 pulley ratio". Mapped cable-single. The 5 lbs starting weight is a note, not `min` (not stated whether it is the stack setting or the handle resistance).
- **Aura Adjustable Cable Crossover G3-MS20** (PDF page 71): row `G3-MS20 397.4 90 239.6 156.5 35.4 94.3 399 880 2 X 91 2 X 200`; "Pull-up bar with both lat and neutral grips"; "1:2 pulley ratio provides smooth operation". Mapped cable-crossover with built-in pull-up-bar.

### Magnum (plate loaded)
| Model | Brochure row (PDF page) | Load lines | Mapped type |
| --- | --- | --- | --- |
| Smith Machine | `MG-PL62 110.5 231.1 245.1 43.5 91 96.5 270 569` (104) | Brochure: "Counterbalanced 11.3-kg / 25-lb. bar takeoff for low starting resistance" -> baseWeight 25 | smith-machine |
| 45-Degree Leg Press | `MG-PL70 229 171 158 90 67.5 62.25 274 604` (104) | AKFIT `matrix-mg-45-degree-leg-press`: STARTING RESISTANCE 75.7 kg / 167 lbs.; MAX TRAINING WEIGHT 490 kg / 1080 lbs. | leg-press-machine (kind plate_loaded) |
| Hack Squat | `MG-PL71 228.2 150 144.6 90 59 57 270 595` (105) | AKFIT `matrix-mg-hack-squat`: STARTING RESISTANCE 47.6 kg / 105 lbs; MAX. TRAINING WEIGHT 245 kg / 540 lbs | hack-squat-machine |
| Vertical Bench Press | `MG-PL12 146.5 168.5 199.5 58 66.5 78.5 196 432` (101) | none published in a raw-readable source | plate-loaded-chest-press |
| Incline Bench Press | `MG-PL14 208.2 143.2 129.6 82 56.5 51 147.5 325` (102) | none published in a raw-readable source | plate-loaded-incline-press |
| Shoulder Press | `MG-PL23 161.3 160 118.1 63.5 63 46.5 118 260` (102) | AKFIT `matrix-mg-shoulder-press`: STARTING RESISTANCE 5.4 kg / 12 lbs; MAX. TRAINING WEIGHT 204 kg / 450 lbs | plate-loaded-shoulder-press |
| Seated Row | `MG-PL34 152.4 139.7 106.7 60 55 42 118 260` (103) | AKFIT `matrix-mg-seated-row`: STARTING RESISTANCE 11.3 kg / 25 lbs; MAX. TRAINING WEIGHT 245 kg / 540 lbs | plate-loaded-row |
| Lat Pulldown | `MG-PL33 182.9 123.2 190.5 72 48.5 75 128 282` (103) | AKFIT `matrix-mg-lat-pulldown`: STARTING RESISTANCE N/A; MAX. TRAINING WEIGHT 245 kg / 540 lbs | plate-loaded-pulldown |

The feature notes for MG-PL33 and MG-PL34 are quoted from AKFIT; the brochure page (103) carries the same lines.

## Left out, and why
- Ultra Triceps Press G7-S42 (265 lbs): a pressing (dip-style) machine, not clearly `triceps-extension-machine`; the Triceps Extension G7-S45 was used instead.
- Ultra Dependent Arm Curl G7-S41, Lateral Raise G7-S21, Abdominal Crunch, Back Extension, Rotary Torso, Calf Extension, Glute, Hip Thrust: canonical types exist and stack weights are in the brochure, but they were outside the priority list.
- Ultra Base (B / BH), Versa single stations, Aura, Go, G1 lines, Aura and Go functional trainers, racks and benches: see GAPS in `matrix.ts`. Their stack weights are in the same brochure and can be added from it.
- Attachments: none recorded. No raw-readable page lists an add-on that maps to a canonical type for these models (the brochure's options are consoles, handle packages, increment weights, storage).

## No canonical type
- Versa dual stations: Leg Extension / Seated Leg Curl (VS-S711), MD Leg Extension / Curl (MD-S711), Lat Pulldown / Seated Row (VS-S331), Bicep / Tricep (VS-S401), Multi-Press (VS-S131), Ab / Low Back (VS-S531), Hip Abductor / Adductor (VS-S74): each is one stack serving two canonical types. Not entered as models.
- Multi-stations (Aura / G1 4-, 5-, 8-stack; G1 3-stack multi-gym).
- Magnum Squat / Lunge (MG-PL79), Glute Trainer (MG-PL78), Reverse Back Extension (MG-405), Kneeling Leg Curl (MG-PL72), Reclining Leg Extension (MG-PL73, plate loaded), Elevated Biceps Curl (MG-PL41, plate loaded).

## Taxonomy requests for the orchestrator
- A way to enter a dual-function selectorized machine as one item (seen: Versa VS-S711, VS-S331, VS-S401, VS-S74, VS-S531; Ultra G7-S22 was entered as pec deck + built-in rear delt).
- `triceps-press-machine` (seated dip / triceps press, selectorized). Seen: Ultra G7-S42, Go GO-S42, Versa VS-S42.
- `plate-loaded-leg-extension` and `plate-loaded-leg-curl` (plate_loaded). Seen: Magnum MG-PL73, MG-PL72, Varsity VY-401, VY-402.
- `plate-loaded-biceps-curl` (plate_loaded). Seen: Magnum MG-PL41, Varsity VY-431.
- `reverse-hyper` (plate_loaded). Seen: Magnum MG-405.

## Pages that failed
- All `matrixfitness.com` product pages under plain curl (JavaScript shell).
- `Read` of the brochure PDF (no `pdftoppm`); worked around with PDFKit text extraction and page rendering.
- `https://cdn.shopify.com/s/files/1/0549/5000/2877/files/Ultra_Leg_Extension.pdf` downloaded, but its text extracts with labels and values in separate runs and the storefront it belongs to was not identified: not used.
