/**
 * Tests for the pure photo-recognition logic.
 *
 * HONESTY NOTE: the fixture payloads in ./__fixtures__/recognition are hand-written in the
 * expected shape, not recorded from a live call. ANTHROPIC_API_KEY was not available when this
 * was written, so these tests prove how we validate/map a response, NOT how well the model
 * recognises equipment. See the README in the fixtures folder.
 */
import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPE_LIST, EQUIPMENT_TYPES } from "@/shared/equipment-types";
import clean from "./__fixtures__/recognition/clean.json";
import duplicates from "./__fixtures__/recognition/duplicates.json";
import empty from "./__fixtures__/recognition/empty.json";
import lowConfidence from "./__fixtures__/recognition/low-confidence.json";
import malformedEntries from "./__fixtures__/recognition/malformed-entries.json";
import malformedShape from "./__fixtures__/recognition/malformed-shape.json";
import outOfRange from "./__fixtures__/recognition/out-of-range.json";
import unknownId from "./__fixtures__/recognition/unknown-id.json";
import unmapped from "./__fixtures__/recognition/unmapped.json";
import { defaultLoadSpec } from "./load-defaults";
import {
  ALLOWED_MEDIA_TYPES,
  DISTINCTION_HINTS,
  LOW_CONFIDENCE_THRESHOLD,
  MAX_COUNT,
  MAX_DETECTIONS,
  MAX_IMAGE_BASE64_CHARS,
  MAX_NAME_LENGTH,
  MAX_PHOTOS,
  MAX_REQUEST_BYTES,
  MAX_WHY_LENGTH,
  NOTE_MALFORMED,
  NOTE_TRUNCATED,
  RECOGNITION_TYPE_IDS,
  UNMAPPED,
  buildRecognitionPrompt,
  detectionTypeIdSchema,
  detectionsToNewItems,
  mapRecognitionOutput,
  photoLabel,
  recognitionOutputSchema,
  validateRecognizeRequest,
} from "./recognition";
import * as store from "./store";

const ALL_IDS = EQUIPMENT_TYPE_LIST.map((t) => t.id);

describe("schema", () => {
  it("type_id enum is exactly the taxonomy ids plus the unmapped escape hatch", () => {
    expect([...detectionTypeIdSchema.options].sort()).toEqual([...ALL_IDS, "unmapped"].sort());
    expect(RECOGNITION_TYPE_IDS).toEqual([...ALL_IDS, UNMAPPED]);
    expect(new Set(RECOGNITION_TYPE_IDS).size).toBe(RECOGNITION_TYPE_IDS.length);
    expect(ALL_IDS).not.toContain(UNMAPPED);
  });

  it("accepts the well-formed fixtures (so the hand-written shape cannot drift from the schema)", () => {
    for (const fixture of [clean, unmapped, lowConfidence, duplicates, empty]) {
      const result = recognitionOutputSchema.safeParse(fixture);
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true);
    }
  });

  it("rejects ids outside the taxonomy and wrong shapes", () => {
    for (const fixture of [unknownId, outOfRange, malformedEntries, malformedShape])
      expect(recognitionOutputSchema.safeParse(fixture).success).toBe(false);
  });

  it("does not range-check confidence or count (ranges are enforced by the mapper instead)", () => {
    const odd = {
      detections: [{ photo_index: 1, type_id: "treadmill", name: "Treadmill", count: 0, confidence: 1.7, why: "x" }],
      notes: [],
    };
    expect(recognitionOutputSchema.safeParse(odd).success).toBe(true);
  });
});

describe("buildRecognitionPrompt", () => {
  const prompt = buildRecognitionPrompt();

  it("lists every canonical id with its name and aliases, plus unmapped", () => {
    const lines = prompt.taxonomy.split("\n");
    for (const type of EQUIPMENT_TYPE_LIST) {
      const line = lines.find((l) => l.startsWith(`- ${type.id}: `));
      expect(line, `taxonomy line for ${type.id}`).toBeDefined();
      expect(line).toContain(type.name);
      for (const alias of type.aliases) expect(line).toContain(alias);
    }
    expect(lines.some((l) => l.startsWith(`- ${UNMAPPED}: `))).toBe(true);
    expect(lines.filter((l) => l.startsWith("- ")).length).toBe(ALL_IDS.length + 1);
  });

  it("groups the taxonomy by category", () => {
    for (const heading of ["## Free weights", "## Racks & benches", "## Cables", "## Plate-loaded machines", "## Cardio"])
      expect(prompt.taxonomy).toContain(heading);
    const cables = prompt.taxonomy.indexOf("## Cables");
    const selectorized = prompt.taxonomy.indexOf("## Pin-loaded");
    const crossover = prompt.taxonomy.indexOf("- cable-crossover:");
    expect(crossover).toBeGreaterThan(cables);
    expect(crossover).toBeLessThan(selectorized);
  });

  it("only has distinction hints for real ids, and covers the look-alike pairs", () => {
    for (const id of Object.keys(DISTINCTION_HINTS)) expect(ALL_IDS, id).toContain(id);
    const pairs = [
      ["cable-crossover", "cable-single"],
      ["lat-pulldown-machine", "plate-loaded-pulldown"],
      ["chest-press-machine", "plate-loaded-chest-press"],
      ["seated-leg-curl-machine", "lying-leg-curl-machine"],
      ["flat-bench", "adjustable-bench", "bench-press-station"],
      ["squat-rack", "smith-machine"],
      ["roman-chair", "back-extension-machine"],
    ];
    for (const id of pairs.flat()) {
      expect(DISTINCTION_HINTS[id], id).toBeTruthy();
      expect(prompt.taxonomy).toContain(DISTINCTION_HINTS[id]);
    }
    // every id a hint points at must exist
    for (const hint of Object.values(DISTINCTION_HINTS))
      for (const ref of hint.match(/\b[a-z]+(?:-[a-z0-9]+)+\b/g) ?? [])
        if (ref.endsWith("-machine") || ref.startsWith("plate-loaded-") || ref.startsWith("cable-"))
          expect(ALL_IDS, `hint mentions ${ref}`).toContain(ref);
  });

  it("carries the honesty rules", () => {
    const s = prompt.system.toLowerCase();
    expect(s).toContain('"unmapped"');
    expect(s).toContain("never pick the nearest id");
    expect(s).toContain("do not infer");
    expect(s).toContain("ignore people");
    expect(s).toContain("one detection per distinct type per photo");
    expect(s).toContain("honest probability");
    expect(s).toContain("photo n");
  });

  it("is deterministic and labels photos from 1", () => {
    expect(buildRecognitionPrompt()).toEqual(prompt);
    expect(photoLabel(0)).toBe("Photo 1");
    expect(photoLabel(5)).toBe("Photo 6");
  });
});

describe("mapRecognitionOutput", () => {
  it("maps a clean response: 0-based photo index, stable ids, no flags", () => {
    const { detections, notes } = mapRecognitionOutput(clean, { photoCount: 2 });
    expect(notes).toEqual([]);
    expect(detections.map((d) => [d.id, d.typeId, d.photoIndex, d.countEstimate])).toEqual([
      ["d1", "squat-rack", 0, 2],
      ["d2", "barbell", 0, 2],
      ["d3", "adjustable-bench", 0, 1],
      ["d4", "dumbbells", 1, 1],
      ["d5", "treadmill", 1, 4],
    ]);
    expect(detections.every((d) => d.flags.length === 0)).toBe(true);
    expect(detections[0]).toEqual({
      id: "d1",
      typeId: "squat-rack",
      rawName: "Power rack with barbell",
      countEstimate: 2,
      confidence: 0.93,
      why: "Two four-post racks with J-hooks and safeties, each holding a free barbell.",
      flags: [],
      photoIndex: 0,
    });
    // deterministic
    expect(mapRecognitionOutput(clean, { photoCount: 2 })).toEqual({ detections, notes });
  });

  it("does not mutate its input", () => {
    const copy = JSON.parse(JSON.stringify(duplicates));
    mapRecognitionOutput(duplicates, { photoCount: 2 });
    expect(duplicates).toEqual(copy);
  });

  it('keeps "unmapped" items as typeId null with the model\'s own name, flagged, sorted last', () => {
    const { detections, notes } = mapRecognitionOutput(unmapped, { photoCount: 1 });
    expect(detections.map((d) => [d.typeId, d.rawName, d.flags])).toEqual([
      ["lat-pulldown-machine", "Lat pulldown", []],
      [null, "Punching bag", ["unmapped"]],
      [null, "Reverse hyper machine", ["unmapped"]],
    ]);
    expect(detections[1].countEstimate).toBe(2);
    expect(notes).toEqual(["The machine in the far left corner is cut off by the edge of the photo."]);
  });

  it("never coerces an id that is not in the taxonomy to a near type", () => {
    const { detections } = mapRecognitionOutput(unknownId, { photoCount: 1 });
    expect(detections).toHaveLength(4);
    expect(detections[0].typeId).toBe("leg-press-machine");
    expect(detections[0].flags).toEqual([]);
    for (const d of detections.slice(1)) {
      expect(d.typeId).toBeNull();
      expect(d.flags).toEqual(["unmapped"]);
    }
    // "lat-pull-down" is one hyphen away from a real id and must still be unmapped
    expect(detections.find((d) => d.rawName === "Lat pulldown")?.typeId).toBeNull();
    // inherited Object.prototype keys are not equipment
    for (const id of ["constructor", "toString", "__proto__", "hasOwnProperty"]) {
      const r = mapRecognitionOutput({ detections: [{ type_id: id, name: "x", count: 1, confidence: 1 }], notes: [] });
      expect(r.detections[0].typeId, id).toBeNull();
    }
  });

  it("flags low confidence strictly below the threshold and honours a custom threshold", () => {
    expect(LOW_CONFIDENCE_THRESHOLD).toBe(0.6);
    const { detections } = mapRecognitionOutput(lowConfidence, { photoCount: 1 });
    expect(detections.map((d) => [d.typeId, d.confidence, d.flags])).toEqual([
      ["kettlebells", 0.85, []],
      ["smith-machine", 0.6, []],
      ["cable-single", 0.45, ["low_confidence"]],
      [null, 0.3, ["unmapped", "low_confidence"]],
    ]);
    const strict = mapRecognitionOutput(lowConfidence, { photoCount: 1, lowConfidenceThreshold: 0.9 });
    expect(strict.detections.filter((d) => d.flags.includes("low_confidence"))).toHaveLength(4);
    const nanThreshold = mapRecognitionOutput(lowConfidence, { lowConfidenceThreshold: Number.NaN });
    expect(nanThreshold.detections.filter((d) => d.flags.includes("low_confidence"))).toHaveLength(2);
  });

  it("zeroes out-of-range confidence, forces counts to integers >= 1, and drops impossible photo indexes", () => {
    const { detections } = mapRecognitionOutput(outOfRange, { photoCount: 3 });
    const by = (id: string) => detections.find((d) => d.typeId === id)!;
    expect(by("treadmill")).toMatchObject({ countEstimate: 1, confidence: 0, photoIndex: 0, flags: ["low_confidence"] });
    expect(by("elliptical")).toMatchObject({ countEstimate: 1, confidence: 0, photoIndex: 1, flags: ["low_confidence"] });
    expect(by("air-bike")).toMatchObject({ countEstimate: 3, confidence: 0.9, photoIndex: 2 });
    expect(by("stair-climber").countEstimate).toBe(MAX_COUNT);
    expect(by("stair-climber").photoIndex).toBeUndefined();
    expect(by("rowing-ergometer")).toMatchObject({ countEstimate: 1, confidence: 0, flags: ["low_confidence"] });
    expect(by("rowing-ergometer").photoIndex).toBeUndefined();
    expect(by("ski-ergometer")).toMatchObject({ countEstimate: 1, confidence: 0 });
    expect(by("ski-ergometer").photoIndex).toBeUndefined();
    for (const d of detections) {
      expect(Number.isInteger(d.countEstimate) && d.countEstimate >= 1).toBe(true);
      expect(d.confidence >= 0 && d.confidence <= 1).toBe(true);
      expect("photoIndex" in d ? d.photoIndex! >= 0 && d.photoIndex! < 3 : true).toBe(true);
    }
    // rows whose photo is unknown sort after rows with a photo
    expect(detections.slice(0, 3).map((d) => d.photoIndex)).toEqual([0, 1, 2]);
    // without photoCount, any positive integer index is kept
    expect(mapRecognitionOutput(outOfRange).detections.find((d) => d.typeId === "stair-climber")?.photoIndex).toBe(8);
    // NaN / Infinity confidence → 0
    const weird = mapRecognitionOutput({
      detections: [
        { type_id: "treadmill", name: "a", confidence: Number.NaN, count: Number.POSITIVE_INFINITY },
        { type_id: "elliptical", name: "b", confidence: Number.POSITIVE_INFINITY, count: Number.NaN },
      ],
    });
    expect(weird.detections.map((d) => [d.confidence, d.countEstimate])).toEqual([
      [0, 1],
      [0, 1],
    ]);
  });

  it("merges duplicates of a mapped type within one photo only; never merges unmapped rows", () => {
    const { detections, notes } = mapRecognitionOutput(duplicates, { photoCount: 2 });
    expect(detections.map((d) => [d.id, d.typeId, d.photoIndex, d.countEstimate, d.confidence, d.rawName])).toEqual([
      ["d1", "flat-bench", 0, 3, 0.7, "Flat bench"],
      ["d2", null, 0, 1, 0.7, "Odd lever machine"],
      ["d3", null, 0, 1, 0.7, "Wall-mounted frame"],
      ["d4", "flat-bench", 1, 1, 0.8, "Flat bench"],
    ]);
    expect(notes).toEqual(["Glare on the mirror."]);
  });

  it("returns an empty list (and the model's notes) for an empty response", () => {
    expect(mapRecognitionOutput(empty, { photoCount: 1 })).toEqual({
      detections: [],
      notes: ["Photo 1 shows a reception desk and no training equipment."],
    });
  });

  it("tolerates missing arrays", () => {
    expect(mapRecognitionOutput({ detections: [] })).toEqual({ detections: [], notes: [] });
    expect(mapRecognitionOutput({ notes: ["n"] })).toEqual({ detections: [], notes: ["n", NOTE_MALFORMED] });
    expect(mapRecognitionOutput({})).toEqual({ detections: [], notes: [NOTE_MALFORMED] });
  });

  it("drops unusable entries and keeps what can be shown", () => {
    const { detections, notes } = mapRecognitionOutput(malformedEntries);
    expect(detections).toEqual([
      { id: "d1", typeId: "treadmill", rawName: EQUIPMENT_TYPES.treadmill.name, countEstimate: 1, confidence: 0, why: "", flags: ["low_confidence"] },
      { id: "d2", typeId: null, rawName: "Thing with no type", countEstimate: 1, confidence: 0, why: "", flags: ["unmapped", "low_confidence"] },
    ]);
    expect(notes).toEqual(["A real note."]);
  });

  it("never throws on garbage: empty result plus a note", () => {
    expect(mapRecognitionOutput(malformedShape)).toEqual({ detections: [], notes: [NOTE_MALFORMED] });
    const hostile = {
      get detections(): unknown {
        throw new Error("boom");
      },
    };
    const garbage: unknown[] = [null, undefined, 0, 42, "", "treadmill", "{not json", true, [], [clean], () => clean, Symbol("x"), hostile];
    for (const g of garbage) {
      let result: ReturnType<typeof mapRecognitionOutput> | undefined;
      expect(() => (result = mapRecognitionOutput(g))).not.toThrow();
      expect(result).toEqual({ detections: [], notes: [NOTE_MALFORMED] });
    }
  });

  it("trims and limits strings, and caps the number of detections", () => {
    const long = "x".repeat(1000);
    const { detections, notes } = mapRecognitionOutput({
      detections: [{ type_id: "unmapped", name: `  ${long}  `, why: long, count: 1, confidence: 0.9 }],
      notes: [long],
    });
    expect(detections[0].rawName.length).toBe(MAX_NAME_LENGTH);
    expect(detections[0].why.length).toBe(MAX_WHY_LENGTH);
    expect(notes[0].length).toBeLessThan(1000);

    const many = { detections: Array.from({ length: 200 }, (_, i) => ({ type_id: "unmapped", name: `thing ${i}`, count: 1, confidence: 0.9 })), notes: [] };
    const capped = mapRecognitionOutput(many);
    expect(capped.detections).toHaveLength(MAX_DETECTIONS);
    expect(capped.notes).toEqual([NOTE_TRUNCATED]);
    expect(capped.detections.at(-1)?.id).toBe(`d${MAX_DETECTIONS}`);
  });
});

describe("detectionsToNewItems", () => {
  it("converts only accepted rows that have a valid type", () => {
    const items = detectionsToNewItems([
      { typeId: "dumbbells", quantity: 1, confidence: 0.97, accepted: true },
      { typeId: "treadmill", quantity: 4, confidence: 0.88, accepted: false },
      { typeId: null, quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "", quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "not-a-type", quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "unmapped", quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "constructor", quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "flat-bench", quantity: 2, confidence: 0.7, accepted: true },
    ]);
    expect(items).toEqual([
      { typeId: "dumbbells", quantity: 1, source: "photo", confidence: 0.97, loadSpec: defaultLoadSpec("dumbbells", "lb") },
      { typeId: "flat-bench", quantity: 2, source: "photo", confidence: 0.7 },
    ]);
    expect("loadSpec" in items[1]).toBe(false); // benches carry no load
  });

  it("uses the requested unit for default load specs", () => {
    const [item] = detectionsToNewItems([{ typeId: "barbell", quantity: 1, confidence: 0.9, accepted: true }], "kg");
    expect(item.loadSpec).toEqual(defaultLoadSpec("barbell", "kg"));
    expect(item.loadSpec?.unit).toBe("kg");
  });

  it("drops the model's confidence when the user corrected the type", () => {
    const items = detectionsToNewItems([
      { typeId: "cable-crossover", detectedTypeId: "cable-single", quantity: 1, confidence: 0.9, accepted: true },
      { typeId: "plyo-box", detectedTypeId: null, quantity: 3, confidence: 0.8, accepted: true },
      { typeId: "treadmill", detectedTypeId: "treadmill", quantity: 1, confidence: 0.8, accepted: true },
    ]);
    expect(items.map((i) => i.confidence)).toEqual([undefined, undefined, 0.8]);
    expect("confidence" in items[0]).toBe(false);
  });

  it("sanitises quantity and confidence so the store accepts the batch", () => {
    const items = detectionsToNewItems([
      { typeId: "treadmill", quantity: 0, confidence: 3, accepted: true },
      { typeId: "elliptical", quantity: 2.4, confidence: -1, accepted: true },
      { typeId: "air-bike", quantity: Number.NaN, confidence: Number.NaN, accepted: true },
    ]);
    expect(items.map((i) => [i.quantity, i.confidence])).toEqual([
      [1, 0],
      [2, 0],
      [1, undefined],
    ]);
    const gym = store.createGym(store.EMPTY_STATE, { name: "Test" });
    const added = store.addItems(gym.state, gym.gym.id, items);
    expect(added.items).toHaveLength(3);
    expect(added.items.every((i) => i.source === "photo" && !i.removed)).toBe(true);
  });

  it("end to end: nothing flagged is added unless the user accepts it", () => {
    const { detections } = mapRecognitionOutput(lowConfidence, { photoCount: 1 });
    // The review screen's starting state: only unflagged rows are pre-ticked.
    const initial = detections.map((d) => ({
      typeId: d.typeId,
      detectedTypeId: d.typeId,
      quantity: d.countEstimate,
      confidence: d.confidence,
      accepted: d.flags.length === 0,
    }));
    expect(detectionsToNewItems(initial).map((i) => i.typeId)).toEqual(["kettlebells", "smith-machine"]);
    expect(detectionsToNewItems([])).toEqual([]);
  });
});

describe("validateRecognizeRequest", () => {
  const img = (over: Record<string, unknown> = {}) => ({ mediaType: "image/jpeg", data: "/9j/4AAQ", ...over });

  it("accepts 1..MAX_PHOTOS valid images and returns only the known fields", () => {
    const r = validateRecognizeRequest({ images: [img(), { ...img({ mediaType: "image/png" }), extra: "ignored" }] });
    expect(r).toEqual({
      ok: true,
      images: [
        { mediaType: "image/jpeg", data: "/9j/4AAQ" },
        { mediaType: "image/png", data: "/9j/4AAQ" },
      ],
    });
    expect(validateRecognizeRequest({ images: Array.from({ length: MAX_PHOTOS }, () => img()) }).ok).toBe(true);
    for (const mediaType of ALLOWED_MEDIA_TYPES) expect(validateRecognizeRequest({ images: [img({ mediaType })] }).ok).toBe(true);
    expect(validateRecognizeRequest({ images: [img({ data: "QUJDRA==" })] }).ok).toBe(true);
  });

  it("rejects bad requests with a readable message and never throws", () => {
    const bad: unknown[] = [
      null,
      undefined,
      "x",
      [],
      {},
      { images: "nope" },
      { images: [] },
      { images: Array.from({ length: MAX_PHOTOS + 1 }, () => img()) },
      { images: [null] },
      { images: [img({ mediaType: "image/heic" })] },
      { images: [img({ mediaType: "image/gif" })] },
      { images: [img({ mediaType: 5 })] },
      { images: [img({ data: "" })] },
      { images: [img({ data: 123 })] },
      { images: [img({ data: "data:image/jpeg;base64,/9j/4AAQ" })] },
      { images: [img({ data: "not base64!!" })] },
      { images: [img({ data: "abc" })] },
      { images: [img({ data: "=abc" })] },
      { images: [img(), img({ data: "A".repeat(MAX_IMAGE_BASE64_CHARS + 4) })] },
    ];
    for (const body of bad) {
      const r = validateRecognizeRequest(body);
      expect(r.ok, JSON.stringify(body)?.slice(0, 80)).toBe(false);
      if (!r.ok) expect(r.message.length).toBeGreaterThan(10);
    }
    const second = validateRecognizeRequest({ images: [img(), img({ mediaType: "image/heic" })] });
    expect(second).toEqual({ ok: false, message: "Photo 2 must be a JPEG, PNG or WebP image." });
    expect(validateRecognizeRequest({ images: [] })).toEqual({ ok: false, message: "Add at least one photo." });
  });

  it("accepts an image exactly at the size limit, and the limits are consistent", () => {
    expect(validateRecognizeRequest({ images: [img({ data: "A".repeat(MAX_IMAGE_BASE64_CHARS) })] }).ok).toBe(true);
    expect(MAX_IMAGE_BASE64_CHARS % 4).toBe(0);
    expect(MAX_REQUEST_BYTES).toBeGreaterThan(MAX_PHOTOS * MAX_IMAGE_BASE64_CHARS);
    expect(MAX_REQUEST_BYTES).toBeLessThan(10 * 1024 * 1024);
  });
});

import { NO_KEY_MESSAGE, STATIC_SITE_MESSAGE, unavailableMessage } from "./recognition";

describe("unavailableMessage", () => {
  it("maps every failed status to a clear, non-crashing message that offers manual entry", () => {
    expect(unavailableMessage(503, { error: "ai_unavailable" })).toBe(NO_KEY_MESSAGE);
    expect(unavailableMessage(404, null)).toBe(STATIC_SITE_MESSAGE);
    expect(unavailableMessage(429, "<html>")).toMatch(/Wait a few minutes/);
    expect(unavailableMessage(502, { message: "Claude's answer could not be read." })).toBe("Claude's answer could not be read. You can still add equipment by hand.");
    expect(unavailableMessage(500, undefined)).toBe("Photo recognition failed (error 500). You can still add equipment by hand.");
    for (const status of [400, 404, 413, 429, 500, 502, 503, 504]) expect(unavailableMessage(status, null)).toMatch(/by hand/);
  });
});
