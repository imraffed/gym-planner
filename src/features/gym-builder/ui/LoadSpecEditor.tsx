"use client";
/**
 * Controlled editor for an item's LoadSpec (what weights it can be set to).
 * Follows the encoding conventions in ../load-defaults.ts:
 *  - stack: min/max/increment        - fixed_set: min/max/increment OR explicit `values`
 *  - weight-plates item: fixed_set with `values` = plate denominations (per single plate)
 *  - plate_loaded: baseWeight (optional) + increment (smallest total jump) + optional max
 * Renders no <form> of its own, so it can sit inside ItemForm's form.
 */
import { useId, useState } from "react";
import { Button } from "@/shared/ui";
import type { EquipmentTypeId, LoadSpec, WeightUnit } from "@/shared/types";
import { DEFAULT_PLATES, defaultLoadSpec, describeLoadSpec, validateLoadSpec } from "../load-defaults";
import {
  type KindChoice,
  listFromRange,
  loadSpecsEqual,
  parseList,
  parseNumber,
  rangeFromList,
  sameNumbers,
  specForKind,
  switchUnitSpec,
  tidy,
  togglePlateValue,
} from "../load-spec-editing";

export { isTypicalLoadSpec, loadSpecsEqual } from "../load-spec-editing";

export interface LoadSpecEditorProps {
  value: LoadSpec | undefined;
  onChange: (next: LoadSpec | undefined) => void;
  typeId: EquipmentTypeId;
  /** Unit to use while `value` is undefined (there is no spec to read it from). Default "lb". */
  defaultUnit?: WeightUnit;
}

const inputCls =
  "w-full min-w-0 min-h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const labelCls = "mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400";
const hintCls = "text-xs text-zinc-600 dark:text-zinc-400";

const KIND_OPTIONS: { value: KindChoice; label: string }[] = [
  { value: "stack", label: "Weight stack" },
  { value: "fixed_set", label: "Fixed weights (dumbbells etc.)" },
  { value: "plate_loaded", label: "Plate-loaded" },
  { value: "bodyweight", label: "Bodyweight" },
  { value: "bands", label: "Bands" },
  { value: "other", label: "Other" },
  { value: "none", label: "No weight settings" },
];

// ---------- fields ----------

function NumberField(props: {
  label: string;
  value: number | undefined;
  onValue: (next: number | undefined) => void;
  placeholder?: string;
}) {
  const id = useId();
  // The draft is what the user is typing ("2." / ".5" / ""). It is shown only while it still
  // means the same number as the prop, so resets and unit swaps from outside win automatically.
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft !== null && parseNumber(draft) === props.value ? draft : props.value === undefined ? "" : String(props.value);
  const unreadable = shown.trim() !== "" && parseNumber(shown) === undefined;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelCls}>
        {props.label}
      </label>
      <input
        id={id}
        className={inputCls}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        enterKeyHint="done"
        placeholder={props.placeholder}
        value={shown}
        aria-invalid={unreadable || undefined}
        onChange={(e) => {
          setDraft(e.target.value);
          props.onValue(parseNumber(e.target.value));
        }}
        onBlur={() => setDraft(null)}
      />
    </div>
  );
}

function ListField(props: {
  label: string;
  hint: string;
  values: number[] | undefined;
  onValues: (next: number[]) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const current = props.values ?? [];
  const parsedDraft = draft !== null ? parseList(draft) : null;
  const shown = draft !== null && parsedDraft && sameNumbers(parsedDraft.values, current) ? draft : current.join(", ");
  const ignored = shown === draft && parsedDraft ? parsedDraft.ignored : [];
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelCls}>
        {props.label}
      </label>
      {/* Text keyboard on purpose: phone decimal keypads have no comma or space to separate weights. */}
      <input
        id={id}
        className={inputCls}
        type="text"
        inputMode="text"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
        placeholder="e.g. 5, 10, 15, 20"
        value={shown}
        aria-describedby={`${id}-hint`}
        aria-invalid={ignored.length > 0 || undefined}
        onChange={(e) => {
          setDraft(e.target.value);
          props.onValues(parseList(e.target.value).values);
        }}
        onBlur={() => setDraft(null)}
      />
      <p id={`${id}-hint`} className={`mt-1 ${hintCls}`}>
        {ignored.length > 0 ? `Not a number, ignored: ${ignored.join(" ")}. ` : ""}
        {props.hint}
      </p>
    </div>
  );
}

// ---------- editor ----------

export function LoadSpecEditor({ value, onChange, typeId, defaultUnit = "lb" }: LoadSpecEditorProps) {
  const uid = useId();
  // Remembered so leaving "No weight settings" (value undefined) still knows the unit.
  const [fallbackUnit, setFallbackUnit] = useState<WeightUnit>(value?.unit ?? defaultUnit);
  const unit: WeightUnit = value?.unit ?? fallbackUnit;
  // Range vs. explicit list is a UI mode: an empty list must not flip back to "range" mid-typing.
  const [listMode, setListMode] = useState<boolean>(() => !!value?.values?.length);
  // Set when a unit switch kept the user's numbers (so we can say so).
  const [keptNumbersIn, setKeptNumbersIn] = useState<WeightUnit | null>(null);

  const isPlates = typeId === "weight-plates";
  const typical = defaultLoadSpec(typeId, unit);
  const untouched = loadSpecsEqual(value, typical);
  const errors = value ? validateLoadSpec(value) : [];
  const kind: KindChoice = value?.kind ?? "none";
  const showList = kind === "fixed_set" && (isPlates || listMode);

  const emit = (next: LoadSpec | undefined) => {
    setKeptNumbersIn(null);
    onChange(next ? tidy(next) : undefined);
  };
  const patch = (p: Partial<LoadSpec>) => {
    if (value) emit({ ...value, ...p });
  };

  const switchUnit = (next: WeightUnit) => {
    if (next === unit) return;
    setFallbackUnit(next);
    if (!value) return;
    const { spec, keptNumbers } = switchUnitSpec(value, typeId, next);
    if (!keptNumbers) {
      setListMode(!!spec?.values?.length);
      emit(spec);
      return;
    }
    onChange(spec);
    setKeptNumbersIn(next);
  };

  const switchKind = (next: KindChoice) => {
    const spec = specForKind(next, value, typeId, unit);
    setListMode(!!spec?.values?.length);
    emit(spec);
  };

  const reset = () => {
    setListMode(!!typical?.values?.length);
    emit(typical);
  };

  const toRange = () => {
    if (!value) return;
    setListMode(false);
    emit(rangeFromList(value));
  };
  const toList = () => {
    if (!value) return;
    setListMode(true);
    emit(listFromRange(value));
  };

  const togglePlate = (plate: number) => {
    if (value) emit(togglePlateValue(value, plate));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1 basis-48">
          <label htmlFor={`${uid}-kind`} className={labelCls}>
            How is the weight set?
          </label>
          <select
            id={`${uid}-kind`}
            className={inputCls}
            value={kind}
            onChange={(e) => switchKind(e.target.value as KindChoice)}
          >
            {KIND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div role="group" aria-label="Weight unit" className="flex shrink-0 gap-1">
          {(["lb", "kg"] as const).map((u) => (
            <Button
              key={u}
              type="button"
              variant={unit === u ? "primary" : "secondary"}
              aria-pressed={unit === u}
              className="min-h-11 min-w-12"
              onClick={() => switchUnit(u)}
            >
              {u}
            </Button>
          ))}
        </div>
      </div>

      {/* Always mounted so the note is announced when it appears. */}
      <p className={`empty:hidden ${hintCls}`} role="status">
        {value && keptNumbersIn === value.unit
          ? `Kept your numbers and only changed the label to ${value.unit} — nothing was converted. Edit them if they were in the other unit.`
          : ""}
      </p>

      {value && kind === "stack" && (
        <div className="grid grid-cols-3 items-end gap-2">
          <NumberField label={`Lightest (${unit})`} value={value.min} onValue={(min) => patch({ min, values: undefined })} />
          <NumberField label={`Heaviest (${unit})`} value={value.max} onValue={(max) => patch({ max, values: undefined })} />
          <NumberField label={`Step (${unit})`} value={value.increment} onValue={(increment) => patch({ increment, values: undefined })} />
        </div>
      )}

      {value && kind === "fixed_set" && !isPlates && (
        <div role="group" aria-label="How to enter the weights" className="flex gap-1">
          <Button type="button" variant={!listMode ? "primary" : "secondary"} aria-pressed={!listMode} className="min-h-10 flex-1" onClick={toRange}>
            Range
          </Button>
          <Button type="button" variant={listMode ? "primary" : "secondary"} aria-pressed={listMode} className="min-h-10 flex-1" onClick={toList}>
            List each weight
          </Button>
        </div>
      )}

      {value && (kind === "fixed_set" || kind === "other") && !showList && (
        <div className="grid grid-cols-3 items-end gap-2">
          <NumberField label={`Lightest (${unit})`} value={value.min} onValue={(min) => patch({ min, values: undefined })} />
          <NumberField label={`Heaviest (${unit})`} value={value.max} onValue={(max) => patch({ max, values: undefined })} />
          <NumberField label={`Step (${unit})`} value={value.increment} onValue={(increment) => patch({ increment, values: undefined })} />
        </div>
      )}

      {value && showList && (
        <>
          <ListField
            label={isPlates ? `Plates available (per plate, ${unit})` : `Weights available (${unit})`}
            hint={
              isPlates
                ? "The weight of one plate of each size your gym has, separated by commas."
                : "Every weight on the rack, separated by commas."
            }
            values={value.values}
            onValues={(values) => emit({ unit: value.unit, kind: value.kind, values })}
          />
          {isPlates && (
            <div role="group" aria-label={`Common ${unit} plates`} className="flex flex-wrap gap-1.5">
              {DEFAULT_PLATES[unit].map((plate) => {
                const on = !!value.values?.includes(plate);
                return (
                  <Button
                    key={plate}
                    type="button"
                    variant={on ? "primary" : "secondary"}
                    aria-pressed={on}
                    aria-label={`${plate} ${unit} plate`}
                    className="min-h-10 min-w-12"
                    onClick={() => togglePlate(plate)}
                  >
                    {plate}
                  </Button>
                );
              })}
            </div>
          )}
        </>
      )}

      {value && kind === "plate_loaded" && (
        <div className="grid grid-cols-1 items-end gap-2 min-[380px]:grid-cols-3">
          <div className="min-[380px]:col-span-3">
            <NumberField
              label={`Empty bar / sled weight (${unit}, optional)`}
              placeholder="varies — check the label"
              value={value.baseWeight}
              onValue={(baseWeight) => patch({ baseWeight })}
            />
          </div>
          <div className="min-[380px]:col-span-2">
            <NumberField label={`Smallest jump (${unit})`} value={value.increment} onValue={(increment) => patch({ increment })} />
          </div>
          <NumberField label={`Max (${unit}, optional)`} value={value.max} onValue={(max) => patch({ max })} />
        </div>
      )}

      {value && kind === "plate_loaded" && (
        <p className={hintCls}>Smallest jump = two of your smallest plates (one each side).</p>
      )}

      <p className="text-sm text-zinc-800 dark:text-zinc-200" aria-live="polite">
        <span className="font-medium">Summary:</span> {describeLoadSpec(value)}
      </p>

      <ul aria-live="polite" aria-label="Problems with these weights" className="space-y-1 text-sm text-red-700 dark:text-red-400">
        {errors.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" className="min-h-10" disabled={untouched} onClick={reset}>
          Reset to typical
        </Button>
        <p className={`min-w-0 flex-1 basis-40 ${hintCls}`}>
          {untouched
            ? typical
              ? "These are typical defaults, not your gym's actual numbers — change them to match yours."
              : "This type usually has no weight settings of its own."
            : "Typical values are only a starting point; yours are what counts."}
        </p>
      </div>
    </div>
  );
}
