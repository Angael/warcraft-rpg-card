/**
 * Why: in-memory handbook index (by id, children, kind, name) plus display helpers (titles, context lines,
 * breadcrumbs, back-references) shared by every wiki view.
 * Use in: wiki pages, quick find, linkify; data loading lives in loadHandbook.ts.
 * Keep out: data imports (keeps this testable) and rules logic.
 */
import { foldText } from "@/lib/fuzzy";
import type {
  ClassEntry,
  EntryKind,
  HandbookChunk,
  HandbookEntry,
  HandbookImage,
} from "@wrpg/handbook";

export {
  BROWSE_KINDS,
  KIND_LABELS,
  KIND_SINGULAR,
} from "./kinds";

export interface HandbookIndex {
  entries: HandbookEntry[];
  byId: Map<string, HandbookEntry>;
  children: Map<string, HandbookEntry[]>;
  byKind: Map<EntryKind, HandbookEntry[]>;
  /** Normalized name → entries (for linking „quoted" names in rules text). */
  byName: Map<string, HandbookEntry[]>;
  /** Hidden search synonyms by entry id (search-aliases.json); merged with `entry.aliases` by search. */
  aliases: Map<string, string[]>;
}

/** A class's crest and the class it belongs to. */
export interface ClassEmblem {
  image: HandbookImage;
  cls: ClassEntry;
}

/** The crest of a class, by class id (undefined for ids without a class entry or crest). */
export function classEmblem(
  hb: HandbookIndex,
  classId: string | undefined,
): ClassEmblem | undefined {
  const cls = classId ? hb.byId.get(classId) : undefined;
  return cls?.kind === "class" && cls.emblem
    ? { image: cls.emblem, cls }
    : undefined;
}

/**
 * The crest standing for a class-bound school: the handbook prints it once before the class's whole school
 * chapter. Schools with art of their own (advanced books, e.g. Księga Tarczownika) keep theirs: undefined.
 */
export function schoolEmblem(
  hb: HandbookIndex,
  e: HandbookEntry,
): ClassEmblem | undefined {
  if (e.kind !== "abilitySchool" || e.images?.length) return undefined;
  return classEmblem(hb, e.classId);
}

/** Folding shared with every app search box (lib/fuzzy). */
export const normalizeName = foldText;

/**
 * Retired IDs point to the entry that now holds their content. Old deep links,
 * saved recents and text links resolve through byId.
 */
export const RETIRED_ENTRY_IDS: Readonly<Record<string, string>> = {
  "table:widzenia_w_ciemnosci_dalszy_ciag": "table:widzenia_w_ciemnosci",
  "origin:plemiona_trolli:trolle_zandalari": "race:trolle_zandalari",
};

export function buildIndex(
  chunks: HandbookChunk[],
  aliasFile?: Record<string, string[]>,
): HandbookIndex {
  const entries: HandbookEntry[] = [];
  const byId = new Map<string, HandbookEntry>();
  const children = new Map<string, HandbookEntry[]>();
  const byKind = new Map<EntryKind, HandbookEntry[]>();
  const byName = new Map<string, HandbookEntry[]>();
  const sorted = [...chunks].sort((a, b) => a.pageStart - b.pageStart);
  for (const chunk of sorted) {
    for (const e of chunk.entries) {
      if (byId.has(e.id)) continue;
      entries.push(e);
      byId.set(e.id, e);
      push(byKind, e.kind, e);
      push(byName, normalizeName(e.name), e);
      if (e.parentId) push(children, e.parentId, e);
    }
  }
  for (const [oldId, newId] of Object.entries(RETIRED_ENTRY_IDS)) {
    const target = byId.get(newId);
    if (target && !byId.has(oldId)) byId.set(oldId, target);
  }
  // Source order follows the page layout, which can put e.g. "Poziom 8" after "Poziom 22"; leveled siblings sort by level.
  for (const list of children.values())
    if (list.every((c) => "level" in c && typeof c.level === "number"))
      list.sort(
        (a, b) =>
          (a as { level: number }).level - (b as { level: number }).level,
      );
  const aliases = new Map<string, string[]>();
  for (const [id, list] of Object.entries(aliasFile ?? {}))
    if (Array.isArray(list))
      aliases.set(
        id,
        list.filter((a) => typeof a === "string"),
      );
  return { entries, byId, children, byKind, byName, aliases };
}

function push<K, V>(map: Map<K, V[]>, key: K, value: V) {
  const list = map.get(key);
  if (list) list.push(value);
  else map.set(key, [value]);
}

/** Ancestors from root to the direct parent. */
export function breadcrumb(
  index: HandbookIndex,
  entry: HandbookEntry,
): HandbookEntry[] {
  const out: HandbookEntry[] = [];
  const seen = new Set<string>();
  let cur = entry.parentId ? index.byId.get(entry.parentId) : undefined;
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    out.unshift(cur);
    cur = cur.parentId ? index.byId.get(cur.parentId) : undefined;
  }
  return out;
}

/**
 * Breadcrumb ancestors with repeated labels removed: when a crumb has the same label as the one before it
 * (kind "Słowa kluczowe" → section "Słowa kluczowe"), only the more specific one stays. `showKind` is false
 * when the first ancestor repeats the kind label.
 */
export function crumbTrail(
  index: HandbookIndex,
  entry: HandbookEntry,
  kindLabel: string,
): { showKind: boolean; ancestors: HandbookEntry[] } {
  const ancestors = breadcrumb(index, entry);
  const label = (e: HandbookEntry) => normalizeName(entryTitle(index, e));
  const kept = ancestors.filter(
    (a, i) =>
      i === ancestors.length - 1 || label(a) !== label(ancestors[i + 1]!),
  );
  const showKind = !kept[0] || label(kept[0]) !== normalizeName(kindLabel);
  return { showKind, ancestors: kept };
}

/** Raw `group` sub-heading of an entry (keywords, creatures), if any. */
export function groupOf(e: HandbookEntry): string | undefined {
  return "group" in e && e.group ? e.group : undefined;
}

/**
 * Display form of a `group` value: ALL-CAPS headings in sentence case, "Title (description)" split so the
 * description can render muted. "GŁÓWNE (decydujące o rodzaju akcji)" → { title: "Główne", note: "decydujące…" }.
 */
export function groupLabel(group: string): { title: string; note?: string } {
  const caps =
    group === group.toLocaleUpperCase("pl") && /\p{L}{2}/u.test(group);
  const text = caps
    ? group.charAt(0) + group.slice(1).toLocaleLowerCase("pl")
    : group;
  const m = /^(.+?)\s*\(([^()]+)\)$/.exec(text);
  return m ? { title: m[1]!, note: m[2]! } : { title: text };
}

/** Entries whose `refs` mention this id ("linked here"). Computed lazily and cached. */
let backrefCache:
  | { index: HandbookIndex; map: Map<string, HandbookEntry[]> }
  | undefined;
export function backrefs(index: HandbookIndex, id: string): HandbookEntry[] {
  if (backrefCache?.index !== index) {
    const map = new Map<string, HandbookEntry[]>();
    for (const e of index.entries)
      for (const r of e.refs ?? []) push(map, r, e);
    backrefCache = { index, map };
  }
  return backrefCache.map.get(id) ?? [];
}

// ---- display context ------------------------------------------------------

const ROMAN = ["", "I", "II", "III", "IV", "V"];
export const roman = (n: number) => ROMAN[n] ?? String(n);

/** Display title: container entries get their parent's name ("Rycerz · Poziom 1"). */
export function entryTitle(index: HandbookIndex, e: HandbookEntry): string {
  if (e.kind === "pathLevel" || e.kind === "talentTier") {
    const p = e.parentId ? index.byId.get(e.parentId) : undefined;
    const label =
      e.kind === "talentTier" ? `Talenty, poziom ${e.level}` : e.name;
    return p ? `${p.name} · ${label}` : label;
  }
  return e.name;
}

/**
 * Short "where does this belong" line: class/path/school/level, for search results and previews.
 * `omit`: titles already shown elsewhere (e.g. the breadcrumb), dropped from the line.
 */
export function entryContext(
  index: HandbookIndex,
  e: HandbookEntry,
  omit: readonly string[] = [],
): string | undefined {
  const get = (id?: string) => (id ? index.byId.get(id) : undefined);
  const parts: string[] = [];
  switch (e.kind) {
    case "ability": {
      const school = get(e.parentId);
      if (school?.kind === "abilitySchool") {
        const cls = get(school.classId);
        if (cls) parts.push(cls.name);
        parts.push(school.name);
      } else if (school) parts.push(school.name);
      if (e.circle) parts.push(`Krąg ${roman(e.circle)}`);
      break;
    }
    case "talent":
      parts.push(get(e.classId)?.name ?? "", `Talent poz. ${e.level}`);
      break;
    case "pathOption":
    case "pathLevel": {
      const path = get(e.classPathId);
      const cls = path?.parentId ? get(path.parentId) : undefined;
      if (cls) parts.push(cls.name);
      if (path) parts.push(path.name);
      if (e.kind === "pathOption") parts.push(`Poziom ${e.level}`);
      break;
    }
    case "talentTier":
      parts.push(get(e.classId)?.name ?? "");
      break;
    case "abilitySchool":
      parts.push(get(e.classId)?.name ?? get(e.parentId)?.name ?? "");
      break;
    case "recipe":
    case "item":
      if (e.category) parts.push(e.category);
      if (get(e.parentId)) parts.push(get(e.parentId)!.name);
      break;
    case "creature":
      if (e.group) parts.push(groupLabel(e.group).title);
      break;
    case "keyword": {
      const group = groupOf(e);
      parts.push(
        group ? groupLabel(group).title : (get(e.parentId)?.name ?? ""),
      );
      break;
    }
    default:
      if (get(e.parentId)) parts.push(get(e.parentId)!.name);
  }
  const skip = new Set(omit.map(normalizeName));
  const out = parts.filter((p) => p && !skip.has(normalizeName(p))).join(" · ");
  return out || undefined;
}

export function pageLabel(e: Pick<HandbookEntry, "page" | "pageEnd">): string {
  return e.pageEnd && e.pageEnd !== e.page
    ? `s. ${e.page}–${e.pageEnd}`
    : `s. ${e.page}`;
}

/** Children counted per kind in first-seen order (tables excluded: they render inline). */
export function childCounts(
  index: HandbookIndex,
  id: string,
): Array<[EntryKind, number]> {
  const counts = new Map<EntryKind, number>();
  for (const c of index.children.get(id) ?? [])
    if (c.kind !== "table") counts.set(c.kind, (counts.get(c.kind) ?? 0) + 1);
  return [...counts];
}
