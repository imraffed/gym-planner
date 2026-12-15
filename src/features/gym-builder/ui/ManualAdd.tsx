"use client";
/**
 * Manual entry: find a type or a brand/model -> confirm quantity/label/weights -> added.
 * Picking a type that has catalogued models asks "which brand?" first ("Not sure / other"
 * keeps the typical default). A model prefills its type, brand, sourced weights, built-in
 * parts and optional attachments. Stays open so many machines can be added in a row.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { Button } from "@/shared/ui";
import type { EquipmentTypeId, GymId, WeightUnit } from "@/shared/types";
import { useGymState } from "../hooks";
import { gymBuilderActions } from "../index";
import { expandModel, genericPartInputs, modelDisplayName, modelLoadSpec } from "../model-core";
import { modelsForType, type EquipmentModel } from "../models";
import { EquipmentPicker } from "./EquipmentPicker";
import { ItemForm, type ItemFormValues } from "./ItemForm";
import { GenericParts, ModelDetails } from "./ModelDetails";

export interface ManualAddProps {
  gymId: GymId;
  onDone: () => void;
}

type Picked =
  | { step: "brand"; typeId: EquipmentTypeId }
  | { step: "type"; typeId: EquipmentTypeId }
  | { step: "model"; model: EquipmentModel };

const rowCls =
  "flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600 dark:hover:bg-zinc-800";

export function ManualAdd({ gymId, onDone }: ManualAddProps) {
  const state = useGymState();
  const [picked, setPicked] = useState<Picked | null>(null);
  const [attachmentIdx, setAttachmentIdx] = useState<number[]>([]);
  const [genericParts, setGenericParts] = useState<EquipmentTypeId[]>([]);
  const [round, setRound] = useState(0); // bumps after each add: fresh picker + form
  const [message, setMessage] = useState("");
  const formWrapRef = useRef<HTMLDivElement>(null);

  const { existingCounts, unit, currentTypeIds } = useMemo(() => {
    const counts: Record<EquipmentTypeId, number> = {};
    const units: Record<WeightUnit, number> = { lb: 0, kg: 0 };
    for (const item of state.items) {
      if (item.gymId !== gymId || item.removed) continue;
      counts[item.typeId] = (counts[item.typeId] ?? 0) + item.quantity;
      if (item.loadSpec) units[item.loadSpec.unit] += 1;
    }
    // New items start in whichever unit this gym's items already mostly use.
    return { existingCounts: counts, unit: (units.kg > units.lb ? "kg" : "lb") as WeightUnit, currentTypeIds: Object.keys(counts) };
  }, [state.items, gymId]);

  // After picking, put focus on the first control of the next step (not a text field, so no
  // keyboard pops up on a phone).
  const step = picked?.step;
  useEffect(() => {
    if (!step) return;
    const sel = step === "brand" ? "button[data-brand-choice]" : 'button[type="submit"]';
    formWrapRef.current?.querySelector<HTMLButtonElement>(sel)?.focus();
  }, [step]);

  const pickType = (typeId: EquipmentTypeId) => {
    setMessage("");
    setGenericParts([]);
    setPicked({ step: modelsForType(typeId).length > 0 ? "brand" : "type", typeId });
  };
  const pickModel = (model: EquipmentModel) => {
    setMessage("");
    setAttachmentIdx([]);
    setPicked({ step: "model", model });
  };
  const finish = (text: string) => {
    setMessage(text);
    setPicked(null);
    setRound((r) => r + 1);
  };

  const addPlain = (values: ItemFormValues) => {
    // Throws GymBuilderError on invalid input; ItemForm shows the message and stays open.
    // Generic item: any brand typed in is stored as text only (no modelRef), weights stay the user's.
    const parts = genericPartInputs(values.typeId, genericParts, values.quantity);
    const item = gymBuilderActions.addItemWithParts(gymId, { ...values, source: "manual" }, parts);
    const name = EQUIPMENT_TYPES[item.typeId]?.name ?? item.typeId;
    const withParts = parts.length > 0 ? ` with ${parts.map((c) => EQUIPMENT_TYPES[c.typeId]?.name ?? c.typeId).join(", ")}` : "";
    finish(`Added ${item.quantity > 1 ? `${item.quantity} × ` : ""}${name}${item.label ? ` (${item.label})` : ""}${withParts}.`);
  };

  const addModel = (model: EquipmentModel, values: ItemFormValues) => {
    const { parent, children } = expandModel(model, {
      quantity: values.quantity,
      label: values.label,
      attachmentIdx,
      loadSpec: values.loadSpec ?? null,
      fallbackUnit: unit,
    });
    gymBuilderActions.addItemWithParts(gymId, parent, children);
    const parts = children.length > 0 ? ` with ${children.map((c) => EQUIPMENT_TYPES[c.typeId]?.name ?? c.typeId).join(", ")}` : "";
    finish(`Added ${values.quantity > 1 ? `${values.quantity} × ` : ""}${modelDisplayName(model)}${parts}.`);
  };

  let body;
  if (!picked) {
    body = <EquipmentPicker key={round} onPick={pickType} onPickModel={pickModel} existingCounts={existingCounts} autoFocus={round > 0} />;
  } else if (picked.step === "brand") {
    const typeName = EQUIPMENT_TYPES[picked.typeId]?.name ?? picked.typeId;
    body = (
      <div ref={formWrapRef} className="space-y-3">
        <div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Adding</p>
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{typeName}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Which brand is it?</h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Optional. If we have the manufacturer’s published specs for yours, the weights start from those. Any other brand,
            or none, works just the same with a typical default.
          </p>
        </div>
        <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          <li>
            <button type="button" data-brand-choice className={rowCls} onClick={() => setPicked({ step: "type", typeId: picked.typeId })}>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">Not sure / other / home-made</span>
                <span className="block text-xs text-zinc-600 dark:text-zinc-400">Generic {typeName.toLowerCase()} with a typical default you can edit</span>
              </span>
            </button>
          </li>
          {modelsForType(picked.typeId).map((group) => (
            <li key={group.brand}>
              <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{group.brand}</p>
              <ul>
                {group.models.map((m) => (
                  <li key={m.id}>
                    <button type="button" data-brand-choice className={rowCls} onClick={() => pickModel(m)}>
                      <span className="min-w-0 break-words text-sm font-medium text-zinc-900 dark:text-zinc-100">{m.model}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <Button type="button" variant="secondary" className="min-h-11" onClick={() => setPicked(null)}>
          Back
        </Button>
      </div>
    );
  } else if (picked.step === "type") {
    body = (
      <div ref={formWrapRef}>
        <ItemForm key={`${round}-${picked.typeId}`} mode="add" typeId={picked.typeId} defaultUnit={unit} onSubmit={addPlain} onCancel={() => setPicked(null)}>
          <GenericParts
            typeId={picked.typeId}
            chosen={genericParts}
            onToggle={(t) => setGenericParts((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))}
            currentTypeIds={currentTypeIds}
          />
        </ItemForm>
      </div>
    );
  } else {
    const { model } = picked;
    const start = modelLoadSpec(model, unit);
    body = (
      <div ref={formWrapRef}>
        <ItemForm
          key={`${round}-${model.id}`}
          mode="add"
          typeId={model.typeId}
          heading={modelDisplayName(model)}
          defaultUnit={model.loadSpec?.unit ?? unit}
          initialLoadSpec={start.spec ?? null}
          manufacturerSpec={
            model.loadSpec ? { spec: model.loadSpec, sourceUrl: model.sources[0].url, sourceTitle: model.sources[0].publisher } : undefined
          }
          onSubmit={(values) => addModel(model, values)}
          onCancel={() => setPicked(null)}
        >
          <ModelDetails
            model={model}
            attachmentIdx={attachmentIdx}
            onToggleAttachment={(i) => setAttachmentIdx((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))}
            currentTypeIds={currentTypeIds}
          />
        </ItemForm>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Add equipment</h2>
        <Button type="button" variant="secondary" className="min-h-10" onClick={onDone}>
          Done
        </Button>
      </div>

      {/* Always mounted so screen readers announce each change of text. */}
      <p
        role="status"
        aria-live="polite"
        className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800 empty:hidden dark:bg-emerald-950 dark:text-emerald-300"
      >
        {message}
      </p>

      {body}
    </div>
  );
}
