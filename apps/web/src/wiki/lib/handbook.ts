/**
 * Why: in-memory handbook index (by id, children, kind, name) plus display helpers (titles, context lines,
 * breadcrumbs) shared by every wiki view.
 * Use in: wiki pages, quick find and linkify with either summary rows or full entries.
 * Keep out: data imports (keeps this testable) and rules logic.
 */
import type { EntryKind, HandbookEntry, HandbookImage } from "@wrpg/handbook";

import { buildEntryLookups, normalizeName } from "./entryLookups";
import { RETIRED_ENTRY_IDS, type WikiSummary } from "./wikiSummary";

export { normalizeName };

export { KIND_SINGULAR } from "./kinds";

export interface HandbookIndex {
  entries: HandbookEntry[];
  byId: Map<string, HandbookEntry>;
  children: Map<string, HandbookEntry[]>;
  byKind: Map<EntryKind, HandbookEntry[]>;
  /** Normalized name → entries (for linking „quoted" names in rules text). */
  byName: Map<string, HandbookEntry[]>;
  /** Hidden search synonyms by entry id (content/searchAliases.ts); merged with `entry.aliases` by search. */
  aliases: Map<string, string[]>;
}

/** Shared display fields for full entries and summary rows. */
export type WikiEntry = HandbookEntry | WikiSummary;
type EntryById = { byId: ReadonlyMap<string, WikiEntry> };

/** A class's crest and the class it belongs to. */
export interface ClassEmblem {
  image: HandbookImage;
  cls: WikiEntry;
}

/** The crest of a class, by class id (undefined for ids without a class entry or crest). */
export function classEmblem(
  hb: EntryById,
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
  hb: EntryById,
  e: WikiEntry,
): ClassEmblem | undefined {
  if (e.kind !== "abilitySchool" || firstImage(e)) return undefined;
  return classEmblem(hb, e.classId);
}

/** First illustration, available on both full entries and summary rows. */
export function firstImage(entry: WikiEntry): HandbookImage | undefined {
  return "summary" in entry ? entry.image : entry.images?.[0];
}

export function buildIndex(
  sourceEntries: readonly HandbookEntry[],
  aliasFile?: Readonly<Record<string, readonly string[]>>,
): HandbookIndex {
  const aliases = new Map<string, string[]>();
  for (const [id, list] of Object.entries(aliasFile ?? {}))
    if (Array.isArray(list))
      aliases.set(
        id,
        list.filter((a) => typeof a === "string"),
      );
  return { ...buildEntryLookups(sourceEntries, RETIRED_ENTRY_IDS), aliases };
}

/** Ancestors from root to the direct parent. */
export function breadcrumb<Entry extends WikiEntry>(
  index: { byId: ReadonlyMap<string, Entry> },
  entry: WikiEntry,
): Entry[] {
  const out: Entry[] = [];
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
export function crumbTrail<Entry extends WikiEntry>(
  index: { byId: ReadonlyMap<string, Entry> },
  entry: WikiEntry,
  kindLabel: string,
): { showKind: boolean; ancestors: Entry[] } {
  const ancestors = breadcrumb(index, entry);
  const label = (e: WikiEntry) => normalizeName(entryTitle(index, e));
  const kept = ancestors.filter(
    (a, i) =>
      i === ancestors.length - 1 || label(a) !== label(ancestors[i + 1]!),
  );
  const showKind = !kept[0] || label(kept[0]) !== normalizeName(kindLabel);
  return { showKind, ancestors: kept };
}

/** Raw `group` sub-heading of an entry (keywords, creatures), if any. */
export function groupOf(e: WikiEntry): string | undefined {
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

// ---- display context ------------------------------------------------------

const ROMAN = ["", "I", "II", "III", "IV", "V"];
export const roman = (n: number) => ROMAN[n] ?? String(n);

/** Display title: container entries get their parent's name ("Rycerz · Poziom 1"). */
export function entryTitle(index: EntryById, e: WikiEntry): string {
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
  index: EntryById,
  e: WikiEntry,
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
  index: { children: ReadonlyMap<string, readonly WikiEntry[]> },
  id: string,
): Array<[EntryKind, number]> {
  const counts = new Map<EntryKind, number>();
  for (const c of index.children.get(id) ?? [])
    if (c.kind !== "table") counts.set(c.kind, (counts.get(c.kind) ?? 0) + 1);
  return [...counts];
}

const andList = new Intl.ListFormat("pl", { type: "conjunction" });

/** When a class or path gives talents: "na poziomach 5, 10, 15, 20 i 25"; undefined when it has none. */
export function talentLevelsLabel(
  index: { children: ReadonlyMap<string, readonly WikiEntry[]> },
  id: string,
): string | undefined {
  const levels = (index.children.get(id) ?? [])
    .flatMap((c) => (c.kind === "talentTier" && c.level ? [c.level] : []))
    .sort((a, b) => a - b);
  if (!levels.length) return undefined;
  return `na ${levels.length === 1 ? "poziomie" : "poziomach"} ${andList.format(levels.map(String))}`;
}
