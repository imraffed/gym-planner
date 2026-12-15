// Equipment-type sets used by the planner's own tests (not real gyms).
import { EQUIPMENT_TYPE_LIST } from "@/shared/equipment-types";
import type { EquipmentTypeId } from "@/shared/types";

export const NON_CARDIO_TYPE_IDS: EquipmentTypeId[] = EQUIPMENT_TYPE_LIST.filter((t) => t.category !== "cardio").map((t) => t.id);
export const FULL_GYM = new Set<EquipmentTypeId>(EQUIPMENT_TYPE_LIST.map((t) => t.id));
export const HOTEL_GYM = new Set<EquipmentTypeId>(["dumbbells", "adjustable-bench", "cable-single", "exercise-mat", "treadmill"]);
export const BARBELL_GARAGE = new Set<EquipmentTypeId>(["barbell", "weight-plates", "squat-rack", "flat-bench", "pull-up-bar"]);
export const MACHINES_ONLY = new Set<EquipmentTypeId>(EQUIPMENT_TYPE_LIST.filter((t) => t.category === "selectorized" || t.id === "lat-pulldown-machine" || t.id === "seated-cable-row-machine").map((t) => t.id));
export const BODYWEIGHT_ONLY = new Set<EquipmentTypeId>();
