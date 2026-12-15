"use client";
/**
 * Start a gym from a published chain description (the gym catalog), then correct it.
 * Browse/search entries -> detail view with evidence, caveats and sources -> clone.
 * Catalog sources are web pages, not journal citations, so this does not use <Sources>.
 */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { EQUIPMENT_TYPES } from "@/shared/equipment-types";
import type { Gym, WeightUnit } from "@/shared/types";
import { Badge, Button, Card } from "@/shared/ui";
import { CATALOG_EXCLUDED, searchCatalog } from "../catalog";
import { gymBuilderActions } from "../index";
import type { CatalogConfidence, CatalogEntry, CatalogSource } from "../types";

export interface CatalogPickerProps {
  onCloned: (gym: Gym) => void;
  onCancel: () => void;
}

const inputCls =
  "w-full min-w-0 min-h-12 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";
const labelCls = "block text-sm font-medium text-zinc-900 dark:text-zinc-100";
const mutedCls = "text-sm text-zinc-600 dark:text-zinc-400";
const linkCls =
  "underline decoration-zinc-400 underline-offset-2 break-words focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

const CONFIDENCE: Record<CatalogConfidence, { label: string; tone: "good" | "info" | "warn"; meaning: string }> = {
  high: { label: "High confidence", tone: "good", meaning: "The chain lists this and says it applies to its clubs." },
  medium: { label: "Medium confidence", tone: "info", meaning: "The chain lists this but it varies by club." },
  low: { label: "Low confidence", tone: "warn", meaning: "Official but vague. Treat as a question to check." },
};

function ConfidenceBadge({ level, short }: { level: CatalogConfidence; short?: boolean }) {
  const c = CONFIDENCE[level];
  return (
    <span title={c.meaning}>
      <Badge tone={c.tone}>{short ? c.label.replace(" confidence", "") : c.label}</Badge>
    </span>
  );
}

const typeCount = (n: number) => `${n} equipment ${n === 1 ? "type" : "types"}`;

/** Regions that publish weights in kilograms, as far as the catalog's own sources show. */
function defaultUnit(entry: CatalogEntry): WeightUnit {
  return /united states/i.test(entry.region) ? "lb" : "kg";
}

function SourceRefs({ idx }: { idx: number[] }) {
  return (
    <span className="whitespace-nowrap text-xs text-zinc-500 dark:text-zinc-400">
      {" "}
      [source {idx.map((i) => i + 1).join(", ")}]
    </span>
  );
}

function SourceList({ sources }: { sources: CatalogSource[] }) {
  return (
    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">
      {sources.map((source) => (
        <li key={source.url} className="min-w-0">
          <a className={linkCls} href={source.url} target="_blank" rel="noreferrer">
            {source.title}
          </a>
          <span className={`block ${mutedCls}`}>
            {source.publisher}. Retrieved {source.retrievedOn}.
          </span>
        </li>
      ))}
    </ol>
  );
}

function ExcludedNote() {
  if (CATALOG_EXCLUDED.length === 0) return null;
  return (
    <details className="mt-4 rounded-xl border border-zinc-200 px-4 py-2 text-sm dark:border-zinc-800">
      <summary className="flex min-h-10 cursor-pointer select-none items-center font-medium text-zinc-900 dark:text-zinc-100">
        Chains not included, and why ({CATALOG_EXCLUDED.length})
      </summary>
      <p className={`mt-1 ${mutedCls}`}>
        A chain is only listed when its own published pages name its equipment. These were checked and left out
        rather than guessed. You can still add your gym by hand or from photos.
      </p>
      <ul className="mt-2 space-y-2 pb-2">
        {CATALOG_EXCLUDED.map((excluded) => (
          <li key={excluded.name}>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{excluded.name}</span>
            <span className={`block ${mutedCls}`}>{excluded.reason}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

function EntryList(props: { onSelect: (entry: CatalogEntry) => void; onCancel: () => void }) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchCatalog(query), [query]);

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Start from a gym chain</h2>
          <p className={`mt-1 ${mutedCls}`}>
            Pick your chain to get a first list built from what it publishes, then correct it for your club.
          </p>
        </div>
        <Button variant="ghost" className="min-h-11 shrink-0" onClick={props.onCancel}>
          Cancel
        </Button>
      </div>

      <label htmlFor={`${uid}-search`} className={`mt-4 ${labelCls}`}>
        Search chains
      </label>
      <input
        id={`${uid}-search`}
        type="search"
        inputMode="search"
        autoComplete="off"
        className={`mt-1 ${inputCls}`}
        placeholder="Name or country"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p className={`mt-2 ${mutedCls}`} role="status" aria-live="polite">
        {results.length === 0
          ? "No chain in the catalog matches that."
          : `${results.length} ${results.length === 1 ? "chain" : "chains"}`}
      </p>

      <ul className="mt-2 space-y-2">
        {results.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              className="flex min-h-14 w-full flex-col items-start gap-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
              onClick={() => props.onSelect(entry)}
            >
              <span className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 break-words text-base font-medium text-zinc-900 dark:text-zinc-100">
                  {entry.name}
                </span>
                <ConfidenceBadge level={entry.confidence} />
              </span>
              <span className={mutedCls}>
                {entry.region} · {typeCount(entry.equipment.length)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <p className={`mt-2 ${mutedCls}`}>
          If your chain is not here, add your equipment by hand or from photos instead.
        </p>
      )}

      <ExcludedNote />
    </div>
  );
}

function EntryDetail(props: { entry: CatalogEntry; onBack: () => void; onCloned: (gym: Gym) => void }) {
  const { entry } = props;
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [name, setName] = useState(entry.name);
  const [location, setLocation] = useState("");
  const [unit, setUnit] = useState<WeightUnit>(() => defaultUnit(entry));
  const [error, setError] = useState<string | null>(null);

  // Move focus to the new view so keyboard and screen-reader users land on it.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const trimmedName = name.trim();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedName) {
      setError("Give your gym a name.");
      return;
    }
    try {
      const gym = gymBuilderActions.cloneCatalogEntry(entry, {
        name: trimmedName,
        location: location.trim() || undefined,
        unit,
      });
      props.onCloned(gym);
    } catch (cause) {
      setError(cause instanceof Error && cause.message ? cause.message : "Could not create the gym. Try again.");
    }
  }

  return (
    <div>
      <Button variant="ghost" className="-ml-2 min-h-11" onClick={props.onBack}>
        ← All chains
      </Button>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-1 break-words text-lg font-semibold text-zinc-900 outline-none dark:text-zinc-100"
      >
        {entry.name}
      </h2>
      <p className={`mt-1 ${mutedCls}`}>
        {entry.region} · {typeCount(entry.equipment.length)}
      </p>
      <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">{entry.summary}</p>

      <div
        role="note"
        className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-sm font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200"
      >
        This is a starting point from published information, not your club&apos;s actual inventory. Equipment varies
        by location — check each item after adding.
      </div>

      <div className="mt-3 flex flex-wrap items-start gap-2">
        <ConfidenceBadge level={entry.confidence} />
        <p className={`min-w-0 basis-full ${mutedCls}`}>{entry.confidenceReason}</p>
      </div>

      <section aria-labelledby={`${uid}-equipment`} className="mt-5">
        <h3 id={`${uid}-equipment`} className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          What will be added ({entry.equipment.length})
        </h3>
        <ul className="mt-2 divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {entry.equipment.map((item) => (
            <li key={item.typeId} className="px-3 py-2.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <span className="min-w-0 break-words text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {EQUIPMENT_TYPES[item.typeId]?.name ?? item.typeId}
                </span>
                <ConfidenceBadge level={item.confidence} short />
              </div>
              <p className={`mt-0.5 ${mutedCls}`}>
                {item.count !== undefined ? `Quantity published: ${item.count}` : "Quantity not published"}
                {item.brand ? ` · ${item.brand}` : ""}
              </p>
              <p className="mt-1 break-words text-sm text-zinc-700 dark:text-zinc-300">
                <span className="sr-only">What the source says: </span>
                {item.evidence}
                <SourceRefs idx={item.sourceIdx} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      {entry.unmapped.length > 0 && (
        <section aria-labelledby={`${uid}-unmapped`} className="mt-5">
          <h3 id={`${uid}-unmapped`} className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Listed by the source but not something this app plans around yet
          </h3>
          <p className={`mt-1 ${mutedCls}`}>
            These will not be added. Where the source was too general to tell which equipment it means, add the
            exact item yourself afterwards.
          </p>
          <ul className="mt-2 space-y-2">
            {entry.unmapped.map((item) => (
              <li key={item.name} className="text-sm">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.name}</span>
                <span className="block break-words text-zinc-700 dark:text-zinc-300">
                  {item.evidence}
                  <SourceRefs idx={item.sourceIdx} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby={`${uid}-caveats`} className="mt-5">
        <h3 id={`${uid}-caveats`} className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Before you rely on this
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          {entry.caveats.map((caveat) => (
            <li key={caveat}>{caveat}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`${uid}-sources`} className="mt-5">
        <h3 id={`${uid}-sources`} className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Where this comes from
        </h3>
        <SourceList sources={entry.sources} />
      </section>

      <form onSubmit={submit} noValidate className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Your gym</h3>

        <label htmlFor={`${uid}-name`} className={`mt-3 ${labelCls}`}>
          Gym name
        </label>
        <input
          id={`${uid}-name`}
          type="text"
          required
          autoComplete="off"
          className={`mt-1 ${inputCls}`}
          value={name}
          aria-invalid={error !== null && !trimmedName}
          aria-describedby={error ? `${uid}-error` : undefined}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
          }}
        />

        <label htmlFor={`${uid}-location`} className={`mt-3 ${labelCls}`}>
          Location <span className="font-normal text-zinc-600 dark:text-zinc-400">(optional)</span>
        </label>
        <input
          id={`${uid}-location`}
          type="text"
          autoComplete="off"
          className={`mt-1 ${inputCls}`}
          placeholder="Branch, street or town"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />

        <fieldset className="mt-3">
          <legend className={labelCls}>Weights are marked in</legend>
          <div className="mt-1 grid grid-cols-2 gap-2">
            {(
              [
                ["lb", "Pounds (lb)"],
                ["kg", "Kilograms (kg)"],
              ] as const
            ).map(([value, text]) => (
              <label
                key={value}
                className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 text-sm text-zinc-900 has-[:checked]:border-emerald-600 has-[:checked]:bg-emerald-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-emerald-600 dark:border-zinc-700 dark:text-zinc-100 dark:has-[:checked]:border-emerald-500 dark:has-[:checked]:bg-emerald-950"
              >
                <input
                  type="radio"
                  name={`${uid}-unit`}
                  value={value}
                  checked={unit === value}
                  onChange={() => setUnit(value)}
                  className="h-4 w-4 accent-emerald-600"
                />
                {text}
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p id={`${uid}-error`} role="alert" className="mt-3 text-sm font-medium text-red-700 dark:text-red-400">
            {error}
          </p>
        )}

        <p className={`mt-4 ${mutedCls}`}>
          Adds {typeCount(entry.equipment.length)}, each marked to check. Nothing is treated as confirmed until you
          confirm it.
        </p>
        <Button type="submit" className="mt-2 min-h-12 w-full text-base">
          Start my gym from this
        </Button>
        <Button type="button" variant="ghost" className="mt-2 min-h-11 w-full" onClick={props.onBack}>
          Choose a different chain
        </Button>
      </form>
    </div>
  );
}

export function CatalogPicker({ onCloned, onCancel }: CatalogPickerProps) {
  const [selected, setSelected] = useState<CatalogEntry | null>(null);
  return (
    <Card className="min-w-0">
      {selected ? (
        <EntryDetail key={selected.id} entry={selected} onBack={() => setSelected(null)} onCloned={onCloned} />
      ) : (
        <EntryList onSelect={setSelected} onCancel={onCancel} />
      )}
    </Card>
  );
}
