/**
 * Why: projects full handbook entries into the wiki's listing rows (snippets, list meta, fallback
 * stats, duplicate groups) and search text, built once from the eager handbook entries.
 * Use in: wikiIndex.ts (the summary index) and search/listing code needing the same projections.
 * Keep out: React, data imports.
 */
import { foldText } from "@/lib/fuzzy";
import {
  type EntryKind,
  type HandbookEntry,
  type HandbookImage,
  type LabeledFields,
  type Page,
  stripLinks,
} from "@wrpg/handbook";
import { buildBackrefs, buildEntryLookups } from "./entryLookups";
import {
  abilityMeta,
  activationOf,
  bodyText,
  recipeIngredientLists,
} from "./entryText";

export interface WikiSummary {
  id: string;
  kind: EntryKind;
  name: string;
  /** Marks a listing row (full entries have `text`). */
  summary: true;
  page: Page;
  pageEnd?: Page;
  parentId?: string;
  classId?: string;
  classPathId?: string;
  group?: string;
  category?: string;
  level?: number;
  circle?: number;
  activation?: string;
  puCost?: number;
  fallbackActivation?: string;
  fallbackPuCost?: number;
  refs?: string[];
  aliases?: string[];
  duplicateGroup?: string;
  image?: HandbookImage;
  emblem?: HandbookImage;
  snippet?: string;
  fields?: LabeledFields;
  type?: string;
  size?: string;
  life?: string;
  rowCount?: number;
  columns?: string[];
  questReward?: string;
  characteristics?: string[];
  ingredientTeaser?: string;
  itemMeta?: string;
  /** Full entry text lives on the entry (`wikiIndex` › `getEntry`). */
  text?: never;
}

export const RETIRED_ENTRY_IDS: Readonly<Record<string, string>> = {
  "table:widzenia_w_ciemnosci_dalszy_ciag": "table:widzenia_w_ciemnosci",
  "origin:plemiona_trolli:trolle_zandalari": "race:trolle_zandalari",
  "rule:zasady_walki_na_wierzchowcu": "rule:suplement_wierzchowcow",
  "rule:zasady_walki_na_zwierzecym_towarzyszu": "rule:suplement_wierzchowcow",
};

export function wikiSearchText(entry: HandbookEntry): string {
  const fields =
    entry.kind === "ability" && entry.parentId?.startsWith("abilitySchool:")
      ? entry.fields
      : undefined;
  const stats = Object.entries(fields ?? {}).map(
    ([label, value]) => `${label}: ${value}`,
  );
  return foldText(stripLinks([entry.text, ...stats].join(" ")));
}

export function wikiDuplicateKey(
  entry: Pick<HandbookEntry, "kind" | "name">,
  text: string,
): string {
  return text.length >= 40
    ? `t|${entry.kind}|${text}`
    : `${foldText(entry.name)}|${text}`;
}

export function stripWikiMarkup(text: string): string {
  return stripLinks(text)
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^\s*#{2,4}\s+/gm, "");
}

export function clipWikiSnippet(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function wikiSnippetText(entry: HandbookEntry): string {
  return stripWikiMarkup(bodyText(entry)).replace(/\s+/g, " ").trim();
}

const SNIPPET_KINDS = new Set<EntryKind>([
  "keyword",
  "rule",
  "ingredient",
  "supplement",
  "origin",
  "skill",
]);

const LISTING_FIELDS: Partial<Record<EntryKind, string[]>> = {
  race: ["Przynależność", "Rozmiar"],
  class: ["Dostępny typ pancerza"],
  ingredient: ["Pospolitość", "Teren"],
};

function listingFields(entry: HandbookEntry): LabeledFields | undefined {
  if (!("fields" in entry) || !entry.fields) return undefined;
  const fields = Object.fromEntries(
    (LISTING_FIELDS[entry.kind] ?? []).flatMap((key) => {
      const value = entry.fields?.[key];
      return value === undefined ? [] : [[key, value]];
    }),
  );
  return Object.keys(fields).length ? fields : undefined;
}

function ingredientTeaser(entry: Extract<HandbookEntry, { kind: "recipe" }>) {
  const lists = recipeIngredientLists(entry);
  return lists.length > 1
    ? `Warianty składników (${lists.length})`
    : lists[0]?.slice(0, 3).join(", ");
}

export function wikiSummary(
  entry: HandbookEntry,
  extraAliases: readonly string[] = [],
): WikiSummary {
  const aliases = [...new Set([...(entry.aliases ?? []), ...extraAliases])];
  const snippetText = wikiSnippetText(entry);
  const snippetLength =
    entry.kind === "classPath" || entry.kind === "abilitySchool"
      ? 160
      : entry.kind === "ability" && entry.parentId?.startsWith("origin:")
        ? 150
        : SNIPPET_KINDS.has(entry.kind)
          ? 120
          : 0;
  const activation = "activation" in entry ? entry.activation : undefined;
  return {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
    summary: true,
    page: entry.page,
    pageEnd: entry.pageEnd,
    parentId: entry.parentId,
    classId: "classId" in entry ? entry.classId : undefined,
    classPathId: "classPathId" in entry ? entry.classPathId : undefined,
    group: "group" in entry ? entry.group : undefined,
    category: "category" in entry ? entry.category : undefined,
    level: "level" in entry ? entry.level : undefined,
    circle: entry.kind === "ability" ? entry.circle : undefined,
    activation,
    puCost: entry.puCost,
    fallbackActivation: activation == null ? activationOf(entry) : undefined,
    fallbackPuCost:
      entry.puCost == null ? abilityMeta(entry).puCost : undefined,
    refs: entry.refs?.length ? entry.refs : undefined,
    aliases: aliases.length ? aliases : undefined,
    image: entry.images?.[0],
    emblem: entry.kind === "class" ? entry.emblem : undefined,
    snippet:
      snippetLength && snippetText
        ? clipWikiSnippet(snippetText, snippetLength)
        : undefined,
    fields: listingFields(entry),
    type: entry.kind === "creature" ? entry.type : undefined,
    size: entry.kind === "creature" ? entry.size : undefined,
    life: entry.kind === "creature" ? entry.stats?.Życie : undefined,
    rowCount: entry.kind === "table" ? entry.rows.length : undefined,
    columns: entry.kind === "table" ? entry.columns : undefined,
    questReward: entry.quest?.reward,
    characteristics: entry.kind === "skill" ? entry.characteristics : undefined,
    ingredientTeaser:
      entry.kind === "recipe" ? ingredientTeaser(entry) : undefined,
    itemMeta:
      entry.kind === "item"
        ? Object.entries(entry.fields ?? {})
            .filter(([label]) => label !== "Nazwa")
            .map(([, value]) => value.trim())
            .filter((value) => value.length > 0 && value.length <= 40)
            .join(" · ") || undefined
        : undefined,
  };
}

/** Summary rows with shared lookups; entries with the same search text share a `duplicateGroup`. */
export function buildWikiIndex(
  entries: readonly HandbookEntry[],
  aliases: Readonly<Record<string, readonly string[]>> = {},
) {
  const firstInGroup = new Map<string, WikiSummary>();
  const searchText = new Map<string, string>();
  const summaries = entries.map((entry) => {
    const summary = wikiSummary(entry, aliases[entry.id]);
    const text = wikiSearchText(entry);
    searchText.set(entry.id, text);
    const key = wikiDuplicateKey(entry, text);
    const first = firstInGroup.get(key);
    if (first) {
      first.duplicateGroup = first.id;
      summary.duplicateGroup = first.id;
    } else firstInGroup.set(key, summary);
    return summary;
  });
  const lookups = buildEntryLookups(summaries, RETIRED_ENTRY_IDS);
  return {
    ...lookups,
    /** Folded full text per entry id, for list filters. */
    searchText,
    backrefs: buildBackrefs(lookups.entries),
  };
}

export type WikiIndex = ReturnType<typeof buildWikiIndex>;
