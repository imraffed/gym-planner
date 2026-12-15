/**
 * The exercise library. PLANNER LANE IS THE SOURCE OF TRUTH FOR THESE IDS.
 * Tutorials, form-check and load key on them: ids are never renamed or removed.
 *
 * Conventions
 * - `equipmentOptions`: outer = alternatives, inner = all needed together.
 *   `[[]]` = needs nothing. An option list that contains `[]` next to other options
 *   (e.g. `[["exercise-mat"], []]`) means "uses that equipment if the gym has it, but
 *   never blocked without it".
 * - Free barbell lifts require `weight-plates` (as the shared fixtures do). Smith and
 *   plate-loaded machines do not list plates: the machine is the bottleneck.
 * - Muscle lists are the prime movers / synergists for the joint actions involved; the
 *   sources per movement pattern are attached in `muscle-evidence.ts`.
 */
import type { EquipmentTypeId, Exercise, MovementPattern, MuscleGroup } from "@/shared/types";
import { citationsForExercise } from "./muscle-evidence";

type Flags = { uni?: boolean; iso?: boolean; circuit?: boolean };
type Raw = Omit<Exercise, "citationIds">;

const ex = (
  id: string,
  name: string,
  movementPattern: MovementPattern,
  primaryMuscles: MuscleGroup[],
  secondaryMuscles: MuscleGroup[],
  equipmentOptions: EquipmentTypeId[][],
  f: Flags = {},
): Raw => ({
  id,
  name,
  movementPattern,
  primaryMuscles,
  secondaryMuscles,
  equipmentOptions,
  unilateral: !!f.uni,
  compound: !f.iso,
  circuitFriendly: !!f.circuit,
});

const BB = ["barbell", "weight-plates"];
const CABLE: EquipmentTypeId[][] = [["cable-single"], ["cable-crossover"]];
const FLOOR: EquipmentTypeId[][] = [["exercise-mat"], []];

const RAW: Raw[] = [
  // ---------------- squat ----------------
  ex("barbell-back-squat", "Barbell back squat", "squat", ["quads", "glutes"], ["adductors", "lower_back"], [[...BB, "squat-rack"]]),
  ex("barbell-front-squat", "Barbell front squat", "squat", ["quads", "glutes"], ["adductors", "lower_back", "abs"], [[...BB, "squat-rack"]]),
  ex("smith-machine-squat", "Smith machine squat", "squat", ["quads", "glutes"], ["adductors"], [["smith-machine"]]),
  ex("leg-press", "Leg press", "squat", ["quads", "glutes"], ["adductors"], [["leg-press-machine"]]),
  ex("hack-squat", "Hack squat", "squat", ["quads", "glutes"], ["adductors"], [["hack-squat-machine"]]),
  ex("pendulum-squat", "Pendulum squat", "squat", ["quads", "glutes"], ["adductors"], [["pendulum-squat-machine"]]),
  ex("belt-squat", "Belt squat", "squat", ["quads", "glutes"], ["adductors"], [["belt-squat-machine"]]),
  ex("goblet-squat", "Goblet squat", "squat", ["quads", "glutes"], ["abs"], [["dumbbells"], ["kettlebells"]], { circuit: true }),
  ex("bodyweight-squat", "Bodyweight squat", "squat", ["quads", "glutes"], ["adductors"], [[]], { circuit: true }),

  // ---------------- lunge / single-leg ----------------
  ex("dumbbell-lunge", "Dumbbell lunge", "lunge", ["quads", "glutes"], ["hamstrings", "adductors"], [["dumbbells"], ["kettlebells"]], { uni: true, circuit: true }),
  ex("bulgarian-split-squat", "Bulgarian split squat", "lunge", ["quads", "glutes"], ["hamstrings", "adductors"], [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"], ["dumbbells", "plyo-box"]], { uni: true }),
  ex("bodyweight-reverse-lunge", "Bodyweight reverse lunge", "lunge", ["quads", "glutes"], ["hamstrings", "adductors"], [[]], { uni: true, circuit: true }),
  ex("step-up", "Step-up", "lunge", ["quads", "glutes"], ["hamstrings"], [["plyo-box"], ["flat-bench"]], { uni: true, circuit: true }),

  // ---------------- hip hinge ----------------
  ex("conventional-deadlift", "Conventional deadlift", "hip_hinge", ["glutes", "hamstrings", "lower_back"], ["quads", "upper_back", "forearms"], [[...BB, "deadlift-platform"], [...BB]]),
  ex("trap-bar-deadlift", "Trap bar deadlift", "hip_hinge", ["glutes", "quads", "lower_back"], ["hamstrings", "upper_back", "forearms"], [["trap-bar", "weight-plates"]]),
  ex("romanian-deadlift", "Romanian deadlift", "hip_hinge", ["hamstrings", "glutes"], ["lower_back"], [[...BB], ["dumbbells"]]),
  ex("single-leg-romanian-deadlift", "Single-leg Romanian deadlift", "hip_hinge", ["hamstrings", "glutes"], ["lower_back"], [["dumbbells"], ["kettlebells"]], { uni: true }),
  ex("good-morning", "Good morning", "hip_hinge", ["hamstrings", "glutes", "lower_back"], [], [[...BB, "squat-rack"]]),
  ex("kettlebell-swing", "Kettlebell swing", "hip_hinge", ["glutes", "hamstrings"], ["lower_back", "forearms"], [["kettlebells"]], { circuit: true }),
  ex("cable-pull-through", "Cable pull-through", "hip_hinge", ["glutes", "hamstrings"], ["lower_back"], CABLE),
  ex("back-extension", "45° back extension", "hip_hinge", ["lower_back", "glutes", "hamstrings"], [], [["roman-chair"]], { circuit: true }),
  ex("machine-back-extension", "Back extension machine", "hip_hinge", ["lower_back"], ["glutes", "hamstrings"], [["back-extension-machine"]], { iso: true }),

  // ---------------- hip extension (glute focus) ----------------
  ex("barbell-hip-thrust", "Barbell hip thrust", "hip_extension", ["glutes"], ["hamstrings", "quads"], [[...BB, "flat-bench"]]),
  ex("machine-hip-thrust", "Hip thrust machine", "hip_extension", ["glutes"], ["hamstrings", "quads"], [["hip-thrust-machine"]]),
  ex("dumbbell-hip-thrust", "Dumbbell hip thrust", "hip_extension", ["glutes"], ["hamstrings", "quads"], [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"]]),
  ex("glute-bridge", "Glute bridge", "hip_extension", ["glutes"], ["hamstrings"], [[]], { circuit: true }),
  ex("machine-glute-kickback", "Glute kickback machine", "hip_extension", ["glutes"], ["hamstrings"], [["glute-kickback-machine"]], { uni: true, iso: true }),
  ex("cable-glute-kickback", "Cable glute kickback", "hip_extension", ["glutes"], ["hamstrings"], CABLE, { uni: true, iso: true }),
  ex("quadruped-hip-extension", "Quadruped hip extension", "hip_extension", ["glutes"], ["hamstrings"], [[]], { uni: true, iso: true, circuit: true }),

  // ---------------- knee extension ----------------
  ex("leg-extension", "Leg extension", "knee_extension", ["quads"], [], [["leg-extension-machine"]], { iso: true }),
  ex("reverse-nordic", "Reverse Nordic", "knee_extension", ["quads"], ["hip_flexors"], [[]], { iso: true }),

  // ---------------- knee flexion ----------------
  ex("seated-leg-curl", "Seated leg curl", "knee_flexion", ["hamstrings"], ["calves"], [["seated-leg-curl-machine"]], { iso: true }),
  ex("lying-leg-curl", "Lying leg curl", "knee_flexion", ["hamstrings"], ["calves"], [["lying-leg-curl-machine"]], { iso: true }),
  ex("nordic-hamstring-curl", "Nordic hamstring curl", "knee_flexion", ["hamstrings"], ["glutes", "calves"], [[]], { iso: true }),
  ex("glute-ham-raise", "Glute-ham raise", "knee_flexion", ["hamstrings"], ["glutes", "calves", "lower_back"], [["glute-ham-raise"]]),
  ex("stability-ball-leg-curl", "Stability ball leg curl", "knee_flexion", ["hamstrings"], ["glutes"], [["stability-ball"]], { circuit: true }),

  // ---------------- hip abduction / adduction ----------------
  ex("machine-hip-abduction", "Hip abduction machine", "hip_abduction", ["abductors"], ["glutes"], [["hip-abduction-machine"]], { iso: true }),
  ex("cable-hip-abduction", "Cable hip abduction", "hip_abduction", ["abductors"], ["glutes"], CABLE, { uni: true, iso: true }),
  ex("banded-lateral-walk", "Banded lateral walk", "hip_abduction", ["abductors"], ["glutes"], [["resistance-bands"]], { iso: true, circuit: true }),
  ex("side-lying-hip-abduction", "Side-lying hip abduction", "hip_abduction", ["abductors"], ["glutes"], [[]], { uni: true, iso: true, circuit: true }),
  ex("machine-hip-adduction", "Hip adduction machine", "hip_adduction", ["adductors"], [], [["hip-adduction-machine"]], { iso: true }),
  ex("cable-hip-adduction", "Cable hip adduction", "hip_adduction", ["adductors"], [], CABLE, { uni: true, iso: true }),
  ex("copenhagen-plank", "Copenhagen plank", "hip_adduction", ["adductors"], ["obliques", "abs"], [["flat-bench"], ["adjustable-bench"], ["plyo-box"]], { uni: true, iso: true }),
  ex("side-lying-hip-adduction", "Side-lying hip adduction", "hip_adduction", ["adductors"], [], [[]], { uni: true, iso: true, circuit: true }),

  // ---------------- calves ----------------
  ex("machine-standing-calf-raise", "Standing calf raise machine", "plantar_flexion", ["calves"], [], [["standing-calf-raise-machine"]], { iso: true }),
  ex("machine-seated-calf-raise", "Seated calf raise machine", "plantar_flexion", ["calves"], [], [["seated-calf-raise-machine"]], { iso: true }),
  ex("leg-press-calf-raise", "Leg press calf raise", "plantar_flexion", ["calves"], [], [["leg-press-machine"]], { iso: true }),
  ex("smith-machine-calf-raise", "Smith machine calf raise", "plantar_flexion", ["calves"], [], [["smith-machine"]], { iso: true }),
  ex("dumbbell-calf-raise", "Dumbbell calf raise", "plantar_flexion", ["calves"], [], [["dumbbells"], ["kettlebells"]], { iso: true, circuit: true }),
  ex("bodyweight-calf-raise", "Single-leg bodyweight calf raise", "plantar_flexion", ["calves"], [], [[]], { uni: true, iso: true, circuit: true }),

  // ---------------- horizontal push ----------------
  ex("barbell-bench-press", "Barbell bench press", "horizontal_push", ["chest"], ["front_delts", "triceps"], [["bench-press-station", ...BB], ["squat-rack", "flat-bench", ...BB]]),
  ex("dumbbell-bench-press", "Dumbbell bench press", "horizontal_push", ["chest"], ["front_delts", "triceps"], [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"]]),
  ex("smith-machine-bench-press", "Smith machine bench press", "horizontal_push", ["chest"], ["front_delts", "triceps"], [["smith-machine", "flat-bench"], ["smith-machine", "adjustable-bench"]]),
  ex("machine-chest-press", "Chest press machine", "horizontal_push", ["chest"], ["front_delts", "triceps"], [["chest-press-machine"]]),
  ex("plate-loaded-chest-press", "Plate-loaded chest press", "horizontal_push", ["chest"], ["front_delts", "triceps"], [["plate-loaded-chest-press"]]),
  ex("incline-barbell-bench-press", "Incline barbell bench press", "horizontal_push", ["chest", "front_delts"], ["triceps"], [["incline-bench-press-station", ...BB], ["squat-rack", "adjustable-bench", ...BB]]),
  ex("incline-dumbbell-press", "Incline dumbbell press", "horizontal_push", ["chest", "front_delts"], ["triceps"], [["dumbbells", "adjustable-bench"]]),
  ex("plate-loaded-incline-press", "Plate-loaded incline press", "horizontal_push", ["chest", "front_delts"], ["triceps"], [["plate-loaded-incline-press"]]),
  ex("push-up", "Push-up", "horizontal_push", ["chest"], ["front_delts", "triceps", "abs"], [[]], { circuit: true }),
  ex("dip", "Dip", "horizontal_push", ["triceps"], ["chest", "front_delts"], [["dip-station"], ["gymnastic-rings"]], { circuit: true }),
  ex("assisted-dip", "Assisted dip", "horizontal_push", ["triceps"], ["chest", "front_delts"], [["assisted-pullup-dip-machine"]]),

  // ---------------- chest fly ----------------
  ex("pec-deck-fly", "Pec deck fly", "chest_fly", ["chest"], ["front_delts"], [["pec-deck-machine"]], { iso: true }),
  ex("cable-fly", "Cable fly", "chest_fly", ["chest"], ["front_delts"], [["cable-crossover"]], { iso: true }),
  ex("dumbbell-fly", "Dumbbell fly", "chest_fly", ["chest"], ["front_delts"], [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"]], { iso: true }),

  // ---------------- vertical push ----------------
  ex("barbell-overhead-press", "Barbell overhead press", "vertical_push", ["front_delts", "triceps"], ["side_delts", "upper_back", "abs"], [[...BB, "squat-rack"]]),
  ex("dumbbell-shoulder-press", "Dumbbell shoulder press", "vertical_push", ["front_delts", "triceps"], ["side_delts", "upper_back"], [["dumbbells"]]),
  ex("machine-shoulder-press", "Shoulder press machine", "vertical_push", ["front_delts", "triceps"], ["side_delts"], [["shoulder-press-machine"]]),
  ex("plate-loaded-shoulder-press", "Plate-loaded shoulder press", "vertical_push", ["front_delts", "triceps"], ["side_delts"], [["plate-loaded-shoulder-press"]]),
  ex("smith-machine-shoulder-press", "Smith machine shoulder press", "vertical_push", ["front_delts", "triceps"], ["side_delts"], [["smith-machine", "adjustable-bench"]]),
  ex("landmine-press", "Landmine press", "vertical_push", ["front_delts", "triceps"], ["chest", "abs"], [["t-bar-row"]], { uni: true }),
  ex("pike-push-up", "Pike push-up", "vertical_push", ["front_delts", "triceps"], ["side_delts", "chest"], [[]], { circuit: true }),

  // ---------------- shoulder abduction (side delts) ----------------
  ex("dumbbell-lateral-raise", "Dumbbell lateral raise", "shoulder_abduction", ["side_delts"], ["front_delts", "upper_back"], [["dumbbells"]], { iso: true, circuit: true }),
  ex("cable-lateral-raise", "Cable lateral raise", "shoulder_abduction", ["side_delts"], ["front_delts", "upper_back"], CABLE, { uni: true, iso: true }),
  ex("machine-lateral-raise", "Lateral raise machine", "shoulder_abduction", ["side_delts"], ["front_delts", "upper_back"], [["lateral-raise-machine"]], { iso: true }),
  ex("band-lateral-raise", "Band lateral raise", "shoulder_abduction", ["side_delts"], ["front_delts", "upper_back"], [["resistance-bands"]], { iso: true, circuit: true }),

  // ---------------- shoulder horizontal abduction (rear delts) ----------------
  ex("machine-reverse-fly", "Reverse fly machine", "shoulder_horizontal_abduction", ["rear_delts"], ["upper_back"], [["rear-delt-fly-machine"]], { iso: true }),
  ex("dumbbell-reverse-fly", "Dumbbell reverse fly", "shoulder_horizontal_abduction", ["rear_delts"], ["upper_back"], [["dumbbells"]], { iso: true, circuit: true }),
  ex("cable-reverse-fly", "Cable reverse fly", "shoulder_horizontal_abduction", ["rear_delts"], ["upper_back"], [["cable-crossover"], ["cable-single"]], { iso: true }),
  ex("face-pull", "Face pull", "shoulder_horizontal_abduction", ["rear_delts", "upper_back"], [], CABLE),
  ex("band-pull-apart", "Band pull-apart", "shoulder_horizontal_abduction", ["rear_delts"], ["upper_back"], [["resistance-bands"]], { iso: true, circuit: true }),
  ex("prone-t-raise", "Prone T raise", "shoulder_horizontal_abduction", ["rear_delts"], ["upper_back"], [[]], { iso: true, circuit: true }),

  // ---------------- vertical pull ----------------
  ex("lat-pulldown", "Lat pulldown", "vertical_pull", ["lats"], ["biceps", "upper_back"], [["lat-pulldown-machine"]]),
  ex("pull-up", "Pull-up", "vertical_pull", ["lats"], ["biceps", "upper_back"], [["pull-up-bar"]], { circuit: true }),
  ex("chin-up", "Chin-up", "vertical_pull", ["lats", "biceps"], ["upper_back"], [["pull-up-bar"]], { circuit: true }),
  ex("assisted-pull-up", "Assisted pull-up", "vertical_pull", ["lats"], ["biceps", "upper_back"], [["assisted-pullup-dip-machine"]]),
  ex("plate-loaded-pulldown", "Plate-loaded pulldown", "vertical_pull", ["lats"], ["biceps", "upper_back"], [["plate-loaded-pulldown"]]),
  ex("single-arm-cable-pulldown", "Single-arm cable pulldown", "vertical_pull", ["lats"], ["biceps", "upper_back"], CABLE, { uni: true }),
  ex("band-lat-pulldown", "Band lat pulldown", "vertical_pull", ["lats"], ["biceps", "upper_back"], [["resistance-bands"]], { circuit: true }),
  ex("straight-arm-pulldown", "Straight-arm cable pulldown", "vertical_pull", ["lats"], ["triceps", "rear_delts"], CABLE, { iso: true }),
  ex("dumbbell-pullover", "Dumbbell pullover", "vertical_pull", ["lats", "chest"], ["triceps"], [["dumbbells", "flat-bench"], ["dumbbells", "adjustable-bench"]], { iso: true }),

  // ---------------- horizontal pull ----------------
  ex("seated-cable-row", "Seated cable row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["seated-cable-row-machine"]]),
  ex("barbell-bent-over-row", "Barbell bent-over row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts", "lower_back"], [[...BB], ["fixed-barbells"]]),
  ex("dumbbell-row", "Single-arm dumbbell row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["dumbbells"], ["kettlebells"]], { uni: true }),
  ex("chest-supported-dumbbell-row", "Chest-supported dumbbell row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["dumbbells", "adjustable-bench"]]),
  ex("machine-seated-row", "Seated row machine", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["row-machine-selectorized"]]),
  ex("plate-loaded-row", "Plate-loaded row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["plate-loaded-row"]]),
  ex("t-bar-row", "T-bar row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts", "lower_back"], [["t-bar-row"]]),
  ex("standing-cable-row", "Standing cable row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], CABLE),
  ex("inverted-row", "Inverted row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts", "abs"], [["suspension-trainer"], ["gymnastic-rings"], ["smith-machine"], ["squat-rack", "barbell"]], { circuit: true }),
  ex("band-row", "Band row", "horizontal_pull", ["lats", "upper_back"], ["biceps", "rear_delts"], [["resistance-bands"]], { circuit: true }),

  // ---------------- elbow flexion ----------------
  ex("barbell-curl", "Barbell curl", "elbow_flexion", ["biceps"], ["forearms"], [[...BB], ["ez-curl-bar", "weight-plates"], ["fixed-barbells"]], { iso: true }),
  ex("dumbbell-curl", "Dumbbell curl", "elbow_flexion", ["biceps"], ["forearms"], [["dumbbells"]], { iso: true, circuit: true }),
  ex("incline-dumbbell-curl", "Incline dumbbell curl", "elbow_flexion", ["biceps"], ["forearms"], [["dumbbells", "adjustable-bench"]], { iso: true }),
  ex("hammer-curl", "Hammer curl", "elbow_flexion", ["biceps"], ["forearms"], [["dumbbells"]], { iso: true, circuit: true }),
  ex("preacher-curl", "Preacher curl", "elbow_flexion", ["biceps"], ["forearms"], [["preacher-bench", "ez-curl-bar", "weight-plates"], ["preacher-bench", "dumbbells"], ["preacher-bench", "fixed-barbells"]], { iso: true }),
  ex("cable-curl", "Cable curl", "elbow_flexion", ["biceps"], ["forearms"], CABLE, { iso: true }),
  ex("machine-biceps-curl", "Biceps curl machine", "elbow_flexion", ["biceps"], ["forearms"], [["biceps-curl-machine"]], { iso: true }),
  ex("band-curl", "Band curl", "elbow_flexion", ["biceps"], ["forearms"], [["resistance-bands"]], { iso: true, circuit: true }),

  // ---------------- elbow extension ----------------
  ex("cable-triceps-pushdown", "Cable triceps pushdown", "elbow_extension", ["triceps"], [], CABLE, { iso: true }),
  ex("overhead-cable-triceps-extension", "Overhead cable triceps extension", "elbow_extension", ["triceps"], [], CABLE, { iso: true }),
  ex("skull-crusher", "Lying triceps extension (skull crusher)", "elbow_extension", ["triceps"], [], [["ez-curl-bar", "weight-plates", "flat-bench"], ["ez-curl-bar", "weight-plates", "adjustable-bench"], ["fixed-barbells", "flat-bench"], ["fixed-barbells", "adjustable-bench"]], { iso: true }),
  ex("dumbbell-overhead-triceps-extension", "Dumbbell overhead triceps extension", "elbow_extension", ["triceps"], [], [["dumbbells"]], { iso: true, circuit: true }),
  ex("machine-triceps-extension", "Triceps extension machine", "elbow_extension", ["triceps"], [], [["triceps-extension-machine"]], { iso: true }),
  ex("band-triceps-pushdown", "Band triceps pushdown", "elbow_extension", ["triceps"], [], [["resistance-bands"]], { iso: true, circuit: true }),
  ex("close-grip-bench-press", "Close-grip bench press", "elbow_extension", ["triceps", "chest"], ["front_delts"], [["bench-press-station", ...BB], ["squat-rack", "flat-bench", ...BB]]),
  ex("diamond-push-up", "Close-grip (diamond) push-up", "elbow_extension", ["triceps", "chest"], ["front_delts", "abs"], [[]], { circuit: true }),
  ex("bench-dip", "Bench dip", "elbow_extension", ["triceps"], ["chest", "front_delts"], [["flat-bench"], ["adjustable-bench"], ["plyo-box"]], { circuit: true }),

  // ---------------- trunk flexion ----------------
  ex("crunch", "Crunch", "trunk_flexion", ["abs"], ["obliques"], FLOOR, { iso: true, circuit: true }),
  ex("reverse-crunch", "Reverse crunch", "trunk_flexion", ["abs"], ["obliques", "hip_flexors"], FLOOR, { iso: true, circuit: true }),
  ex("machine-ab-crunch", "Ab crunch machine", "trunk_flexion", ["abs"], ["obliques"], [["ab-crunch-machine"]], { iso: true }),
  ex("cable-crunch", "Cable crunch", "trunk_flexion", ["abs"], ["obliques"], CABLE, { iso: true }),
  ex("stability-ball-crunch", "Stability ball crunch", "trunk_flexion", ["abs"], ["obliques"], [["stability-ball"]], { iso: true, circuit: true }),
  ex("hanging-leg-raise", "Hanging leg raise", "trunk_flexion", ["abs", "hip_flexors"], ["obliques", "forearms"], [["pull-up-bar"]], { circuit: true }),
  ex("captains-chair-leg-raise", "Captain's chair leg raise", "trunk_flexion", ["abs", "hip_flexors"], ["obliques"], [["captains-chair"]], { circuit: true }),

  // ---------------- trunk rotation ----------------
  ex("machine-torso-rotation", "Torso rotation machine", "trunk_rotation", ["obliques"], [], [["torso-rotation-machine"]], { iso: true }),
  ex("cable-woodchop", "Cable woodchop", "trunk_rotation", ["obliques"], [], CABLE, { uni: true }),
  ex("russian-twist", "Russian twist", "trunk_rotation", ["obliques"], [], [["medicine-ball"], ["dumbbells"], ["kettlebells"]], { circuit: true }),
  ex("bicycle-crunch", "Bicycle crunch", "trunk_rotation", ["obliques", "abs"], [], FLOOR, { circuit: true }),

  // ---------------- trunk stability ----------------
  ex("plank", "Front plank", "trunk_stability", ["abs"], ["obliques"], FLOOR, { circuit: true }),
  ex("side-plank", "Side plank", "trunk_stability", ["obliques"], ["abs", "abductors"], FLOOR, { uni: true, circuit: true }),
  ex("ab-wheel-rollout", "Ab wheel rollout", "trunk_stability", ["abs"], ["obliques", "lats"], [["ab-wheel"]]),
  ex("pallof-press", "Pallof press", "trunk_stability", ["obliques"], ["abs"], [["cable-single"], ["cable-crossover"], ["resistance-bands"]], { uni: true }),
  ex("bird-dog", "Bird dog", "trunk_stability", ["lower_back"], ["glutes", "obliques"], FLOOR, { uni: true, circuit: true }),

  // ---------------- carry ----------------
  ex("farmers-carry", "Farmer's carry", "carry", ["obliques", "abs"], ["lower_back", "abductors"], [["dumbbells"], ["kettlebells"], ["trap-bar", "weight-plates"]], { circuit: true }),
  ex("suitcase-carry", "Suitcase carry", "carry", ["obliques"], ["abs", "lower_back"], [["dumbbells"], ["kettlebells"]], { uni: true, circuit: true }),

  // ---------------- conditioning ----------------
  ex("sled-push", "Sled push", "conditioning", ["quads", "calves"], ["hamstrings", "lower_back"], [["sled"]], { circuit: true }),
  ex("battle-rope-waves", "Battle rope waves", "conditioning", ["front_delts"], ["obliques", "lower_back"], [["battle-ropes"]], { circuit: true }),
  ex("jump-rope", "Jump rope", "conditioning", ["calves"], ["quads"], [["jump-rope"]], { circuit: true }),
  ex("medicine-ball-slam", "Medicine ball slam", "conditioning", ["lats", "abs"], [], [["medicine-ball"]], { circuit: true }),
  ex("box-jump", "Box jump", "conditioning", ["quads", "glutes"], ["calves"], [["plyo-box"]], { circuit: true }),
  ex("burpee", "Burpee", "conditioning", ["quads", "chest"], ["glutes", "triceps"], [[]], { circuit: true }),
  ex("mountain-climber", "Mountain climber", "conditioning", ["abs", "hip_flexors"], ["obliques"], [[]], { circuit: true }),
  ex("jump-squat", "Jump squat", "conditioning", ["quads", "glutes"], ["calves"], [[]], { circuit: true }),
];

export const EXERCISES: Exercise[] = RAW.map((r) => ({ ...r, citationIds: citationsForExercise(r) }));

export const EXERCISE_BY_ID: ReadonlyMap<string, Exercise> = new Map(EXERCISES.map((e) => [e.id, e]));
