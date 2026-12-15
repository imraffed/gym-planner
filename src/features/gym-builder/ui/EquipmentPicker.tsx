"use client";
/**
 * Search box + taxonomy results grouped by category. With an empty query it shows the
 * categories collapsed for browsing. Renders no <form>, so it can sit inside another form.
 */
import { memo, useDeferredValue, useId, useMemo, useState } from "react";
import { EQUIPMENT_TYPE_LIST, type EquipmentCategory, type EquipmentType } from "@/shared/equipment-types";
import type { EquipmentTypeId } from "@/shared/types";
import { modelDisplayName, searchEquipment } from "../model-core";
import { EQUIPMENT_MODELS, type EquipmentModel } from "../models";
import { groupByCategory, normalizeText, type CategoryGroup } from "../search";

/** Most model rows to show under one generic type; the rest are one tap away in the brand step. */
const MAX_MODELS_PER_TYPE = 4;

export interface EquipmentPickerProps {
  onPick: (typeId: EquipmentTypeId) => void;
  /** How many of each type the active gym already has (shown as "×N in your gym"). */
  existingCounts?: Record<EquipmentTypeId, number>;
  autoFocus?: boolean;
  /**
   * When given, the search also matches catalogued brands and models ("titan rack",
   * "life fitness leg curl") and picking one calls this instead of onPick.
   */
  onPickModel?: (model: EquipmentModel) => void;
}

const inputCls =
  "w-full min-w-0 min-h-12 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const rowCls =
  "flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600 dark:hover:bg-zinc-800";

// The full taxonomy grouped once; it never changes at runtime.
const ALL_GROUPS: CategoryGroup[] = groupByCategory(EQUIPMENT_TYPE_LIST);

const ResultRow = memo(function ResultRow(props: {
  type: EquipmentType;
  alias?: string;
  count: number;
  onPick: (typeId: EquipmentTypeId) => void;
  /** Shown above catalogued models: make it plain this is the any-brand entry. */
  generic?: boolean;
}) {
  const { type, alias, count, onPick, generic } = props;
  return (
    <li>
      <button type="button" className={rowCls} onClick={() => onPick(type.id)}>
        <span className="min-w-0">
          <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{type.name}</span>
          {alias && <span className="block text-xs text-zinc-600 dark:text-zinc-400">also called “{alias}”</span>}
          {generic && <span className="block text-xs text-zinc-600 dark:text-zinc-400">Generic — any brand, unknown or home-made</span>}
        </span>
        {count > 0 && (
          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            ×{count} in your gym
          </span>
        )}
      </button>
    </li>
  );
});

export function EquipmentPicker({ onPick, existingCounts, autoFocus, onPickModel }: EquipmentPickerProps) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const [openCats, setOpenCats] = useState<ReadonlySet<EquipmentCategory>>(() => new Set());
  // Typing stays instant; the result list re-renders at lower priority.
  const deferredQuery = useDeferredValue(query);
  const searching = normalizeText(deferredQuery) !== "";

  const results = useMemo(() => {
    if (!searching) return null;
    // Generic types first; catalogued models only ever appear beneath their generic type.
    const groups = searchEquipment(deferredQuery, onPickModel ? EQUIPMENT_MODELS : []);
    return { groups, count: groups.length + groups.reduce((n, g) => n + g.models.length, 0), top: groups[0]?.type.id };
  }, [deferredQuery, searching, onPickModel]);

  const toggleCat = (category: EquipmentCategory) =>
    setOpenCats((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });

  const count = (id: EquipmentTypeId) => existingCounts?.[id] ?? 0;

  const stale = query !== deferredQuery;

  return (
    <div className="space-y-2">
      <div>
        <label htmlFor={`${uid}-q`} className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Find equipment
        </label>
        <input
          id={`${uid}-q`}
          className={inputCls}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          autoFocus={autoFocus}
          placeholder={onPickModel ? "Search — e.g. leg press, titan rack, db" : "Search — e.g. leg press, db, smith"}
          value={query}
          aria-controls={`${uid}-results`}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            // Never submit a surrounding form from the search box; Enter takes the top result.
            e.preventDefault();
            // Enter takes the first row, which is always a generic type.
            if (!stale && results?.top) onPick(results.top);
          }}
        />
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {results ? (results.count === 1 ? "1 match" : `${results.count} matches`) : ""}
      </p>

      <div id={`${uid}-results`} className={stale ? "opacity-70" : undefined}>
        {results ? (
          results.count === 0 ? (
            <p className="px-1 py-3 text-sm text-zinc-600 dark:text-zinc-400">
              Nothing matches “{deferredQuery.trim()}”. Try a shorter or more general word (the type of equipment rather than
              the brand), then describe yours in its label.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.groups.map((group) => {
                const shown = group.models.slice(0, MAX_MODELS_PER_TYPE);
                return (
                  <li key={group.type.id}>
                    <ul>
                      <ResultRow
                        type={group.type}
                        alias={group.matchedAlias}
                        count={count(group.type.id)}
                        onPick={onPick}
                        generic={group.models.length > 0}
                      />
                    </ul>
                    {shown.length > 0 && onPickModel && (
                      <ul className="ml-3 border-l border-zinc-200 pl-2 dark:border-zinc-800" aria-label={`${group.type.name}: brands and models`}>
                        {shown.map((m) => (
                          <li key={m.id}>
                            <button type="button" className={rowCls} onClick={() => onPickModel(m)}>
                              <span className="min-w-0 break-words text-sm text-zinc-900 dark:text-zinc-100">
                                {modelDisplayName(m)}
                              </span>
                            </button>
                          </li>
                        ))}
                        {group.models.length > shown.length && (
                          <li className="px-3 py-1 text-xs text-zinc-600 dark:text-zinc-400">
                            {group.models.length - shown.length} more — pick “{group.type.name}” to see every brand.
                          </li>
                        )}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )
        ) : (
          <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {ALL_GROUPS.map((group) => {
              const open = openCats.has(group.category);
              const owned = existingCounts ? group.types.filter((t) => count(t.id) > 0).length : 0;
              return (
                <li key={group.category}>
                  <button
                    type="button"
                    className={rowCls}
                    aria-expanded={open}
                    aria-controls={`${uid}-c-${group.category}`}
                    onClick={() => toggleCat(group.category)}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{group.label}</span>
                      <span className="block text-xs text-zinc-600 dark:text-zinc-400">
                        {group.types.length} types{owned > 0 ? ` · ${owned} in your gym` : ""}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-zinc-500">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  <ul id={`${uid}-c-${group.category}`} hidden={!open} className="pb-2 pl-2">
                    {open &&
                      group.types.map((type) => (
                        <ResultRow key={type.id} type={type} count={count(type.id)} onPick={onPick} />
                      ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
