# Technogym: research log (2026-12-15)

## Access: what could and could not be read

- `curl -sL https://www.technogym.com/...` (default user agent) returns **HTTP 403** ("Request blocked", CloudFront) for the home page, every product/category page, the sitemap, robots.txt and the `marketing-support/download` PDFs. No headers were spoofed and no alternate back-end host was used to get round it.
- WebFetch can load technogym.com pages, but only returns a model-written summary. Per the brief, a page that cannot be read in raw text is **not a source**, so **no product web page is cited in `technogym.ts`**. Summary-only readings are listed at the bottom as leads.
- WebFetch saves binary responses to disk. That gave the raw bytes of one official PDF (below). `pdftotext`/poppler are not installed, so text was extracted with macOS PDFKit (`osascript -l JavaScript`, `PDFDocument.string` per page; plus `selectionForRect` on half-pages/columns to resolve two-column layouts).

## Source A (official, raw PDF text): Selection brochure

- URL: `https://www.technogym.com/marketing-support/download/FED0A3EF-1AB0-40AC-860C-AEE74F6EA9B3` (found by web search; fetched with WebFetch, which saved the 7.4 MB PDF; read as extracted text, all 92 pages).
- Identity lines: p1 "SELECTION STRENGTH TRAINING"; p4 "the new Selection generation is now available in two versions, 900 and 700"; last page "0S001416AG-UK 08/26"; "© 2019-2026 Technogym".
- Layout: one machine per page for Selection 900 (PDF pages 30-62, heading `NAME / CODE`, codes `MN?P`); two machines per page for Selection 700 (PDF pages 80-87, codes `MN?C`). For the 700 pages the plain extraction lists both machines' dimension blocks first, so each page was re-extracted as top half / bottom half: each half contains exactly one model code, one dimension block and one `Standard:/Plus:` pair. Those pairings are what the file uses.
- Lines relied on, per machine (identical pattern everywhere), e.g. p30:
  `CHEST PRESS / MNFP` ... `Length: mm 1350 in 53` `Width: mm 1450 in 57` `Height: mm 1690 in 66` `Machine weight: kg 283 lbs 624` `Weight Stack` `Standard: kg 100 lbs 200` `Plus: kg 130 lbs 260`
- Increment: Selection 700 machines print `Smart Pin (2.5 kg - 5 lbs weight stack increment).` per machine (all included 700 models except Lat Machine MNLC and Leg Press MNAC, where the line is absent: no increment recorded). Selection 900 has only a line-level statement (p18): `SMART PIN ... A 2.5 kg/5 lb plate integrated into the top of the weight stack to increase load more gradually.` Because it is not printed per machine, 900 models have **no `increment`**; the statement is a note.

### How the stack was recorded
- The brochure labels one option "Standard" and one "Plus", so `loadSpec.max` = Standard, Plus named in `loadSpecNote` (brief's rule).
- Each option is printed as a kg figure and a lbs figure (e.g. `kg 100 lbs 200`). These are not conversions of each other and nothing was converted here. `loadSpec` uses **kg** (printed first); the lbs figures are quoted in `loadSpecNote`. A gym with the lbs build will see different numbers: this is the main reason confidence is **medium** rather than high.
- No `min` and no plate size are published.

### Models taken from Source A (32)

| id suffix | code | type | Standard / Plus (kg) | mapping note |
|---|---|---|---|---|
| selection-900-chest-press | MNFP | chest-press-machine | 100 / 130 | |
| selection-900-pectoral | MNTP | pec-deck-machine | 100 / 130 | "Elbow pads", "Pectoral": fly machine |
| selection-900-vertical-traction | MNGP | lat-pulldown-machine | 100 / 130 | fixed-arm pulldown, mapped per the task line; note says it is not a cable |
| selection-900-pulldown | MNVP | lat-pulldown-machine | 100 / 130 | fixed-arm pulldown with thigh rollers |
| selection-900-lat-machine | MNLP | lat-pulldown-machine | 100 / 130 | cable + "pulldown bar" |
| selection-900-reverse-fly | MNXP | rear-delt-fly-machine | 65 / 95 | |
| selection-900-low-row | MNHP | row-machine-selectorized | 95 / 125 | "chest pads" |
| selection-900-pulley | MNWP | seated-cable-row-machine | 95 / 125 | "Traditional cable row" |
| selection-900-shoulder-press | MNEP | shoulder-press-machine | 65 / 95 | |
| selection-900-arm-curl | MNRP | biceps-curl-machine | 65 / 95 | |
| selection-900-arm-extension | MNSP | triceps-extension-machine | 70 / 100 | |
| selection-900-abdominal-crunch | MNBP | ab-crunch-machine | 65 / 95 | |
| selection-900-rotary-torso | MNYP | torso-rotation-machine | 65 / 95 | |
| selection-900-lower-back | MNCP | back-extension-machine | 65 / 95 | |
| selection-900-leg-extension | MNJP | leg-extension-machine | 95 / 125 | |
| selection-900-leg-curl | MNIP | seated-leg-curl-machine | 95 / 125 | "traditional seated leg curls" |
| selection-900-prone-leg-curl | MNUP | lying-leg-curl-machine | 65 / 95 | |
| selection-900-leg-press | MNAP | leg-press-machine (stack) | 190 / 250 | "20 degree rail inclination" |
| selection-900-abductor | MNPP | hip-abduction-machine | 70 / 100 | |
| selection-900-adductor | MNQP | hip-adduction-machine | 70 / 100 | |
| selection-900-hip-thrust | MN2P | hip-thrust-machine (stack) | 95 / 125 | type's category is plate_loaded; `kind: "stack"` here |
| selection-900-standing-calf | MN5P | standing-calf-raise-machine | 95 / 125 | |
| selection-700-chest-press | MNFC | chest-press-machine | 90 / 130, inc 2.5 | |
| selection-700-shoulder-press | MNEC | shoulder-press-machine | 65 / 95, inc 2.5 | |
| selection-700-vertical-traction | MNGC | lat-pulldown-machine | 90 / 130, inc 2.5 | fixed-arm |
| selection-700-low-row | MNHC | row-machine-selectorized | 90 / 130, inc 2.5 | |
| selection-700-lat-machine | MNLC | lat-pulldown-machine | 90 / 130 | no Smart Pin line |
| selection-700-abdominal-crunch | MNBC | ab-crunch-machine | 60 / 95, inc 2.5 | |
| selection-700-lower-back | MNCC | back-extension-machine | 65 / 95, inc 2.5 | |
| selection-700-leg-extension | MNJC | leg-extension-machine | 80 / 125, inc 2.5 | |
| selection-700-leg-curl | MNIC | seated-leg-curl-machine | 80 / 125, inc 2.5 | |
| selection-700-leg-press | MNAC | leg-press-machine (stack) | 190 / 250 | no Smart Pin line |

Checks run on the generated file: every evidence fragment (split on " ... ") is present in the extracted PDF text (298 fragments, 0 missing); for all 32 Selection models the first `Standard: kg N` after the model code equals `loadSpec.max`.

### Left out of Source A, and why
- **No canonical type (combo / multi-function):** Selection 700 Dual Leg Curl/Leg Extension MNMC (60 / 75 kg), Dual Abductor/Adductor MNOC (50 / 75 kg), Dual Pectoral/Reverse Fly MNNC (50 / 65 kg), Dual Biceps/Triceps MN6P (65 / 95 kg); Multi Hip MNDP / MNDC; Multi Flight MN3P.
- **Type not clear from the text (not forced):** Delts Machine MNKP / MNKC (probably a lateral raise machine, but the brochure only says "Delts", arms "counterbalanced", muscles: deltoids); Upper Back MN1P (row-like, rear-delt focus); Total Abdominal MNZP ("dual action" crunch); Glute Press MN4P ("unilateral knee and hip extension": not clearly a kickback).
- Printed inconsistencies noted, not corrected: Delts Machine 900 "kg 294 lbs 560"; 700 Lat Machine "kg 190 lbs 467"; 700 Shoulder Press "mm 859 in 39". Dimension notes quote the brochure as printed.
- Lat Machine optional bars (triceps rope, triceps bar, double handle bar) are cable handles, not equipment types: mentioned in a note only.
- No assisted chin/dip ("Easy Chin Dip") machine appears in this brochure.

## Source B (Technogym catalogue pages, hosted by a retailer, raw PDF text): Purestrength

- URL: `https://fitnesssuperstore.info/pdfs/Technogym%20Purestrength%20Product%20Line%20Manual.pdf` (`curl -sL`, 200, 1.1 MB, 14 pages; text via PDFKit, two-column pages re-extracted per column).
- It is a scan-free extract of a Technogym catalogue (page footers "Strength / Plate Loaded / Purestrength", pages 162-175; "Discover more about Purestrength www.technogym.com/purestrength"). PDF XMP dates are 2008-2012, so it describes the **older** generation (codes MG0500, MG5000...). The host is a third-party retailer. Hence **confidence: low** for everything from it.
- Lines relied on, e.g.: `Chest Press MG0500` ... `Machine Weight: kg 164 lbs 362` `Max Load: kg 200 lbs 441`; `Incline Chest Press MG1500` ... `The counterbalance on each arm reduces starting resistance to 500 gr.` ... `Max Load: kg 160 lbs 353`; `Leg Press MG5000` ... `Max Load: kg 480 lbs 1058`.
- The plain extraction interleaves the two columns of page 10 (Pulldown / Wide Chest Press on the left, Incline Chest Press / Low Row on the right); the per-column extraction settles which dimension and Max Load block belongs to which machine (Pulldown 200 kg, Incline Chest Press 160 kg).
- Recording: `loadSpec: { unit: "kg", kind: "plate_loaded" }` only. "Max Load" is plates capacity with no statement about starting resistance, so it is a note, not `max`. "500 gr" starting resistance is quoted in a note and not converted to kg.

### Models taken from Source B (9)
Chest Press MG0500 (plate-loaded-chest-press), Incline Chest Press MG1500 (plate-loaded-incline-press), Shoulder Press MG3500 (plate-loaded-shoulder-press), Low Row MG2500 and Row MG3000 (plate-loaded-row), Pulldown MG2000 (plate-loaded-pulldown), Leg Press MG5000 (leg-press-machine, plate_loaded; lever/rotary design, not a 45° sled: said so in a note), Rear Kick MG4000 (glute-kickback-machine), Olympic Half Rack PG10 (squat-rack; built-in "Multi-angle chin handles" -> pull-up-bar, "Dip handles" -> dip-station; no capacity published, so no `ratedCapacity`).

### Left out of Source B
- Wide Chest Press MG1000 ("Decline movement pattern": could be a chest press, left out rather than guessed), Calf MG4500 (standing vs seated not stated).
- Benches (Olympic Flat PG07, Incline PG01, Decline PG23, Military PG08, Scott PG06, Adjustable PG04, Flat PG14, Lower Back PG05, Adjustable Decline/Ab Crunch PG03): only dimensions/weight are printed, no capacity; outside the priority list. Could be added later from this same PDF as low-confidence entries with no numbers.

## Pages that failed / were not usable
- `https://www.technogym.com/en-US/` and all `/product/`, `/category/` URLs: 403 to curl.
- `https://www.technogym.com/marketing-support/download/F86AEAE5-E141-4282-8645-1EFED4C844F4` (the "Catalogue" link on Pure Strength product pages) and `.../23BB2897-82E9-4601-8A54-B18621AB2EDC`: WebFetch "maxContentLength size of 10485760 exceeded"; curl 403.
- `https://www.technogym.com/marketing-support/download/B9CBB94C-5EA1-4738-AEC2-EDB75B1C1E18`: readable, but it is the Biostrength brochure (motor-driven resistance, not in scope).
- `https://www.technogym.com/en-US/category/element/`, `/category/strength-training/`, `/product/selection-700-leg-curl_MN20.html`: 404 (guessed URLs).
- `https://pdf.archiexpo.com/...`, `https://download.architonic.com/...`: 403 / TLS error to curl; third-party mirrors anyway.
- `https://fitness.hilton.com/media/hbvpdeaf/hospitality_solution_catalogue_digital_version_2025.pdf`: downloads, but its 15 pages are images with no strength specs in text.

## Summary-only leads (NOT in the data; WebFetch model summaries of technogym.com pages)
These need a raw-text read before they can be used.
- Selection 700 Leg Curl page (`/en-GB/product/selection-700-leg-curl_MNIC.html`): summary reported "Standard 80 kg | 176 lbs, Plus 125 kg | 250 lbs", 260 kg machine. The kg figures agree with the brochure; the lbs figure differs from the brochure's "lbs 160" (the web page may print a conversion, the brochure a lbs stack). Unresolved.
- Dual Adjustable Pulley Performance MB43: summary reported "Standard weight stack 35x2 kg | 70x2 lbs", "Plus 50x2 kg | 100x2 lbs", "integrated pull-up bar", "36-position Cable Exit System"; no cable ratio seen. Would map to `cable-crossover` with built-in `pull-up-bar`.
- Cable Crossover MQ0C: summary reported "scalable weight stack options up to 65 kg per side", "a central overhead bar".
- Pure Strength Chest Press MG05 (current): summary reported the same dimensions/machine weight as the old catalogue (150 x 120 x 171.5 cm, 164 kg), "maximum load capacity of 200 kg", starting load "4 kg | 8.8 lb (without plates)" and elsewhere "9 lb per arm".
- Pure Strength category page lists current models incl. Linear Leg Press MG75, Hack Squat MG85, Belt Squat MG86, Hip Thrust MG80, Seated Dip MG55, Standing Leg Curl MG70.
- Multipower MB82 (Smith machine): a search summary reported 225 kg machine weight and a counterbalanced bar, no bar weight.

## Taxonomy requests for the orchestrator
- **Dual (two-exercise) selectorized machines** recur (Selection 700 has four). Suggest either letting a model carry two main types, or ids such as `leg-extension-curl-combo-machine` ("Leg extension / leg curl combo", selectorized), `hip-abduction-adduction-combo-machine` ("Hip abductor / adductor combo", selectorized), `pec-fly-rear-delt-machine` ("Pec fly / reverse fly combo", selectorized; very common across brands), `biceps-triceps-combo-machine`.
- `multi-hip-machine` ("Multi hip", selectorized): Selection 900 MNDP, Selection 700 MNDC.
- `glute-press-machine` / unilateral glute press (Selection 900 Glute Press MN4P), if not meant to fall under `glute-kickback-machine`.
- Clarify whether fixed-arm selectorized pulldowns (Technogym "Vertical Traction", "Pulldown") belong under `lat-pulldown-machine` (category "cable"). They were mapped there per the task line, with a note.

## Unsure / flagged
- kg vs lbs builds: a US gym most likely has the lbs stack (e.g. 200 lbs rather than 100 kg). Only the kg Standard figure is in `loadSpec`; the lbs figure is in `loadSpecNote`.
- Selection 900 increment not recorded (line-level statement only).
- Pectoral -> `pec-deck-machine`, Pulley -> `seated-cable-row-machine`, Rear Kick -> `glute-kickback-machine`, Selection 900 Hip Thrust -> `hip-thrust-machine` with a stack: each judged clear from the quoted text, but they are naming judgements.
- All Pure Strength entries describe the older catalogue generation; current-model figures unconfirmed.
