/**
 * Canonical equipment taxonomy: the join key between a gym's inventory and the
 * exercise library. OWNED BY THE ORCHESTRATOR. To add a type, request it
 * (docs/requests/<lane>.md); never invent ids locally.
 */
import type { EquipmentTypeId } from "./types";

export type EquipmentCategory =
  | "free_weight"
  | "rack_bench"
  | "cable"
  | "selectorized"
  | "plate_loaded"
  | "bodyweight"
  | "cardio"
  | "accessory";

export interface EquipmentType {
  id: EquipmentTypeId;
  name: string;
  category: EquipmentCategory;
  aliases: string[];
}

const t = (id: string, name: string, category: EquipmentCategory, aliases: string[] = []): EquipmentType => ({
  id,
  name,
  category,
  aliases,
});

export const EQUIPMENT_TYPE_LIST: EquipmentType[] = [
  // free weights
  t("barbell", "Olympic barbell", "free_weight", ["bar", "olympic bar"]),
  t("weight-plates", "Weight plates", "free_weight", ["plates", "bumper plates"]),
  t("dumbbells", "Dumbbells", "free_weight", ["dumbbell rack", "db"]),
  t("kettlebells", "Kettlebells", "free_weight", ["kb"]),
  t("ez-curl-bar", "EZ curl bar", "free_weight", ["ez bar"]),
  t("trap-bar", "Trap / hex bar", "free_weight", ["hex bar"]),
  t("fixed-barbells", "Fixed-weight barbells", "free_weight"),
  t("medicine-ball", "Medicine / slam ball", "free_weight", ["slam ball", "wall ball"]),
  // racks & benches
  t("squat-rack", "Squat / power rack", "rack_bench", ["power rack", "half rack", "squat stand"]),
  t("smith-machine", "Smith machine", "rack_bench"),
  t("flat-bench", "Flat bench", "rack_bench"),
  t("adjustable-bench", "Adjustable bench", "rack_bench", ["incline bench", "fid bench"]),
  t("bench-press-station", "Bench press station", "rack_bench", ["olympic bench"]),
  t("incline-bench-press-station", "Incline bench press station", "rack_bench"),
  t("preacher-bench", "Preacher curl bench", "rack_bench"),
  t("deadlift-platform", "Lifting platform", "rack_bench"),
  // cables
  t("cable-crossover", "Dual adjustable cable / crossover", "cable", ["functional trainer", "cable crossover"]),
  t("cable-single", "Single adjustable cable column", "cable", ["cable tower"]),
  t("lat-pulldown-machine", "Lat pulldown machine", "cable"),
  t("seated-cable-row-machine", "Seated cable row", "cable", ["low row"]),
  // selectorized (pin) machines
  t("chest-press-machine", "Chest press machine", "selectorized"),
  t("pec-deck-machine", "Pec deck / chest fly machine", "selectorized", ["pec fly", "butterfly"]),
  t("rear-delt-fly-machine", "Reverse fly / rear delt machine", "selectorized"),
  t("shoulder-press-machine", "Shoulder press machine", "selectorized"),
  t("lateral-raise-machine", "Lateral raise machine", "selectorized"),
  t("row-machine-selectorized", "Seated row machine (chest-supported)", "selectorized"),
  t("assisted-pullup-dip-machine", "Assisted pull-up / dip machine", "selectorized", ["gravitron"]),
  t("biceps-curl-machine", "Biceps curl machine", "selectorized"),
  t("triceps-extension-machine", "Triceps extension machine", "selectorized"),
  t("leg-extension-machine", "Leg extension machine", "selectorized"),
  t("seated-leg-curl-machine", "Seated leg curl machine", "selectorized"),
  t("lying-leg-curl-machine", "Lying leg curl machine", "selectorized", ["prone leg curl"]),
  t("leg-press-machine", "Leg press (selectorized or 45° sled)", "selectorized", ["45 degree leg press", "sled leg press"]),
  t("hip-abduction-machine", "Hip abduction machine", "selectorized"),
  t("hip-adduction-machine", "Hip adduction machine", "selectorized"),
  t("glute-kickback-machine", "Glute kickback machine", "selectorized"),
  t("ab-crunch-machine", "Ab crunch machine", "selectorized"),
  t("torso-rotation-machine", "Torso rotation machine", "selectorized"),
  t("back-extension-machine", "Back extension machine (selectorized)", "selectorized"),
  t("seated-calf-raise-machine", "Seated calf raise machine", "selectorized"),
  t("standing-calf-raise-machine", "Standing calf raise machine", "selectorized"),
  // plate-loaded machines
  t("hack-squat-machine", "Hack squat machine", "plate_loaded"),
  t("pendulum-squat-machine", "Pendulum squat", "plate_loaded"),
  t("belt-squat-machine", "Belt squat", "plate_loaded"),
  t("hip-thrust-machine", "Hip thrust machine", "plate_loaded"),
  t("plate-loaded-chest-press", "Plate-loaded chest press", "plate_loaded", ["hammer strength chest press"]),
  t("plate-loaded-incline-press", "Plate-loaded incline press", "plate_loaded"),
  t("plate-loaded-shoulder-press", "Plate-loaded shoulder press", "plate_loaded"),
  t("plate-loaded-row", "Plate-loaded row", "plate_loaded", ["hammer strength row", "iso-lateral row"]),
  t("plate-loaded-pulldown", "Plate-loaded pulldown", "plate_loaded"),
  t("t-bar-row", "T-bar row / landmine", "plate_loaded", ["landmine"]),
  t("glute-ham-raise", "Glute-ham developer", "plate_loaded", ["ghd"]),
  // bodyweight stations
  t("pull-up-bar", "Pull-up bar", "bodyweight", ["chin-up bar"]),
  t("dip-station", "Dip bars", "bodyweight", ["dip station"]),
  t("roman-chair", "45° back extension / Roman chair", "bodyweight", ["hyperextension bench"]),
  t("captains-chair", "Captain's chair / leg raise station", "bodyweight", ["vertical knee raise"]),
  t("suspension-trainer", "Suspension trainer", "bodyweight", ["trx"]),
  t("gymnastic-rings", "Gymnastic rings", "bodyweight"),
  t("plyo-box", "Plyo box", "bodyweight"),
  // accessories
  t("resistance-bands", "Resistance bands", "accessory"),
  t("ab-wheel", "Ab wheel", "accessory"),
  t("stability-ball", "Stability ball", "accessory", ["swiss ball"]),
  t("exercise-mat", "Exercise mat / floor space", "accessory"),
  t("battle-ropes", "Battle ropes", "accessory"),
  t("sled", "Push / pull sled", "accessory", ["prowler"]),
  t("jump-rope", "Jump rope", "accessory"),
  // cardio
  t("treadmill", "Treadmill", "cardio"),
  t("stationary-bike", "Stationary bike", "cardio", ["spin bike", "upright bike", "recumbent bike"]),
  t("air-bike", "Air bike", "cardio", ["assault bike", "echo bike"]),
  t("rowing-ergometer", "Rowing ergometer", "cardio", ["rower", "concept2"]),
  t("elliptical", "Elliptical", "cardio"),
  t("stair-climber", "Stair climber", "cardio", ["stairmaster"]),
  t("stepper", "Stepper (pedal)", "cardio", ["mini stepper"]),
  t("ski-ergometer", "Ski ergometer", "cardio", ["skierg"]),
];

export const EQUIPMENT_TYPES: Record<EquipmentTypeId, EquipmentType> = Object.fromEntries(
  EQUIPMENT_TYPE_LIST.map((e) => [e.id, e]),
);

export function isEquipmentTypeId(id: string): id is EquipmentTypeId {
  return Object.hasOwn(EQUIPMENT_TYPES, id);
}
