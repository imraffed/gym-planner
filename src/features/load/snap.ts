/**
 * Equipment load maths: unit conversion and snapping a target load to a setting the
 * equipment can actually be set to. Pure; no browser imports.
 *
 * Assumptions about `LoadSpec` (not spelled out in the shared type; see docs/requests/load.md):
 *  - `values` (when present) is the full list of settable loads and overrides everything else.
 *  - `min` / `max` are TOTAL loads as the user would log them (for plate-loaded: including
 *    `baseWeight`).
 *  - `increment` is the smallest TOTAL change in load (for a barbell: one pair of the smallest
 *    plates, e.g. 5 lb for 2 x 2.5 lb).
 *  - For dumbbells / fixed sets the load is PER implement (one dumbbell).
 */
import type { LoadSpec, WeightUnit } from "@/shared/types";

export const KG_PER_LB = 0.45359237;
const EPS = 1e-6;

export function convertLoad(value: number, from: WeightUnit, to: WeightUnit): number {
  if (from === to) return value;
  return from === "lb" ? value * KG_PER_LB : value / KG_PER_LB;
}

/** Trim float noise (2.5 kg steps etc.) without changing meaningful digits. */
export const tidy = (n: number) => Math.round(n * 1000) / 1000;

export type LoadGrid =
  | { type: "values"; values: number[] } // sorted ascending, unique, > 0 or 0
  | { type: "steps"; base: number; step: number; min: number; max?: number }
  | null;

/** Default smallest total change for plate-loaded equipment when the spec gives none. */
export const DEFAULT_PLATE_STEP: Record<WeightUnit, number> = { lb: 5, kg: 2.5 };

/** The set of loads this equipment can be set to, or null when it cannot be known. */
export function gridOf(spec: LoadSpec | undefined): LoadGrid {
  if (!spec) return null;
  if (spec.kind === "bodyweight" || spec.kind === "bands") return null;
  if (spec.values && spec.values.length > 0) {
    const values = [...new Set(spec.values.filter((v) => Number.isFinite(v) && v >= 0))].sort((a, b) => a - b);
    return values.length ? { type: "values", values } : null;
  }
  const inc = spec.increment !== undefined && spec.increment > 0 ? spec.increment : undefined;
  if (spec.kind === "plate_loaded") {
    const base = spec.baseWeight !== undefined && spec.baseWeight >= 0 ? spec.baseWeight : 0;
    const step = inc ?? DEFAULT_PLATE_STEP[spec.unit];
    const min = Math.max(spec.min ?? base, base);
    return { type: "steps", base, step, min, max: spec.max };
  }
  if (!inc) return null; // a stack / fixed set with unknown increments cannot be snapped
  const base = spec.min ?? (spec.baseWeight !== undefined ? spec.baseWeight : inc);
  return { type: "steps", base, step: inc, min: base, max: spec.max };
}

export interface SnapResult {
  load: number;
  /** true when `load` is a real setting of the equipment. */
  snapped: boolean;
  /** The target was below the lightest setting, so `load` is that lightest setting (heavier than asked). */
  belowMin: boolean;
  /** The target was above the heaviest setting, so `load` is that heaviest setting. */
  aboveMax: boolean;
}

/** Generic rounding when the equipment's settings are unknown. Not "snapped". */
export function roundDownGeneric(target: number, unit: WeightUnit): number {
  const coarse = unit === "lb" ? 5 : 2.5;
  const fine = unit === "lb" ? 1 : 0.5;
  const step = target >= (unit === "lb" ? 20 : 10) ? coarse : fine;
  return tidy(Math.max(0, Math.floor(target / step + EPS) * step));
}

const stepsMinIndex = (g: Extract<LoadGrid, { type: "steps" }>) => Math.ceil((g.min - g.base) / g.step - EPS);
const stepsMaxIndex = (g: Extract<LoadGrid, { type: "steps" }>) =>
  g.max === undefined ? Infinity : Math.floor((g.max - g.base) / g.step + EPS);

/** Largest settable load <= target (round DOWN between steps). */
export function snapDown(target: number, spec: LoadSpec | undefined, unit: WeightUnit): SnapResult {
  const grid = gridOf(spec);
  if (!grid) return { load: roundDownGeneric(target, unit), snapped: false, belowMin: false, aboveMax: false };
  if (grid.type === "values") {
    const v = grid.values;
    if (target < v[0] - EPS) return { load: v[0], snapped: true, belowMin: true, aboveMax: false };
    let pick = v[0];
    for (const x of v) if (x <= target + EPS) pick = x;
    return { load: pick, snapped: true, belowMin: false, aboveMax: target > v[v.length - 1] + EPS };
  }
  const kMin = stepsMinIndex(grid);
  const kMax = stepsMaxIndex(grid);
  const k = Math.floor((target - grid.base) / grid.step + EPS);
  if (k < kMin) return { load: tidy(grid.base + kMin * grid.step), snapped: true, belowMin: true, aboveMax: false };
  if (k > kMax) return { load: tidy(grid.base + kMax * grid.step), snapped: true, belowMin: false, aboveMax: true };
  return { load: tidy(grid.base + k * grid.step), snapped: true, belowMin: false, aboveMax: false };
}

/** The next settable load strictly above `load`, or null if there is none / unknown equipment. */
export function nextStepUp(load: number, spec: LoadSpec | undefined): number | null {
  const grid = gridOf(spec);
  if (!grid) return null;
  if (grid.type === "values") return grid.values.find((x) => x > load + EPS) ?? null;
  const k = Math.max(Math.floor((load - grid.base) / grid.step + EPS) + 1, stepsMinIndex(grid));
  return k > stepsMaxIndex(grid) ? null : tidy(grid.base + k * grid.step);
}

/** The next settable load strictly below `load`, or null if there is none / unknown equipment. */
export function nextStepDown(load: number, spec: LoadSpec | undefined): number | null {
  const grid = gridOf(spec);
  if (!grid) return null;
  if (grid.type === "values") {
    const below = grid.values.filter((x) => x < load - EPS);
    return below.length ? below[below.length - 1] : null;
  }
  const k = Math.min(Math.ceil((load - grid.base) / grid.step - EPS) - 1, stepsMaxIndex(grid));
  return k < stepsMinIndex(grid) ? null : tidy(grid.base + k * grid.step);
}

/** Lightest settable load, if known. */
export function lightestSetting(spec: LoadSpec | undefined): number | null {
  const grid = gridOf(spec);
  if (!grid) return null;
  if (grid.type === "values") return grid.values[0];
  return tidy(grid.base + stepsMinIndex(grid) * grid.step);
}

/** "85 lb", "42.5 kg". */
export function formatLoad(load: number, unit: WeightUnit): string {
  const n = tidy(load);
  return `${Number.isInteger(n) ? n : n.toFixed(n * 10 === Math.round(n * 10) ? 1 : 2)} ${unit}`;
}
