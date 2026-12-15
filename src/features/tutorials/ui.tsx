"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { gymBuilder } from "@/features/gym-builder";
import { planner } from "@/features/planner";
import { Badge, Button, Card } from "@/shared/ui";
import { MUSCLE_GROUPS, type EquipmentTypeId, type MediaAsset, type MuscleGroup } from "@/shared/types";
import { tutorials } from "./index";
import { MUSCLE_LABELS, isEmbeddableVideoUrl, matchesQuery } from "./labels";

/** Equipment types usable in the active gym (not removed), or null when no gym is set up. */
function useGymTypeIds(): Set<EquipmentTypeId> | null {
  const [types, setTypes] = useState<Set<EquipmentTypeId> | null>(null);
  useEffect(() => {
    const read = () => {
      const gymId = gymBuilder.getActiveGymId();
      if (!gymId) return setTypes(null);
      const items = gymBuilder.getInventory(gymId).filter((i) => !i.removed);
      setTypes(items.length ? new Set(items.map((i) => i.typeId)) : null);
    };
    read();
    return gymBuilder.subscribe(read);
  }, []);
  return types;
}

export function LibraryBrowser() {
  const [query, setQuery] = useState("");
  const [muscle, setMuscle] = useState<MuscleGroup | "all">("all");
  const [onlyMyGym, setOnlyMyGym] = useState(false);
  const gymTypes = useGymTypeIds();

  const exercises = useMemo(() => [...planner.listExercises()].sort((a, b) => a.name.localeCompare(b.name)), []);
  const usedMuscles = useMemo(
    () => MUSCLE_GROUPS.filter((m) => exercises.some((e) => e.primaryMuscles.includes(m) || e.secondaryMuscles.includes(m))),
    [exercises],
  );

  const gymFilterActive = onlyMyGym && gymTypes !== null;
  const shown = exercises.filter(
    (e) =>
      matchesQuery(e.name, query) &&
      (muscle === "all" || e.primaryMuscles.includes(muscle) || e.secondaryMuscles.includes(muscle)) &&
      (!gymFilterActive || planner.isDoable(e.id, gymTypes)),
  );

  return (
    <div>
      <div className="mb-4 space-y-3">
        <div>
          <label htmlFor="library-search" className="sr-only">
            Search exercises
          </label>
          <input
            id="library-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <label htmlFor="library-muscle" className="sr-only">
              Filter by muscle group
            </label>
            <select
              id="library-muscle"
              value={muscle}
              onChange={(e) => setMuscle(e.target.value as MuscleGroup | "all")}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base dark:border-zinc-700 dark:bg-zinc-900"
            >
              <option value="all">All muscle groups</option>
              {usedMuscles.map((m) => (
                <option key={m} value={m}>
                  {MUSCLE_LABELS[m]}
                </option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-5 accent-emerald-600"
              checked={onlyMyGym}
              disabled={gymTypes === null}
              onChange={(e) => setOnlyMyGym(e.target.checked)}
            />
            Only what my gym has
          </label>
        </div>
        {gymTypes === null && (
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            To filter by your equipment, first{" "}
            <Link href="/gym" className="underline">
              add your gym&apos;s equipment
            </Link>
            .
          </p>
        )}
      </div>

      <p className="mb-2 text-xs text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {shown.length} of {exercises.length} exercises
      </p>

      {shown.length === 0 ? (
        <Card>
          <p className="text-sm">No exercises match these filters.</p>
          <Button
            variant="secondary"
            className="mt-3"
            onClick={() => {
              setQuery("");
              setMuscle("all");
              setOnlyMyGym(false);
            }}
          >
            Clear filters
          </Button>
        </Card>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {shown.map((e) => {
            const t = tutorials.getTutorial(e.id);
            const hasVideo = t?.media.some((m) => m.kind !== "image");
            const hasPhotos = t?.media.some((m) => m.kind === "image");
            return (
              <li key={e.id}>
                <Link
                  href={`/library/${e.id}`}
                  className="block rounded-xl border border-zinc-200 bg-white p-4 hover:border-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <span className="font-medium">{e.name}</span>
                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                    {e.primaryMuscles.map((m) => (
                      <Badge key={m} tone="good">
                        {MUSCLE_LABELS[m]}
                      </Badge>
                    ))}
                    {hasVideo && <Badge tone="info">Video</Badge>}
                    {hasPhotos && <Badge tone="info">Photos</Badge>}
                    {!t && <Badge>Tutorial coming</Badge>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/**
 * Third-party demonstration video. Nothing is loaded from the video host until the user
 * asks for it; non-embeddable sources are shown as a link only.
 */
export function ExternalVideo({ asset }: { asset: MediaAsset }) {
  const [open, setOpen] = useState(false);
  const embeddable = isEmbeddableVideoUrl(asset.src);
  const watchUrl = embeddable ? asset.src.replace("www.youtube-nocookie.com/embed/", "www.youtube.com/watch?v=") : asset.src;
  return (
    <figure className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      {embeddable && open ? (
        <iframe
          className="aspect-video w-full"
          src={`${asset.src}?rel=0`}
          title={asset.alt}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-zinc-100 p-4 text-center dark:bg-zinc-800">
          <p className="text-sm font-medium">{asset.alt}</p>
          {embeddable ? (
            <Button onClick={() => setOpen(true)}>Play video (loads from YouTube)</Button>
          ) : (
            <a className="text-sm underline" href={asset.src} target="_blank" rel="noreferrer">
              Watch on the publisher&apos;s site
            </a>
          )}
        </div>
      )}
      <figcaption className="px-3 py-2 text-xs text-zinc-600 dark:text-zinc-400">
        {asset.credit}{" "}
        <a className="underline" href={watchUrl} target="_blank" rel="noreferrer">
          Open original
        </a>
      </figcaption>
    </figure>
  );
}
