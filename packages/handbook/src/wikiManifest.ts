/**
 * Projects full handbook entries into compact wiki listing and search data.
 * Use in the index generator and browser wiki code that needs the same projections.
 */
import { stripLinks } from "./links.ts";
import type {
  EntryKind,
  HandbookEntry,
  HandbookImage,
  LabeledFields,
  Page,
} from "./types.ts";
import {
  abilityMeta,
  activationOf,
  bodyText,
  recipeIngredientLists,
} from "./wikiEntryText.ts";

export interface WikiSummary {
  id: string;
  kind: EntryKind;
  name: string;
  /** Index into WikiManifest.files. */
  file: number;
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
  size?: string;
  life?: string;
  rowCount?: number;
  columns?: string[];
  questReward?: string;
  characteristics?: string[];
  ingredientTeaser?: string;
  itemMeta?: string;
  /** Full entry text is loaded from the owning file. */
  text?: never;
}

export interface WikiManifest {
  files: string[];
  retired: Readonly<Record<string, string>>;
  entries: WikiSummary[];
}

/** Arrays align with the manifest rows of this kind, in manifest order. */
export interface WikiSearchShard {
  text: string[];
  /** A blank cell means the row has no snippet or the manifest already carries it. */
  snippets?: string[];
}

export const RETIRED_ENTRY_IDS: Readonly<Record<string, string>> = {
  "table:widzenia_w_ciemnosci_dalszy_ciag": "table:widzenia_w_ciemnosci",
  "origin:plemiona_trolli:trolle_zandalari": "race:trolle_zandalari",
};

export function foldWikiText(text: string): string {
  return text
    .toLocaleLowerCase("pl")
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[„”"'’]/g, "")
    .trim();
}

export function wikiSearchText(entry: HandbookEntry): string {
  const fields =
    entry.kind === "ability" && entry.parentId?.startsWith("abilitySchool:")
      ? entry.fields
      : undefined;
  const stats = Object.entries(fields ?? {}).map(
    ([label, value]) => `${label}: ${value}`,
  );
  return foldWikiText(stripLinks([entry.text, ...stats].join(" ")));
}

export function wikiDuplicateKey(
  entry: Pick<HandbookEntry, "kind" | "name">,
  text: string,
): string {
  return text.length >= 40
    ? `t|${entry.kind}|${text}`
    : `${foldWikiText(entry.name)}|${text}`;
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
  file: number,
  extraAliases: readonly string[] = [],
  snippetText = wikiSnippetText(entry),
): WikiSummary {
  const aliases = [...new Set([...(entry.aliases ?? []), ...extraAliases])];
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
    file,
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
