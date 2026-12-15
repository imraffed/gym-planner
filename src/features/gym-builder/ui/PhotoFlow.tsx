"use client";
/**
 * Add equipment from photos: pick photos -> Claude proposes -> the user reviews every row ->
 * only accepted rows are added. Nothing is written to the gym before "Add N items to my gym".
 *
 * Photos are downscaled in the browser as soon as they are picked, so each thumbnail shows
 * exactly the image that will be sent, and unreadable files (e.g. HEIC) are reported at once.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { EQUIPMENT_TYPES, EQUIPMENT_TYPE_LIST, isEquipmentTypeId } from "@/shared/equipment-types";
import type { EquipmentTypeId, GymId, WeightUnit } from "@/shared/types";
import { Badge, Button, Card } from "@/shared/ui";
import { HAS_SERVER_API, withBase } from "@/shared/paths";
import { useGymState } from "../hooks";
import { ImageDownscaleError, downscaleImage, type DownscaledImage } from "../image-downscale";
import { GymBuilderError, gymBuilderActions } from "../index";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  MAX_COUNT,
  MAX_PHOTOS,
  detectionsToNewItems,
  photoLabel,
  type RecognizeRequest,
  STATIC_SITE_MESSAGE,
  unavailableMessage,
} from "../recognition";
import type { Detection, RecognizeResponse } from "../types";

export interface PhotoFlowProps {
  gymId: GymId;
  onDone: (addedCount: number) => void;
  onUseManual: () => void;
  onCancel: () => void;
}

interface Photo {
  id: string;
  name: string;
  image: DownscaledImage;
}

type Decision = "undecided" | "accepted" | "rejected";
interface Row {
  detection: Detection;
  /** "" = no type chosen yet. */
  typeId: EquipmentTypeId | "";
  quantity: number;
  decision: Decision;
}

type Step =
  | { name: "pick" }
  | { name: "loading" }
  | { name: "review"; notes: string[] }
  | { name: "unavailable"; message: string }
  | { name: "error"; message: string };

const TYPE_GROUPS = [...CATEGORY_ORDER, ...new Set(EQUIPMENT_TYPE_LIST.map((t) => t.category))]
  .filter((c, i, all) => all.indexOf(c) === i)
  .map((category) => ({
    category,
    label: CATEGORY_LABELS[category] ?? category,
    types: EQUIPMENT_TYPE_LIST.filter((t) => t.category === category),
  }))
  .filter((g) => g.types.length > 0);

const fieldCls =
  "min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const mutedCls = "text-sm text-zinc-600 dark:text-zinc-400";

const isValidType = (id: string): id is EquipmentTypeId =>
  id !== "" && Object.prototype.hasOwnProperty.call(EQUIPMENT_TYPES, id) && isEquipmentTypeId(id);

function initialRows(detections: Detection[]): Row[] {
  return detections.map((detection) => ({
    detection,
    typeId: detection.typeId ?? "",
    quantity: detection.countEstimate,
    // Only confident, mapped detections start ticked. Flagged rows wait for the user.
    decision: detection.typeId !== null && detection.flags.length === 0 ? "accepted" : "undecided",
  }));
}

/** Shape check for the route's 200 body: never trust it blindly on the client either. */
function readResponse(body: unknown): RecognizeResponse | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Partial<RecognizeResponse>;
  if (!Array.isArray(b.detections)) return null;
  const detections = b.detections.filter(
    (d): d is Detection =>
      typeof d === "object" &&
      d !== null &&
      typeof d.id === "string" &&
      typeof d.rawName === "string" &&
      typeof d.confidence === "number" &&
      typeof d.countEstimate === "number" &&
      Array.isArray(d.flags) &&
      (d.typeId === null || (typeof d.typeId === "string" && isValidType(d.typeId))),
  );
  return {
    detections,
    notes: Array.isArray(b.notes) ? b.notes.filter((n): n is string => typeof n === "string") : [],
    model: typeof b.model === "string" ? b.model : "",
  };
}

export function PhotoFlow({ gymId, onDone, onUseManual, onCancel }: PhotoFlowProps) {
  const uid = useId();
  const state = useGymState();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [preparing, setPreparing] = useState(0);
  const [pickErrors, setPickErrors] = useState<string[]>([]);
  // On the static site there are no server routes: say so straight away and never call /api.
  const [step, setStep] = useState<Step>(HAS_SERVER_API ? { name: "pick" } : { name: "unavailable", message: STATIC_SITE_MESSAGE });
  const [rows, setRows] = useState<Row[]>([]);
  const [saveError, setSaveError] = useState("");

  const photosRef = useRef<Photo[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  // Revoke every preview URL and cancel an in-flight request when the flow goes away.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      for (const p of photosRef.current) URL.revokeObjectURL(p.image.previewUrl);
    };
  }, []);

  // Move focus to the new step's heading so keyboard and screen-reader users follow along.
  const stepName = step.name;
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [stepName]);

  const { existingCounts, unit } = useMemo(() => {
    const counts: Record<EquipmentTypeId, number> = {};
    const units: Record<WeightUnit, number> = { lb: 0, kg: 0 };
    for (const item of state.items) {
      if (item.gymId !== gymId || item.removed) continue;
      counts[item.typeId] = (counts[item.typeId] ?? 0) + item.quantity;
      if (item.loadSpec) units[item.loadSpec.unit] += 1;
    }
    // Same rule as manual entry: new items use the unit this gym's items already mostly use.
    return { existingCounts: counts, unit: (units.kg > units.lb ? "kg" : "lb") as WeightUnit };
  }, [state.items, gymId]);

  // ---------- step (a): pick photos ----------
  const addFiles = async (fileList: FileList | null) => {
    const files = fileList ? Array.from(fileList) : [];
    if (files.length === 0) return;
    const room = MAX_PHOTOS - photosRef.current.length - preparing;
    const errors: string[] = [];
    if (files.length > room)
      errors.push(`Only ${MAX_PHOTOS} photos can be checked at a time, so ${files.length - Math.max(room, 0)} were left out.`);
    const accepted = files.slice(0, Math.max(room, 0));
    setPickErrors(errors);
    if (accepted.length === 0) return;

    setPreparing((n) => n + accepted.length);
    // One at a time: decoding several 12-megapixel photos at once can exhaust a phone's memory.
    for (const file of accepted) {
      try {
        const image = await downscaleImage(file);
        if (!mountedRef.current) {
          URL.revokeObjectURL(image.previewUrl);
          return;
        }
        const photo: Photo = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: file.name, image };
        photosRef.current = [...photosRef.current, photo];
        setPhotos(photosRef.current);
      } catch (err) {
        if (!mountedRef.current) return;
        const message = err instanceof ImageDownscaleError ? err.message : `“${file.name}” could not be prepared for upload.`;
        setPickErrors((prev) => [...prev, message]);
      } finally {
        if (mountedRef.current) setPreparing((n) => n - 1);
      }
    }
  };

  const removePhoto = (id: string) => {
    const photo = photosRef.current.find((p) => p.id === id);
    if (photo) URL.revokeObjectURL(photo.image.previewUrl);
    photosRef.current = photosRef.current.filter((p) => p.id !== id);
    setPhotos(photosRef.current);
    setPickErrors([]);
  };

  // ---------- step (b): ask the server ----------
  const findEquipment = async () => {
    const sent = photosRef.current;
    if (!HAS_SERVER_API) return setStep({ name: "unavailable", message: STATIC_SITE_MESSAGE });
    if (sent.length === 0 || step.name === "loading") return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setSaveError("");
    setStep({ name: "loading" });
    try {
      const payload: RecognizeRequest = { images: sent.map((p) => ({ mediaType: p.image.mediaType, data: p.image.data })) };
      const res = await fetch(withBase("/api/gym/recognize"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const body: unknown = await res.json().catch(() => null);
      if (controller.signal.aborted || !mountedRef.current) return;

      // Any failure (no key, no route, rate limit, server error) is the same state for the
      // user: recognition is unavailable right now, add by hand. Never a crash.
      if (!res.ok) return setStep({ name: "unavailable", message: unavailableMessage(res.status, body) });
      const result = readResponse(body);
      if (!result) return setStep({ name: "error", message: "The server's answer could not be read. Please try again." });
      setRows(initialRows(result.detections));
      setStep({ name: "review", notes: result.notes });
    } catch {
      if (controller.signal.aborted || !mountedRef.current) return;
      setStep({ name: "error", message: "Could not reach the server. Check your connection and try again." });
    }
  };

  const cancelLoading = () => {
    abortRef.current?.abort();
    setStep({ name: "pick" });
  };

  // ---------- step (c): review ----------
  const patchRow = (id: string, patch: (row: Row) => Row) => {
    setSaveError("");
    setRows((prev) => prev.map((r) => (r.detection.id === id ? patch(r) : r)));
  };

  const acceptedRows = rows.filter((r) => r.decision === "accepted" && isValidType(r.typeId));
  const undecided = rows.filter((r) => r.decision === "undecided").length;
  const acceptedTypeCounts = acceptedRows.reduce<Record<string, number>>((acc, r) => {
    acc[r.typeId] = (acc[r.typeId] ?? 0) + 1;
    return acc;
  }, {});

  const save = () => {
    const inputs = detectionsToNewItems(
      rows.map((r) => ({
        typeId: r.typeId === "" ? null : r.typeId,
        detectedTypeId: r.detection.typeId,
        quantity: r.quantity,
        confidence: r.detection.confidence,
        accepted: r.decision === "accepted",
      })),
      unit,
    );
    if (inputs.length === 0) return;
    try {
      const added = gymBuilderActions.addItems(gymId, inputs);
      onDone(added.length);
    } catch (err) {
      setSaveError(err instanceof GymBuilderError ? err.message : "Those items could not be added. Please try again.");
    }
  };

  const fallbackButtons = (
    <div className="mt-4 flex flex-wrap gap-2">
      <Button type="button" className="min-h-11 flex-1 basis-40" onClick={onUseManual}>
        Add equipment by hand
      </Button>
      <Button type="button" variant="secondary" className="min-h-11" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  );

  // ---------- render ----------
  if (step.name === "unavailable") {
    return (
      <Card>
        <h2 ref={headingRef} tabIndex={-1} className="text-base font-semibold outline-none">
          Photo recognition is not available
        </h2>
        <p role="alert" className={`mt-1 ${mutedCls}`}>
          {step.message}
        </p>
        <p className={`mt-1 ${mutedCls}`}>Nothing was added to your gym.</p>
        {fallbackButtons}
        {HAS_SERVER_API && (
          <Button type="button" variant="ghost" className="mt-2 min-h-11" onClick={() => setStep({ name: "pick" })}>
            Back to my photos to try again
          </Button>
        )}
      </Card>
    );
  }

  if (step.name === "error") {
    return (
      <Card>
        <h2 ref={headingRef} tabIndex={-1} className="text-base font-semibold outline-none">
          That didn&apos;t work
        </h2>
        <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
          {step.message}
        </p>
        <p className={`mt-1 ${mutedCls}`}>Nothing was added to your gym.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" className="min-h-11 flex-1 basis-32" onClick={findEquipment} disabled={photos.length === 0}>
            Try again
          </Button>
          <Button type="button" variant="secondary" className="min-h-11" onClick={() => setStep({ name: "pick" })}>
            Change photos
          </Button>
          <Button type="button" variant="secondary" className="min-h-11" onClick={onUseManual}>
            Add by hand instead
          </Button>
          <Button type="button" variant="ghost" className="min-h-11" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </Card>
    );
  }

  if (step.name === "loading") {
    return (
      <Card aria-busy="true">
        <h2 ref={headingRef} tabIndex={-1} className="text-base font-semibold outline-none">
          Looking at your photos…
        </h2>
        <p role="status" className={`mt-1 ${mutedCls}`}>
          Checking {photos.length} photo{photos.length === 1 ? "" : "s"} for equipment. This can take up to a minute. You will
          review everything before it is added.
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" aria-hidden="true">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-emerald-600" />
        </div>
        <Button type="button" variant="secondary" className="mt-4 min-h-11" onClick={cancelLoading}>
          Stop
        </Button>
      </Card>
    );
  }

  if (step.name === "review") {
    const nothingFound = rows.length === 0;
    return (
      <div className="space-y-3">
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-base font-semibold outline-none">
            {nothingFound ? "No equipment found" : "Check what was found"}
          </h2>
          {nothingFound ? (
            <p className={`mt-1 ${mutedCls}`}>
              Claude did not recognise any equipment in {photos.length === 1 ? "that photo" : "those photos"}. Nothing was added.
              Try clearer, closer photos, or add your equipment by hand.
            </p>
          ) : (
            <p className={`mt-1 ${mutedCls}`}>
              These are suggestions from a vision model and can be wrong. Fix the type and quantity, then accept or reject each
              one. Only accepted items are added, and only when you press the button at the bottom.
            </p>
          )}
        </div>

        {step.notes.length > 0 && (
          <Card className="border-sky-200 dark:border-sky-900">
            <h3 className="text-sm font-semibold">What Claude could not judge</h3>
            <ul className={`mt-1 list-disc space-y-1 pl-5 ${mutedCls}`}>
              {step.notes.map((note) => (
                <li key={note} className="break-words">
                  {note}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {nothingFound ? (
          <div className="flex flex-wrap gap-2">
            <Button type="button" className="min-h-11 flex-1 basis-40" onClick={onUseManual}>
              Add equipment by hand
            </Button>
            <Button type="button" variant="secondary" className="min-h-11" onClick={() => setStep({ name: "pick" })}>
              Try other photos
            </Button>
            <Button type="button" variant="ghost" className="min-h-11" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        ) : (
          <>
            <ul className="space-y-3">
              {rows.map((row) => (
                <ReviewRow
                  key={row.detection.id}
                  uid={`${uid}-${row.detection.id}`}
                  row={row}
                  photo={row.detection.photoIndex !== undefined ? photos[row.detection.photoIndex] : undefined}
                  alreadyInGym={isValidType(row.typeId) ? (existingCounts[row.typeId] ?? 0) : 0}
                  acceptedElsewhere={
                    row.decision === "accepted" && isValidType(row.typeId) && (acceptedTypeCounts[row.typeId] ?? 0) > 1
                  }
                  onType={(typeId) =>
                    patchRow(row.detection.id, (r) => ({
                      ...r,
                      typeId,
                      // Without a type a row cannot stay accepted.
                      decision: typeId === "" && r.decision === "accepted" ? "undecided" : r.decision,
                    }))
                  }
                  onQuantity={(quantity) => patchRow(row.detection.id, (r) => ({ ...r, quantity }))}
                  onDecision={(decision) =>
                    patchRow(row.detection.id, (r) => ({
                      ...r,
                      decision: decision === "accepted" && !isValidType(r.typeId) ? r.decision : r.decision === decision ? "undecided" : decision,
                    }))
                  }
                />
              ))}
            </ul>

            <div className="sticky bottom-0 -mx-1 space-y-2 border-t border-zinc-200 bg-white/95 px-1 py-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
              <p role="status" aria-live="polite" className={mutedCls}>
                {acceptedRows.length} accepted
                {undecided > 0 ? `, ${undecided} still to decide (not added unless you accept ${undecided === 1 ? "it" : "them"})` : ""}.
              </p>
              <p role="alert" className="text-sm text-red-700 empty:hidden dark:text-red-400">
                {saveError}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" className="min-h-11 flex-1 basis-48" disabled={acceptedRows.length === 0} onClick={save}>
                  Add {acceptedRows.length} item{acceptedRows.length === 1 ? "" : "s"} to my gym
                </Button>
                <Button type="button" variant="secondary" className="min-h-11" onClick={onUseManual}>
                  Add by hand instead
                </Button>
                <Button type="button" variant="ghost" className="min-h-11" onClick={onCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  // step "pick"
  const full = photos.length + preparing >= MAX_PHOTOS;
  return (
    <div className="space-y-3">
      <Card>
        <h2 ref={headingRef} tabIndex={-1} className="text-base font-semibold outline-none">
          Choose photos of your gym
        </h2>
        <p className={`mt-1 ${mutedCls}`}>
          Up to {MAX_PHOTOS} photos. Take wide shots of the gym floor or closer photos of single machines. You check every
          result before anything is added.
        </p>
        <p className={`mt-1 ${mutedCls}`}>
          Photos are resized on your device, sent to Claude (Anthropic&apos;s AI) for recognition, and are not stored by this app.
          Avoid photos with people in them where you can.
        </p>

        <div className="mt-3">
          <label
            htmlFor={`${uid}-files`}
            className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-zinc-300 px-3.5 py-2 text-sm font-medium transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-600 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 ${
              full ? "pointer-events-none opacity-50" : ""
            }`}
          >
            {photos.length === 0 ? "Take or choose photos" : "Add more photos"}
            <input
              id={`${uid}-files`}
              type="file"
              accept="image/*"
              multiple
              disabled={full}
              className="sr-only"
              onChange={(e) => {
                void addFiles(e.target.files);
                e.target.value = ""; // allow picking the same file again after removing it
              }}
            />
          </label>
        </div>

        <p role="status" aria-live="polite" className={`mt-2 ${mutedCls}`}>
          {preparing > 0
            ? `Preparing ${preparing} photo${preparing === 1 ? "" : "s"}…`
            : `${photos.length} of ${MAX_PHOTOS} photos chosen.`}
        </p>

        {pickErrors.length > 0 && (
          <ul role="alert" className="mt-2 space-y-1 text-sm text-red-700 dark:text-red-400">
            {pickErrors.map((message, i) => (
              <li key={`${i}-${message}`} className="break-words">
                {message}
              </li>
            ))}
          </ul>
        )}

        {photos.length > 0 && (
          <ul className="mt-3 grid grid-cols-3 gap-2" aria-label="Chosen photos">
            {photos.map((photo, i) => (
              <li key={photo.id} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob: preview */}
                <img
                  src={photo.image.previewUrl}
                  alt={`${photoLabel(i)}: ${photo.name}`}
                  className="aspect-square w-full rounded-lg border border-zinc-200 object-cover dark:border-zinc-800"
                />
                <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 text-xs font-medium text-white">{i + 1}</span>
                <button
                  type="button"
                  aria-label={`Remove ${photoLabel(i).toLowerCase()}`}
                  onClick={() => removePhoto(photo.id)}
                  className="absolute right-0 top-0 flex h-11 w-11 items-start justify-end p-1 focus-visible:outline-2 focus-visible:outline-emerald-600"
                >
                  <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-base leading-none text-white">
                    ×
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button type="button" className="min-h-11 flex-1 basis-40" disabled={photos.length === 0 || preparing > 0} onClick={findEquipment}>
          Find equipment
        </Button>
        <Button type="button" variant="secondary" className="min-h-11" onClick={onUseManual}>
          Add by hand instead
        </Button>
        <Button type="button" variant="ghost" className="min-h-11" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

interface ReviewRowProps {
  uid: string;
  row: Row;
  photo: Photo | undefined;
  alreadyInGym: number;
  acceptedElsewhere: boolean;
  onType: (typeId: EquipmentTypeId | "") => void;
  onQuantity: (quantity: number) => void;
  onDecision: (decision: Decision) => void;
}

function ReviewRow({ uid, row, photo, alreadyInGym, acceptedElsewhere, onType, onQuantity, onDecision }: ReviewRowProps) {
  const { detection, typeId, quantity, decision } = row;
  const unmapped = detection.flags.includes("unmapped");
  const lowConfidence = detection.flags.includes("low_confidence");
  const hasType = isValidType(typeId);
  const percent = Math.round(detection.confidence * 100);
  const corrected = hasType && detection.typeId !== null && typeId !== detection.typeId;
  // While the field is being edited it holds free text (so it can be emptied and retyped);
  // the row's quantity only changes when the text is a whole number in range.
  const [draft, setDraft] = useState<string | null>(null);
  const setQuantity = (n: number) => {
    setDraft(null);
    onQuantity(Math.min(MAX_COUNT, Math.max(1, Math.round(Number.isFinite(n) ? n : 1))));
  };
  const typeQuantity = (text: string) => {
    setDraft(text);
    const n = Number(text);
    if (text.trim() !== "" && Number.isInteger(n) && n >= 1 && n <= MAX_COUNT) onQuantity(n);
  };

  const border =
    decision === "accepted"
      ? "border-emerald-400 dark:border-emerald-700"
      : decision === "rejected"
        ? "opacity-60"
        : unmapped || lowConfidence
          ? "border-amber-300 dark:border-amber-800"
          : "";

  return (
    <li>
      <Card className={`p-3 ${border}`} role="group" aria-labelledby={`${uid}-name`}>
        <div className="flex gap-3">
          {photo ? (
            /* eslint-disable-next-line @next/next/no-img-element -- local blob: preview */
            <img
              src={photo.image.previewUrl}
              alt={`${photoLabel(detection.photoIndex ?? 0)} (where this was seen)`}
              className="h-16 w-16 shrink-0 rounded-lg border border-zinc-200 object-cover dark:border-zinc-800"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-dashed border-zinc-300 p-1 text-center text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
              Photo not given
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p id={`${uid}-name`} className="break-words text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {detection.rawName}
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Claude&apos;s description{photo && detection.photoIndex !== undefined ? ` · ${photoLabel(detection.photoIndex)}` : ""}
            </p>
            <div className="mt-1 flex flex-wrap gap-1">
              <Badge tone={lowConfidence ? "warn" : "good"}>
                {lowConfidence ? "Low confidence" : "Confidence"} {percent}%
              </Badge>
              {unmapped && <Badge tone="warn">No matching type</Badge>}
              {corrected && <Badge tone="info">Type changed by you</Badge>}
              {alreadyInGym > 0 && <Badge tone="info">Already in your gym ({alreadyInGym})</Badge>}
            </div>
          </div>
        </div>

        {detection.why && (
          <p className="mt-2 break-words text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-medium text-zinc-800 dark:text-zinc-200">Why: </span>
            {detection.why}
          </p>
        )}
        {unmapped && !hasType && (
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-300">
            Claude could not match this to a type in our list. Pick the type yourself to add it, or reject it.
          </p>
        )}
        {acceptedElsewhere && (
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-300">
            You accepted this type in more than one row. If it is the same equipment seen twice, reject one of them.
          </p>
        )}

        <div className="mt-3 grid gap-3">
          <div>
            <label htmlFor={`${uid}-type`} className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Equipment type
            </label>
            <select
              id={`${uid}-type`}
              className={fieldCls}
              value={typeId}
              onChange={(e) => onType(isValidType(e.target.value) ? e.target.value : "")}
            >
              <option value="">Choose a type…</option>
              {TYPE_GROUPS.map((group) => (
                <optgroup key={group.category} label={group.label}>
                  {group.types.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <label htmlFor={`${uid}-qty`} className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                How many
              </label>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="secondary"
                  className="min-h-11 min-w-11 text-lg"
                  aria-label={`One fewer ${detection.rawName}`}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  −
                </Button>
                <input
                  id={`${uid}-qty`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={MAX_COUNT}
                  step={1}
                  className={`${fieldCls} w-16 px-1 text-center`}
                  value={draft ?? quantity}
                  onChange={(e) => typeQuantity(e.target.value)}
                  onFocus={(e) => e.target.select()}
                  onBlur={() => setDraft(null)}
                />
                <Button
                  type="button"
                  variant="secondary"
                  className="min-h-11 min-w-11 text-lg"
                  aria-label={`One more ${detection.rawName}`}
                  disabled={quantity >= MAX_COUNT}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant={decision === "accepted" ? "primary" : "secondary"}
                className="min-h-11"
                aria-pressed={decision === "accepted"}
                aria-label={`Accept ${detection.rawName}`}
                aria-describedby={!hasType ? `${uid}-need-type` : undefined}
                disabled={!hasType}
                onClick={() => onDecision("accepted")}
              >
                {decision === "accepted" ? "✓ Accepted" : "Accept"}
              </Button>
              <Button
                type="button"
                variant={decision === "rejected" ? "danger" : "secondary"}
                className="min-h-11"
                aria-pressed={decision === "rejected"}
                aria-label={`Reject ${detection.rawName}`}
                onClick={() => onDecision("rejected")}
              >
                {decision === "rejected" ? "Rejected" : "Reject"}
              </Button>
            </div>
          </div>
          {!hasType && (
            <p id={`${uid}-need-type`} className="text-xs text-zinc-600 dark:text-zinc-400">
              Choose an equipment type before accepting.
            </p>
          )}
        </div>
      </Card>
    </li>
  );
}
