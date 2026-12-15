# Precor: research log (2026-12-15)

## How pages were read
- Everything was fetched with plain `curl -sL` (default user agent) and read as raw HTML with tags stripped. precor.com is server-rendered: the specification table is in the HTML. WebFetch was not used, so no model-written summaries are involved.
- Four brochure PDFs from static.precor.com were downloaded with curl and read page by page (text layer) with the Read tool: RUD0915 and FTS Glide (used as sources), and RSL0515 and DPL0540 (spot checks only: they repeat the page's specification lines and add no increment, add-on amount or per-arm statement). The other per-product brochures were not opened.
- Product URLs were found from https://www.precor.com/sitemap.xml plus three listing pages the sitemap misses: `/en-US/strength/plate-loaded/discovery/all` (18 DPL codes), `/en-US/strength/selectorized/resolute`, `/en-US/strength/selectorized/vitality`.
- Evidence quotes for table rows are written "Label: value" (label cell + value cell of the page's specification table). In the "Dimensions" row the page uses a small raised "x" character; quotes use a plain "x". Other quotes are verbatim from the page description, with whitespace collapsed.
- A script checked that every evidence quote in precor.ts (except the PDF-only ones) is a substring of the stripped text of its page. PDF quotes were copied by hand from the text shown by the Read tool.

## Mapping rules applied
- Selectorized (Resolute, Vitality): `kind: "stack"`, `max` = the "Weight Stack" row in lb. No page prints a plate increment or lightest setting, so `increment` / `min` are not set. Vitality pages print "Add-on Weight: 5 lb / 2.5 kg": kept as a note, NOT used as `increment` (it is not stated to be the plate step, and the page does not say whether it is counted in the stack figure).
- Discovery plate-loaded: `kind: "plate_loaded"`, `baseWeight` = the "Starting Weight" figure. "Max Lift Load Capacity" (Smith: "Max Load Weight") is NOT used as `max` because the page does not say whether it includes the starting weight; it is quoted in `loadSpecNote`. For independent-arm machines (chest, incline, shoulder press, row, pulldown) the page does not say whether the starting weight is per arm; flagged in `loadSpecNote`.
- Cable units: `cable-crossover`, `max` = weight of each of the two stacks, `pull-up-bar` built in (both sources say so).
- Where lb and kg variants disagree on a page (Smith start weight "35 lb / 16 kg" in the table vs "35 lb / 15.9 kg" in the description), only the lb number is used.

## Models
| Code | Page title | typeId | Spec evidence | Dimensions row |
|---|---|---|---|---|
| [RSL0619](https://www.precor.com/en-US/products/RSL0619) | SEATED LEG CURL - Resolute / Products / Precor | `seated-leg-curl-machine` | Weight Stack: 160 lb | 63 x 48 x 58 in / 160 x 122 x 147 cm |
| [RSL0606](https://www.precor.com/en-US/products/RSL0606) | PRONE LEG CURL - Resolute / Products / Precor | `lying-leg-curl-machine` | Weight Stack: 200 lb | 61 x 48 x 58 in / 155 x 122 x 147 cm |
| [RSL0605](https://www.precor.com/en-US/products/RSL0605) | LEG EXTENSION - Resolute / Products / Precor | `leg-extension-machine` | Weight Stack: 240 lb | 61 x 50 x 58 in / 155 x 127 x 147 cm |
| [RSL0602](https://www.precor.com/en-US/products/RSL0602) | LEG PRESS - Resolute / Products / Precor | `leg-press-machine` | Weight Stack: 400 lb | 77 x 48 x 58 in / 196 x 122 x 147 cm |
| [RSL0314](https://www.precor.com/en-US/products/RSL0314) | DIVERGING LAT PULLDOWN - Resolute / Products / Precor | `lat-pulldown-machine` | Weight Stack: 240 lb | 57 x 50 x 81 in / 145 x 127 x 206 cm |
| [RSL0310](https://www.precor.com/en-US/products/RSL0310) | DIVERGING SEATED ROW - Resolute / Products / Precor | `row-machine-selectorized` | Weight Stack: 240 lb | 63 x 55 x 58 in / 160 x 140 x 147 cm |
| [RSL0414](https://www.precor.com/en-US/products/RSL0414) | CONVERGING CHEST PRESS - Resolute / Products / Precor | `chest-press-machine` | Weight Stack: 240 lb | 73 x 50 x 73 in / 185 x 127 x 185 cm |
| [RSL0515](https://www.precor.com/en-US/products/RSL0515) | CONVERGING SHOULDER PRESS - Resolute / Products / Precor | `shoulder-press-machine` | Weight Stack: 200 lb | 61 x 59 x 60 in / 155 x 150 x 152 cm |
| [RSL0505](https://www.precor.com/en-US/products/RSL0505) | REAR DELT PEC FLY - Resolute / Products / Precor | `pec-deck-machine` | Weight Stack: 240 lb | 56 x 38 x 84 in / 142 x 97 x 213 cm |
| [RSL0204](https://www.precor.com/en-US/products/RSL0204) | BICEPS CURL - Resolute / Products / Precor | `biceps-curl-machine` | Weight Stack: 160 lb | 48 x 43 x 58 in / 122 x 109 x 147 cm |
| [RSL0208](https://www.precor.com/en-US/products/RSL0208) | TRICEPS EXTENSION - Resolute / Products / Precor | `triceps-extension-machine` | Weight Stack: 160 lb | 48 x 43 x 58 in / 122 x 109 x 147 cm |
| [RSL0620](https://www.precor.com/en-US/products/RSL0620) | INNER THIGH - Resolute / Products / Precor | `hip-adduction-machine` | Weight Stack: 200 lb | 71 x 30 x 58 in / 180 x 76 x 147 cm |
| [RSL0621](https://www.precor.com/en-US/products/RSL0621) | OUTER THIGH - Resolute / Products / Precor | `hip-abduction-machine` | Weight Stack: 200 lb | 71 x 30 x 58 in / 180 x 76 x 147 cm |
| [RSL0626](https://www.precor.com/en-US/products/RSL0626) | Inner / Outer Thigh - Resolute / Products / Precor | `hip-adduction-machine` | Weight Stack: 200 lb | 71 x 30 x 58 in / 180 x 76 x 147 cm |
| [VSL007BP](https://www.precor.com/en-US/products/VSL007BP) | SEATED LEG CURL - Vitality / Products / Precor | `seated-leg-curl-machine` | Weight Stack: 170 lb | 64 x 45 x 61 in / 163 x 114 x 155 cm |
| [VSL010BP](https://www.precor.com/en-US/products/VSL010BP) | LEG PRESS / CALF EXTENSION - Vitality / Products / Precor | `leg-press-machine` | Weight Stack: 295 lb | 76 x 44 x 69 in / 193 x 112 x 175 cm |
| [VSL012BP](https://www.precor.com/en-US/products/VSL012BP) | SHOULDER PRESS - Vitality / Products / Precor | `shoulder-press-machine` | Weight Stack: 200 lb | 58 x 57 x 61 in / 147 x 145 x 155 cm |
| [VSL019BP](https://www.precor.com/en-US/products/VSL019BP) | SEATED ROW - Vitality / Products / Precor | `row-machine-selectorized` | Weight Stack: 240 lb | 56 x 48 x 70 in / 142 x 122 x 178 cm |
| [VSL003BP](https://www.precor.com/en-US/products/VSL003BP) | Biceps Curl - Vitality / Products / Precor | `biceps-curl-machine` | Weight Stack: 170 lb | 55 x 41 x 61 in / 140 x 104 x 155 cm |
| [VSL023BP](https://www.precor.com/en-US/products/VSL023BP) | TRICEPS EXTENSION - Vitality / Products / Precor | `triceps-extension-machine` | Weight Stack: 170 lb | 47 x 42 x 61 in / 119 x 107 x 155 cm |
| [VSL008BP](https://www.precor.com/en-US/products/VSL008BP) | INNER / OUTER THIGH - Vitality / Products / Precor | `hip-adduction-machine` | Weight Stack: 170 lb | 65 x 32 x 60 in / 165 x 81 x 152 cm |
| [VSL015BP](https://www.precor.com/en-US/products/VSL015BP) | REAR DELT / PEC FLY - Vitality / Products / Precor | `pec-deck-machine` | Weight Stack: 240 lb | 56 x 54 x 78 in / 142 x 137 x 198 cm |
| [DPL0540](https://www.precor.com/en-US/products/DPL0540) | Chest Press - Discovery / Products / Precor | `plate-loaded-chest-press` | Starting Weight: 12 lb | 43 x 67 x 70 in / 109 x 170 x 178 cm |
| [DPL0541](https://www.precor.com/en-US/products/DPL0541) | Incline Press - Discovery / Products / Precor | `plate-loaded-incline-press` | Starting Weight: 12 lb | 43 x 78 x 71 in / 109 x 198 x 180 cm |
| [DPL0550](https://www.precor.com/en-US/products/DPL0550) | Shoulder Press - Discovery / Products / Precor | `plate-loaded-shoulder-press` | Starting Weight: 10 lb | 57 x 61 x 62 in / 145 x 155 x 157 cm |
| [DPL0309](https://www.precor.com/en-US/products/DPL0309) | Seated Row - Discovery / Products / Precor | `plate-loaded-row` | Starting Weight: 10 lb | 58 x 50 x 49 in / 147 x 127 x 124 cm |
| [DPL0305](https://www.precor.com/en-US/products/DPL0305) | Pulldown - Discovery / Products / Precor | `plate-loaded-pulldown` | Starting Weight: 5 lb | 66 x 51 x 77 in / 168 x 130 x 196 cm |
| [DPL0601](https://www.precor.com/en-US/products/DPL0601) | Angled Leg Press - Discovery / Products / Precor | `leg-press-machine` | Starting Weight: 136 lb | 96 x 57 x 57 in / 244 x 145 x 145 cm |
| [DPL0603](https://www.precor.com/en-US/products/DPL0603) | Hack Squat - Discovery / Products / Precor | `hack-squat-machine` | Starting Weight: 89 lb | 82 x 64 x 58 in / 208 x 163 x 147 cm |
| [DPL0802](https://www.precor.com/en-US/products/DPL0802) | Smith Machine - Discovery / Products / Precor | `smith-machine` | Starting Weight: Smith Bar Assembly (unloaded) 35 lb | 58 x 84 x 91 in / 147 x 213 x 231 cm |

### Lines relied on, per model

- `precor-resolute-seated-leg-curl` (https://www.precor.com/en-US/products/RSL0619)
  - loadSpec: "Weight Stack: 160 lb"
  - note: "Dimensions (L x W x H): 63 x 48 x 58 in / 160 x 122 x 147 cm"
  - note: "The adjustable back pad, start position, thigh stabilizing pad, and weight stack pin are all within easy reach"
  - note: "The wide seat pad on the Resolute Seated Leg Curl, with a slight 15 degree tilt"
- `precor-resolute-prone-leg-curl` (https://www.precor.com/en-US/products/RSL0606)
  - loadSpec: "Weight Stack: 200 lb"
  - note: "Dimensions (L x W x H): 61 x 48 x 58 in / 155 x 122 x 147 cm"
  - note: "The ankle roller pad adjusts for varying leg lengths"
  - note: "The angled hip and chest pads on the Resolute Prone Leg Curl"
- `precor-resolute-leg-extension` (https://www.precor.com/en-US/products/RSL0605)
  - loadSpec: "Weight Stack: 240 lb"
  - note: "Dimensions (L x W x H): 61 x 50 x 58 in / 155 x 127 x 147 cm"
  - note: "The start position, roller pad, and gas-assisted back pad on the Resolute Strength Leg Extension all adjust easily from the seated position"
- `precor-resolute-leg-press` (https://www.precor.com/en-US/products/RSL0602)
  - loadSpec: "Weight Stack: 400 lb"
  - note: "Dimensions (L x W x H): 77 x 48 x 58 in / 196 x 122 x 147 cm"
  - note: "The back pad of the Resolute Leg Press is angled at 35 degrees"
  - note: "Sealed ball-bearings traveling on chrome plated rails"
- `precor-resolute-diverging-lat-pulldown` (https://www.precor.com/en-US/products/RSL0314)
  - loadSpec: "Weight Stack: 240 lb"
  - note: "Dimensions (L x W x H): 57 x 50 x 81 in / 145 x 127 x 206 cm"
  - note: "features independent movement arms and ergonomically-shaped, rotating handles"
  - note: "Exercisers can train one arm or both simultaneously or alternately."
- `precor-resolute-diverging-seated-row` (https://www.precor.com/en-US/products/RSL0310)
  - loadSpec: "Weight Stack: 240 lb"
  - note: "Dimensions (L x W x H): 63 x 55 x 58 in / 160 x 140 x 147 cm"
  - note: "The adjustable chest pad, in combination with the gas-assisted ratcheting seat"
  - note: "features independent movement arms that diverge as they draw back"
- `precor-resolute-converging-chest-press` (https://www.precor.com/en-US/products/RSL0414)
  - loadSpec: "Weight Stack: 240 lb"
  - note: "Dimensions (L x W x H): 73 x 50 x 73 in / 185 x 127 x 185 cm"
  - note: "features independent moving arms and a natural, converging motion path"
  - note: "The movement arm handles of the Resolute Strength Chest Press can be angled to keep wrists in correct alignment as the exerciser's hands converge. Independent moving arms offer the option to target training to a single arm."
- `precor-resolute-converging-shoulder-press` (https://www.precor.com/en-US/products/RSL0515)
  - loadSpec: "Weight Stack: 200 lb"
  - note: "Dimensions (L x W x H): 61 x 59 x 60 in / 155 x 150 x 152 cm"
  - note: "independent pressing arm movement. The dual-position handles"
  - note: "The counter-balanced movement arms create a proper motion path and low starting lift weight. Our patented add-on weight switch is within a convenient reach."
- `precor-resolute-rear-delt-pec-fly` (https://www.precor.com/en-US/products/RSL0505)
  - loadSpec: "Weight Stack: 240 lb"
  - built-in `rear-delt-fly-machine`: "allows exercisers to transition between the two exercises seamlessly on this single piece of equipment"
  - note: "Dimensions (L x W x H): 56 x 38 x 84 in / 142 x 97 x 213 cm"
  - note: "features dual independent-movement arms that can each be set to 13 starting positions over a 120-degree range"
- `precor-resolute-biceps-curl` (https://www.precor.com/en-US/products/RSL0204)
  - loadSpec: "Weight Stack: 160 lb"
  - note: "Dimensions (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm"
  - note: "The angled arm pad and handles on the Resolute Biceps Curl"
  - note: "The arm pad and gas-assisted, ratcheting seat"
- `precor-resolute-triceps-extension` (https://www.precor.com/en-US/products/RSL0208)
  - loadSpec: "Weight Stack: 160 lb"
  - note: "Dimensions (L x W x H): 48 x 43 x 58 in / 122 x 109 x 147 cm"
  - note: "The gas-assisted ratcheting seat can be adjusted from a seated position so that exercisers can find the proper height relative to the angled arm pad."
- `precor-resolute-inner-thigh` (https://www.precor.com/en-US/products/RSL0620)
  - loadSpec: "Weight Stack: 200 lb"
  - note: "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm"
  - note: "The Resolute Strength Inner Thigh offers a foot support bar and slightly reclined seat back"
  - note: "Exercisers face the shrouded weight stack tower of the Resolute Inner Thigh"
- `precor-resolute-outer-thigh` (https://www.precor.com/en-US/products/RSL0621)
  - loadSpec: "Weight Stack: 200 lb"
  - note: "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm"
  - note: "The Resolute Strength Outer Thigh offers a foot support bar and slightly reclined seat back"
  - note: "Exercisers face the shrouded weight stack tower of the Resolute Outer Thigh"
- `precor-resolute-inner-outer-thigh` (https://www.precor.com/en-US/products/RSL0626)
  - loadSpec: "Weight Stack: 200 lb"
  - built-in `hip-abduction-machine`: "With one simple adjustment, the exerciser can easily switch between adductor and abductor focused movements."
  - note: "Dimensions (L x W x H): 71 x 30 x 58 in / 180 x 76 x 147 cm"
  - note: "The unique ratchet adjustment allows exercisers to set or change the start position once they are seated."
  - note: "Max Leg Open Width: 73 in / 185 cm"
- `precor-vitality-seated-leg-curl` (https://www.precor.com/en-US/products/VSL007BP)
  - loadSpec: "Weight Stack: 170 lb"
  - note: "Dimensions (L x W x H): 64 x 45 x 61 in / 163 x 114 x 155 cm"
  - note: "Ratcheting adjustable back pad that allows easy alignment of knee to pivot."
  - note: "Easily adjustable start position"
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-leg-press-calf-extension` (https://www.precor.com/en-US/products/VSL010BP)
  - loadSpec: "Weight Stack: 295 lb"
  - note: "Dimensions (L x W x H): 76 x 44 x 69 in / 193 x 112 x 175 cm"
  - note: "features an articulating foot pad that stays vertical"
  - note: "Ratcheting seat back allows for desired start position."
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-shoulder-press` (https://www.precor.com/en-US/products/VSL012BP)
  - loadSpec: "Weight Stack: 200 lb"
  - note: "Dimensions (L x W x H): 58 x 57 x 61 in / 147 x 145 x 155 cm"
  - note: "comfortable, oversized grips with multiple positions and an adjustable seat"
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-seated-row` (https://www.precor.com/en-US/products/VSL019BP)
  - loadSpec: "Weight Stack: 240 lb"
  - note: "Dimensions (L x W x H): 56 x 48 x 70 in / 142 x 122 x 178 cm"
  - note: "comfortable, oversized grips with multiple positions, an adjustable chest pad, and an adjustable seat"
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-biceps-curl` (https://www.precor.com/en-US/products/VSL003BP)
  - loadSpec: "Weight Stack: 170 lb"
  - note: "Dimensions (L x W x H): 55 x 41 x 61 in / 140 x 104 x 155 cm"
  - note: "Auto-adjust hand grips and single seat adjustment lever"
  - note: "Counter-balanced movement arm provide exercisers with a low starting lift weight."
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-triceps-extension` (https://www.precor.com/en-US/products/VSL023BP)
  - loadSpec: "Weight Stack: 170 lb"
  - note: "Dimensions (L x W x H): 47 x 42 x 61 in / 119 x 107 x 155 cm"
  - note: "Preacher curl configuration with comfortable, self-adjusting hand grips and ergonomic padding."
  - note: "Counter-balanced movement arm provides exercisers with a low start lift weight."
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-inner-outer-thigh` (https://www.precor.com/en-US/products/VSL008BP)
  - loadSpec: "Weight Stack: 170 lb"
  - built-in `hip-abduction-machine`: "Easy-to-adjust start position for both inner and outer thigh exercises."
  - note: "Dimensions (L x W x H): 65 x 32 x 60 in / 165 x 81 x 152 cm"
  - note: "features an easy-to-adjust start position for both inner and outer thigh exercises. The pivoting thigh pads are angled for comfort during workouts. Dual foot pegs"
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-vitality-rear-delt-pec-fly` (https://www.precor.com/en-US/products/VSL015BP)
  - loadSpec: "Weight Stack: 240 lb"
  - built-in `rear-delt-fly-machine`: "A long, narrow pad provides back support for Pec Fly and chest support for Rear Delt movements."
  - note: "Dimensions (L x W x H): 56 x 54 x 78 in / 142 x 137 x 198 cm"
  - note: "features pivoting arms that adjust for exerciser arm length. The easy-to-adjust start position and dual hand positions"
  - note: "Add-on Weight: 5 lb / 2.5 kg"
- `precor-discovery-chest-press` (https://www.precor.com/en-US/products/DPL0540)
  - loadSpec: "Starting Weight: 12 lb"
  - note: "Dimensions (L x W x H): 43 x 67 x 70 in / 109 x 170 x 178 cm"
  - note: "features independent movement arms and converging pushing angles"
  - note: "Oversized 1.5 in (3.8 cm) handles"
  - note: "The ratcheting, gas-assisted seat adjustment"
- `precor-discovery-incline-press` (https://www.precor.com/en-US/products/DPL0541)
  - loadSpec: "Starting Weight: 12 lb"
  - note: "Dimensions (L x W x H): 43 x 78 x 71 in / 109 x 198 x 180 cm"
  - note: "features independent movement arms and converging pushing angles"
  - note: "Oversized 1.5 in (3.8 cm) handles"
  - note: "The ratcheting, gas-assisted seat adjustment"
- `precor-discovery-shoulder-press` (https://www.precor.com/en-US/products/DPL0550)
  - loadSpec: "Starting Weight: 10 lb"
  - note: "Dimensions (L x W x H): 57 x 61 x 62 in / 145 x 155 x 157 cm"
  - note: "features independent movement arms and converging pushing angles"
  - note: "Oversized 1.5 in (3.8 cm) handles"
  - note: "The ratcheting, gas-assisted seat adjustment"
- `precor-discovery-seated-row` (https://www.precor.com/en-US/products/DPL0309)
  - loadSpec: "Starting Weight: 10 lb"
  - note: "Dimensions (L x W x H): 58 x 50 x 49 in / 147 x 127 x 124 cm"
  - note: "features independent movement arms with diverging pulling angles"
  - note: "The large footplate and chest pad"
- `precor-discovery-pulldown` (https://www.precor.com/en-US/products/DPL0305)
  - loadSpec: "Starting Weight: 5 lb"
  - note: "Dimensions (L x W x H): 66 x 51 x 77 in / 168 x 130 x 196 cm"
  - note: "features independent movement arms and diverging pulling angles"
  - note: "A traditional wide grip position and narrow grip position"
- `precor-discovery-angled-leg-press` (https://www.precor.com/en-US/products/DPL0601)
  - loadSpec: "Starting Weight: 136 lb"
  - note: "Dimensions (L x W x H): 96 x 57 x 57 in / 244 x 145 x 145 cm"
  - note: "features a 45 degree angled carriage sled"
  - note: "foot platform with built in calf raise"
  - note: "Recommended Plates: 4 x 10 lb, 4 x 25 lb, 8 x 45 lb"
- `precor-discovery-hack-squat` (https://www.precor.com/en-US/products/DPL0603)
  - loadSpec: "Starting Weight: 89 lb"
  - note: "Dimensions (L x W x H): 82 x 64 x 58 in / 208 x 163 x 147 cm"
  - note: "The upright body positioning of the unique "hip sled" design"
  - note: "The added calf raise lip"
- `precor-discovery-smith-machine` (https://www.precor.com/en-US/products/DPL0802)
  - loadSpec: "Starting Weight: Smith Bar Assembly (unloaded) 35 lb"
  - note: "Dimensions (L x W x H): 58 x 84 x 91 in / 147 x 213 x 231 cm"
  - note: "Glide Path Angle: 11 degrees"
  - note: "Length of Smith Bar Travel: 61.5 in / 156 cm Smith Bar Hook Spacing: 16 hook positions at 4 in / 10 cm spacing"
  - note: "providing a low start weight of 35 lb / 15.9 kg without the need for a complicated counterbalance system"
- `precor-resolute-dual-adjustable-pulley` (https://www.precor.com/en-US/strength/cable-stations/RDAP, https://static.precor.com/sell-sheet/all/RUD/RUD0915-Dual-Adjustable-Pulley-Product-Brochure-NA.pdf)
  - loadSpec: "Weight Stacks: 2 x 400 lb / 181 kg"
  - built-in `pull-up-bar`: "the multi-grip pull up bar with integrated steps for easy access"
  - note: "4:1 Cable ratio Higher speed training and greater cable travel for more diverse movements."
  - note: "Dimensions (L x W x H): 54 x 62 x 94 in / 137 x 157 x 239 cm"
  - note: "NOTE: 12 in / 30 cm of additional clearance is needed above machine for pull-ups"
  - note: "Standard Accessories: Triceps Pulldown Rope, Triceps V-Handle, Short Rotating Straight Bar, Long Dual Attachment Straight Bar, Rotating EZ Curl Bar, Nylon D-Handles (pair), Ankle Straps (pair), Waist Belt"
- `precor-fts-glide` (https://static.precor.com/sell-sheet/all/FTS-Glide-Commercial-Product-Brochure-NA.pdf, https://www.precor.com/en-US/strength/cable-stations/FTS)
  - loadSpec: "Weight Stacks: 200 lb / 91 kg each"
  - built-in `pull-up-bar`: "With its adjustable height options for the pulleys, a pull-up bar, and a collection of accessories"
  - note: "Dimensions (L x W x H): 58 x 52 x 85 in / 147 x 132 x 216 cm"
  - note: "NOTE: 12 in / 30 cm of additional clearance is needed above machine for pull-ups"
  - note: "Standard Accessories: Two d-rings, over-molded strap handles; one ankle/thigh strap; one straight pull bar"

All of the above: curl raw HTML, source = the product page linked in the first column.

Cable units:
- `precor-resolute-dual-adjustable-pulley` (RUD0915): https://www.precor.com/en-US/strength/cable-stations/RDAP (curl raw; page prints "Product Number RUD0915", "Weight Stack 2 x 400 lb / 181 kg", "4:1 Cable ratio", "the multi-grip pull up bar with integrated steps for easy access", dimensions "54 x 62 x 94 in / 137 x 157 x 239 cm") and https://static.precor.com/sell-sheet/all/RUD/RUD0915-Dual-Adjustable-Pulley-Product-Brochure-NA.pdf (PDF via Read; "Weight Stacks: 2 x 400 lb / 181 kg", "4:1 CABLE RATIO", standard accessories list). The ratio is recorded as the manufacturer states it, with no interpretation.
- `precor-fts-glide`: https://static.precor.com/sell-sheet/all/FTS-Glide-Commercial-Product-Brochure-NA.pdf (PDF via Read; "Weight Stacks: 200 lb / 91 kg each", "Two weight stacks, each 200 lb (91kg)", "a pull-up bar", dimensions "58 x 52 x 85 in / 147 x 132 x 216 cm"). The HTML page https://www.precor.com/en-US/strength/cable-stations/FTS (curl raw) has marketing text only and links this PDF. No cable ratio is published. The brochure suggests the Flat-Incline-Decline Bench (VBR6117) as a companion; it is a separate product, not an attachment, so it is not listed.

## Judgment calls
- RSL0505 Rear Delt / Pec Fly: main type `pec-deck-machine`, with `rear-delt-fly-machine` as a built-in part (page: "transition between the two exercises seamlessly on this single piece of equipment").
- RSL0626 Inner / Outer Thigh: main type `hip-adduction-machine`, with `hip-abduction-machine` built in (page: "switch between adductor and abductor focused movements"). The single-function RSL0620 and RSL0621 are separate entries.
- RSL0314 Diverging Lat Pulldown: mapped to `lat-pulldown-machine` although it has lever arms instead of a cable bar.
- RSL0310 and VSL019BP rows: `row-machine-selectorized` because both pages state an adjustable chest pad.
- VSL010BP Leg Press / Calf Extension: mapped to `leg-press-machine` (stack); the calf function is not a separate part.
- DPL0603 Hack Squat: the page describes a seated "hip sled" design; mapped to `hack-squat-machine` because that is the manufacturer's product name.
- Two-movement machines: the rule applied is that a machine is an entry when BOTH movements have a canonical type and the page presents them as one machine with one stack (pec fly + rear delt, inner + outer thigh); the second movement is a built-in part and carries the same printed stack as its loadSpec (same quote). Combos whose pairing has no clean main type (pulldown/row, leg curl/extension, biceps/triceps, ab/back) are listed under "No canonical type". The brief's letter says combos are not entries, so the orchestrator may want to drop RSL0505, RSL0626, VSL008BP and VSL015BP or treat all combos the same way.
- 32 entries is above the 8 to 12 guideline. All come from the same kind of source (the model's own page) with the same check, so none is weaker than the others.

## Read but left out
- Weight stack not printed: Vitality Chest Press VSL001BP, Vitality Leg Extension VSL005BP (its only weight rows are product weight and "Max User Weight 200 lb / 91 kg").
- Same quality of data, not in the priority list (could be added later from the same pages): Resolute Back Extension RSL0313 (200 lb), Rotary Torso RSL0315 (160), Lateral Raise RSL0504 (160), Standing Lateral Raise RSL0502 (160), Glute Extension RSL0618 (160), Seated Calf Extension RSL0623 (400), Standing Calf Raise RSL0653 (400), Abdominal RSL0714 (160); Vitality Back Extension VSL011BP (200), Abdominal VSL014BP (200); Discovery plate-loaded Low Row DPL0308, Incline Lever Row DPL0311, Decline Chest Press DPL0543, Biceps Curl DPL0520, Leg Extension DPL0560, Leg Curl DPL0561, Calf Raise DPL0616, Squat Machine DPL0624, Pro Squat DPL0562; Discovery and Vitality benches and racks (DBR / VBR codes); all Glutebuilder products (GPL / GSL / GBR codes).
- Resolute Diverging Low Row RSL0324 (240 lb): no chest pad is mentioned (foot plate and extended seat pad), so it is not clearly `row-machine-selectorized` and it is not a cable row; left out.

## No canonical type
- Resolute Seated Dip RSL0215 (240 lb stack) and Discovery Seated Dip DPL0521: seated dip press.
- Vitality Pulldown / Seated Row VSL026BP (220 lb): two-movement cable machine.
- Vitality Leg Curl / Leg Extension VSL027BP (240 lb), Biceps Curl / Triceps Extension VSL025BP (170 lb), Abdominal / Back Extension VSL028BP (200 lb): combination machines.
- Resolute Multi-Stations (RMS): configurable multi-station; the page prints no stack weights.

## Taxonomy requests for the orchestrator
- `seated-dip-machine`, "Seated dip machine", selectorized (also plate-loaded): Precor RSL0215, DPL0521.
- `lat-pulldown-row-combo` or a rule for dual machines, "Pulldown / seated row combo", cable: Precor VSL026BP.
- `leg-extension-curl-combo`, "Leg extension / leg curl combo", selectorized: Precor VSL027BP.
- `biceps-triceps-combo`, "Biceps curl / triceps extension combo", selectorized: Precor VSL025BP.
- `ab-back-combo`, "Abdominal / back extension combo", selectorized: Precor VSL028BP.
- `multi-station`, "Cable multi-station / jungle", cable: Precor RMS.

## Pages that failed or did not exist
- https://www.precor.com/en-US/products/DSL0619, /strength/selectorized/discovery, /strength/selectorized/discovery/all, /strength/selectorized/resolute/all, /strength/selectorized/vitality/all, /strength/plate-loaded/discovery, /products/FTS-Glide, /products/RMS, /products/RDAP: HTTP 404. The Discovery Selectorized line has no pages on the current site: see GAPS.
- No page was blocked; no 403s.
