# Gym catalog research log

Retrieved on 2026-12-15. This is the audit trail for `catalog.ts`.

## Method

- Pages were found with WebSearch and read with WebFetch. WebFetch returns a small model's
  answer about the page, not the raw page, and it truncates quotes at about 125 characters. So
  for every page used as a source I also made a plain HTTP GET of the same URL (`curl`, default
  user agent, no cookies, nothing done to get past bot protection) and read the page text with
  the tags stripped. Quotes below are from that raw text unless marked "WebFetch summary".
- A page that returned 403/404/5xx or a bot-protection stub does not count as a source.
- Search-result snippets were used only to find URLs. Nothing in the catalog rests on a snippet.
- Only the chain's own domain was used. No manufacturer case study was found that describes a
  chain's standard package (one search; it returned trade-press news only, which was not used).
- Per-club pages were deliberately not turned into chain entries. Several chains publish
  equipment per club only; generalising a few clubs to the chain would be a guess.
- Items a source says are in "some"/"selected" clubs are not in `equipment`; they are named in
  the entry's caveats.
- An entry needs enough clearly mappable items to be a useful starting point. Chains whose
  official page yields only one or two mappable items are excluded and recorded below with what
  the page did say.

## Mapping rules applied everywhere

| Source wording | Decision |
|---|---|
| "free weights", "strength/resistance/weight/pin-loaded machines", "plate-loaded equipment" | Maps to nothing. Listed in `unmapped` where the source lists it as an item. |
| "cable machines / cable stations / cable systems / Kabelzug" | `unmapped`. The taxonomy has `cable-crossover` (dual) and `cable-single`; no source says which. |
| "weight benches", "benches" | `unmapped`. Flat vs adjustable not stated. |
| "cross trainer(s)" | `elliptical`. UK/EU name; Snap UK writes "Cross trainers (ellipticals)" and Basic-Fit describes arms and legs moving with feet on pedals. |
| "exercise bikes", "upright bike", "recumbent bikes", "Fahrrad-Ergometer", "Lifecyle bike" | `stationary-bike`. |
| "stair climber(s)", "Stairmaster" | `stair-climber`. |
| "steppers", "Stepper" | `unmapped`. Both PureGym and McFIT list them separately from stair climbers. |
| "squat rack(s)", "half racks" | `squat-rack`. |
| "lifting platform(s)", "power lifting platforms", "platform" beside a half rack | `deadlift-platform` (taxonomy name "Lifting platform"). |
| "barbells" | `barbell` only where the page also shows plates/racks/platforms. Otherwise `unmapped`. |

## Included

### Basic-Fit (`basic-fit`, high)

Fetched (all 200):
- https://www.basic-fit.com/en-nl/trainingzones — "Training zones at Basic-Fit | Cardio, strength & recovery". Index of zones. Not cited.
- https://www.basic-fit.com/en-nl/training-zones/cardio-basics — "Our most popular machines: Treadmills ... Stair climber ... Crosstrainers ... Recumbent bikes ... Upright bike". "Zone access: Available at every club".
- https://www.basic-fit.com/en-nl/training-zones/strength-basics — "Chest press", "Leg press", "Shoulder press", "Abdominal crunch machine", "Leg extension", "Lat pulldown". "Available at every club".
- https://www.basic-fit.com/en-nl/training-zones/level-up-your-strength — "Dumbbell racks", "Half racks + platform" ("the platform provides space for lifts from the floor"), "Plate-loaded machines (leg press)", "Cable stations", "Bench press" ("A flat bench with barbell supports for chest presses"). "Lift freely with dumbbells and barbells". "Available in all clubs".
- https://www.basic-fit.com/en-nl/training-zones/hiit-and-move — "Corner rack", "Grass lane with sled", "Box jump" ("jumping onto a stable training box"). "Available at every club".
- https://www.basic-fit.com/en-nl/training-zones/core-and-stretch — "Stretch rack", "Abdominal bench", "Back extension bench" ("Start with your body weight"). "exercises performed on mats or benches". "Available at every club".
- https://www.basic-fit.com/en-nl/training-zones/total-body-basics — "Cable machine (Versa)", "Dumbbell rack", "Leg extension", "Chest press". "Available in selected clubs".
- First guesses `/training-zones/hiit-move` and `/core-stretch` were 404; `/en-nl/gyms/equipment` 404.

Mapped: treadmill, stair-climber, elliptical, stationary-bike, chest-press-machine, shoulder-press-machine, lat-pulldown-machine, leg-press-machine, leg-extension-machine, ab-crunch-machine, dumbbells, squat-rack, deadlift-platform, barbell, weight-plates, bench-press-station, sled, plyo-box, roman-chair, exercise-mat.

Unsure:
- `roman-chair` from "Back extension bench" (medium). The page describes a bodyweight bench with foot supports, which fits, but does not say 45°.
- `exercise-mat` from "mat-based exercises" (medium). Mats are implied, not listed as an item.
- `weight-plates` and `barbell` are inferred from instructions ("Add your chosen plates and secure them with collars", "holds the bar"), not from a list heading.
- High confidence rests on "Available at every club" being said of the zone. The equipment lists are "Our most popular machines", so a given club could lack one of them.

Rejected: "Cable stations"/"Cable machine (Versa)" (single vs dual unknown), "Abdominal bench" (no type), corner/stretch rack contents (not named), massage chairs (not training equipment; left out). Total Body Basics is "selected clubs" so it adds nothing to `equipment`.

### PureGym (`puregym`, medium)

- https://www.puregym.com/equipment/ (200) — "Enjoy the Best Gym Equipment & Facilities | PureGym". Key text: "cardio equipment, including treadmills, cross trainers, stair climbers, steppers, exercise bikes and rowing machines"; "From dumbbells up to 50kg (in most gyms), weight benches and squat racks, to plate-loaded equipment (in most gyms)"; "try the chest press, shoulder press, bicep curls and lateral pull down machines. Or train your entire body with leg presses, ab machines, multi-gym stations, hip abductors"; "kettlebells, medicine balls and, in some gyms, battle ropes and TRX".
- https://www.puregym.com/help-centre/.../what-equipment-do-you-have-in-your-gyms-751f3e96 — loads only the Help Centre shell (JavaScript); the answer text was not retrievable by WebFetch or raw GET. Not a source. A search snippet shows it begins "In most of our gyms, you can find the following:" but the list itself was never read.
- https://one.puregym.com/equipment — 502.

Mapped: treadmill, elliptical, stair-climber, stationary-bike, rowing-ergometer, dumbbells, squat-rack, chest-press-machine, shoulder-press-machine, biceps-curl-machine, lat-pulldown-machine, leg-press-machine, hip-abduction-machine, kettlebells, medicine-ball.

Unsure: "bicep curls ... machines" → `biceps-curl-machine` and "lateral pull down machines" → `lat-pulldown-machine` read the sentence as a list of machines, which is how it is written ("Fixed-weight machines ... try the ... machines").

Rejected: steppers, weight benches, plate-loaded equipment, ab machines (crunch vs rotation unknown), multi-gym stations → `unmapped`. Battle ropes and TRX ("in some gyms") → caveat only. Barbells/plates are not named on the page, so not added.

### The Gym Group (`the-gym-group`, medium)

- https://www.thegymgroup.com/equipment/ (200) — "Equipment and Machines | The Gym Group". "At every one of our gyms, you'll find at least 170 items of high spec equipment and free weights". Guides listed: Elliptical machine, Rowing machine, Treadmill, Upright bike, Stair climber; Arm curl machine, Chest press machine, Lat pulldown machine, Seated row machine, Hip abductor machine, Leg curl machine, Leg extension machine, Triceps press machine; "from exercise balls to yoga mats"; Adjustable bench; "2-50kg dumbbells".
- https://www.thegymgroup.com/equipment/strength/pin-loaded/seated-row/ (200) — "a seat, footrests, and a fixed, weighted cable that you pull towards yourself using handles".
- https://www.thegymgroup.com/equipment/strength/pin-loaded/leg-curl/ (200) — "You sit comfortably on the machine, place your lower legs behind a padded lever".
- Also read, not cited: `/strength/pin-loaded/tricep-press/`, `/strength/pin-loaded/arm-curl/`, `/cardio/upright-bikes/`, `/cardio/stair-climber/` (revolving staircase; "the machine shown in our demonstration below is a Matrix climbmill"), `/free-weights/dumbbells/`.
- https://kiosk.thegymgroup.com/equipment — same content as the main page. Not cited.
- https://support.thegymgroup.com/support/solutions/articles/44002528050-what-equipment-is-there- (WebFetch summary) — "All our gyms have a large range of equipment from cardio to weights and everything in-between." No items. Not cited.

Mapped: treadmill, elliptical, rowing-ergometer, stationary-bike, stair-climber, chest-press-machine, lat-pulldown-machine, seated-cable-row-machine, biceps-curl-machine, leg-extension-machine, seated-leg-curl-machine, hip-abduction-machine, dumbbells, adjustable-bench, stability-ball, exercise-mat.

Unsure:
- "Seated row machine" → `seated-cable-row-machine` rather than `row-machine-selectorized`, because the guide describes footrests and a cable. The guide says "typically features", so it describes the machine type in general.
- "Leg curl machine" → `seated-leg-curl-machine` because the guide says you sit. Same caveat.
- "exercise balls" → `stability-ball`.
- The page lists these as how-to guides. It implies but does not state that every gym has each one. No brand recorded (the Matrix mention is about a demonstration video).

Rejected: "Triceps press machine" → `unmapped` (a press, not an extension machine). The "at least 170 items" figure is a total, not a per-type count, so no `count` anywhere.

### JD Gyms (`jd-gyms`, medium)

- https://www.jdgyms.co.uk/faq/the-equipment-in-our-gyms/ (200) — "FAQs & Contact Us | JD Gyms". "We have large cardio sections, functional training zones, resistance machines, cable stations, plate-loaded equipment, lifting platforms and racks, huge free weights areas with dumbbells up to 50kg, and much more... The best way to find out what equipment your nearest gym has is to pop in for a tour."
- https://www.jdgyms.co.uk/facilities/ — 404.
- Search results show JD Gyms publishes per-gym "kit list" pages with counts (e.g. `/bury-kit/`, `/nul-kit/`). These were NOT fetched and are not used. They would support `single_club` entries with real counts if the lane wants them.

Mapped: dumbbells, deadlift-platform, squat-rack.

Unsure: `squat-rack` from "lifting platforms and racks" (item confidence low). "Racks" next to lifting platforms most naturally means squat/power racks, but the FAQ does not say so. Drop it if that reading is too loose.

Rejected: cable stations, resistance machines, plate-loaded equipment, cardio sections → `unmapped`.

### Snap Fitness — three regional entries

Each regional site publishes its own wording, so they are separate entries rather than one merged list.

- US (`snap-fitness-us`, medium): https://www.snapfitness.com/us/blog/cardio-and-strength-training-at-snap-fitness (200) — "Cardio and Strength Training at Snap Fitness I US", "Blog published on Feb 19, 2026 by Snap Fitness". "Cardio Equipment Available at Snap Fitness: Treadmill, Elliptical, Rowing machine, Stair climber, Lifecyle bike, HD air bike, Heat rower, Arc trainer". "Strength Equipment Available at Snap Fitness: Free weights, Cable machines, Weight benches, Pin-loaded machines, Squat rack, Olympic squat rack, Barbell rack, Smith machine".
  Mapped: treadmill, elliptical, rowing-ergometer, stair-climber, stationary-bike, air-bike, squat-rack, smith-machine. Unmapped: Arc trainer, Heat rower (unclear what it is; "Rowing machine" is already listed), free weights, cable machines, weight benches, pin-loaded machines, barbell rack.
  Unsure: "Lifecyle bike" → `stationary-bike` (the page's spelling; it is plainly a bike).
- UK (`snap-fitness-uk`, medium): https://www.snapfitness.com/uk/gym-equipment (200) — "Gym Equipment". "Free weights including dumbbells, barbells, and squat racks"; "Benches and rigs for compound lifts like squats, deadlifts, and presses"; "Treadmills with interactive displays; Cross trainers (ellipticals); Stationary bikes and spin bikes; Rowing machines"; "Suspension trainers (TRX); Battle ropes; Plyometric boxes; Sled tracks (selected locations)"; "Our recovery offerings may include: Foam rollers and mobility tools; Stretching areas with mats and support equipment".
  Mapped: dumbbells, barbell, squat-rack, treadmill, elliptical, stationary-bike, rowing-ergometer, suspension-trainer, battle-ropes, plyo-box, exercise-mat (low: "may include").
  Unsure: `barbell` (Olympic) from "barbells" — accepted because the same list has squat racks and rigs for squats/deadlifts/presses. Sled → caveat only ("selected locations").
- Australia (`snap-fitness-au`, low): https://www.snapfitness.com/au/blog/cardio-and-strength-training-at-snap-fitness (200) — "Cardio vs Strength Training: What's Right for You? | Snap Fitness Australia", "Blog published on Apr 21, 2026". "cardio equipment can include: treadmills, ellipticals, rowing machines, stair climbers, air bikes and row machines"; "strength equipment can include: free weights, cable machines, weight benches, pin-loaded machines, squat racks, barbell racks, and Smith machines".
  Low because of "can include". Mapped: treadmill, elliptical, rowing-ergometer, stair-climber, air-bike, squat-rack, smith-machine.
- https://www.snapfitness.com/us/gyms/amenities/ — 404.

### McFIT (`mcfit`, medium)

- https://www.mcfit.com/de/training (200) — "Training | McFIT". German. "Laufbänder, Stepper, Rudermaschinen, Crosstrainer, Fahrrad-Ergometer und Stairmaster der Marken Ergo-Fit und Concept2"; "40 Tonnen Kurz- und Langhanteln und Gewichtsscheiben pro Studio"; machines "von gym80"; "Kettlebells, TRX, Sandbags, Medizinbälle, Airbikes, Battle Ropes, Plyo Boxen, Functional Rig mit Sprossen, Kabelzug und Boxsack".

Mapped: treadmill, rowing-ergometer, elliptical, stationary-bike, stair-climber, dumbbells, barbell, weight-plates, kettlebells, suspension-trainer, medicine-ball, air-bike, battle-ropes, plyo-box.

Unsure: no `brand` set on any item. The page names Ergo-Fit and Concept2 for the cardio range as a whole without saying which machine is which brand. My translation of the German terms (Kurzhanteln = dumbbells, Langhanteln = barbells, Gewichtsscheiben = weight plates).

Rejected: Stepper, gym80 machines (none named), Sandbags, Functional Rig, Kabelzug, Boxsack → `unmapped`. "40 Tonnen" is a tonnage, not a count.

### EōS Fitness (`eos-fitness`, medium)

- https://www.eosfitness.com/amenities (200) — "Gym Amenities | Fitness Center Amenities | EōS Fitness". "our versatile range of high quantity barbells, kettle bells and dumbbells that go up to 150 lbs"; "top-of-the-line free weights (up to 150 lbs), power lifting platforms and advanced machines"; "Amenities vary per location."
- https://www.eosfitness.com/amenities/signature-amenities (200) — "The EōS Yard®: Box jumps and sled pushes and battle ropes, OH MY! Our functional strength training area"; repeats the platforms sentence; "seven-piece smart strength training equipment line" (EGYM); "Options vary per location".
- https://www.eosfitness.com/amenities/essential-amenities (200) — repeats "Free Weights Up to 150 lbs". Not cited.

Mapped: dumbbells, kettlebells, barbell (low), deadlift-platform, plyo-box (low), sled (low), battle-ropes (low).

Unsure:
- `barbell`: the page says only "barbells". Accepted at low because the same pages advertise power lifting platforms. Could be moved to `unmapped`.
- `plyo-box`, `sled`: the page names the activities ("Box jumps", "sled pushes"), not the equipment, and the Yard is a "signature" amenity that may not be in every gym.

### Orangetheory Fitness (`orangetheory-fitness`, medium)

- https://www.orangetheory.com/en-us/faq (200) — "Frequently Asked Questions | Orangetheory Fitness US". "Our workout room has a variety of equipment including treadmills (bikes and striders as alternatives), WaterRowers, and floor equipment including dumbbells, benches, TRX suspension trainers, medicine balls, and BOSU trainers." Another answer: "a low-impact bike and strider alternative in place of the treadmill".

Mapped: treadmill, rowing-ergometer (brand WaterRower), stationary-bike, dumbbells, suspension-trainer (brand TRX), medicine-ball.

Unsure: `stationary-bike` — bikes are described as an alternative to treadmills, so there are likely fewer of them. Rejected: striders (machine not described, so not mapped to `elliptical`), benches (type unknown), BOSU trainers.

## Excluded (also in `CATALOG_EXCLUDED`)

| Chain | What was tried | Why excluded |
|---|---|---|
| Planet Fitness | `planetfitness.com/virtual-tour`, `/our-clubs`, `/gyms/sherwood-or` all HTTP 403 (WebFetch and raw GET). FY2025 Form 10-K on sec.gov read via WebFetch (summary; first 100,000 of 333,101 characters only): "We outfit our clubs with high-quality cardio and strength equipment, including free weights and plate-loaded equipment"; "we stipulate specific pieces and quantities of cardio and strength-training equipment". | The only readable official text names categories, which map to nothing. The 10-K says a specified equipment list exists but does not publish it. The widely repeated claims about Smith machines and no squat racks were not found on any page I could read, so they are not encoded anywhere. |
| Anytime Fitness | `/gym-amenities/` 404. `/locations/seattle-washington-3783` read via WebFetch (summary): that club lists treadmills, ellipticals, bikes, stair climbers, rowers, spin bikes, squat racks, dumbbells, barbells, adjustable benches, Smith machine, kettlebells, etc. Raw GET returned a bot-protection stub; `anytimefitness.co.uk/gym-equipment/` likewise. | Per-club only. One club is not the chain. |
| Crunch Fitness | `/amenities`, `/membership` 404. `/locations/garland` read (200): "Dumbbells Up To 125 Pounds", "Squat racks and power cages", "Treadmills, ellipticals, stair climbers, and rowers" — for that club. | Per-club only. |
| Gold's Gym | `/amenities/` 404; home page has no equipment list; site search returned location pages only (not fetched). | No chain-level list. |
| 24 Hour Fitness | `/gym-amenities/`, `/membership/amenities/` 404; site search returned club pages only (not fetched). | No chain-level list. |
| LA Fitness | `Pages/Amenities.aspx`, `Pages/equipment.aspx` (200): "You have a variety of dumbbells, barbells, free weights, benches and equipment". `welcome.lafitness.com/functional-training/` (200): "racking systems equipped with kettlebells, dumbbells" and "Functional Training is not available at all locations". | Official but only one clearly mappable item (`dumbbells`). Too thin to be a starting point. Could be added as a one-item low-confidence entry if wanted. |
| Equinox | `equinox.com/memberbenefits` (200): "Our expansive training floors offer everything from free weights and kettlebells to cable systems and Woodway treadmills." | Two mappable items (`kettlebells`, `treadmill` brand Woodway). Too thin. Could be added as low if wanted. |
| Chuze Fitness | `chuzefitness.com/amenities/` raw GET 403; WebFetch summary only: "Treadmills, climbers, rowing machine, ellipticals. The equipment's new. It's spotless." (truncated by the tool) and "Monthly dues and amenities vary by location and membership type." | Summary-only read, cardio only, three mappable items. |
| Life Time | `lifetime.life/spaces/workout-floor.html` redirects to the home page (no equipment). Experience Life article (200) says "we break down four areas in a typical health club", dated 2020. | No Life Time-specific list. The search snippet for the old workout-floor page (dumbbells, racks, platforms, Eleiko) could not be confirmed on a fetched page, so it is not used. |
| GoodLife Fitness | `membership.html` (200): "From a wide selection of cardio machines to top-of-the-line lifting platforms and strength training equipment"; "Amenities vary depending on the Club." Blog "Learning the lay of the land" (200, 11 Nov 2020): generic gym areas, "Usually", "Most gyms". | Vague and dated; one mappable item. |
| Virgin Active (UK) | `/memberships/facilities` (200): "Each Virgin Active Club has something special to offer. See what facilities, classes and more are available at each club below." `/kit` redirects home. | No chain-level list. Search results suggest club "gym floor" pages with counts exist; not fetched. |
| F45 Training | `f45training.com/faqs/`, `/article/what-is-f45/` (200): no equipment list. | Nothing published on the pages read. |
| YMCA | `ymca.org/what-we-do/healthy-living/fitness` 403. | Could not be read. |
| Blink Fitness | `blinkfitness.com/` and `/why-blink` HTTP 525. | Site down on the day. |
| Fitness First (UK), Jetts (AU) | Home pages (200) link no equipment page; `/facilities/` and `/gym-equipment` 404; one site search returned nothing for them. | Not found; not researched further. |

Not researched at all: hotel and apartment gym standards, Anytime/Snap club-level pages beyond those above, Esporta (its `equipment.aspx` redirected to its home page).

## Taxonomy gaps met more than once (requests, not invented in data)

| Suggested id | Name | Category | Seen in |
|---|---|---|---|
| `cable-station-unspecified` (or a rule that a generic cable claim maps to `cable-single`) | Cable machine, configuration not stated | cable | Basic-Fit, JD Gyms, Snap US, Snap AU, McFIT, Equinox (excluded) |
| `bench-unspecified` (or a rule for generic "bench") | Weight bench, flat/adjustable not stated | rack_bench | PureGym, Snap US, Snap UK, Snap AU, Orangetheory, LA Fitness (excluded) |
| `stepper` | Stepper (two footplates, not a revolving staircase) | cardio | PureGym, McFIT |
| `balance-trainer` | BOSU / balance trainer | accessory | Orangetheory, Anytime Fitness club page (excluded) |
| `foam-roller` | Foam roller | accessory | Snap UK, Anytime Fitness club page (excluded) |

Seen once: arc trainer (Snap US), sandbag, punch bag, functional rig (McFIT), triceps press machine (The Gym Group), abdominal bench (Basic-Fit), multi-gym station (PureGym).

## What could not be verified

- No source publishes a per-machine count, so the catalog contains no `count` at all.
- No entry states that every listed item is in every club, except Basic-Fit's zone-level "Available at every club".
- Planet Fitness, YMCA and Blink could not be read at all.
- The PureGym help-centre answer and the Life Time workout-floor page appeared in search snippets but could not be fetched; nothing from them is used.
- Whether these pages are current beyond their fetch date. Only the two Snap blog posts carry a publication date.

## Lane-owner review (2026-12-15, after the research above)

Changes made to `catalog.ts` after reviewing the mappings; the research log above is unchanged.

- **Spot-checks.** Re-fetched with plain `curl` and confirmed the quoted text on: JD Gyms FAQ, PureGym equipment page, Orangetheory FAQ, Basic-Fit "Level up your strength". 4 of the cited pages; the rest were read only by the research agent.
- **Moved from `equipment` to `unmapped`** (wording does not clearly name the type, and a cloned item would be planned around):
  - JD Gyms `squat-rack` ("lifting platforms and racks": kind of rack not stated).
  - EōS `barbell` (bare "barbells": Olympic vs fixed not stated).
  - EōS `plyo-box` and `sled` ("Box jumps and sled pushes": activities, not equipment).
- **Basic-Fit downgraded from high to medium** (entry and items). "Available at every club" is said of each zone, not each machine, and the lists are "our most popular machines".
- **Kept after checking the page:** Basic-Fit `barbell` and `weight-plates`. The page says "Half racks + platform: A dedicated space for barbell exercises" and "Remove your plates".
- **After the orchestrator added `stepper`:** PureGym "steppers" and McFIT "Stepper" moved from `unmapped` to `equipment` (medium). Both sources list it separately from stair climbers.
- **`choices` on unmapped rows:** generic "cable machines" (Basic-Fit, JD Gyms, Snap US, Snap AU, McFIT) and "benches" (PureGym, Snap US, Snap AU, Orangetheory) now carry the candidate specific types. Nothing is added from them on clone; the page asks the user which kind their gym has.
