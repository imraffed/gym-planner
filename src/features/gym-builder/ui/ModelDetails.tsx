"use client";
/**
 * What we know about a catalogued model, shown while adding it: where the data comes from,
 * what is built in, which attachments the user has ("Does yours have…?"), product notes,
 * and what the planner says it unlocks. Everything shown here comes from the model catalog
 * (sourced) or from the planner (computed); nothing is hard-coded.
 */
import { useMemo } from "react";
import { planner } from "@/features/planner";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import { Badge } from "@/shared/ui";
import type { EquipmentTypeId } from "@/shared/types";
import { describeLoadSpec } from "../load-defaults";
import { GENERIC_PART_OPTIONS, mergeBuiltIns, modelTypeIds, summarizeUnlocks } from "../model-core";
import type { EquipmentModel, ModelPart } from "../models";

const hintCls = "text-xs text-zinc-600 dark:text-zinc-400";
const h3Cls = "text-sm font-semibold text-zinc-900 dark:text-zinc-100";
const typeName = (id: EquipmentTypeId) => EQUIPMENT_TYPES[id]?.name ?? id;
const CONFIDENCE: Record<EquipmentModel["confidence"], { tone: "good" | "info" | "warn"; label: string }> = {
  high: { tone: "good", label: "High confidence" },
  medium: { tone: "info", label: "Medium confidence" },
  low: { tone: "warn", label: "Low confidence" },
};

const partLine = (part: ModelPart) => (
  <>
    <span className="font-medium">{typeName(part.typeId)}</span>
    {part.name && part.name.toLowerCase() !== typeName(part.typeId).toLowerCase() && <span className={hintCls}> — {part.name}</span>}
    {part.loadSpec && <span className={hintCls}> · {describeLoadSpec(part.loadSpec)}</span>}
  </>
);

/** "Adds N exercises…" computed by asking the planner; used for models and plain types alike. */
export function UnlockHint({ currentTypeIds, addedTypeIds }: { currentTypeIds: readonly EquipmentTypeId[]; addedTypeIds: readonly EquipmentTypeId[] }) {
  const currentKey = [...currentTypeIds].sort().join("|");
  const addedKey = [...addedTypeIds].sort().join("|");
  const summary = useMemo(
    () => summarizeUnlocks(planner, currentKey ? currentKey.split("|") : [], addedKey ? addedKey.split("|") : []),
    [currentKey, addedKey],
  );
  const names = (list: { name: string }[], max: number) =>
    list
      .slice(0, max)
      .map((e) => e.name)
      .join(", ") + (list.length > max ? `, and ${list.length - max} more` : "");

  if (summary.unlocked.length === 0 && summary.needsMore.length === 0) {
    return <p className={hintCls}>Adds no new exercises: your gym can already do everything in the exercise library that uses this.</p>;
  }
  return (
    <div className="space-y-1 text-sm text-zinc-800 dark:text-zinc-200">
      {summary.unlocked.length > 0 ? (
        <p>
          <span className="font-medium">
            Adds {summary.unlocked.length} exercise{summary.unlocked.length === 1 ? "" : "s"} to your plans:
          </span>{" "}
          {names(summary.unlocked, 8)}.
        </p>
      ) : (
        <p>On its own this adds no new exercises yet, because the exercises that use it need other equipment too.</p>
      )}
      {summary.needsMore.slice(0, 3).map((g) => (
        <p key={g.missing.join("|")} className={hintCls}>
          With {g.missing.map(typeName).join(" + ")} as well: {names(g.exercises, 5)}.
        </p>
      ))}
    </div>
  );
}

export interface ModelDetailsProps {
  model: EquipmentModel;
  /** Indexes into model.attachments the user has ticked. */
  attachmentIdx: readonly number[];
  onToggleAttachment: (index: number) => void;
  /** Types the gym already has (not removed), for the unlock summary. */
  currentTypeIds: readonly EquipmentTypeId[];
}

export function ModelDetails({ model, attachmentIdx, onToggleAttachment, currentTypeIds }: ModelDetailsProps) {
  const conf = CONFIDENCE[model.confidence];
  const added = modelTypeIds(model, attachmentIdx);
  return (
    <div className="space-y-4 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className={h3Cls}>What we know about this model</h3>
          <Badge tone={conf.tone}>{conf.label}</Badge>
        </div>
        <p className={`mt-1 ${hintCls}`}>
          From published specifications, not from your gym. Versions differ, so check it against yours. {model.confidenceReason}
        </p>
        {model.ratedCapacity && (
          <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">
            <span className="font-medium">Manufacturer’s rated capacity:</span> {model.ratedCapacity.value.toLocaleString("en-US")}{" "}
            {model.ratedCapacity.unit}
          </p>
        )}
        {!model.loadSpec && !model.ratedCapacity && (
          <p className={`mt-2 ${hintCls}`}>The manufacturer does not publish weight settings for this model, so any weights above are typical defaults.</p>
        )}
        {model.loadSpecNote && <p className={`mt-1 ${hintCls}`}>{model.loadSpecNote}</p>}
      </div>

      {model.builtIn.length > 0 && (
        <div>
          <h3 className={h3Cls}>Comes with</h3>
          <p className={hintCls}>Added along with it, as part of it.</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-zinc-800 dark:text-zinc-200">
            {mergeBuiltIns(model.builtIn).map((part, i) => (
              <li key={i}>{partLine(part)}</li>
            ))}
          </ul>
        </div>
      )}

      {model.attachments.length > 0 && (
        <fieldset>
          <legend className={h3Cls}>Does yours have…?</legend>
          <p className={hintCls}>Attachments the manufacturer sells for it. Tick the ones on yours.</p>
          <ul className="mt-1 space-y-1">
            {model.attachments.map((part, i) => {
              const id = `${model.id}-att-${i}`;
              return (
                <li key={i}>
                  <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800">
                    <input
                      id={id}
                      type="checkbox"
                      className="h-5 w-5 shrink-0 accent-emerald-600"
                      checked={attachmentIdx.includes(i)}
                      onChange={() => onToggleAttachment(i)}
                    />
                    <span className="min-w-0">{partLine(part)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}

      <div>
        <h3 className={h3Cls}>What this unlocks</h3>
        <div className="mt-1">
          <UnlockHint currentTypeIds={currentTypeIds} addedTypeIds={added} />
        </div>
      </div>

      {model.notes.length > 0 && (
        <div>
          <h3 className={h3Cls}>Good to know</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-zinc-800 dark:text-zinc-200">
            {model.notes.map((n, i) => (
              <li key={i}>{n.text}</li>
            ))}
          </ul>
        </div>
      )}

      {model.unmappedFeatures.length > 0 && (
        <div>
          <h3 className={h3Cls}>Also available for it</h3>
          <p className={hintCls}>Not something this app plans around yet, so not added.</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-zinc-800 dark:text-zinc-200">
            {model.unmappedFeatures.map((u, i) => (
              <li key={i}>{u.name}</li>
            ))}
          </ul>
        </div>
      )}

      <details open={model.sources.length <= 2}>
        <summary className={`cursor-pointer select-none ${h3Cls}`}>
          Where this comes from ({model.sources.length} manufacturer page{model.sources.length === 1 ? "" : "s"})
        </summary>
        <ul className="mt-1 space-y-1 text-sm">
          {model.sources.map((s, i) => (
            <li key={i}>
              <a className="break-words underline" href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
              <span className={hintCls}>
                {" "}
                · {s.publisher} · retrieved {s.retrievedOn}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/**
 * The same "Does yours have…?" question for a generic item (unknown brand, home-made), so a
 * DIY rack can be described as fully as a catalogued one. Renders nothing for types with no
 * common add-ons.
 */
export function GenericParts(props: {
  typeId: EquipmentTypeId;
  chosen: readonly EquipmentTypeId[];
  onToggle: (typeId: EquipmentTypeId) => void;
  currentTypeIds: readonly EquipmentTypeId[];
}) {
  const { typeId, chosen, onToggle, currentTypeIds } = props;
  const options = GENERIC_PART_OPTIONS[typeId] ?? [];
  return (
    <div className="space-y-4 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
      {options.length > 0 && (
        <fieldset>
          <legend className={h3Cls}>Does yours have…?</legend>
          <p className={hintCls}>Built-in or attached extras. Tick what yours has; each is added as part of it.</p>
          <ul className="mt-1 space-y-1">
            {options.map((opt) => {
              const id = `generic-${typeId}-${opt}`;
              return (
                <li key={opt}>
                  <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-sm text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800">
                    <input id={id} type="checkbox" className="h-5 w-5 shrink-0 accent-emerald-600" checked={chosen.includes(opt)} onChange={() => onToggle(opt)} />
                    <span className="min-w-0 font-medium">{typeName(opt)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}
      <div>
        <h3 className={h3Cls}>What this unlocks</h3>
        <div className="mt-1">
          <UnlockHint currentTypeIds={currentTypeIds} addedTypeIds={[typeId, ...options.filter((o) => chosen.includes(o))]} />
        </div>
      </div>
    </div>
  );
}
