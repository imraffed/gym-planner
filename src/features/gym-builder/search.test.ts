import { describe, expect, it } from "vitest";
import { EQUIPMENT_TYPE_LIST, type EquipmentCategory, type EquipmentType } from "@/shared/equipment-types";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  groupByCategory,
  normalizeText,
  searchEquipmentTypes,
  searchEquipmentTypesDetailed,
} from "./search";

const ids = (q: string) => searchEquipmentTypes(q).map((t) => t.id);
const first = (q: string) => ids(q)[0];

describe("normalizeText", () => {
  it("lowercases, strips diacritics and punctuation", () => {
    expect(normalizeText("  Pull-Up  BAR ")).toBe("pull up bar");
    expect(normalizeText("Captain's chair / leg raise")).toBe("captains chair leg raise");
    expect(normalizeText("Écho bïke")).toBe("echo bike");
    expect(normalizeText("45° sled")).toBe("45 degree sled");
    expect(normalizeText("!!! ---")).toBe("");
  });
});

describe("searchEquipmentTypes", () => {
  it("returns everything in taxonomy order for an empty query", () => {
    expect(searchEquipmentTypes("")).toEqual(EQUIPMENT_TYPE_LIST);
    expect(searchEquipmentTypes("   ")).toEqual(EQUIPMENT_TYPE_LIST);
    expect(searchEquipmentTypes("--")).toEqual(EQUIPMENT_TYPE_LIST);
    expect(searchEquipmentTypes("")).not.toBe(EQUIPMENT_TYPE_LIST); // a copy, safe to mutate
  });

  it("returns [] when nothing matches", () => {
    expect(searchEquipmentTypes("zzzz")).toEqual([]);
    expect(searchEquipmentTypes("leg xylophone")).toEqual([]);
  });

  it("finds types by alias", () => {
    expect(first("db")).toBe("dumbbells");
    expect(first("trx")).toBe("suspension-trainer");
    expect(first("ghd")).toBe("glute-ham-raise");
    expect(first("prowler")).toBe("sled");
    expect(first("gravitron")).toBe("assisted-pullup-dip-machine");
    expect(first("concept2")).toBe("rowing-ergometer");
    expect(first("stairmaster")).toBe("stair-climber");
    expect(first("functional trainer")).toBe("cable-crossover");
    expect(first("landmine")).toBe("t-bar-row");
  });

  it("is case-insensitive", () => {
    expect(first("TRX")).toBe("suspension-trainer");
    expect(first("SMITH")).toBe("smith-machine");
    expect(ids("DumbBells")).toEqual(["dumbbells"]);
  });

  it("is diacritic- and punctuation-insensitive", () => {
    expect(first("smíth")).toBe("smith-machine");
    expect(first("captains chair")).toBe("captains-chair");
    expect(first("captain's chair")).toBe("captains-chair");
    expect(first("pull up bar")).toBe("pull-up-bar");
    expect(first("pull-up bar")).toBe("pull-up-bar");
    expect(first("pullup bar")).toBe("pull-up-bar");
    expect(first("t bar")).toBe("t-bar-row");
    expect(first("tbar")).toBe("t-bar-row");
    expect(first("chin up")).toBe("pull-up-bar");
    expect(first("iso lateral")).toBe("plate-loaded-row");
    expect(ids("45 degree")).toContain("leg-press-machine");
    expect(ids("45°")).toContain("leg-press-machine");
    expect(ids("45°")).toContain("roman-chair");
  });

  it("requires every word to match (AND), in any order", () => {
    expect(ids("hammer row")).toEqual(["plate-loaded-row"]);
    expect(ids("row hammer")).toEqual(["plate-loaded-row"]);
    expect(ids("hammer")).toEqual(["plate-loaded-chest-press", "plate-loaded-row"]);
    expect(ids("hammer chest")).toEqual(["plate-loaded-chest-press"]);
    expect(ids("leg curl")).toEqual(["seated-leg-curl-machine", "lying-leg-curl-machine"]);
    expect(ids("incline press")).toEqual(
      expect.arrayContaining(["incline-bench-press-station", "plate-loaded-incline-press"]),
    );
  });

  it('"leg" returns all the leg machines', () => {
    const res = ids("leg");
    for (const id of [
      "leg-extension-machine",
      "seated-leg-curl-machine",
      "lying-leg-curl-machine",
      "leg-press-machine",
      "captains-chair",
    ]) {
      expect(res).toContain(id);
    }
    // name-prefix matches come before matches on a later word
    expect(res.indexOf("leg-extension-machine")).toBeLessThan(res.indexOf("seated-leg-curl-machine"));
    expect(res.indexOf("leg-press-machine")).toBeLessThan(res.indexOf("lying-leg-curl-machine"));
  });

  it("matches prefixes and substrings", () => {
    expect(first("smith")).toBe("smith-machine");
    expect(first("smi")).toBe("smith-machine");
    expect(first("dumb")).toBe("dumbbells");
    expect(ids("bell")).toEqual(expect.arrayContaining(["barbell", "dumbbells", "kettlebells", "fixed-barbells"]));
    expect(ids("mill")).toEqual(["treadmill"]);
    expect(ids("curl")).toEqual(
      expect.arrayContaining(["ez-curl-bar", "preacher-bench", "biceps-curl-machine", "seated-leg-curl-machine"]),
    );
  });

  it("matches the id when name and aliases do not", () => {
    expect(ids("selectorized")).toContain("row-machine-selectorized");
    expect(ids("ergometer")).toEqual(["rowing-ergometer", "ski-ergometer"]);
  });

  describe("ranking", () => {
    it("exact alias beats a substring hit elsewhere", () => {
      const kb = ids("kb");
      expect(kb[0]).toBe("kettlebells");
      expect(kb).toContain("glute-kickback-machine"); // "kic-kb-ack": substring, ranked after
    });

    it("exact alias beats name matches that come earlier in the taxonomy", () => {
      const rower = ids("rower");
      expect(rower[0]).toBe("rowing-ergometer");
      const bar = ids("bar");
      expect(bar[0]).toBe("barbell"); // alias "bar"
      expect(bar).toEqual(expect.arrayContaining(["ez-curl-bar", "trap-bar", "pull-up-bar", "dip-station", "t-bar-row"]));
    });

    it("exact name beats everything", () => {
      expect(first("flat bench")).toBe("flat-bench");
      expect(first("treadmill")).toBe("treadmill");
      expect(first("Dip bars")).toBe("dip-station");
    });

    it("name prefix > word prefix > substring > alias", () => {
      const res = ids("row");
      // name prefix
      expect(res[0]).toBe("rowing-ergometer");
      // word prefix in the name
      const wordPrefix = res.indexOf("seated-cable-row-machine");
      const plateRow = res.indexOf("plate-loaded-row");
      expect(wordPrefix).toBeGreaterThan(0);
      expect(plateRow).toBeGreaterThan(0);

      const bench = ids("bench");
      // "Bench press station" (name prefix) before "Flat bench" (word prefix)
      expect(bench[0]).toBe("bench-press-station");
      expect(bench.indexOf("flat-bench")).toBeGreaterThan(0);
      // "roman-chair" only matches through alias "hyperextension bench": after all name matches
      expect(bench.indexOf("roman-chair")).toBeGreaterThan(bench.indexOf("preacher-bench"));

      const press = ids("press");
      // substring-in-name does not outrank word prefix: every "press" word-prefix hit keeps taxonomy order
      expect(press.indexOf("bench-press-station")).toBeLessThan(press.indexOf("chest-press-machine"));

      const ell = ids("ell");
      // name prefix "Elliptical" first, then substring hits (barbell, dumbbells...)
      expect(ell[0]).toBe("elliptical");
      expect(ell).toContain("barbell");
    });

    it("keeps taxonomy order between equally good matches", () => {
      expect(ids("hip")).toEqual(["hip-thrust-machine", "hip-abduction-machine", "hip-adduction-machine"].sort((a, b) => {
        const order = EQUIPMENT_TYPE_LIST.map((t) => t.id);
        return order.indexOf(a) - order.indexOf(b);
      }));
    });
  });

  it("reports the alias that caused a match, and only then", () => {
    const hit = (q: string, id: string) => searchEquipmentTypesDetailed(q).find((h) => h.type.id === id);
    expect(hit("db", "dumbbells")?.matchedAlias).toBe("db");
    expect(hit("trx", "suspension-trainer")?.matchedAlias).toBe("trx");
    expect(hit("hammer row", "plate-loaded-row")?.matchedAlias).toBe("hammer strength row");
    expect(hit("spin", "stationary-bike")?.matchedAlias).toBe("spin bike");
    expect(hit("recumbent", "stationary-bike")?.matchedAlias).toBe("recumbent bike");
    expect(hit("smith", "smith-machine")?.matchedAlias).toBeUndefined();
    expect(hit("leg", "leg-press-machine")?.matchedAlias).toBeUndefined();
    expect(hit("selectorized", "row-machine-selectorized")?.matchedAlias).toBeUndefined(); // id match
    expect(searchEquipmentTypesDetailed("").every((h) => h.matchedAlias === undefined)).toBe(true);
  });

  it("searches a custom list", () => {
    const list: EquipmentType[] = [
      { id: "a-thing", name: "Alpha thing", category: "cardio", aliases: ["zed"] },
      { id: "b-thing", name: "Beta thing", category: "cable", aliases: [] },
    ];
    expect(searchEquipmentTypes("zed", list).map((t) => t.id)).toEqual(["a-thing"]);
    expect(searchEquipmentTypes("thing", list).map((t) => t.id)).toEqual(["a-thing", "b-thing"]);
    expect(searchEquipmentTypes("treadmill", list)).toEqual([]);
    expect(searchEquipmentTypes("", list)).toEqual(list);
  });

  it("every taxonomy entry is findable by its own name and each alias", () => {
    for (const type of EQUIPMENT_TYPE_LIST) {
      expect(ids(type.name), type.name).toContain(type.id);
      for (const alias of type.aliases) expect(ids(alias), alias).toContain(type.id);
    }
  });
});

describe("groupByCategory", () => {
  it("has a human label for every category in the taxonomy", () => {
    const cats = new Set<EquipmentCategory>(EQUIPMENT_TYPE_LIST.map((t) => t.category));
    for (const c of cats) expect(CATEGORY_LABELS[c]).toBeTruthy();
    expect(CATEGORY_LABELS).toEqual({
      free_weight: "Free weights",
      rack_bench: "Racks & benches",
      cable: "Cables",
      selectorized: "Pin-loaded machines",
      plate_loaded: "Plate-loaded machines",
      bodyweight: "Bodyweight stations",
      accessory: "Accessories",
      cardio: "Cardio",
    });
  });

  it("groups the whole taxonomy in display order without losing anything", () => {
    const groups = groupByCategory(EQUIPMENT_TYPE_LIST);
    expect(groups.map((g) => g.category)).toEqual(CATEGORY_ORDER);
    expect(groups.map((g) => g.label)).toEqual([
      "Free weights",
      "Racks & benches",
      "Cables",
      "Pin-loaded machines",
      "Plate-loaded machines",
      "Bodyweight stations",
      "Accessories",
      "Cardio",
    ]);
    expect(groups.reduce((n, g) => n + g.types.length, 0)).toBe(EQUIPMENT_TYPE_LIST.length);
    for (const g of groups) for (const t of g.types) expect(t.category).toBe(g.category);
  });

  it("omits empty categories and keeps input order inside a group", () => {
    const groups = groupByCategory(searchEquipmentTypes("leg"));
    expect(groups.every((g) => g.types.length > 0)).toBe(true);
    const pin = groups.find((g) => g.category === "selectorized")!;
    expect(pin.types[0].id).toBe("leg-extension-machine");
    expect(groups.map((g) => g.category)).toEqual(["selectorized", "bodyweight"]);
    expect(groupByCategory([])).toEqual([]);
  });
});
