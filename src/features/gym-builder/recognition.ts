/**
 * Photo recognition: everything that can be decided without the network.
 *
 * PURE: no SDK import, no browser APIs, no React. Runs in vitest/node, in the route handler
 * (src/app/api/gym/recognize/route.ts) and in the client review screen (ui/PhotoFlow.tsx).
 *
 * The rule this file enforces: the vision model only ever PROPOSES. Its output is re-validated
 * here (an id that is not in the taxonomy becomes "unmapped", never a near type), and nothing
 * reaches a gym until the user has accepted a row in the review screen.
 */
import { z } from "zod";
import { EQUIPMENT_TYPE_LIST, EQUIPMENT_TYPES, isEquipmentTypeId } from "@/shared/equipment-types";
import type { EquipmentCategory } from "@/shared/equipment-types";
import type { EquipmentTypeId, WeightUnit } from "@/shared/types";
import { defaultLoadSpec } from "./load-defaults";
import type { NewItemInput } from "./store";
import type { Detection, DetectionFlag } from "./types";

// ---------------------------------------------------------------------------------------------
// Request limits (shared by the browser downscaler, the client and the route)
// ---------------------------------------------------------------------------------------------

/** Most photos accepted in one recognition request. */
export const MAX_PHOTOS = 6;
/** The browser downscales to this longest edge before upload (see image-downscale.ts). */
export const TARGET_LONG_EDGE_PX = 1568;
/** Largest single image we accept, in decoded bytes. Downscaled JPEGs are normally far smaller. */
export const MAX_IMAGE_BYTES = 900_000;
/** The same limit expressed as base64 characters (4 chars per 3 bytes, padded). */
export const MAX_IMAGE_BASE64_CHARS = Math.ceil(MAX_IMAGE_BYTES / 3) * 4;
/** Largest JSON request body the route will read: MAX_PHOTOS full-size images plus JSON overhead. */
export const MAX_REQUEST_BYTES = MAX_PHOTOS * MAX_IMAGE_BASE64_CHARS + 16_384;

export const ALLOWED_MEDIA_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export type AllowedMediaType = (typeof ALLOWED_MEDIA_TYPES)[number];

export interface RecognizeImage {
  mediaType: AllowedMediaType;
  /** Base64 without a `data:` prefix. */
  data: string;
}
export interface RecognizeRequest {
  images: RecognizeImage[];
}

export type RequestValidation = { ok: true; images: RecognizeImage[] } | { ok: false; message: string };

const BASE64_RE = /^[A-Za-z0-9+/]+={0,2}$/;
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Validates the JSON body of POST /api/gym/recognize. Never throws; messages are user-readable. */
export function validateRecognizeRequest(body: unknown): RequestValidation {
  const fail = (message: string): RequestValidation => ({ ok: false, message });
  if (!isRecord(body)) return fail("Send a JSON object like { images: [{ mediaType, data }] }.");
  const images = body.images;
  if (!Array.isArray(images)) return fail("`images` must be a list of photos.");
  if (images.length === 0) return fail("Add at least one photo.");
  if (images.length > MAX_PHOTOS) return fail(`Send at most ${MAX_PHOTOS} photos at a time.`);

  const out: RecognizeImage[] = [];
  for (let i = 0; i < images.length; i++) {
    const n = i + 1;
    const img: unknown = images[i];
    if (!isRecord(img)) return fail(`Photo ${n} is not a valid image entry.`);
    const { mediaType, data } = img;
    if (typeof mediaType !== "string" || !(ALLOWED_MEDIA_TYPES as readonly string[]).includes(mediaType))
      return fail(`Photo ${n} must be a JPEG, PNG or WebP image.`);
    if (typeof data !== "string" || data.length === 0) return fail(`Photo ${n} has no image data.`);
    if (data.startsWith("data:")) return fail(`Photo ${n}: send plain base64 without the "data:" prefix.`);
    if (data.length > MAX_IMAGE_BASE64_CHARS)
      return fail(`Photo ${n} is too large (limit ${Math.round(MAX_IMAGE_BYTES / 1000)} KB after resizing).`);
    if (data.length % 4 !== 0 || !BASE64_RE.test(data)) return fail(`Photo ${n} is not valid base64 image data.`);
    out.push({ mediaType: mediaType as AllowedMediaType, data });
  }
  return { ok: true, images: out };
}

// ---------------------------------------------------------------------------------------------
// The model's raw output (structured output schema)
// ---------------------------------------------------------------------------------------------

/** The explicit escape hatch: the model is never forced to pick a type it does not see. */
export const UNMAPPED = "unmapped";

/** Every canonical id plus "unmapped", in taxonomy order. */
export const RECOGNITION_TYPE_IDS: string[] = [...EQUIPMENT_TYPE_LIST.map((e) => e.id), UNMAPPED];

export const detectionTypeIdSchema = z.enum(RECOGNITION_TYPE_IDS as [string, ...string[]]);

/**
 * Deliberately free of range constraints (no min/max on count or confidence, no string
 * lengths): structured outputs do not support `minimum`/`maximum`/`minLength`, and a
 * client-side zod refinement would turn a slightly out-of-range value into a hard failure.
 * Ranges are enforced in `mapRecognitionOutput`. `z.int()` only asks for JSON type "integer";
 * the SDK moves zod's implicit safe-integer bounds into the field description.
 */
export const recognitionOutputSchema = z.object({
  detections: z.array(
    z.object({
      photo_index: z
        .int()
        .describe('Which photo this was seen in: the N from its "Photo N" label (first photo = 1).'),
      type_id: detectionTypeIdSchema.describe(
        'Canonical equipment id from the taxonomy, or "unmapped" when no type clearly fits what is visible.',
      ),
      name: z.string().describe("What you would call this equipment, in your own words."),
      count: z.int().describe("How many separate units of this type are visible in this photo (whole number, 1 or more)."),
      confidence: z.number().describe("0 to 1: how sure you are that this equipment is present AND that type_id is right."),
      why: z.string().describe("One short sentence: the visible evidence for this identification."),
    }),
  ),
  notes: z
    .array(z.string())
    .describe("Things you could not judge (blurry, dark, cropped or hidden equipment). Empty when there is nothing to add."),
});
export type RecognitionOutput = z.infer<typeof recognitionOutputSchema>;

// ---------------------------------------------------------------------------------------------
// Prompt
// ---------------------------------------------------------------------------------------------

export const CATEGORY_ORDER: EquipmentCategory[] = [
  "free_weight",
  "rack_bench",
  "cable",
  "selectorized",
  "plate_loaded",
  "bodyweight",
  "accessory",
  "cardio",
];

export const CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  free_weight: "Free weights",
  rack_bench: "Racks & benches",
  cable: "Cables",
  selectorized: "Pin-loaded (selectorized) machines",
  plate_loaded: "Plate-loaded machines",
  bodyweight: "Bodyweight stations",
  accessory: "Accessories",
  cardio: "Cardio",
};

/**
 * How to tell look-alike types apart from a photo. These describe what the equipment looks
 * like (identification hints for the vision model); they are not training claims.
 */
export const DISTINCTION_HINTS: Record<EquipmentTypeId, string> = {
  barbell: "a long straight bar with rotating sleeves. Not ez-curl-bar (wavy shaft), not trap-bar (hexagonal frame you stand inside), not fixed-barbells (short bars with permanently attached weights, usually on a rack).",
  "fixed-barbells": "short barbells with weights permanently fixed on, normally stored in a row on a rack. A full-length bar that takes plates is barbell.",
  "weight-plates": "loose plates on a tree, rack pegs or the floor. Plates loaded on a machine or bar do not need their own detection unless plate storage is visible.",
  "squat-rack": "upright posts with adjustable J-hooks/safeties and a FREE barbell. If the bar slides on fixed vertical guide rails it is smith-machine instead.",
  "smith-machine": "the barbell is attached to vertical (or slightly angled) guide rails and cannot move freely. A rack holding a free bar is squat-rack.",
  "flat-bench": "a standalone bench with a fixed horizontal pad and NO bar uprights.",
  "adjustable-bench": "a standalone bench whose backrest angle adjusts (hinge/ladder or pop-pin visible) and NO bar uprights.",
  "bench-press-station": "a flat bench built together with bar uprights/hooks (a dedicated bench press). A loose bench inside a rack is flat-bench/adjustable-bench plus squat-rack.",
  "incline-bench-press-station": "a fixed incline bench built together with bar uprights/hooks.",
  "preacher-bench": "a seat with an angled arm pad for curls, often with a bar cradle. With its own weight stack it is biceps-curl-machine.",
  "cable-crossover": "TWO adjustable pulleys/weight stacks, usually joined by a top beam or forming one frame (functional trainer / crossover).",
  "cable-single": "ONE adjustable pulley column on its own. If two columns belong to one frame, use cable-crossover.",
  "lat-pulldown-machine": "a seat with thigh pads under a high pulley, with a cable and a weight STACK. Plate-loaded lever arms instead of a stack: plate-loaded-pulldown.",
  "plate-loaded-pulldown": "pull-down lever arms loaded with weight plates on pegs, no cable weight stack.",
  "seated-cable-row-machine": "a low pulley with a foot plate and a long bench/seat, cable and weight stack; the user is not chest-supported.",
  "row-machine-selectorized": "a seated row with a CHEST PAD and machine arms on a weight stack. With plates on pegs it is plate-loaded-row.",
  "plate-loaded-row": "a seated/chest-supported row with lever arms loaded by plates on pegs. A bar pivoting from the floor (landmine) is t-bar-row.",
  "t-bar-row": "a bar pivoting at one end near the floor (landmine) or a T-bar row platform, loaded with plates at the far end.",
  "chest-press-machine": "a seated press with a weight STACK and selector pin. With plates on pegs it is plate-loaded-chest-press.",
  "plate-loaded-chest-press": "a seated chest press with lever arms loaded by plates on pegs, no weight stack. Clearly angled upward: plate-loaded-incline-press.",
  "plate-loaded-incline-press": "like plate-loaded-chest-press but the pressing path is clearly angled upward (incline).",
  "shoulder-press-machine": "a seated overhead press with a weight STACK. With plates on pegs it is plate-loaded-shoulder-press.",
  "plate-loaded-shoulder-press": "a seated overhead press with lever arms loaded by plates on pegs.",
  "pec-deck-machine": "seated, arms sweep together in FRONT of the chest. Many units convert to a reverse fly; if only the fly setup is evident use this id.",
  "rear-delt-fly-machine": "a dedicated or clearly labelled reverse-fly machine (user faces the pad, arms sweep backwards).",
  "seated-leg-curl-machine": "the user sits UPRIGHT with a thigh pad clamped over the legs and the leg pad behind the ankles.",
  "lying-leg-curl-machine": "the user lies FACE DOWN on a long (often angled) pad with the leg pad behind the ankles.",
  "leg-extension-machine": "seated, shin pad in FRONT of the ankles, no thigh clamp. Leg curl machines have the pad behind the ankles.",
  "leg-press-machine": "a foot platform pushed with the legs from a seat or reclined sled (pin-loaded or 45-degree sled). Shoulder pads on an angled sled you stand in: hack-squat-machine.",
  "hack-squat-machine": "an angled sled with shoulder pads and a back pad that the user stands in on a foot plate.",
  "pendulum-squat-machine": "a squat machine whose shoulder-pad arm swings on a long pivoting arm (an arc), not on straight rails.",
  "belt-squat-machine": "a platform you stand on with the load attached to a hip belt from below.",
  "hip-abduction-machine": "seated, knee pads on the OUTSIDE of the knees (legs push apart). Many units are combined abduction/adduction: report what the pad position shows.",
  "hip-adduction-machine": "seated, knee pads on the INSIDE of the knees (legs squeeze together).",
  "back-extension-machine": "a SEATED machine with a weight stack and a pad behind the upper back.",
  "roman-chair": "an angled (about 45 degrees) or horizontal hyperextension bench with hip pads and ankle rollers, NO weight stack. Much larger, with a big half-moon hip pad and foot plate: glute-ham-raise.",
  "glute-ham-raise": "a GHD: large rounded hip/thigh pad, vertical foot plate and ankle rollers on a long frame.",
  "seated-calf-raise-machine": "seated, pads press down on the knees/lower thighs, toes on a block.",
  "standing-calf-raise-machine": "standing, shoulder pads, toes on a block.",
  "assisted-pullup-dip-machine": "pull-up/dip handles above a knee pad or platform connected to a weight stack. Plain bars without assistance: pull-up-bar / dip-station.",
  "pull-up-bar": "a bar for hanging pull-ups, standalone, wall-mounted or as part of a rack or tower (report it separately only if clearly usable).",
  "dip-station": "two parallel bars for dips with no weight stack.",
  "captains-chair": "a tall frame with a back pad and forearm pads/handles for hanging knee or leg raises (often combined with dip handles).",
  "stationary-bike": "upright, recumbent or spin bike with a flywheel or enclosed drive. A large fan wheel with moving arm handles is air-bike.",
  "air-bike": "a bike with a large FAN wheel and moving arm handles.",
  "rowing-ergometer": "a rowing machine for cardio: sliding seat on a rail, handle on a chain/strap, fan or water flywheel. Strength row machines are a different type.",
  "ski-ergometer": "a tall upright unit with two overhead pull handles and a fan flywheel.",
  "stair-climber": "revolving steps (stepmill) or two independent stepping pedals.",
  elliptical: "two foot pedals moving in an oval path, usually with moving arm poles.",
  sled: "a low push/pull frame on skids loaded with plates, used on turf or floor.",
  "exercise-mat": "mats or a clearly designated open floor/stretching area.",
};

function buildTaxonomyText(): string {
  const lines: string[] = [];
  for (const category of CATEGORY_ORDER) {
    const types = EQUIPMENT_TYPE_LIST.filter((t) => t.category === category);
    if (types.length === 0) continue;
    lines.push(`## ${CATEGORY_LABELS[category]}`);
    for (const t of types) {
      const aliases = t.aliases.length ? ` (also called: ${t.aliases.join(", ")})` : "";
      const hint = DISTINCTION_HINTS[t.id];
      lines.push(`- ${t.id}: ${t.name}${aliases}${hint ? `. How to tell: ${hint}` : ""}`);
    }
    lines.push("");
  }
  // Any category added to the shared taxonomy later must still reach the model.
  const rest = EQUIPMENT_TYPE_LIST.filter((t) => !CATEGORY_ORDER.includes(t.category));
  if (rest.length) {
    lines.push("## Other");
    for (const t of rest) lines.push(`- ${t.id}: ${t.name}`);
    lines.push("");
  }
  lines.push(`- ${UNMAPPED}: gym equipment that is visible but does not clearly fit any id above.`);
  return lines.join("\n");
}

const SYSTEM_PROMPT = `You identify gym equipment in photos so a person can build an inventory of their gym. Your output is a list of proposals that the person will review and correct one by one; it is never saved automatically. An honest "not sure" is more useful to them than a confident guess, because a wrong item leads to workout plans built around equipment they do not have.

Each photo is preceded by a label "Photo N". Report what you can actually see in each photo.

Rules:
- Only report equipment that is visible in a photo. Do not infer equipment from the kind of gym, from brand names, from what "usually" stands nearby, or from accessories alone (a cable handle lying on the floor is not a cable machine).
- Choose a type_id from the taxonomy only when the visible evidence fits that type's description. When it is gym equipment but no id clearly fits, or you cannot tell which of two similar ids it is, use "unmapped" and describe it in "name". Never pick the nearest id just to avoid "unmapped".
- One detection per distinct type per photo. Put the number of separate visible units of that type in "count" (a row of five treadmills is one detection with count 5). A rack of dumbbells, a set of kettlebells, a plate tree or a set of bands counts as 1. If units are partly hidden, count only the ones you can see and mention the uncertainty in "why".
- If the same machine clearly appears in more than one photo, report it for the photo where it is clearest and say so in "notes" rather than counting it twice.
- "confidence" is your honest probability, from 0 to 1, that the equipment is really there and that type_id is correct. Use lower values for equipment that is far away, partly hidden, blurry, cropped, or that could be one of several similar types. Do not round everything up to 0.9.
- "why" is one short sentence naming the visible features you relied on (for example "weight stack with selector pin and a chest pad facing the handles").
- "photo_index" is the N from that photo's "Photo N" label (the first photo is 1).
- Ignore people entirely: do not describe, count or identify anyone. Ignore things that are not training equipment (lockers, mirrors, water fountains, TVs, furniture, cleaning stations).
- Use "notes" for anything you could not judge: a photo that is too dark or blurry, equipment cut off at the edge, something hidden behind another object, or a photo that shows no gym equipment. If there is nothing to report, return an empty detections list and say why in "notes".`;

const USER_INSTRUCTIONS =
  'List the gym equipment visible in the photos above, following the rules and the taxonomy. Use the "Photo N" labels for photo_index.';

export interface RecognitionPrompt {
  /** Role, rules and honesty guidance. */
  system: string;
  /** Every canonical id with name, aliases and look-alike hints, grouped by category. */
  taxonomy: string;
  /** Short text placed after the images. */
  userInstructions: string;
}

/** Deterministic (no dates/ids), so the system prompt + taxonomy form a stable, cacheable prefix. */
export function buildRecognitionPrompt(): RecognitionPrompt {
  return {
    system: SYSTEM_PROMPT,
    taxonomy: `# Equipment taxonomy (type_id: name)\n\n${buildTaxonomyText()}`,
    userInstructions: USER_INSTRUCTIONS,
  };
}

/** The label placed before the image at 0-based position `index`. */
export const photoLabel = (index: number) => `Photo ${index + 1}`;

// ---------------------------------------------------------------------------------------------
// Mapping the model's output to Detection[]
// ---------------------------------------------------------------------------------------------

/** Below this, a detection is flagged "low_confidence" and starts unticked in the review screen. */
export const LOW_CONFIDENCE_THRESHOLD = 0.6;
export const MAX_DETECTIONS = 60;
export const MAX_COUNT = 99;
export const MAX_NAME_LENGTH = 80;
export const MAX_WHY_LENGTH = 200;
export const MAX_NOTE_LENGTH = 240;
export const MAX_NOTES = 12;

export const NOTE_MALFORMED = "The recognition result was not in the expected format, so nothing could be read from it.";
export const NOTE_TRUNCATED = `Only the first ${MAX_DETECTIONS} detections are shown.`;

function cleanString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** `isEquipmentTypeId` uses `in`, which is also true for inherited keys like "constructor". */
function toTypeId(value: unknown): EquipmentTypeId | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  if (id === "" || id === UNMAPPED) return null;
  return Object.prototype.hasOwnProperty.call(EQUIPMENT_TYPES, id) && isEquipmentTypeId(id) ? id : null;
}

function toConfidence(value: unknown): number {
  // Anything outside 0..1 is not a probability we can interpret (85 might mean 85% or be
  // garbage), so it is treated as "unknown" = 0 and the row gets flagged, never pre-ticked.
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1) return 0;
  return value;
}

function toCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 1;
  return Math.min(MAX_COUNT, Math.max(1, Math.round(value)));
}

/** Model photo_index is 1-based ("Photo N"); Detection.photoIndex is 0-based. Unknown → undefined. */
function toPhotoIndex(value: unknown, photoCount: number | undefined): number | undefined {
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) return undefined;
  if (photoCount !== undefined && value > photoCount) return undefined;
  return value - 1;
}

const flagRank = (flags: DetectionFlag[]) => (flags.includes("unmapped") ? 2 : flags.includes("low_confidence") ? 1 : 0);

export interface MapRecognitionOptions {
  /** Default LOW_CONFIDENCE_THRESHOLD. */
  lowConfidenceThreshold?: number;
  /** Number of photos sent; photo indexes outside 1..photoCount are dropped (kept as "unknown photo"). */
  photoCount?: number;
}

/**
 * Defensive conversion of the model's raw output into review rows. Never throws.
 *
 * - type ids are re-checked against the taxonomy; unknown ids and "unmapped" become
 *   `typeId: null` + flag "unmapped". Nothing is ever coerced to a near type.
 * - confidence outside 0..1 or non-numeric → 0 (flagged, never pre-ticked); count is rounded to an integer in
 *   1..MAX_COUNT (non-numeric → 1).
 * - entries with neither a usable type nor a name are dropped.
 * - duplicates (same mapped type, same photo) are merged: counts are ADDED (each row claims
 *   separately visible units), the LOWER confidence is kept (a model that split its answer
 *   was not being careful), and the first row's name/why are kept. Unmapped rows are never
 *   merged with each other: two unknown things are not known to be the same thing.
 * - order: by photo (unknown photo last); within a photo, confident mapped rows first, then
 *   low-confidence rows, then unmapped rows; then higher confidence first; ties keep the
 *   model's order. Ids d1, d2, ... are assigned after sorting, so they are deterministic.
 */
export function mapRecognitionOutput(raw: unknown, opts: MapRecognitionOptions = {}): { detections: Detection[]; notes: string[] } {
  try {
    return mapUnsafe(raw, opts);
  } catch {
    // Belt and braces (e.g. a hostile object with throwing getters): never propagate.
    return { detections: [], notes: [NOTE_MALFORMED] };
  }
}

function mapUnsafe(raw: unknown, opts: MapRecognitionOptions): { detections: Detection[]; notes: string[] } {
  if (!isRecord(raw)) return { detections: [], notes: [NOTE_MALFORMED] };

  const threshold =
    typeof opts.lowConfidenceThreshold === "number" && Number.isFinite(opts.lowConfidenceThreshold)
      ? opts.lowConfidenceThreshold
      : LOW_CONFIDENCE_THRESHOLD;
  const photoCount =
    typeof opts.photoCount === "number" && Number.isInteger(opts.photoCount) && opts.photoCount >= 0 ? opts.photoCount : undefined;

  const notes: string[] = [];
  const addNote = (note: string) => {
    if (note && !notes.includes(note) && notes.length < MAX_NOTES) notes.push(note);
  };
  if (Array.isArray(raw.notes)) for (const n of raw.notes) addNote(cleanString(n, MAX_NOTE_LENGTH));

  if (!Array.isArray(raw.detections)) {
    addNote(NOTE_MALFORMED);
    return { detections: [], notes };
  }

  type Row = Omit<Detection, "id" | "flags"> & { order: number };
  const rows: Row[] = [];
  const mergeIndex = new Map<string, Row>();

  raw.detections.forEach((entry: unknown, order: number) => {
    if (!isRecord(entry)) return;
    const typeId = toTypeId(entry.type_id);
    let rawName = cleanString(entry.name, MAX_NAME_LENGTH);
    if (!rawName && typeId === null) return; // nothing to show, nothing to map
    if (!rawName && typeId !== null) rawName = EQUIPMENT_TYPES[typeId].name;

    const row: Row = {
      typeId,
      rawName,
      countEstimate: toCount(entry.count),
      confidence: toConfidence(entry.confidence),
      why: cleanString(entry.why, MAX_WHY_LENGTH),
      order,
    };
    const photoIndex = toPhotoIndex(entry.photo_index, photoCount);
    if (photoIndex !== undefined) row.photoIndex = photoIndex;

    if (typeId !== null) {
      const key = `${typeId}@${photoIndex ?? "?"}`;
      const existing = mergeIndex.get(key);
      if (existing) {
        existing.countEstimate = Math.min(MAX_COUNT, existing.countEstimate + row.countEstimate);
        existing.confidence = Math.min(existing.confidence, row.confidence);
        if (!existing.why) existing.why = row.why;
        return;
      }
      mergeIndex.set(key, row);
    }
    rows.push(row);
  });

  const flagged = rows.map((row) => {
    const flags: DetectionFlag[] = [];
    if (row.typeId === null) flags.push("unmapped");
    if (row.confidence < threshold) flags.push("low_confidence");
    return { row, flags };
  });

  flagged.sort((a, b) => {
    const pa = a.row.photoIndex ?? Number.MAX_SAFE_INTEGER;
    const pb = b.row.photoIndex ?? Number.MAX_SAFE_INTEGER;
    return pa - pb || flagRank(a.flags) - flagRank(b.flags) || b.row.confidence - a.row.confidence || a.row.order - b.row.order;
  });

  if (flagged.length > MAX_DETECTIONS) {
    flagged.length = MAX_DETECTIONS;
    addNote(NOTE_TRUNCATED);
  }

  const detections = flagged.map(({ row, flags }, i): Detection => {
    const d: Detection = {
      id: `d${i + 1}`,
      typeId: row.typeId,
      rawName: row.rawName,
      countEstimate: row.countEstimate,
      confidence: row.confidence,
      why: row.why,
      flags,
    };
    if (row.photoIndex !== undefined) d.photoIndex = row.photoIndex;
    return d;
  });
  return { detections, notes };
}

// ---------------------------------------------------------------------------------------------
// Reviewed rows → inventory inputs
// ---------------------------------------------------------------------------------------------

/** One row of the review screen, as the user left it. */
export interface ReviewedDetection {
  /** The type the user confirmed or picked; null/"" while none is chosen. */
  typeId: EquipmentTypeId | null;
  quantity: number;
  /** The model's confidence for its own suggestion. */
  confidence: number;
  accepted: boolean;
  /**
   * The type the model suggested (null when unmapped). When the user picked a different type,
   * the model's confidence says nothing about the saved type, so it is not stored.
   */
  detectedTypeId?: EquipmentTypeId | null;
}

/**
 * Only rows the user accepted AND that have a valid canonical type become items. Rejected
 * rows, undecided rows and rows still lacking a type are excluded. Quantity is forced to an
 * integer >= 1 and confidence to 0..1 so `addItems` cannot reject the whole batch.
 */
export function detectionsToNewItems(reviewed: readonly ReviewedDetection[], unit: WeightUnit = "lb"): NewItemInput[] {
  const items: NewItemInput[] = [];
  for (const row of reviewed) {
    if (!row || row.accepted !== true) continue;
    const typeId = toTypeId(row.typeId);
    if (typeId === null) continue;
    const item: NewItemInput = { typeId, quantity: toCount(row.quantity), source: "photo" };
    const typeWasCorrected = row.detectedTypeId !== undefined && row.detectedTypeId !== typeId;
    if (!typeWasCorrected && typeof row.confidence === "number" && Number.isFinite(row.confidence))
      item.confidence = toConfidence(row.confidence);
    const loadSpec = defaultLoadSpec(typeId, unit);
    if (loadSpec) item.loadSpec = loadSpec;
    items.push(item);
  }
  return items;
}

// ---------- "recognition unavailable" messages (shown by PhotoFlow) ----------
export const NO_KEY_MESSAGE = "Photo recognition isn't set up on this server (no API key). You can still add equipment by hand.";
export const STATIC_SITE_MESSAGE = "Photo recognition isn't available on this version of the site. You can still add equipment by hand.";

/** Why recognition is unavailable, from the HTTP status of a failed request. Pure: unit-tested. */
export function unavailableMessage(status: number, body: unknown): string {
  const err = (typeof body === "object" && body !== null ? body : {}) as { error?: unknown; message?: unknown };
  if (status === 503 && err.error === "ai_unavailable") return NO_KEY_MESSAGE;
  if (status === 404) return STATIC_SITE_MESSAGE;
  if (status === 429) return "Photo recognition is being used a lot right now. Wait a few minutes and try again, or add equipment by hand.";
  const detail = typeof err.message === "string" && err.message ? err.message : `Photo recognition failed (error ${status}).`;
  return `${detail} You can still add equipment by hand.`;
}

