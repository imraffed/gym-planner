/**
 * Pure search over the equipment taxonomy (name + aliases + id). No React, no browser APIs.
 *
 * Matching: case-, diacritic- and punctuation-insensitive; every query word must match
 * somewhere (AND). Ranking, best first:
 *   exact name/alias > name prefix > every word starts a name word > a word only starts an
 *   alias/id word > a word is only inside a name word > a word is only inside an alias/id word.
 * A multi-word query scores as its weakest word.
 * Ties keep taxonomy order.
 */
import { EQUIPMENT_TYPE_LIST, type EquipmentCategory, type EquipmentType } from "@/shared/equipment-types";

export const CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  free_weight: "Free weights",
  rack_bench: "Racks & benches",
  cable: "Cables",
  selectorized: "Pin-loaded machines",
  plate_loaded: "Plate-loaded machines",
  bodyweight: "Bodyweight stations",
  accessory: "Accessories",
  cardio: "Cardio",
};

/** Display order of categories (the order of CATEGORY_LABELS above). */
export const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS) as EquipmentCategory[];

export interface CategoryGroup {
  category: EquipmentCategory;
  label: string;
  types: EquipmentType[];
}

/** Groups in CATEGORY_ORDER; empty categories are omitted; input order is kept inside a group. */
export function groupByCategory(types: readonly EquipmentType[]): CategoryGroup[] {
  const buckets = new Map<EquipmentCategory, EquipmentType[]>();
  for (const type of types) {
    const list = buckets.get(type.category);
    if (list) list.push(type);
    else buckets.set(type.category, [type]);
  }
  const known: CategoryGroup[] = CATEGORY_ORDER.filter((c) => buckets.has(c)).map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    types: buckets.get(category)!,
  }));
  // A category added to the taxonomy later still shows up (labelled by its key) rather than vanishing.
  const extra: CategoryGroup[] = [...buckets.keys()]
    .filter((c) => !CATEGORY_ORDER.includes(c))
    .map((category) => ({ category, label: category.replace(/_/g, " "), types: buckets.get(category)! }));
  return [...known, ...extra];
}

/** Lowercase, strip diacritics, drop apostrophes, turn every other non-alphanumeric into a space. */
export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/°/g, " degree ")
    .replace(/['’‘`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

interface Field {
  /** Normalized text, words separated by single spaces. */
  text: string;
  /** Text with hyphens deleted instead of spaced ("pull-up bar" -> "pullup bar"). */
  joined: string;
  /** Words of both forms, de-duplicated. */
  words: string[];
}

function makeField(raw: string): Field {
  const text = normalizeText(raw);
  const joined = normalizeText(raw.replace(/(\w)-(?=\w)/g, "$1"));
  const words = [...new Set([...text.split(" "), ...joined.split(" ")])].filter(Boolean);
  return { text, joined, words };
}

interface IndexEntry {
  type: EquipmentType;
  name: Field;
  aliases: Field[];
  id: Field;
}

const indexCache = new WeakMap<readonly EquipmentType[], IndexEntry[]>();
function getIndex(list: readonly EquipmentType[]): IndexEntry[] {
  let index = indexCache.get(list);
  if (!index) {
    index = list.map((type) => ({
      type,
      name: makeField(type.name),
      aliases: type.aliases.map(makeField),
      id: makeField(type.id),
    }));
    indexCache.set(list, index);
  }
  return index;
}

const SCORE = {
  exact: 100,
  namePrefix: 80,
  nameWordPrefix: 60,
  aliasWordPrefix: 50,
  nameSubstring: 40,
  aliasSubstring: 20,
} as const;

const hasPrefix = (field: Field, token: string) => field.words.some((w) => w.startsWith(token));
const hasSubstring = (field: Field, token: string) => field.words.some((w) => w.includes(token));

export interface EquipmentSearchHit {
  type: EquipmentType;
  score: number;
  /** Set when an alias (not the name) is why this matched; the alias as written in the taxonomy. */
  matchedAlias?: string;
}

function scoreEntry(entry: IndexEntry, query: string, queryJoined: string, tokens: string[]): EquipmentSearchHit | null {
  const { type, name, aliases, id } = entry;
  const isExact = (f: Field) => f.text === query || f.joined === query || f.joined === queryJoined;

  if (isExact(name)) return { type, score: SCORE.exact };
  const exactAlias = aliases.findIndex(isExact);
  if (exactAlias >= 0) return { type, score: SCORE.exact, matchedAlias: type.aliases[exactAlias] };
  if (name.text.startsWith(query) || name.joined.startsWith(query)) return { type, score: SCORE.namePrefix };

  let score: number = SCORE.exact;
  const tokensNotInName: string[] = [];
  for (const token of tokens) {
    let best = 0;
    if (hasPrefix(name, token)) best = SCORE.nameWordPrefix;
    else {
      const inName = hasSubstring(name, token);
      if (aliases.some((a) => hasPrefix(a, token)) || hasPrefix(id, token)) best = SCORE.aliasWordPrefix;
      else if (inName) best = SCORE.nameSubstring;
      else if (aliases.some((a) => hasSubstring(a, token)) || hasSubstring(id, token)) best = SCORE.aliasSubstring;
      // A word the name only contains mid-word ("chin" in "machine") is better explained by an alias that starts with it.
      if (!inName || best === SCORE.aliasWordPrefix) tokensNotInName.push(token);
    }
    if (best === 0) return null;
    score = Math.min(score, best);
  }

  if (tokensNotInName.length === 0) return { type, score };
  // Which alias explains the match? Prefer one covering every query word, else the first
  // that covers a word the name does not.
  let aliasIdx = aliases.findIndex((a) => tokens.every((t) => hasSubstring(a, t)));
  if (aliasIdx < 0) aliasIdx = aliases.findIndex((a) => tokensNotInName.some((t) => hasSubstring(a, t)));
  return aliasIdx >= 0 ? { type, score, matchedAlias: type.aliases[aliasIdx] } : { type, score };
}

/** Like searchEquipmentTypes but also says how well, and through which alias, each type matched. */
export function searchEquipmentTypesDetailed(
  query: string,
  list: readonly EquipmentType[] = EQUIPMENT_TYPE_LIST,
): EquipmentSearchHit[] {
  const q = normalizeText(query);
  if (!q) return list.map((type) => ({ type, score: 0 }));
  const qJoined = normalizeText(query.replace(/(\w)-(?=\w)/g, "$1"));
  const tokens = q.split(" ");
  const hits: (EquipmentSearchHit & { order: number })[] = [];
  getIndex(list).forEach((entry, order) => {
    const hit = scoreEntry(entry, q, qJoined, tokens);
    if (hit) hits.push({ ...hit, order });
  });
  hits.sort((a, b) => b.score - a.score || a.order - b.order);
  return hits.map(({ type, score, matchedAlias }) => (matchedAlias ? { type, score, matchedAlias } : { type, score }));
}

/** Ranked matches. An empty (or punctuation-only) query returns everything in taxonomy order. */
export function searchEquipmentTypes(query: string, list: readonly EquipmentType[] = EQUIPMENT_TYPE_LIST): EquipmentType[] {
  return searchEquipmentTypesDetailed(query, list).map((h) => h.type);
}
