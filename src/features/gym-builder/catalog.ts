/**
 * Gym catalog: "my gym is a <chain>" starting points. Pure data, no React.
 *
 * SOURCING METHOD (read before editing)
 * - Every fact below comes from a page that was fetched and read on 2026-12-15 (the
 *   `retrievedOn` of every source). Nothing is recalled from memory. The full audit trail
 *   (URLs, what each page said, what was rejected and why) is in ./catalog-research.md.
 * - Sources are the chain's own website only. No third-party blogs, review sites or forums.
 * - A canonical `typeId` is used only where the source's wording clearly means that type.
 *   Category words ("free weights", "strength machines", "plate-loaded equipment") map to
 *   nothing. Ambiguous items ("cable stations", "weight benches", "steppers") and items with
 *   no canonical type go in `unmapped`, never onto the nearest type.
 * - `count` is set only when the source publishes a number for that item. No source used here
 *   does, so every row is presence-only and is flagged for the user to confirm after cloning.
 * - Items a source says are only in "some"/"selected" clubs are NOT pre-added; they are named
 *   in the entry's caveats instead.
 * - Chains with no usable chain-level published equipment list are in CATALOG_EXCLUDED with
 *   the reason and what was tried. Adding an entry requires fetching and reading its source.
 */
import type { CatalogEntry } from "./types";

const RETRIEVED = "2026-12-15";

const VARIES =
  "Equipment varies by location. This is a starting point from what the chain publishes, not your club's inventory: check every item in your own gym.";
const NO_COUNTS =
  "The source publishes no quantities per machine, so each item is added as present with a quantity for you to confirm.";

export const GYM_CATALOG: CatalogEntry[] = [
  {
    id: "basic-fit",
    name: "Basic-Fit",
    kind: "chain",
    region: "Europe (data from the Netherlands site)",
    summary:
      "Basic-Fit's training-zone pages name the most popular equipment in each zone and state which zones are in every club.",
    confidence: "medium",
    confidenceReason:
      "The chain's own zone pages name the equipment and say the Cardio Basics, Strength Basics, Level up your strength, HIIT & Move and Core & Stretch zones are available at every club. That statement is about the zone, not each machine, and the lists are headed \"Our most popular machines\", so a club can lack an item: medium, not high.",
    sources: [
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/cardio-basics",
        title: "Cardio training for all levels | Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/strength-basics",
        title: "Strength training with machines | Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/level-up-your-strength",
        title: "Level up your strength | Free weights & lifting at Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/hiit-and-move",
        title: "Functional training & HIIT workouts | Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/core-and-stretch",
        title: "Core & Stretch | Mobility & core training at Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.basic-fit.com/en-nl/training-zones/total-body-basics",
        title: "Full body strength training for beginners | Basic-Fit",
        publisher: "Basic-Fit",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "treadmill",
        evidence: "Cardio Basics lists \"Treadmills\" with adjustable speed and incline; zone \"Available at every club\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "stair-climber",
        evidence: "Cardio Basics lists \"Stair climber\" (climbing steps at your own pace).",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "elliptical",
        evidence:
          "Cardio Basics lists \"Crosstrainers\": arms and legs move together with feet on the pedals (the European name for an elliptical).",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "stationary-bike",
        evidence: "Cardio Basics lists both \"Recumbent bikes\" and \"Upright bike\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "chest-press-machine",
        evidence: "Strength Basics lists \"Chest press\" (seated, machine guides the handles; \"Select your weight\").",
        sourceIdx: [1],
        confidence: "medium",
      },
      {
        typeId: "shoulder-press-machine",
        evidence: "Strength Basics lists \"Shoulder press\" (guided overhead press machine).",
        sourceIdx: [1],
        confidence: "medium",
      },
      {
        typeId: "lat-pulldown-machine",
        evidence: "Strength Basics lists \"Lat pulldown\" (pull the bar towards your upper chest, thigh pad).",
        sourceIdx: [1],
        confidence: "medium",
      },
      {
        typeId: "leg-press-machine",
        evidence:
          "Strength Basics lists \"Leg press\"; Level up your strength lists \"Plate-loaded machines (leg press)\".",
        sourceIdx: [1, 2],
        confidence: "medium",
      },
      {
        typeId: "leg-extension-machine",
        evidence: "Strength Basics lists \"Leg extension\" (straighten your legs against the padded roller).",
        sourceIdx: [1],
        confidence: "medium",
      },
      {
        typeId: "ab-crunch-machine",
        evidence: "Strength Basics lists \"Abdominal crunch machine\".",
        sourceIdx: [1],
        confidence: "medium",
      },
      {
        typeId: "dumbbells",
        evidence:
          "Level up your strength lists \"Dumbbell racks\"; zone \"Available in all clubs\". No weight range is published.",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "squat-rack",
        evidence:
          "Level up your strength lists \"Half racks + platform\": the half rack holds the bar, with adjustable supports and safety bars.",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "deadlift-platform",
        evidence: "\"Half racks + platform\": \"the platform provides space for lifts from the floor\".",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "barbell",
        evidence:
          "\"Lift freely with dumbbells and barbells\"; half rack and bench press text refer to loading the bar with plates and collars.",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "weight-plates",
        evidence: "Half rack, leg press and bench press instructions all say to add and remove your plates.",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "bench-press-station",
        evidence: "Level up your strength lists \"Bench press\": \"A flat bench with barbell supports for chest presses\".",
        sourceIdx: [2],
        confidence: "medium",
      },
      {
        typeId: "sled",
        evidence: "HIIT & Move lists \"Grass lane with sled\" (push or pull a weighted sled); zone \"Available at every club\".",
        sourceIdx: [3],
        confidence: "medium",
      },
      {
        typeId: "plyo-box",
        evidence: "HIIT & Move lists \"Box jump\": jumping onto a stable training box.",
        sourceIdx: [3],
        confidence: "medium",
      },
      {
        typeId: "roman-chair",
        evidence:
          "Core & Stretch lists \"Back extension bench\": feet in supports, bend at the hips, \"Start with your body weight\".",
        sourceIdx: [4],
        confidence: "medium",
      },
      {
        typeId: "exercise-mat",
        evidence: "Core & Stretch is described as a space for \"stretching and mat-based exercises\".",
        sourceIdx: [4],
        confidence: "medium",
      },
    ],
    unmapped: [
      {
        name: "Cable stations / Cable machine (Versa)",
        evidence:
          "Adjustable cable height, attachments and pin-selected weight. The pages do not say whether these are single or dual columns, so no cable type is assumed.",
        sourceIdx: [2, 5],
        choices: ["cable-crossover", "cable-single"],
      },
      {
        name: "Abdominal bench",
        evidence: "Core & Stretch lists an \"Abdominal bench\" for crunches.",
        sourceIdx: [4],
      },
      {
        name: "Corner rack and stretch rack (small functional and stretching equipment)",
        evidence: "The pages list the racks but do not name the equipment stored on them.",
        sourceIdx: [3, 4],
      },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "The pages list each zone's \"most popular machines\", not a full inventory, so your club will have more than this.",
      "The Total Body Basics zone (cable machine, dumbbell rack, leg extension, chest press) is \"Available in selected clubs\" only.",
      "Read from the Netherlands English-language site; other countries' clubs may differ.",
    ],
  },
  {
    id: "puregym",
    name: "PureGym",
    kind: "chain",
    region: "United Kingdom",
    summary: "PureGym's equipment page describes the cardio, free-weight, fixed-resistance and functional kit in its gyms.",
    confidence: "medium",
    confidenceReason:
      "The chain's own equipment page names the kit, but qualifies parts of it with \"in most gyms\" or \"in some gyms\" and does not state that the list applies to every gym.",
    sources: [
      {
        url: "https://www.puregym.com/equipment/",
        title: "Enjoy the Best Gym Equipment & Facilities | PureGym",
        publisher: "PureGym",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      { typeId: "stepper", evidence: "Cardio range includes \"steppers\", listed separately from \"stair climbers\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "treadmill",
        evidence: "Cardio range \"including treadmills, cross trainers, stair climbers, steppers, exercise bikes and rowing machines\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "elliptical",
        evidence: "Cardio range includes \"cross trainers\" (the UK name for an elliptical).",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "stair-climber", evidence: "Cardio range includes \"stair climbers\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "stationary-bike", evidence: "Cardio range includes \"exercise bikes\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "rowing-ergometer", evidence: "Cardio range includes \"rowing machines\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "dumbbells",
        evidence: "\"dumbbells up to 50kg (in most gyms)\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "squat-rack",
        evidence: "Free weights area: \"dumbbells up to 50kg (in most gyms), weight benches and squat racks\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "chest-press-machine",
        evidence: "Fixed resistance: \"try the chest press, shoulder press, bicep curls and lateral pull down machines\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "shoulder-press-machine",
        evidence: "Fixed resistance machines listed include \"shoulder press\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "biceps-curl-machine",
        evidence: "Fixed resistance machines listed include \"bicep curls\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "lat-pulldown-machine",
        evidence: "Fixed resistance machines listed include \"lateral pull down machines\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "leg-press-machine",
        evidence: "Fixed resistance: \"leg presses, ab machines, multi-gym stations, hip abductors\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "hip-abduction-machine",
        evidence: "Fixed resistance machines listed include \"hip abductors\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "kettlebells",
        evidence: "Functional space: \"using kettlebells, medicine balls and, in some gyms, battle ropes and TRX\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "medicine-ball",
        evidence: "Functional space equipment includes \"medicine balls\".",
        sourceIdx: [0],
        confidence: "medium",
      },
    ],
    unmapped: [
      {
        name: "Weight benches (type not stated)",
        evidence: "\"weight benches\" are listed, without saying flat or adjustable.",
        sourceIdx: [0],
        choices: ["flat-bench", "adjustable-bench"],
      },
      {
        name: "Plate-loaded equipment (in most gyms)",
        evidence: "\"plate-loaded equipment (in most gyms)\"; no specific machines are named.",
        sourceIdx: [0],
      },
      { name: "Ab machines (type not stated)", evidence: "\"ab machines\" are listed without naming the machine.", sourceIdx: [0] },
      { name: "Multi-gym stations", evidence: "\"multi-gym stations\" are listed.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "Battle ropes and TRX are listed for \"some gyms\" only, so they are not pre-added. Add them if your gym has them.",
      "The 50kg dumbbell top weight and plate-loaded equipment are stated for \"most gyms\", not all.",
      "The page does not mention barbells or weight plates by name, so none are pre-added even though it lists squat racks.",
    ],
  },
  {
    id: "the-gym-group",
    name: "The Gym Group",
    kind: "chain",
    region: "United Kingdom",
    summary:
      "The Gym Group's equipment page lists the cardio machines, pin-loaded weight machines and free-weight kit it publishes guides for.",
    confidence: "medium",
    confidenceReason:
      "The chain's own equipment page says every gym has \"at least 170 items\" and lists machines by name as guides, but it does not state that each listed machine is in every gym.",
    sources: [
      {
        url: "https://www.thegymgroup.com/equipment/",
        title: "Equipment and Machines | The Gym Group",
        publisher: "The Gym Group",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.thegymgroup.com/equipment/strength/pin-loaded/seated-row/",
        title: "Benefits of a Pin-Loaded Seated Row Machine | The Gym Group",
        publisher: "The Gym Group",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.thegymgroup.com/equipment/strength/pin-loaded/leg-curl/",
        title: "How to Use a Pin-loaded Leg Curl Machine | The Gym Group",
        publisher: "The Gym Group",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      { typeId: "treadmill", evidence: "Cardio machine guides list \"Treadmill\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "elliptical", evidence: "Cardio machine guides list \"Elliptical machine\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "rowing-ergometer", evidence: "Cardio machine guides list \"Rowing machine\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "stationary-bike", evidence: "Cardio machine guides list \"Upright bike\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "stair-climber", evidence: "Cardio machine guides list \"Stair climber\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "chest-press-machine", evidence: "Weight machine guides list \"Chest press machine\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "lat-pulldown-machine", evidence: "Weight machine guides list \"Lat pulldown machine\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "seated-cable-row-machine",
        evidence:
          "\"Seated row machine\"; its guide describes a seat, footrests and \"a fixed, weighted cable that you pull towards yourself\".",
        sourceIdx: [0, 1],
        confidence: "medium",
      },
      { typeId: "biceps-curl-machine", evidence: "Weight machine guides list \"Arm curl machine\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "leg-extension-machine", evidence: "Weight machine guides list \"Leg extension machine\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "seated-leg-curl-machine",
        evidence: "\"Leg curl machine\"; its guide says \"You sit comfortably on the machine\" with lower legs behind a padded lever.",
        sourceIdx: [0, 2],
        confidence: "medium",
      },
      { typeId: "hip-abduction-machine", evidence: "Weight machine guides list \"Hip abductor machine\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "dumbbells",
        evidence: "Free weight guides list \"2-50kg dumbbells\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "adjustable-bench", evidence: "Free weight guides list \"Adjustable bench\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "stability-ball",
        evidence: "Low-impact workout area: equipment \"from exercise balls to yoga mats and more\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "exercise-mat", evidence: "Low-impact workout area has \"yoga mats\".", sourceIdx: [0], confidence: "medium" },
    ],
    unmapped: [
      {
        name: "Triceps press machine",
        evidence: "\"Triceps press machine\" (pin-loaded) is listed; a press machine is not the same as a triceps extension machine.",
        sourceIdx: [0],
      },
    ],
    caveats: [
      VARIES,
      "The page gives one total (\"at least 170 items\" at every gym) but no quantity per machine, so each item is added as present with a quantity for you to confirm.",
      "The equipment page does not name barbells, plates, squat racks or cable machines, so none are pre-added. That is a gap in the page, not a statement that gyms lack them.",
    ],
  },
  {
    id: "jd-gyms",
    name: "JD Gyms",
    kind: "chain",
    region: "United Kingdom",
    summary: "JD Gyms' FAQ gives a one-sentence overview of the equipment in its gyms.",
    confidence: "medium",
    confidenceReason:
      "The chain's own FAQ describes \"the equipment in our gyms\" in one general sentence and tells members to visit to see what their nearest gym has, so it implies variation and names few specific items.",
    sources: [
      {
        url: "https://www.jdgyms.co.uk/faq/the-equipment-in-our-gyms/",
        title: "FAQs & Contact Us | JD Gyms",
        publisher: "JD Gyms",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "dumbbells",
        evidence: "\"huge free weights areas with dumbbells up to 50kg\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "deadlift-platform",
        evidence: "The FAQ lists \"lifting platforms and racks\".",
        sourceIdx: [0],
        confidence: "medium",
      },
    ],
    unmapped: [
      { name: "Racks (kind not stated)", evidence: "\"lifting platforms and racks\"; the FAQ does not say whether these are squat racks, power racks or storage racks.", sourceIdx: [0] },
      { name: "Cable stations (single or dual not stated)", evidence: "\"cable stations\" are listed.", sourceIdx: [0], choices: ["cable-crossover", "cable-single"] },
      { name: "Resistance machines (not named)", evidence: "\"resistance machines\" are listed without naming any.", sourceIdx: [0] },
      { name: "Plate-loaded equipment (not named)", evidence: "\"plate-loaded equipment\" is listed without naming any.", sourceIdx: [0] },
      { name: "Cardio machines (not named)", evidence: "\"large cardio sections\"; no machines are named.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "This is a very short list because the FAQ names few specific items. The FAQ says the best way to find out what your nearest gym has is to visit it.",
    ],
  },
  {
    id: "snap-fitness-us",
    name: "Snap Fitness (US)",
    kind: "chain",
    region: "United States",
    summary: "A Snap Fitness US blog post lists the cardio and strength equipment \"available at Snap Fitness\".",
    confidence: "medium",
    confidenceReason:
      "The chain's own blog (published 19 Feb 2026) lists equipment \"available at Snap Fitness\" but does not say every club has every item; clubs are franchised.",
    sources: [
      {
        url: "https://www.snapfitness.com/us/blog/cardio-and-strength-training-at-snap-fitness",
        title: "Cardio and Strength Training at Snap Fitness I US",
        publisher: "Snap Fitness",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      { typeId: "treadmill", evidence: "\"Cardio Equipment Available at Snap Fitness\" lists \"Treadmill\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "elliptical", evidence: "Cardio list includes \"Elliptical\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "rowing-ergometer", evidence: "Cardio list includes \"Rowing machine\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "stair-climber", evidence: "Cardio list includes \"Stair climber\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "stationary-bike",
        evidence: "Cardio list includes \"Lifecyle bike\" (as spelled on the page).",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "air-bike", evidence: "Cardio list includes \"HD air bike\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "squat-rack",
        evidence: "\"Strength Equipment Available at Snap Fitness\" lists \"Squat rack\" and \"Olympic squat rack\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "smith-machine", evidence: "Strength list includes \"Smith machine\".", sourceIdx: [0], confidence: "medium" },
    ],
    unmapped: [
      { name: "Arc trainer", evidence: "Cardio list includes \"Arc trainer\".", sourceIdx: [0] },
      { name: "Heat rower", evidence: "Cardio list includes \"Heat rower\", separately from \"Rowing machine\".", sourceIdx: [0] },
      { name: "Free weights (not itemised)", evidence: "Strength list says \"Free weights\" without naming dumbbells, barbells or plates.", sourceIdx: [0] },
      { name: "Cable machines (single or dual not stated)", evidence: "Strength list includes \"Cable machines\".", sourceIdx: [0], choices: ["cable-crossover", "cable-single"] },
      { name: "Weight benches (type not stated)", evidence: "Strength list includes \"Weight benches\".", sourceIdx: [0], choices: ["flat-bench", "adjustable-bench"] },
      { name: "Pin-loaded machines (not named)", evidence: "Strength list includes \"Pin-loaded machines\".", sourceIdx: [0] },
      { name: "Barbell rack", evidence: "Strength list includes \"Barbell rack\"; it does not say what kind of barbells.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "The post says \"Free weights\" without itemising them, so dumbbells, barbells and plates are not pre-added. Add whatever your club has.",
    ],
  },
  {
    id: "snap-fitness-uk",
    name: "Snap Fitness (UK)",
    kind: "chain",
    region: "United Kingdom",
    summary: "Snap Fitness UK's Gym Equipment page lists strength, cardio, functional and recovery equipment.",
    confidence: "medium",
    confidenceReason:
      "The chain's own UK equipment page lists the kit in general terms and marks some of it \"selected locations\" or \"gym dependent\"; it does not state the list applies to every gym.",
    sources: [
      {
        url: "https://www.snapfitness.com/uk/gym-equipment",
        title: "Gym Equipment",
        publisher: "Snap Fitness UK",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "dumbbells",
        evidence: "\"Free weights including dumbbells, barbells, and squat racks\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "barbell",
        evidence: "\"dumbbells, barbells, and squat racks\", with rigs \"for compound lifts like squats, deadlifts, and presses\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "squat-rack", evidence: "Free weights include \"squat racks\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "treadmill", evidence: "\"Treadmills with interactive displays\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "elliptical", evidence: "\"Cross trainers (ellipticals) for low-impact workouts\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "stationary-bike", evidence: "\"Stationary bikes and spin bikes\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "rowing-ergometer", evidence: "\"Rowing machines for full-body cardio\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "suspension-trainer", evidence: "Functional areas feature \"Suspension trainers (TRX)\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "battle-ropes", evidence: "Functional areas feature \"Battle ropes\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "plyo-box", evidence: "Functional areas feature \"Plyometric boxes\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "exercise-mat",
        evidence: "Recovery offerings \"may include\" \"Stretching areas with mats and support equipment\".",
        sourceIdx: [0],
        confidence: "low",
      },
    ],
    unmapped: [
      { name: "Weight machines (not named)", evidence: "\"Weight machines for guided, controlled movements\".", sourceIdx: [0] },
      { name: "Plate-loaded equipment (not named)", evidence: "\"Plate-loaded equipment for progressive overload training\".", sourceIdx: [0] },
      { name: "Benches and rigs (type not stated)", evidence: "\"Benches and rigs for compound lifts\".", sourceIdx: [0] },
      { name: "Foam rollers and mobility tools", evidence: "Recovery offerings \"may include\" foam rollers and mobility tools.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "Sled tracks are listed for \"selected locations\" only, so a sled is not pre-added.",
      "Weight plates are not named on the page, so none are pre-added.",
    ],
  },
  {
    id: "snap-fitness-au",
    name: "Snap Fitness (Australia)",
    kind: "chain",
    region: "Australia",
    summary: "A Snap Fitness Australia blog post says what cardio and strength equipment its clubs \"can include\".",
    confidence: "low",
    confidenceReason:
      "Official blog (published 21 Apr 2026), but it only says equipment \"can include\" these items, which is a statement of what may be there rather than what is.",
    sources: [
      {
        url: "https://www.snapfitness.com/au/blog/cardio-and-strength-training-at-snap-fitness",
        title: "Cardio vs Strength Training: What's Right for You? | Snap Fitness Australia",
        publisher: "Snap Fitness Australia",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "treadmill",
        evidence: "\"cardio equipment can include: treadmills, ellipticals, rowing machines, stair climbers, air bikes and row machines\".",
        sourceIdx: [0],
        confidence: "low",
      },
      { typeId: "elliptical", evidence: "Cardio equipment \"can include\" ellipticals.", sourceIdx: [0], confidence: "low" },
      { typeId: "rowing-ergometer", evidence: "Cardio equipment \"can include\" rowing machines.", sourceIdx: [0], confidence: "low" },
      { typeId: "stair-climber", evidence: "Cardio equipment \"can include\" stair climbers.", sourceIdx: [0], confidence: "low" },
      { typeId: "air-bike", evidence: "Cardio equipment \"can include\" air bikes.", sourceIdx: [0], confidence: "low" },
      {
        typeId: "squat-rack",
        evidence: "\"strength equipment can include: free weights, cable machines, weight benches, pin-loaded machines, squat racks, barbell racks, and Smith machines\".",
        sourceIdx: [0],
        confidence: "low",
      },
      { typeId: "smith-machine", evidence: "Strength equipment \"can include\" Smith machines.", sourceIdx: [0], confidence: "low" },
    ],
    unmapped: [
      { name: "Free weights (not itemised)", evidence: "\"free weights\" without naming dumbbells, barbells or plates.", sourceIdx: [0] },
      { name: "Cable machines (single or dual not stated)", evidence: "Strength equipment \"can include\" cable machines.", sourceIdx: [0], choices: ["cable-crossover", "cable-single"] },
      { name: "Weight benches (type not stated)", evidence: "Strength equipment \"can include\" weight benches.", sourceIdx: [0], choices: ["flat-bench", "adjustable-bench"] },
      { name: "Pin-loaded machines (not named)", evidence: "Strength equipment \"can include\" pin-loaded machines.", sourceIdx: [0] },
      { name: "Barbell racks", evidence: "Strength equipment \"can include\" barbell racks; the kind of barbell is not stated.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "The source only says clubs \"can include\" this equipment. Treat every item as a question to check, not a fact about your club.",
    ],
  },
  {
    id: "mcfit",
    name: "McFIT",
    kind: "chain",
    region: "Germany",
    summary: "McFIT's Training page (in German) names its cardio machines, free weights and functional training equipment.",
    confidence: "medium",
    confidenceReason:
      "The chain's own Training page names the equipment and states the free-weight tonnage \"pro Studio\" (per studio), but it does not state that every studio has every item listed.",
    sources: [
      {
        url: "https://www.mcfit.com/de/training",
        title: "Training | McFIT",
        publisher: "McFIT",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      { typeId: "stepper", evidence: "Cardio list includes \"Stepper\", listed separately from \"Stairmaster\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "treadmill",
        evidence: "Cardio: \"Laufbänder, Stepper, Rudermaschinen, Crosstrainer, Fahrrad-Ergometer und Stairmaster\" (brands named: Ergo-Fit and Concept2).",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "rowing-ergometer", evidence: "Cardio list includes \"Rudermaschinen\" (rowing machines).", sourceIdx: [0], confidence: "medium" },
      { typeId: "elliptical", evidence: "Cardio list includes \"Crosstrainer\" (elliptical).", sourceIdx: [0], confidence: "medium" },
      { typeId: "stationary-bike", evidence: "Cardio list includes \"Fahrrad-Ergometer\" (bike ergometers).", sourceIdx: [0], confidence: "medium" },
      { typeId: "stair-climber", evidence: "Cardio list includes \"Stairmaster\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "dumbbells",
        evidence: "\"40 Tonnen Kurz- und Langhanteln und Gewichtsscheiben pro Studio\" (Kurzhanteln = dumbbells).",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "barbell",
        evidence: "\"Kurz- und Langhanteln und Gewichtsscheiben pro Studio\" (Langhanteln = barbells, listed with weight plates).",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "weight-plates",
        evidence: "\"Gewichtsscheiben pro Studio\" (weight plates per studio).",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "kettlebells",
        evidence: "Functional training: \"Kettlebells, TRX, Sandbags, Medizinbälle, Airbikes, Battle Ropes, Plyo Boxen ...\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "suspension-trainer", evidence: "Functional training list includes \"TRX\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "medicine-ball", evidence: "Functional training list includes \"Medizinbälle\" (medicine balls).", sourceIdx: [0], confidence: "medium" },
      { typeId: "air-bike", evidence: "Functional training list includes \"Airbikes\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "battle-ropes", evidence: "Functional training list includes \"Battle Ropes\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "plyo-box", evidence: "Functional training list includes \"Plyo Boxen\".", sourceIdx: [0], confidence: "medium" },
    ],
    unmapped: [
      {
        name: "gym80 strength machines (not named)",
        evidence: "Machine training uses gym80 equipment \"made in Germany\"; no individual machines are named.",
        sourceIdx: [0],
      },
      { name: "Sandbags", evidence: "Functional training list includes \"Sandbags\".", sourceIdx: [0] },
      { name: "Functional rig with rungs", evidence: "\"Functional Rig mit Sprossen\".", sourceIdx: [0] },
      { name: "Cable pull (single or dual not stated)", evidence: "Functional training list includes \"Kabelzug\".", sourceIdx: [0], choices: ["cable-crossover", "cable-single"] },
      { name: "Punch bag", evidence: "Functional training list includes \"Boxsack\".", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      "The page gives a total free-weight tonnage per studio but no quantity per item, so each item is added as present with a quantity for you to confirm.",
      "The page says the strength machines are from gym80 but names none of them. Add your studio's machines yourself.",
      "The source is in German; item names were translated for this list.",
    ],
  },
  {
    id: "eos-fitness",
    name: "EōS Fitness",
    kind: "chain",
    region: "United States",
    summary: "EōS Fitness's amenities pages describe its free weights, lifting platforms and functional training area.",
    confidence: "medium",
    confidenceReason:
      "The chain's own amenities pages name the equipment, but state \"Amenities vary per location\" and describe most of the gym floor only in general terms.",
    sources: [
      {
        url: "https://www.eosfitness.com/amenities",
        title: "Gym Amenities | Fitness Center Amenities | EōS Fitness",
        publisher: "EōS Fitness",
        retrievedOn: RETRIEVED,
      },
      {
        url: "https://www.eosfitness.com/amenities/signature-amenities",
        title: "EōS Signature Amenities - Premium Gym Amenities | EōS Fitness",
        publisher: "EōS Fitness",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "dumbbells",
        evidence: "Free Weights: \"barbells, kettle bells and dumbbells that go up to 150 lbs\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "kettlebells", evidence: "Free Weights range includes \"kettle bells\".", sourceIdx: [0], confidence: "medium" },
      {
        typeId: "deadlift-platform",
        evidence: "\"free weights (up to 150 lbs), power lifting platforms and advanced machines\".",
        sourceIdx: [0, 1],
        confidence: "medium",
      },
      { typeId: "battle-ropes", evidence: "The EōS Yard description names \"battle ropes\".", sourceIdx: [1], confidence: "low" },
    ],
    unmapped: [
      { name: "Barbells (kind not stated)", evidence: "Free Weights range includes \"barbells\"; the page does not say whether these are Olympic bars or fixed-weight barbells.", sourceIdx: [0, 1] },
      { name: "Boxes and sleds (named only as activities)", evidence: "The EōS Yard: \"Box jumps and sled pushes and battle ropes\"; the page names the activities, not the equipment.", sourceIdx: [1] },
      {
        name: "EōS Smart Strength powered by EGYM",
        evidence: "A \"seven-piece smart strength training equipment line\"; the seven machines are not named.",
        sourceIdx: [0, 1],
      },
      { name: "Strength machines (not named)", evidence: "\"advanced machines\" and \"power lifting stations\" are mentioned without naming any.", sourceIdx: [0, 1] },
      { name: "Cardio machines (not named)", evidence: "\"cardio machines\" are mentioned without naming any.", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "The EōS Yard items (plyo box, sled, battle ropes) come from a description of the functional area, which the site lists as a signature amenity. Check your gym has one.",
      "The pages name no cardio machines or strength machines, so none are pre-added.",
    ],
  },
  {
    id: "orangetheory-fitness",
    name: "Orangetheory Fitness",
    kind: "chain",
    region: "United States",
    summary: "Orangetheory's FAQ lists the equipment in its workout room. It is a coached class studio, not an open gym.",
    confidence: "medium",
    confidenceReason:
      "The chain's own US FAQ answers \"What equipment do you use at Orangetheory?\" for the brand as a whole. It does not explicitly say every studio is identical.",
    sources: [
      {
        url: "https://www.orangetheory.com/en-us/faq",
        title: "Frequently Asked Questions | Orangetheory Fitness US",
        publisher: "Orangetheory Fitness",
        retrievedOn: RETRIEVED,
      },
    ],
    equipment: [
      {
        typeId: "treadmill",
        evidence: "\"a variety of equipment including treadmills (bikes and striders as alternatives), WaterRowers\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "rowing-ergometer",
        brand: "WaterRower",
        evidence: "The workout room has \"WaterRowers\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      {
        typeId: "stationary-bike",
        evidence: "\"bikes and striders as alternatives\" to the treadmill; another answer calls it \"a low-impact bike\".",
        sourceIdx: [0],
        confidence: "medium",
      },
      { typeId: "dumbbells", evidence: "\"floor equipment including dumbbells, benches, TRX suspension trainers, medicine balls, and BOSU trainers\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "suspension-trainer", brand: "TRX", evidence: "Floor equipment includes \"TRX suspension trainers\".", sourceIdx: [0], confidence: "medium" },
      { typeId: "medicine-ball", evidence: "Floor equipment includes \"medicine balls\".", sourceIdx: [0], confidence: "medium" },
    ],
    unmapped: [
      { name: "Striders", evidence: "Offered as a treadmill alternative; the FAQ does not describe the machine.", sourceIdx: [0] },
      { name: "Benches (type not stated)", evidence: "Floor equipment includes \"benches\".", sourceIdx: [0], choices: ["flat-bench", "adjustable-bench"] },
      { name: "BOSU trainers", evidence: "Floor equipment includes \"BOSU trainers\".", sourceIdx: [0] },
    ],
    caveats: [
      VARIES,
      NO_COUNTS,
      "Orangetheory runs coached classes with shared stations, so you may not be free to use this equipment for your own plan.",
    ],
  },
];

export const CATALOG_EXCLUDED: { name: string; reason: string; tried: string[] }[] = [
  {
    name: "Planet Fitness",
    reason:
      "Its website refused every automated request (HTTP 403), so no club or equipment page could be read. Its FY2025 annual report (Form 10-K) could be read but only names categories (\"cardio and strength equipment, including free weights and plate-loaded equipment\"), which is not specific enough to list any equipment.",
    tried: [
      "https://www.planetfitness.com/virtual-tour (403)",
      "https://www.planetfitness.com/our-clubs (403)",
      "https://www.planetfitness.com/gyms/sherwood-or (403)",
      "https://www.sec.gov/Archives/edgar/data/1637207/000163720726000011/plnt-20251231.htm (read; categories only)",
    ],
  },
  {
    name: "Anytime Fitness",
    reason:
      "No chain-wide equipment page was found. Each club's own page publishes its own equipment list, and the lists differ between clubs, so one list for the whole chain would be a guess.",
    tried: [
      "https://www.anytimefitness.com/gym-amenities/ (404)",
      "https://www.anytimefitness.com/locations/seattle-washington-3783 (read; one club's list only)",
      "https://www.anytimefitness.co.uk/gym-equipment/ (bot-protection page, no content)",
      "https://www.anytimefitness.com/en-au (no equipment page linked)",
    ],
  },
  {
    name: "Crunch Fitness",
    reason:
      "No chain-wide equipment page was found. Individual club pages publish their own lists (for example dumbbell top weights), which apply to that club only.",
    tried: [
      "https://www.crunch.com/amenities (404)",
      "https://www.crunch.com/membership (404)",
      "https://www.crunch.com/locations/garland (read; one club's list only)",
    ],
  },
  {
    name: "Gold's Gym",
    reason: "No chain-wide equipment page was found. A search of its site returned only individual location pages, which were not used because each applies to one club only.",
    tried: ["https://www.goldsgym.com/amenities/ (404)", "https://www.goldsgym.com/ (no equipment list)", "site search of goldsgym.com (location pages only)"],
  },
  {
    name: "24 Hour Fitness",
    reason: "No chain-wide equipment page was found. A search of its site returned only individual club pages, which were not used because each applies to one club only.",
    tried: [
      "https://www.24hourfitness.com/gym-amenities/ (404)",
      "https://www.24hourfitness.com/membership/amenities/ (404)",
      "site search of 24hourfitness.com (club pages only)",
    ],
  },
  {
    name: "LA Fitness",
    reason:
      "Its equipment page was read but is too general to be a useful starting point: it names only \"dumbbells, barbells, free weights, benches\" without saying what kind, and names no machines or cardio equipment.",
    tried: [
      "https://www.lafitness.com/Pages/Amenities.aspx (read)",
      "https://www.lafitness.com/Pages/equipment.aspx (read)",
      "https://welcome.lafitness.com/functional-training/ (read; not available at all locations)",
    ],
  },
  {
    name: "Equinox",
    reason:
      "Its member benefits page was read but has one sentence on equipment (\"free weights and kettlebells to cable systems and Woodway treadmills\"), which is too little to be a useful starting point.",
    tried: ["https://www.equinox.com/memberbenefits (read)"],
  },
  {
    name: "Chuze Fitness",
    reason:
      "Its amenities page could only be read through a summarising fetch (direct requests got HTTP 403), and it names only four cardio machines in passing. Amenities are stated to vary by location and membership type.",
    tried: ["https://chuzefitness.com/amenities/ (summary only; direct request 403)"],
  },
  {
    name: "Life Time",
    reason:
      "The workout-floor page found by search now redirects to the home page, which lists no equipment. Its magazine's fitness-floor guide describes \"a typical health club\", not Life Time's own clubs.",
    tried: [
      "https://www.lifetime.life/spaces/workout-floor.html (redirects to home page)",
      "https://experiencelife.lifetime.life/article/your-guide-to-navigating-the-fitness-floor/ (read; generic, dated 2020)",
    ],
  },
  {
    name: "GoodLife Fitness",
    reason:
      "Official pages only describe equipment in general terms (\"a wide selection of cardio machines\", \"lifting platforms and strength training equipment\"), and say amenities vary by club. A 2020 blog post describes common gym areas with words like \"usually\", not an equipment list.",
    tried: [
      "https://www.goodlifefitness.com/membership.html (read)",
      "https://blog.goodlifefitness.com/article/learning-the-lay-of-the-land (read; generic, dated 2020)",
    ],
  },
  {
    name: "Virgin Active (UK)",
    reason:
      "Its facilities page lists no equipment; it says each club has something different and points to the individual club pages. Club pages were not used because each applies to one club only.",
    tried: [
      "https://www.virginactive.co.uk/memberships/facilities (read; no equipment list)",
      "https://www.virginactive.co.uk/kit (redirects to home page)",
      "site search of virginactive.co.uk (club pages only; not fetched)",
    ],
  },
  {
    name: "F45 Training",
    reason: "Its FAQ and \"What is F45\" pages were read and do not list the studio equipment.",
    tried: ["https://f45training.com/faqs/ (read)", "https://f45training.com/article/what-is-f45/ (read)"],
  },
  {
    name: "YMCA",
    reason: "The national site refused automated requests (HTTP 403). No national equipment list was found.",
    tried: ["https://www.ymca.org/what-we-do/healthy-living/fitness (403)"],
  },
  {
    name: "Blink Fitness",
    reason: "Its website did not load (HTTP 525 server error) on the day of research.",
    tried: ["https://www.blinkfitness.com/ (525)", "https://www.blinkfitness.com/why-blink (525)"],
  },
  {
    name: "Fitness First (UK) and Jetts (Australia)",
    reason: "No equipment page was found from their home pages or by search. They were not researched further.",
    tried: [
      "https://www.fitnessfirst.co.uk/ (no equipment page linked)",
      "https://www.fitnessfirst.co.uk/facilities/ (404)",
      "https://www.jetts.com.au/ (no equipment page linked)",
      "https://www.jetts.com.au/gym-equipment (404)",
    ],
  },
];

export function getCatalogEntry(id: string): CatalogEntry | undefined {
  return GYM_CATALOG.find((entry) => entry.id === id);
}

const fold = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Matches every word of the query against the entry's name and region. Empty query returns all. */
export function searchCatalog(query: string): CatalogEntry[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...GYM_CATALOG];
  return GYM_CATALOG.filter((entry) => {
    const haystack = fold(`${entry.name} ${entry.region}`);
    return words.every((word) => haystack.includes(word));
  });
}
