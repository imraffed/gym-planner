"use client";
/**
 * The gym's inventory: active items grouped by category with edit / "gym removed it" /
 * delete, plus a collapsible list of removed items that can be restored.
 */
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { TakenControl } from "@/features/availability/ui";
import { EQUIPMENT_TYPES, type EquipmentCategory } from "@/shared/equipment-types";
import { Badge, Button } from "@/shared/ui";
import type { EquipmentItem, EquipmentItemId, EquipmentTypeId, GymId, WeightUnit } from "@/shared/types";
import { useGymState } from "../hooks";
import { GymBuilderError, gymBuilder, gymBuilderActions } from "../index";
import { describeLoadSpec } from "../load-defaults";
import { itemSpecProvenance, modelDisplayName } from "../model-core";
import { getModel } from "../models";
import { CATEGORY_LABELS, CATEGORY_ORDER, normalizeText, searchEquipmentTypes } from "../search";
import { ItemForm, type ItemFormValues } from "./ItemForm";

export interface InventoryListProps {
  gymId: GymId;
}

/** Show the text filter once the list is longer than this. */
const FILTER_THRESHOLD = 12;

const SOURCE_LABEL: Record<EquipmentItem["source"], string> = { photo: "Photo", manual: "Manual", catalog: "Catalog" };
const SOURCE_TONE: Record<EquipmentItem["source"], "info" | "neutral"> = { photo: "info", manual: "neutral", catalog: "info" };

const inputCls =
  "w-full min-w-0 min-h-11 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const hintCls = "text-xs text-zinc-600 dark:text-zinc-400";

const typeName = (typeId: EquipmentTypeId) => EQUIPMENT_TYPES[typeId]?.name ?? typeId;
const itemName = (item: EquipmentItem) => `${typeName(item.typeId)}${item.label ? ` (${item.label})` : ""}`;
const brandLine = (item: EquipmentItem) =>
  item.brand && item.model ? modelDisplayName({ brand: item.brand, model: item.model }) : (item.brand ?? item.model ?? "");
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const TAXONOMY_ORDER = new Map(Object.keys(EQUIPMENT_TYPES).map((id, i) => [id, i] as const));
const UNKNOWN_CATEGORY = "unknown";

interface Group {
  key: string;
  label: string;
  items: EquipmentItem[];
}

/** Group by taxonomy category (display order), taxonomy order inside, oldest first within a type. */
function groupItems(items: EquipmentItem[]): Group[] {
  const sorted = [...items].sort(
    (a, b) =>
      (TAXONOMY_ORDER.get(a.typeId) ?? Infinity) - (TAXONOMY_ORDER.get(b.typeId) ?? Infinity) || a.addedAt.localeCompare(b.addedAt),
  );
  const buckets = new Map<string, EquipmentItem[]>();
  for (const item of sorted) {
    const key = EQUIPMENT_TYPES[item.typeId]?.category ?? UNKNOWN_CATEGORY;
    const list = buckets.get(key);
    if (list) list.push(item);
    else buckets.set(key, [item]);
  }
  const groups: Group[] = [];
  for (const category of CATEGORY_ORDER) {
    const list = buckets.get(category);
    if (list) groups.push({ key: category, label: CATEGORY_LABELS[category], items: list });
    buckets.delete(category);
  }
  for (const [key, list] of buckets)
    groups.push({ key, label: key === UNKNOWN_CATEGORY ? "Other" : (CATEGORY_LABELS[key as EquipmentCategory] ?? key), items: list });
  return groups;
}

/** Keyed by gym so the filter, open editor and messages never carry over to another gym. */
export function InventoryList({ gymId }: InventoryListProps) {
  return <InventoryListInner key={gymId} gymId={gymId} />;
}

function InventoryListInner({ gymId }: InventoryListProps) {
  const uid = useId();
  const state = useGymState();
  const [filter, setFilter] = useState("");
  const deferredFilter = useDeferredValue(filter);
  const [editingId, setEditingId] = useState<EquipmentItemId | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<EquipmentItemId | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  // Where focus should land after the next render (an element id). A ref, not state: it is
  // an instruction for the effect below, not something to draw.
  const focusNext = useRef<string | null>(null);
  useEffect(() => {
    if (!focusNext.current) return;
    const el = document.getElementById(focusNext.current);
    focusNext.current = null;
    el?.focus();
  });

  const { allActive, active, removed, partsByParent, existingCounts, unit } = useMemo(() => {
    const activeItems: EquipmentItem[] = [];
    const removedItems: EquipmentItem[] = [];
    const counts: Record<EquipmentTypeId, number> = {};
    const units: Record<WeightUnit, number> = { lb: 0, kg: 0 };
    for (const item of state.items) {
      if (item.gymId !== gymId) continue;
      if (item.removed) {
        removedItems.push(item);
        continue;
      }
      activeItems.push(item);
      counts[item.typeId] = (counts[item.typeId] ?? 0) + item.quantity;
      if (item.loadSpec) units[item.loadSpec.unit] += 1;
    }
    // Parts (built-in features, attachments) are shown under their parent, not as rows of
    // their own: an active part under an active parent, a removed part under a removed parent.
    const activeIds = new Set(activeItems.map((i) => i.id));
    const removedIds = new Set(removedItems.map((i) => i.id));
    const parts = new Map<EquipmentItemId, EquipmentItem[]>();
    for (const item of [...activeItems, ...removedItems]) {
      if (item.parentItemId === undefined) continue;
      const list = parts.get(item.parentItemId);
      if (list) list.push(item);
      else parts.set(item.parentItemId, [item]);
    }
    return {
      allActive: activeItems,
      active: activeItems.filter((i) => !(i.parentItemId !== undefined && activeIds.has(i.parentItemId))),
      removed: removedItems.filter((i) => !(i.parentItemId !== undefined && removedIds.has(i.parentItemId))),
      partsByParent: parts,
      existingCounts: counts,
      unit: (units.kg > units.lb ? "kg" : "lb") as WeightUnit,
    };
  }, [state.items, gymId]);
  const activeParts = (item: EquipmentItem) => (partsByParent.get(item.id) ?? []).filter((p) => !p.removed);

  const showFilter = active.length > FILTER_THRESHOLD;
  const filterText = showFilter ? normalizeText(deferredFilter) : "";
  const visible = useMemo(() => {
    if (!filterText) return active;
    const typeIds = new Set(searchEquipmentTypes(filterText).map((t) => t.id));
    const words = filterText.split(" ");
    return active.filter((item) => {
      if (typeIds.has(item.typeId)) return true;
      const haystack = normalizeText(`${typeName(item.typeId)} ${item.label ?? ""} ${brandLine(item)}`);
      return words.every((w) => haystack.includes(w));
    });
  }, [active, filterText]);
  const groups = useMemo(() => groupItems(visible), [visible]);
  const removedSorted = useMemo(() => groupItems(removed).flatMap((g) => g.items), [removed]);

  const totalPieces = active.reduce((n, i) => n + i.quantity, 0);
  const totalTypes = new Set(allActive.map((i) => i.typeId)).size;
  const totalParts = allActive.length - active.length;
  const reviewCount = allActive.filter((i) => state.needsReview[i.id]).length;
  const totalsId = `${uid}-totals`;

  /** Run a store action; a GymBuilderError becomes a visible message instead of a crash. */
  const run = (fn: () => void, done: string): boolean => {
    try {
      fn();
      setError("");
      setMessage(done);
      return true;
    } catch (err) {
      if (!(err instanceof GymBuilderError)) throw err;
      setError(err.message);
      return false;
    }
  };

  const startEdit = (id: EquipmentItemId) => {
    setConfirmDeleteId(null);
    setEditingId(id);
  };
  const closeEdit = (id: EquipmentItemId) => {
    setEditingId(null);
    focusNext.current = `${uid}-edit-${id}`;
  };
  const saveEdit = (item: EquipmentItem, values: ItemFormValues) => {
    // Throws GymBuilderError on invalid input: ItemForm shows it and stays open.
    // label/loadSpec are passed as explicit keys so clearing them sticks.
    const patch: Parameters<typeof gymBuilderActions.updateItem>[1] = {
      typeId: values.typeId,
      quantity: values.quantity,
      label: values.label,
      loadSpec: values.loadSpec,
    };
    if ("brand" in values) {
      patch.brand = values.brand;
      patch.model = values.model;
      // Brand/model text that no longer names the catalogued model means it is not that model.
      const linked = getModel(item.modelRef);
      if (linked && (values.brand !== linked.brand || values.model !== linked.model)) patch.modelRef = undefined;
    }
    gymBuilderActions.updateItem(item.id, patch);
    setError("");
    setMessage(`Saved ${typeName(values.typeId)}.`);
    closeEdit(item.id);
  };
  const markRemoved = (item: EquipmentItem) => {
    const n = activeParts(item).length;
    const withParts = n > 0 ? ` (with its ${plural(n, "part", "parts")})` : "";
    if (run(() => gymBuilder.setItemRemoved(item.id, true), `${itemName(item)}${withParts} marked as removed from this gym. Restore it below if that was a mistake.`)) {
      if (editingId === item.id) setEditingId(null);
      setConfirmDeleteId(null);
      focusNext.current = totalsId;
    }
  };
  const restore = (item: EquipmentItem) => {
    if (run(() => gymBuilder.setItemRemoved(item.id, false), `${itemName(item)} is back in this gym.`)) focusNext.current = totalsId;
  };
  const hardDelete = (item: EquipmentItem) => {
    if (run(() => gymBuilderActions.deleteItem(item.id), `Deleted ${itemName(item)}.`)) {
      setConfirmDeleteId(null);
      focusNext.current = totalsId;
    }
  };
  /** Catalogued model -> generic: keeps quantity, label, weights and parts; drops only the model link. */
  const makeGeneric = (item: EquipmentItem) => {
    if (run(() => gymBuilderActions.updateItem(item.id, { brand: undefined, model: undefined, modelRef: undefined }), `${typeName(item.typeId)} is now a generic entry. Quantity, label and weights were kept.`))
      closeEdit(item.id);
  };
  const confirm = (item: EquipmentItem) => {
    run(() => gymBuilderActions.confirmItem(item.id), `${itemName(item)} confirmed.`);
  };
  const askDelete = (id: EquipmentItemId) => {
    setConfirmDeleteId(id);
    focusNext.current = `${uid}-cancel-delete-${id}`;
  };
  const cancelDelete = (id: EquipmentItemId) => {
    setConfirmDeleteId(null);
    focusNext.current = `${uid}-delete-${id}`;
  };

  const deleteConfirm = (item: EquipmentItem) => (
    <div className="mt-2 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950/40">
      <p className="text-sm text-red-900 dark:text-red-200">
        Delete this entry for good? Only for mistakes and duplicates — it can’t be restored.
        {!item.removed && " If the gym got rid of it, use “Gym removed it” instead."}
        {(partsByParent.get(item.id)?.length ?? 0) > 0 && ` Its ${plural(partsByParent.get(item.id)!.length, "part is", "parts are")} deleted with it.`}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button type="button" variant="danger" className="min-h-10" onClick={() => hardDelete(item)}>
          Delete entry
        </Button>
        <Button id={`${uid}-cancel-delete-${item.id}`} type="button" variant="secondary" className="min-h-10" onClick={() => cancelDelete(item.id)}>
          Keep it
        </Button>
      </div>
    </div>
  );

  // Messages live in permanently mounted regions so they are announced when the text changes.
  const status = (
    <>
      <p role="status" aria-live="polite" className="text-sm text-emerald-800 empty:hidden dark:text-emerald-300">
        {message}
      </p>
      <p role="alert" className="text-sm text-red-700 empty:hidden dark:text-red-400">
        {error}
      </p>
    </>
  );

  const removedSection = removed.length > 0 && (
    <details className="rounded-lg border border-zinc-200 dark:border-zinc-800">
      <summary className="cursor-pointer select-none px-3 py-3 text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Removed from this gym ({removed.length})
      </summary>
      <div className="border-t border-zinc-200 px-3 pb-1 dark:border-zinc-800">
        <p className={`pt-2 ${hintCls}`}>Equipment the gym no longer has. Restore it if it comes back.</p>
        <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {removedSorted.map((item) => (
            <li key={item.id} className="py-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {typeName(item.typeId)} <span className="font-normal text-zinc-600 dark:text-zinc-400">×{item.quantity}</span>
                  </p>
                  {item.label && <p className={`break-words ${hintCls}`}>{item.label}</p>}
                  {brandLine(item) && <p className={`break-words ${hintCls}`}>{item.parentItemId !== undefined ? "Part of " : ""}{brandLine(item)}</p>}
                  {(partsByParent.get(item.id)?.length ?? 0) > 0 && (
                    <p className={hintCls}>
                      Includes {partsByParent.get(item.id)!.map((p) => typeName(p.typeId)).join(", ")}: restored together.
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  <TakenControl gymId={gymId} equipmentItemIds={[item.id]} compact />
                  <Button type="button" variant="secondary" className="min-h-10" aria-label={`Restore ${itemName(item)}`} onClick={() => restore(item)}>
                    Restore
                  </Button>
                  <Button
                    id={`${uid}-delete-${item.id}`}
                    type="button"
                    variant="ghost"
                    className="min-h-10 text-red-700 dark:text-red-400"
                    aria-label={`Delete ${itemName(item)}`}
                    aria-expanded={confirmDeleteId === item.id}
                    onClick={() => (confirmDeleteId === item.id ? cancelDelete(item.id) : askDelete(item.id))}
                  >
                    Delete
                  </Button>
                </div>
              </div>
              {confirmDeleteId === item.id && deleteConfirm(item)}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );

  if (active.length === 0) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {removed.length > 0 ? "Nothing in this gym right now — everything listed has been marked as removed." : "No equipment in this gym yet."}
        </p>
        {status}
        {removedSection}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p id={totalsId} tabIndex={-1} className="text-sm font-medium text-zinc-800 outline-none dark:text-zinc-200">
          {plural(active.length, "item", "items")} · {plural(totalTypes, "type", "types")}
          {totalPieces !== active.length && ` · ${totalPieces} pieces counting quantities`}
          {totalParts > 0 && ` · ${plural(totalParts, "built-in part or attachment", "built-in parts and attachments")}`}
          {reviewCount > 0 && <span className="font-normal text-amber-800 dark:text-amber-300"> · {reviewCount} to check</span>}
        </p>
        <p className={hintCls}>
          “Gym removed it” keeps the entry so you can restore it later. “Delete” erases an entry added by mistake.
        </p>
      </div>

      {showFilter && (
        <div>
          <label htmlFor={`${uid}-filter`} className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Filter this list
          </label>
          <input
            id={`${uid}-filter`}
            className={inputCls}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Name or label"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          {filterText && (
            <p className={`mt-1 ${hintCls}`} role="status">
              Showing {visible.length} of {plural(active.length, "entry", "entries")}.
            </p>
          )}
        </div>
      )}

      {status}

      {groups.length === 0 && <p className="text-sm text-zinc-600 dark:text-zinc-400">Nothing in this gym matches that filter.</p>}

      {groups.map((group) => (
        <section key={group.key} aria-labelledby={`${uid}-g-${group.key}`}>
          <h3 id={`${uid}-g-${group.key}`} className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {group.label}
          </h3>
          <ul className="mt-1 divide-y divide-zinc-200 dark:divide-zinc-800">
            {group.items.map((item) => {
              const name = itemName(item);
              const editing = editingId === item.id;
              const needsCheck = !!state.needsReview[item.id];
              const model = getModel(item.modelRef);
              const provenance = itemSpecProvenance(item, model);
              const parts = activeParts(item);
              return (
                <li key={item.id} className="py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{typeName(item.typeId)}</p>
                      {brandLine(item) && <p className="break-words text-sm text-zinc-700 dark:text-zinc-300">{brandLine(item)}</p>}
                      {item.label && <p className="break-words text-sm text-zinc-600 dark:text-zinc-400">{item.label}</p>}
                      <p className={`mt-0.5 ${hintCls}`}>
                        {describeLoadSpec(item.loadSpec)}
                        {provenance === "typical" && " · typical default, edit to match yours"}
                        {provenance === "manufacturer" && model && (
                          <>
                            {" · from the manufacturer’s specs ("}
                            <a className="underline" href={model.sources[0].url} target="_blank" rel="noreferrer">
                              source
                            </a>
                            {")"}
                          </>
                        )}
                      </p>
                      {model?.ratedCapacity && (
                        <p className={hintCls}>
                          Rated capacity {model.ratedCapacity.value.toLocaleString("en-US")} {model.ratedCapacity.unit} (manufacturer)
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-base font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                      <span className="sr-only">Quantity </span>×{item.quantity}
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge tone={SOURCE_TONE[item.source]}>{SOURCE_LABEL[item.source]}</Badge>
                    {needsCheck && (
                      <>
                        <Badge tone="warn">Check this</Badge>
                        <Button type="button" variant="secondary" className="min-h-10" aria-label={`${name} looks right`} onClick={() => confirm(item)}>
                          Looks right
                        </Button>
                      </>
                    )}
                    <TakenControl gymId={gymId} equipmentItemIds={[item.id]} compact />
                  </div>
                  {needsCheck && (
                    <p className={`mt-1 ${hintCls}`}>
                      {item.source === "photo"
                        ? "Recognised from a photo — check the type and how many."
                        : item.source === "catalog"
                          ? "From a catalog listing, not confirmed for your gym — check that it’s there and how many."
                          : "Not confirmed yet — check the details."}
                    </p>
                  )}

                  {editing ? (
                    <div className="mt-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                      {model && (
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900/60">
                          <p className={`min-w-0 ${hintCls}`}>
                            Listed as {modelDisplayName(model)}. Not that one after all?
                          </p>
                          <Button type="button" variant="secondary" className="min-h-10" onClick={() => makeGeneric(item)}>
                            Make it generic
                          </Button>
                        </div>
                      )}
                      <ItemForm
                        mode="edit"
                        typeId={item.typeId}
                        initial={item}
                        defaultUnit={unit}
                        existingCounts={existingCounts}
                        onSubmit={(values) => saveEdit(item, values)}
                        onCancel={() => closeEdit(item.id)}
                      />
                    </div>
                  ) : (
                    <div className="-ml-2 mt-1 flex flex-wrap gap-x-1">
                      <Button id={`${uid}-edit-${item.id}`} type="button" variant="ghost" className="min-h-10" aria-label={`Edit ${name}`} onClick={() => startEdit(item.id)}>
                        Edit
                      </Button>
                      <Button type="button" variant="ghost" className="min-h-10" aria-label={`Gym removed ${name}`} onClick={() => markRemoved(item)}>
                        Gym removed it
                      </Button>
                      <Button
                        id={`${uid}-delete-${item.id}`}
                        type="button"
                        variant="ghost"
                        className="min-h-10 text-red-700 dark:text-red-400"
                        aria-label={`Delete ${name}`}
                        aria-expanded={confirmDeleteId === item.id}
                        onClick={() => (confirmDeleteId === item.id ? cancelDelete(item.id) : askDelete(item.id))}
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                  {!editing && confirmDeleteId === item.id && deleteConfirm(item)}

                  {parts.length > 0 && (
                    <div className="mt-2 rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900/60">
                      <p className={hintCls}>Part of this {typeName(item.typeId).toLowerCase()}: busy or removed whenever it is.</p>
                      <ul className="mt-1 divide-y divide-zinc-200 dark:divide-zinc-800">
                        {parts.map((part) => (
                          <li key={part.id} className="py-1">
                            <div className="flex flex-wrap items-center justify-between gap-x-2">
                              <p className="min-w-0 text-sm text-zinc-800 dark:text-zinc-200">
                                <span className="font-medium">{typeName(part.typeId)}</span>
                                {part.label && part.label.toLowerCase() !== typeName(part.typeId).toLowerCase() && (
                                  <span className={hintCls}> — {part.label}</span>
                                )}
                                {part.loadSpec && <span className={hintCls}> · {describeLoadSpec(part.loadSpec)}</span>}
                              </p>
                              <div className="-mr-2 flex">
                                <Button id={`${uid}-edit-${part.id}`} type="button" variant="ghost" className="min-h-10" aria-label={`Edit ${itemName(part)}`} onClick={() => startEdit(part.id)}>
                                  Edit
                                </Button>
                                <Button type="button" variant="ghost" className="min-h-10" aria-label={`Gym removed ${itemName(part)}`} onClick={() => markRemoved(part)}>
                                  Removed
                                </Button>
                                <Button
                                  id={`${uid}-delete-${part.id}`}
                                  type="button"
                                  variant="ghost"
                                  className="min-h-10 text-red-700 dark:text-red-400"
                                  aria-label={`Delete ${itemName(part)}`}
                                  aria-expanded={confirmDeleteId === part.id}
                                  onClick={() => (confirmDeleteId === part.id ? cancelDelete(part.id) : askDelete(part.id))}
                                >
                                  Delete
                                </Button>
                              </div>
                            </div>
                            {confirmDeleteId === part.id && deleteConfirm(part)}
                            {editingId === part.id && (
                              <div className="mt-2 rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
                                <ItemForm
                                  mode="edit"
                                  typeId={part.typeId}
                                  initial={part}
                                  defaultUnit={unit}
                                  existingCounts={existingCounts}
                                  onSubmit={(values) => saveEdit(part, values)}
                                  onCancel={() => closeEdit(part.id)}
                                />
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {removedSection}
    </div>
  );
}
