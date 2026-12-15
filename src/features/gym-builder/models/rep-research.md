# REP Fitness: research log (retrieved 2026-12-15)

## Method
- Product list taken from `https://repfitness.com/sitemap.xml` -> `sitemap_products_1.xml` (curl raw).
- Every cited page was fetched with plain `curl -sL https://repfitness.com/products/<handle>` (default user agent) and read as
  tag-stripped raw text (scripts/styles removed). The Shopify `<handle>.json` was also fetched for titles/variants/SKUs; its
  `body_html` is empty for most products (specs live in the theme HTML), so all quotes come from the stripped HTML text.
- WebFetch was NOT used for any page (no model-written summaries are relied on). WebSearch was not used.
- After writing `rep.ts`, a script split every `evidence` / `loadSpecEvidence` string on ` [...] ` and ` | ` and searched each
  segment in the stripped page text: 264 of 275 segments match verbatim (whitespace-normalised). The 11 non-matches are my own
  framing around verbatim quotes (package labels such as "(Entry-Level)", "High-End package inclusions:", and the appended
  "(Landmine page variants: ...)" which comes from the landmine product JSON variant titles).
- "Label: value" evidence is a Tech Specs table row (label and value are adjacent lines on the page).
- `ratedCapacity` evidence for 1,000 lb items carries a trailing `[= 1000 lb]`: the page prints "1,000lbs" with no space, which
  the test's number parser does not read as 1000. The bracket is my annotation, not page text.
- The site returned HTTP 429 during the first bulk fetch; affected pages were re-fetched slowly and all pages cited returned 200.

## Models

### rep-pr-1100-power-rack (squat-rack, high)
- `/products/pr-1100-power-rack` (curl raw). Relied on: "Rackable Capacity 700lbs"; "Rack Height 85\" / Width 58.1\" / Depth 48.5\"";
  "Material 2x2\" 14-Gauge Steel", "Hole Spacing 3\"", "Hole Size 1\""; "This rack comes equipped with a multi-grip pull-up arch ...";
  "Add attachments: dip, lat and low row, weight storage, landmine, weight horns, cannonball grips, ...".
- `/products/dip-station-1000-series`: "capacity of 400lbs. The attachment is available for the PR-1000, PR-1050, and PR-1100".
- `/products/selectorized-lat-pulldown-1000-series`: "compatible with the PR-1000 and PR-1100 racks ... 200lb weight stack with a 1:1
  ratio ... can be upgraded to 250lbs. Quickly move between 10lb weight increments". -> two parts (lat pulldown + low row), stack max 200, increment 10.
- `/products/1000-series-lat-pulldown` (plate-loaded): "attaches to a PR-1000 or PR-1100 ... 1:1 ratio"; "The weight horn can handle 450lbs".
  -> two parts, `plate_loaded` with no numbers (trolley weight 5.8lbs is published but not stated as a starting resistance, so not used as baseWeight).
- `/products/power-rack-landmine-attachment`: page has no description text; product JSON variants are "4000" (PRA-4300) and "5000/1000" (PRA-5300).
- Left out: weight storage, weight horns, cannonball grips, safeties, J-cups (not equipment types).

### rep-pr-4000-power-rack / rep-pr-5000-power-rack (squat-rack, medium)
- `/products/pr-4000-rack-builder`, `/products/pr-5000-rack-builder` (curl raw): steel, hole size/spacing, width 50.8", height and depth
  options, "1,000lbs rackable capacity", bolt-down FAQ.
- `/products/pr-4000-power-rack-pre-selected`, `/products/pr-5000-power-rack-pre-selected`: package inclusions. Every package includes a
  pull-up bar (1.25" or Multi-Grip) -> `builtIn` pull-up-bar. Unsure: a rack configured in the Rack Builder has whichever bar the buyer picks;
  the builder page text does not say a bar is mandatory. Flagged in `confidenceReason`.
- `/products/dip-station`: "available for the PR-4000 and PR-5000 power racks", 400lbs. `/products/drop-in-dip-attachment`: "4000 or 5000 series
  power rack", 810lbs; FAQ "only compatible with our PR-4000, PR-5000, Omni, and Apollo racks". `/products/dip-attachment-2-0`: "designed to
  elevate 5000 Series power racks", "500lb weight limit" -> PR-5000 only.
- `/products/4000-5000-series-lat-pulldown` (selectorized): "compatible with the PR-4000, PR-5000, Omni, and Apollo racks ... 200lbs weight
  stack with 1:1 ratio ... upgraded to 300lbs ... 10lbs weight increments" -> stack max 200, increment 10 (200 is the base stack; 300 is a paid upgrade).
- `/products/lat-and-low-attachment-4000-5000` (plate-loaded): "attaches to a PR-4000, PR-5000, Omni, or Apollo half rack ... 1:1 ratio";
  "Weight Horn Capacity: Max load ~ 600lbs Of Iron Plates Or ~300lbs Of Bumpers"; "Unloaded Carriage Weight 11lbs" (not used as baseWeight:
  the page does not call it a starting resistance).
- `/products/ares-2-0-builder`: "Only the PR-4000 and PR-5000 power racks are compatible"; "weight stacks are 260lbs each with the option to
  upgrade them to 310lbs each"; "2:1 cable ratio, which means 100lbs feels like 50lbs"; "integrated lat pulldown feature, as well as a seated row".
  Mapping decision: Ares 2.0 = three parts: `cable-crossover` (dual adjustable trolleys, stack max 260), `lat-pulldown-machine`,
  `seated-cable-row-machine` (no loadSpec on the last two: no increment and no separate ratio for those cables was read).
- `/products/athena-builder`: side-mount functional trainer for PR-4000/PR-5000, "left, right, or dual-sided"; 2:1; plate-loaded (max 540lbs)
  or selectorized (170lbs stack, 220lbs upgrade); "not compatible with ... OMNI, Apollo ... or with a 4-post PR-4000".
  Mapping decision: dual-sided -> `cable-crossover`, single-sided -> `cable-single`; no loadSpec (two versions, no standard named).
- `/products/smith-machine-rack-attachment`: "integrate ... onto your current PR-5000 or PR-4000 power cage"; "Barbell Starting Weight 33lb / 15kg";
  "Weight Capacity 450lb / 200kg" / "rated for 450 lb max loading" (unclear whether it includes the bar -> no max); "There is no counterbalance";
  "not compatible with the Omni Rack or the Apollo Half Rack". -> `smith-machine` part, plate_loaded, baseWeight 33.
- `/products/belt-squat`, `/products/iso-arms`: -> `unmappedFeatures` (see taxonomy notes).
- `/products/multi-grip-pull-up-bar`: "compatible with the PR-4000, PR-5000, Omni, and Apollo racks".

### rep-apollo-half-rack / rep-omni-rack (squat-rack, medium)
- `/products/apollo-rack-builder`, `/products/omni-rack-builder` (curl raw): specs tables, "1,000lbs rackable capacity", flat-foot base,
  compatibility FAQs/notes (Apollo: not Ares, not Belt Squat, ISO Arms yes, lat/low row yes; Omni: "not compatible with the Belt Squat, Ares, or Athena").
- Pull-up bar listed as an ATTACHMENT (not built-in): neither page states a bar is included with every unit.
- Apollo landmine rests on "works with all 5000 Series attachments except for the Belt Squat and Ares Cable Attachment" (series-level). Not added for Omni
  (its page only says "a ton of 5000 Series attachments").
- Dip Station (single-upright) not listed for Apollo/Omni: its page names only PR-4000/PR-5000.

### rep-sr-4000-squat-rack (squat-rack, medium)
- `/products/sr-4000-squat-rack-builder`: "Rackable Capacity 1,000lbs", heights 96"/103", "comes with your choice of PR-4000 J-cups and PR-4000 Pull-Up Bar"
  (-> builtIn pull-up-bar), compatible with "Iso Arms, Dip Station, Spotter Arms", landmine FAQ, "not compatible with any cable rack attachment".

### rep-altitude-power-rack (squat-rack, medium)
- `/products/altitude-power-rack`: "max rack capacity of 700 lb (318 kg)", 2"x2" 14-gauge, heights 83"/90", inclusions list (multi-grip pull-up bar),
  four configurations (rack / + Smith / + cable / + both). Smith attachment -> `smith-machine` attachment without loadSpec; cable attachment left unmapped
  because its own page (type, stack, ratio) was not fetched.

### Benches
- `/products/fb-5000-competition-flat-bench` (flat-bench, high): Weight Capacity 1,000lbs, 16.9" high, pad 12"/13.75" x 48".
- `/products/fb-3000-flat-bench` (flat-bench, high): Weight Capacity 700lbs, 18" high, 40lbs.
- `/products/ab-3000-fid-adjustable-bench` (adjustable-bench, high; page title "AB-3000 2.0"): 1,000lbs, angle lists, built-in leg rollers (kept as a note).
- `/products/ab-5200-2-0` (adjustable-bench, high): 1,000lbs, angle lists, decline only with adjustable post, not compatible with Leg Roller Attachment.
- `/products/blackwing-adjustable-bench` (adjustable-bench, high): 1,000lbs, angle lists, ZeroGap, optional Leg Roller Attachment (unmapped).

### Bars
- `/products/colorado-bar-20kg` (barbell, high): "Weight 20kg (44.1lbs)" -> baseWeight 20 kg. "Static Rating 1,500lbs" kept as a note (no max).
- `/products/curl-bar` (ez-curl-bar, high): "Weight 30lbs". `/products/rackable-curl-bar` (ez-curl-bar, high): "Weight 35lbs". No capacity published.
- `/products/trap-bar` (trap-bar, high): "weighs 55lbs and has a static capacity of 500lbs" -> baseWeight 55, no max (unclear if it includes the bar).
- `/products/open-trap-bar` (trap-bar, medium): frame 58.4lbs + handle pair 12.8-34.0lbs -> bare `{unit, kind}`; weights in `loadSpecNote`.

### Cable machines
- `/products/arcadia-functional-trainer` (cable-crossover, high): "Actual Stack Weight Per Side 170lbs", "Ratio 2:1", FAQ "minimum usable weight on each
  side is 20lbs (feels like 10lbs) and the maximum is 170lbs (feels like 85lbs) on the base stack and 220lbs ... with the upgraded stack",
  "10lb weight increases that feel like 5lbs". -> stack min 20, max 170, increment 10 (actual stack numbers, not felt weight). The Tech Specs row
  "Minimum Usable Weight Per Side 10lbs" is the felt figure (consistent with the FAQ). Built-in multi-grip pull-up bar.
- `/products/arcadia-max-functional-trainer` (cable-crossover, high): "Actual Weight Stack Per Side 220lbs Standard", "10lb increment weight stacks
  (feels like 5lbs)", upgrade 270lbs. Minimum only published as felt ("feels like 10lbs") -> no min. Built-in multi-grip pull-up bar.
- `/products/adonis-cable-tower` (cable-single, medium): single adjustable trolley (2:1) plus integrated lat pulldown & low row (1:1) -> builtIn
  lat-pulldown-machine + seated-cable-row-machine. Plate-loaded (360lbs loadable) or selectorized (210lbs stack): no loadSpec.

### Other
- `/products/ghd-glute-ham-developer` (glute-ham-raise, high): dimensions, 13 adjustment points. No capacity published.

## Read but not made into entries
- `/products/functional-trainer-with-weight-storage` ("Functional Trainer with Storage"): a bundle of the dual selectorized Athena + Modular Storage
  uprights/shelves (170lbs stacks, 2:1). Not a distinct machine; skipped to avoid duplicating Athena.
- `/products/plate-loaded-side-mount-functional-trainer`, `/products/selectorized-side-mount-functional-trainer`, the weight-stack-upgrade pages and
  `/products/leg-roller-2-0` (JSON only): fetched, not cited.

## Pages that failed / not fetched
- First-pass HTTP 429 on several pages (all cited ones later re-fetched with 200). Not read (HTTP 429 on the only attempt, or never attempted) and therefore NOT cited:
  `ares-2-0-cable-attachment-4-post-series`, `altitude-rack-cable-attachment`, `altitude-smith-machine-rack-attachment`, `leg-roller-2-0` (HTML),
  `adonis-cable-tower-with-storage`, `pr-4100-folding-wall-mount-squat-power-rack`, `wall-mounted-athena`, `leg-extension-leg-curl-bench-attachment`,
  `dialed-motion-leg-developer`, `safety-squat-bar`, other barbells.
- Not on the site (no handle in product sitemap): FT-5000, FT-3000, PR-1000 (spares only), any leg press / hack squat / pin-loaded single-station machine.

## No canonical type / taxonomy requests
- **Belt squat rack attachment** (cable-driven, runs off a rack lat/low-row or Ares; 1:1; "maximum capacity of 600lbs"). Seen: PR-4000, PR-5000.
  Not forced onto `belt-squat-machine` (it is not a stand-alone machine and its load comes from another attachment).
  Suggested: `belt-squat-attachment`, "Belt squat (rack attachment)", category cable/plate_loaded.
- **Lever / ISO arms (jammer arms)**: plate-loaded pivoting arms on rack uprights. Seen: PR-4000, PR-5000, Apollo, Omni, SR-4000.
  Suggested: `lever-arms`, "Rack lever arms / jammer arms", category plate_loaded.
- **Leg roller** (rack- or bench-mounted leg hold-down): BlackWing (optional), Altitude (optional), AB-3000 2.0 (built-in, kept as a note).
  Suggested: `leg-roller`, "Leg roller / leg hold-down", category accessory.
- **Leg extension / leg curl bench attachment** and **Dialed Motion leg developer** exist in the sitemap (combo leg ext/curl: no canonical type); not fetched.
- **Rack-integrated all-in-one cable system** (Ares 2.0, Altitude cable attachment): mapped Ares as three canonical parts; a single
  "all-in-one rack cable system" type might be cleaner.

## Places I was unsure
1. PR-4000/PR-5000 `builtIn` pull-up bar: true for every pre-selected package; not proven for every Rack Builder configuration.
2. Athena as both `cable-crossover` (dual) and `cable-single` (single-sided): REP calls both a "side-mount functional trainer".
3. Ares 2.0 `cable-crossover` loadSpec max 260: REP prints 260lbs stacks at a 2:1 ratio (felt weight is half); increment not read.
4. Arcadia `min: 20`: the Tech Specs table prints 10lbs (felt) while the FAQ prints "20lbs (feels like 10lbs)"; the stack-number figure (20) was used
   so min/max/increment are all in stack numbers.
5. Plate-loaded lat pulldown parts use `lat-pulldown-machine` with `kind: "plate_loaded"` (per the brief) rather than `plate-loaded-pulldown`.
6. Smith attachment: 450 lb "max loading" not recorded as max (unclear whether it includes the 33 lb bar).
7. Entry-Level / Intermediate / High-End labels on package inclusion quotes follow the page's tab order and the page's own prose description of each package.
8. Apollo landmine fit is series-level evidence only.
