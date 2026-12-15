/**
 * Editable starting LoadSpec per equipment type. These are common defaults, NOT facts
 * about any particular gym: the UI presents them as "typical — change to match yours".
 *
 * Encoding conventions (also in the shared notes folder for the load lane):
 *  - stack machines:      kind "stack", min/max/increment.
 *  - dumbbells etc.:      kind "fixed_set", min/max/increment OR explicit `values`.
 *  - plate inventory:     the `weight-plates` item, kind "fixed_set", `values` = the plate
 *                         denominations the gym has (per single plate).
 *  - bars / plate-loaded: kind "plate_loaded", `baseWeight` = empty bar/sled/lever weight
 *                         (undefined when it varies too much to default), `increment` =
 *                         smallest total jump (2 x smallest plate).
 */
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type { EquipmentTypeId, LoadSpec, WeightUnit } from "@/shared/types";

const range = (unit: WeightUnit, kind: LoadSpec["kind"], lb: [number, number, number], kg: [number, number, number]): LoadSpec => {
  const [min, max, increment] = unit === "lb" ? lb : kg;
  return { unit, kind, min, max, increment };
};

const plateLoaded = (unit: WeightUnit, baseLb?: number, baseKg?: number): LoadSpec => {
  const baseWeight = unit === "lb" ? baseLb : baseKg;
  const spec: LoadSpec = { unit, kind: "plate_loaded", increment: unit === "lb" ? 5 : 2.5 };
  if (baseWeight !== undefined) spec.baseWeight = baseWeight;
  return spec;
};

export const DEFAULT_PLATES: Record<WeightUnit, number[]> = {
  lb: [2.5, 5, 10, 25, 35, 45],
  kg: [1.25, 2.5, 5, 10, 15, 20, 25],
};

/** Types that carry no load of their own (benches, racks, cardio, mats...). */
const NO_LOAD = new Set<EquipmentTypeId>([
  "squat-rack",
  "flat-bench",
  "adjustable-bench",
  "bench-press-station",
  "incline-bench-press-station",
  "preacher-bench",
  "deadlift-platform",
  "ab-wheel",
  "stability-ball",
  "exercise-mat",
  "battle-ropes",
  "jump-rope",
]);

/** undefined = this type has no meaningful load spec. */
export function defaultLoadSpec(typeId: EquipmentTypeId, unit: WeightUnit = "lb"): LoadSpec | undefined {
  const type = EQUIPMENT_TYPES[typeId];
  if (!type || NO_LOAD.has(typeId)) return undefined;

  switch (typeId) {
    case "barbell":
      return plateLoaded(unit, 45, 20);
    case "ez-curl-bar":
    case "trap-bar":
    case "smith-machine":
    case "sled":
      return plateLoaded(unit); // empty weight varies by model: user fills it in
    case "weight-plates":
      return { unit, kind: "fixed_set", values: [...DEFAULT_PLATES[unit]] };
    case "dumbbells":
      return range(unit, "fixed_set", [5, 100, 5], [2.5, 50, 2.5]);
    case "fixed-barbells":
      return range(unit, "fixed_set", [20, 110, 10], [10, 50, 5]);
    case "kettlebells":
      return unit === "lb"
        ? { unit, kind: "fixed_set", values: [10, 15, 20, 25, 30, 35, 40, 45, 50] }
        : { unit, kind: "fixed_set", values: [8, 12, 16, 20, 24, 28, 32] };
    case "medicine-ball":
      return unit === "lb"
        ? { unit, kind: "fixed_set", values: [6, 8, 10, 12, 15, 20] }
        : { unit, kind: "fixed_set", values: [3, 4, 5, 6, 8, 10] };
    case "resistance-bands":
      return { unit, kind: "bands" };
    case "glute-ham-raise":
      return { unit, kind: "bodyweight" };
  }

  switch (type.category) {
    case "cable":
    case "selectorized":
      return range(unit, "stack", [10, 200, 10], [5, 100, 5]);
    case "plate_loaded":
      return plateLoaded(unit);
    case "bodyweight":
      return { unit, kind: "bodyweight" };
    default:
      return undefined;
  }
}

/** Expand a spec to the explicit loads it allows (for previews). Empty when open-ended. */
export function loadValues(spec: LoadSpec, cap = 200): number[] {
  if (spec.values?.length) return [...spec.values].sort((a, b) => a - b);
  const { min, max, increment } = spec;
  if (min === undefined || max === undefined || !increment || increment <= 0 || max < min) return [];
  const out: number[] = [];
  for (let i = 0; out.length < cap; i++) {
    const v = Math.round((min + i * increment) * 1000) / 1000;
    if (v > max + 1e-9) break;
    out.push(v);
  }
  return out;
}

/** One-line human summary, e.g. "10–200 lb in 10 lb steps". */
export function describeLoadSpec(spec: LoadSpec | undefined): string {
  if (!spec) return "No weight settings";
  const u = spec.unit;
  switch (spec.kind) {
    case "bodyweight":
      return "Bodyweight";
    case "bands":
      return "Resistance bands";
    case "plate_loaded": {
      const base = spec.baseWeight !== undefined ? `${spec.baseWeight} ${u} empty` : "empty weight not set";
      const max = spec.max !== undefined ? `, up to ${spec.max} ${u}` : "";
      return `Plate-loaded, ${base}${max}`;
    }
    default: {
      if (spec.values?.length) {
        const v = [...spec.values].sort((a, b) => a - b);
        return v.length <= 8 ? `${v.join(", ")} ${u}` : `${v[0]}–${v[v.length - 1]} ${u} (${v.length} weights)`;
      }
      if (spec.min !== undefined && spec.max !== undefined) {
        const step = spec.increment ? ` in ${spec.increment} ${u} steps` : "";
        return `${spec.min}–${spec.max} ${u}${step}`;
      }
      // Manufacturers often publish only the stack weight (no lightest setting or plate size).
      if (spec.max !== undefined) {
        const step = spec.increment ? ` in ${spec.increment} ${u} steps` : "";
        return `${spec.kind === "stack" ? "Weight stack up" : "Up"} to ${spec.max} ${u}${step}`;
      }
      return spec.kind === "stack" ? "Weight stack (range not set)" : "Weights not set";
    }
  }
}

/** Problems that would make a spec unusable for snapping loads. Empty = fine. */
export function validateLoadSpec(spec: LoadSpec): string[] {
  const errs: string[] = [];
  const bad = (n: number | undefined) => n !== undefined && (!Number.isFinite(n) || n < 0);
  if (bad(spec.min)) errs.push("Minimum must be 0 or more.");
  if (bad(spec.max)) errs.push("Maximum must be 0 or more.");
  if (bad(spec.baseWeight)) errs.push("Empty weight must be 0 or more.");
  if (spec.increment !== undefined && (!Number.isFinite(spec.increment) || spec.increment <= 0))
    errs.push("Step must be greater than 0.");
  if (spec.min !== undefined && spec.max !== undefined && spec.max < spec.min)
    errs.push("Maximum must be at least the minimum.");
  if (spec.values?.some((v) => !Number.isFinite(v) || v <= 0)) errs.push("Every listed weight must be greater than 0.");
  return errs;
}
