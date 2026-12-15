"use client";
/**
 * Add / edit form for one inventory row. Used for a new item of a picked type (mode "add")
 * and for editing an existing item (mode "edit", which can also change the type).
 * The weights editor is collapsed by default so adding is two taps: pick type -> Add.
 */
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { Button } from "@/shared/ui";
import type { EquipmentItem, EquipmentTypeId, LoadSpec, WeightUnit } from "@/shared/types";
import { GymBuilderError } from "../index";
import { defaultLoadSpec, describeLoadSpec, validateLoadSpec } from "../load-defaults";
import { EquipmentPicker } from "./EquipmentPicker";
import { LoadSpecEditor, isTypicalLoadSpec, loadSpecsEqual } from "./LoadSpecEditor";

export interface ItemFormValues {
  typeId: EquipmentTypeId;
  quantity: number;
  /** Always present as a key; undefined means "no label" (so an edit can clear it). */
  label?: string;
  /** Always present as a key; undefined means "no weight settings". */
  loadSpec?: LoadSpec;
  /**
   * Free-text brand / model (any brand, including ones we have no specs for). Present as keys
   * only when the form showed the fields (not when adding a catalogued model).
   */
  brand?: string;
  model?: string;
}

export interface ItemFormProps {
  mode: "add" | "edit";
  typeId: EquipmentTypeId;
  initial?: EquipmentItem;
  /** May throw GymBuilderError: its message is shown in the form and the form stays open. */
  onSubmit: (values: ItemFormValues) => void;
  onCancel: () => void;
  /** Unit for the typical weights of a new item (and when the item has no weights yet). Default "lb". */
  defaultUnit?: WeightUnit;
  /** For the type picker in edit mode: "×N in your gym" hints. */
  existingCounts?: Record<EquipmentTypeId, number>;
  /** Shown instead of the type name (e.g. "Titan Fitness T-3 Series Power Rack"). */
  heading?: string;
  /** Add mode: weights to start from instead of the type's typical default. `null` = none. */
  initialLoadSpec?: LoadSpec | null;
  /**
   * The catalogued model's published spec. While the weights still equal it they are labelled
   * "from the manufacturer's specs" with the source link; once edited they are the user's.
   */
  manufacturerSpec?: { spec: LoadSpec; sourceUrl: string; sourceTitle: string };
  /** Extra content between the weights and the buttons (model details, what it unlocks). */
  children?: ReactNode;
}

const inputCls =
  "w-full min-w-0 min-h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const labelCls = "mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400";

const parseQuantity = (text: string): number | null => {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
};

export function ItemForm({
  mode,
  typeId: initialTypeId,
  initial,
  onSubmit,
  onCancel,
  defaultUnit = "lb",
  existingCounts,
  heading,
  initialLoadSpec,
  manufacturerSpec,
  children,
}: ItemFormProps) {
  const uid = useId();
  const unit: WeightUnit = initial?.loadSpec?.unit ?? defaultUnit;
  const [typeId, setTypeId] = useState<EquipmentTypeId>(initialTypeId);
  const [qtyText, setQtyText] = useState(String(initial?.quantity ?? 1));
  const [label, setLabel] = useState(initial?.label ?? "");
  const [loadSpec, setLoadSpec] = useState<LoadSpec | undefined>(() =>
    initial ? initial.loadSpec : initialLoadSpec !== undefined ? (initialLoadSpec ?? undefined) : defaultLoadSpec(initialTypeId, unit),
  );
  // Free-text brand/model: shown unless the form is adding a catalogued model (`heading`).
  const showBrandFields = !heading;
  const [brand, setBrand] = useState(initial?.brand ?? "");
  const [model, setModel] = useState(initial?.model ?? "");
  const [weightsOpen, setWeightsOpen] = useState(false);
  const [pickingType, setPickingType] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const type = EQUIPMENT_TYPES[typeId];
  const typeName = type?.name ?? typeId;
  const quantity = parseQuantity(qtyText);
  const specErrors = loadSpec ? validateLoadSpec(loadSpec) : [];
  const fromManufacturer = !!manufacturerSpec && typeId === initialTypeId && loadSpecsEqual(loadSpec, manufacturerSpec.spec);
  const typical = !fromManufacturer && isTypicalLoadSpec(typeId, loadSpec, unit);
  const title = heading && typeId === initialTypeId ? heading : typeName;

  const step = (delta: number) => {
    setError(null);
    setQtyText(String(Math.max(1, (quantity ?? 1) + delta)));
  };

  const changeType = (next: EquipmentTypeId) => {
    setPickingType(false);
    // The shared Button takes no ref, so return focus by id.
    document.getElementById(`${uid}-change-type`)?.focus();
    if (next === typeId) return;
    // Carry the weights over unless they were just the old type's untouched typical values.
    if (isTypicalLoadSpec(typeId, loadSpec, unit)) setLoadSpec(defaultLoadSpec(next, loadSpec?.unit ?? unit));
    setTypeId(next);
    setError(null);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (quantity === null) {
      setError("Quantity must be a whole number of 1 or more.");
      return;
    }
    if (specErrors.length > 0) {
      setWeightsOpen(true);
      setError("Fix the weights before saving: " + specErrors.join(" "));
      return;
    }
    try {
      const values: ItemFormValues = { typeId, quantity, label: label.trim() || undefined, loadSpec };
      if (showBrandFields) {
        values.brand = brand.trim() || undefined;
        values.model = model.trim() || undefined;
      }
      onSubmit(values);
      setError(null);
    } catch (err) {
      if (err instanceof GymBuilderError) setError(err.message);
      else throw err;
    }
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label={mode === "add" ? `Add ${title}` : `Edit ${title}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-zinc-600 dark:text-zinc-400">{mode === "add" ? "Adding" : "Editing"}</p>
          <p className="break-words text-base font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
          {title !== typeName && <p className="text-xs text-zinc-600 dark:text-zinc-400">{typeName}</p>}
        </div>
        {mode === "edit" && (
          <Button
            id={`${uid}-change-type`}
            type="button"
            variant="secondary"
            className="min-h-10"
            aria-expanded={pickingType}
            aria-controls={`${uid}-type`}
            onClick={() => setPickingType((v) => !v)}
          >
            {pickingType ? "Keep this type" : "Change type"}
          </Button>
        )}
      </div>

      {mode === "edit" && (
        <div id={`${uid}-type`} hidden={!pickingType}>
          {pickingType && (
            <div className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
              <EquipmentPicker onPick={changeType} existingCounts={existingCounts} autoFocus />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <div>
          <label htmlFor={`${uid}-qty`} className={labelCls}>
            How many
          </label>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="secondary"
              className="min-h-11 min-w-11 text-lg"
              aria-label="One fewer"
              disabled={(quantity ?? 1) <= 1}
              onClick={() => step(-1)}
            >
              −
            </Button>
            <input
              id={`${uid}-qty`}
              className={`${inputCls} w-16 text-center`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              enterKeyHint="done"
              value={qtyText}
              aria-invalid={quantity === null || undefined}
              onChange={(e) => {
                setError(null);
                setQtyText(e.target.value.replace(/[^\d]/g, "").slice(0, 4));
              }}
              onBlur={() => {
                if (quantity === null) setQtyText("1");
              }}
            />
            <Button type="button" variant="secondary" className="min-h-11 min-w-11 text-lg" aria-label="One more" onClick={() => step(1)}>
              +
            </Button>
          </div>
        </div>
        <div className="min-w-0 flex-1 basis-48">
          <label htmlFor={`${uid}-label`} className={labelCls}>
            Label (optional)
          </label>
          <input
            id={`${uid}-label`}
            className={inputCls}
            type="text"
            autoComplete="off"
            enterKeyHint="done"
            maxLength={80}
            placeholder="e.g. Hammer Strength, by the window"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>
      </div>

      {showBrandFields && (
        <details className="rounded-lg border border-zinc-200 dark:border-zinc-800" open={!!(initial?.brand || initial?.model)}>
          <summary className="flex min-h-11 cursor-pointer select-none items-center px-3 text-sm text-zinc-800 dark:text-zinc-200">
            <span>
              <span className="font-medium">Brand and model</span>{" "}
              <span className="text-zinc-600 dark:text-zinc-400">
                (optional{brand.trim() || model.trim() ? `: ${[brand.trim(), model.trim()].filter(Boolean).join(" ")}` : ""})
              </span>
            </span>
          </summary>
          <div className="flex flex-wrap gap-3 border-t border-zinc-200 p-3 dark:border-zinc-800">
            <div className="min-w-0 flex-1 basis-40">
              <label htmlFor={`${uid}-brand`} className={labelCls}>
                Brand
              </label>
              <input id={`${uid}-brand`} className={inputCls} type="text" autoComplete="off" maxLength={60} placeholder="Any brand, or home-made" value={brand} onChange={(e) => setBrand(e.target.value)} />
            </div>
            <div className="min-w-0 flex-1 basis-40">
              <label htmlFor={`${uid}-model`} className={labelCls}>
                Model
              </label>
              <input id={`${uid}-model`} className={inputCls} type="text" autoComplete="off" maxLength={80} value={model} onChange={(e) => setModel(e.target.value)} />
            </div>
            <p className="basis-full text-xs text-zinc-600 dark:text-zinc-400">
              Just for your reference. It does not change the weights: set those below to match yours.
            </p>
          </div>
        </details>
      )}

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between gap-2 p-2 pl-3">
          <p className="min-w-0 text-sm text-zinc-800 dark:text-zinc-200">
            <span className="font-medium">Weights:</span> {describeLoadSpec(loadSpec)}
            {loadSpec && typical && <span className="text-zinc-600 dark:text-zinc-400"> (typical — change to match yours)</span>}
            {fromManufacturer && manufacturerSpec && (
              <span className="text-zinc-600 dark:text-zinc-400">
                {" "}
                (from the manufacturer’s specs:{" "}
                <a className="underline" href={manufacturerSpec.sourceUrl} target="_blank" rel="noreferrer">
                  {manufacturerSpec.sourceTitle}
                </a>
                )
              </span>
            )}
          </p>
          <Button
            type="button"
            variant="ghost"
            className="min-h-10 shrink-0"
            aria-expanded={weightsOpen}
            aria-controls={`${uid}-weights`}
            aria-label={weightsOpen ? "Hide weight settings" : "Edit weight settings"}
            onClick={() => setWeightsOpen((v) => !v)}
          >
            {weightsOpen ? "Hide" : "Edit"}
          </Button>
        </div>
        <div id={`${uid}-weights`} hidden={!weightsOpen} className="border-t border-zinc-200 p-3 dark:border-zinc-800">
          {weightsOpen && (
            // Keyed by type so its range/list mode and drafts restart when the type changes.
            <LoadSpecEditor key={typeId} value={loadSpec} onChange={setLoadSpec} typeId={typeId} defaultUnit={unit} />
          )}
        </div>
      </div>

      {children}

      <p role="alert" className="text-sm text-red-700 empty:hidden dark:text-red-400">
        {error}
      </p>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" className="min-h-11 flex-1 basis-32">
          {mode === "add" ? `Add ${quantity && quantity > 1 ? `${quantity} × ` : ""}${heading ? "to my gym" : typeName}` : "Save changes"}
        </Button>
        <Button type="button" variant="secondary" className="min-h-11" onClick={onCancel}>
          {mode === "add" ? "Back" : "Cancel"}
        </Button>
      </div>
    </form>
  );
}
