/**
 * Pure value logic behind ui/LoadSpecEditor.tsx (no React), so it can be unit-tested.
 * Encoding conventions are in ./load-defaults.ts.
 */
import type { EquipmentTypeId, LoadSpec, WeightUnit } from "@/shared/types";
import { defaultLoadSpec, loadValues } from "./load-defaults";

export type KindChoice = LoadSpec["kind"] | "none";

/** "" / partial input ("." "-") -> undefined. Accepts a decimal comma. Never returns NaN. */
export function parseNumber(text: string): number | undefined {
  const t = text.trim().replace(",", ".");
  if (!t) return undefined;
  const n = Number(t);
  return Number.isFinite(n) ? n : undefined;
}

/** Comma / semicolon / space separated weights -> sorted unique numbers, plus what could not be read. */
export function parseList(text: string): { values: number[]; ignored: string[] } {
  const values = new Set<number>();
  const ignored: string[] = [];
  for (const part of text.split(/[,;\s]+/)) {
    if (!part) continue;
    const n = Number(part);
    if (Number.isFinite(n)) values.add(n);
    else ignored.push(part);
  }
  return { values: [...values].sort((a, b) => a - b), ignored };
}

export const sameNumbers = (a: readonly number[] | undefined, b: readonly number[] | undefined) => {
  const x = [...(a ?? [])].sort((m, n) => m - n);
  const y = [...(b ?? [])].sort((m, n) => m - n);
  return x.length === y.length && x.every((v, i) => v === y[i]);
};

/** Structural equality that treats an absent key and `undefined` (and an empty `values`) the same. */
export function loadSpecsEqual(a: LoadSpec | undefined, b: LoadSpec | undefined): boolean {
  if (!a || !b) return !a && !b;
  return (
    a.unit === b.unit &&
    a.kind === b.kind &&
    a.min === b.min &&
    a.max === b.max &&
    a.increment === b.increment &&
    a.baseWeight === b.baseWeight &&
    sameNumbers(a.values, b.values)
  );
}

/** True when `spec` is exactly the typical default for this type in the spec's own unit (i.e. the user has not changed it). */
export function isTypicalLoadSpec(typeId: EquipmentTypeId, spec: LoadSpec | undefined, unit: WeightUnit = "lb"): boolean {
  return loadSpecsEqual(spec, defaultLoadSpec(typeId, spec?.unit ?? unit));
}

/** Drop undefined keys and an empty `values` so nothing meaningless is persisted. */
export function tidy(spec: LoadSpec): LoadSpec {
  const out: LoadSpec = { unit: spec.unit, kind: spec.kind };
  if (spec.min !== undefined) out.min = spec.min;
  if (spec.max !== undefined) out.max = spec.max;
  if (spec.increment !== undefined) out.increment = spec.increment;
  if (spec.baseWeight !== undefined) out.baseWeight = spec.baseWeight;
  if (spec.values?.length) out.values = spec.values;
  return out;
}

export const hasNumbers = (spec: LoadSpec) =>
  spec.min !== undefined ||
  spec.max !== undefined ||
  spec.increment !== undefined ||
  spec.baseWeight !== undefined ||
  !!spec.values?.length;

export const isRangeKind = (kind: LoadSpec["kind"]) => kind === "stack" || kind === "fixed_set" || kind === "other";

/** The spec to start from when the user picks another kind: only fields that kind uses survive. */
export function specForKind(kind: KindChoice, prev: LoadSpec | undefined, typeId: EquipmentTypeId, unit: WeightUnit): LoadSpec | undefined {
  if (kind === "none") return undefined;
  if (prev && isRangeKind(prev.kind) && isRangeKind(kind)) {
    // Same shape of numbers (lightest / heaviest / step): keep them.
    const vals = prev.values?.length ? [...prev.values].sort((a, b) => a - b) : undefined;
    if (kind === "fixed_set" && vals) return tidy({ unit, kind, values: vals });
    const min = vals ? vals[0] : prev.min;
    const max = vals ? vals[vals.length - 1] : prev.max;
    if (min !== undefined || max !== undefined || prev.increment !== undefined)
      return tidy({ unit, kind, min, max, increment: prev.increment });
  }
  const typical = defaultLoadSpec(typeId, unit);
  if (typical?.kind === kind) return tidy(typical);
  if (kind === "plate_loaded") return tidy({ unit, kind, increment: unit === "lb" ? 5 : 2.5, baseWeight: prev?.kind === kind ? prev.baseWeight : undefined });
  return { unit, kind };
}

/** A common step if the list is evenly spaced, else undefined. */
export function uniformStep(sorted: number[]): number | undefined {
  if (sorted.length < 2) return undefined;
  const step = Math.round((sorted[1] - sorted[0]) * 1000) / 1000;
  if (step <= 0) return undefined;
  for (let i = 2; i < sorted.length; i++) if (Math.abs(sorted[i] - sorted[i - 1] - step) > 1e-6) return undefined;
  return step;
}


/**
 * Change the unit. An untouched typical default swaps to the other unit's typical numbers;
 * anything the user edited keeps its numbers and only the unit label changes (keptNumbers
 * tells the UI to say so). We never convert numbers: a 45 lb plate is not a 20.4 kg plate.
 */
export function switchUnitSpec(
  value: LoadSpec,
  typeId: EquipmentTypeId,
  next: WeightUnit,
): { spec: LoadSpec | undefined; keptNumbers: boolean } {
  if (loadSpecsEqual(value, defaultLoadSpec(typeId, value.unit))) return { spec: defaultLoadSpec(typeId, next), keptNumbers: false };
  const spec = tidy({ ...value, unit: next });
  return { spec, keptNumbers: hasNumbers(value) };
}

/** Explicit list -> lightest / heaviest / step (step only when the list is evenly spaced). */
export function rangeFromList(value: LoadSpec): LoadSpec {
  const vals = [...(value.values ?? [])].sort((a, b) => a - b);
  if (vals.length === 0) return tidy({ ...value, values: undefined });
  return tidy({ unit: value.unit, kind: value.kind, min: vals[0], max: vals[vals.length - 1], increment: uniformStep(vals) });
}

/** Range -> explicit list. `values` overrides the range everywhere, so the range fields are dropped. */
export function listFromRange(value: LoadSpec): LoadSpec {
  return tidy({ unit: value.unit, kind: value.kind, values: loadValues(value) });
}

/** Add or remove one weight (used for the plate chips). Keeps the list sorted. */
export function togglePlateValue(value: LoadSpec, plate: number): LoadSpec {
  const current = value.values ?? [];
  const next = current.includes(plate) ? current.filter((v) => v !== plate) : [...current, plate].sort((a, b) => a - b);
  return tidy({ unit: value.unit, kind: value.kind, values: next });
}
