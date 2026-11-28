/**
 * Why: per-kind setup of the wiki finder pages (WikiFinderPage): which select filters a kind offers, how its list
 * can be grouped and what the muted second line of a row says. Kinds without a config keep the plain grouped
 * list (WikiKindPage): classes (11, cards read better), skills, ingredients, supplements (short lists), rules
 * (prose read in chapter order) and tables (too wide for a side pane).
 * Use in: WikiKindPage (does this kind have a finder?) and WikiFinderPage (rendering it).
 * Keep out: React and rendering; search ranking (lib/search).
 */
import type { EntryKind, HandbookEntry } from "@wrpg/handbook";
import { itemMetaLine } from "../components/Entry";
import { entryMetaLine } from "../lib/entryMeta";
import {
  type HandbookIndex,
  entryContext,
  entryTitle,
  groupLabel,
  groupOf,
  roman,
} from "../lib/handbook";
import { kindHref } from "../lib/kinds";

/** From this width finder kinds show list + entry side by side, and entry pages redirect there. */
export const FINDER_MIN_WIDTH = "(min-width: 1024px)";

/** An entry opened inside its kind's finder (desktop). */
export function finderHref(kind: EntryKind, id: string, anchor = ""): string {
  return `${kindHref(kind)}?id=${encodeURIComponent(id)}${anchor ? `#${anchor}` : ""}`;
}

/** A select filter backed by a URL param. An entry may carry several values (e.g. "Horda lub Neutralne"). */
export interface FinderFilterDef {
  /** URL search param, e.g. "klasa". */
  param: string;
  /** Shown inside the select, before the value. */
  label: string;
  valuesOf: (e: HandbookEntry, hb: HandbookIndex) => string[];
  labelOf?: (value: string, hb: HandbookIndex) => string;
  /** Option order; default: first appearance in book order. */
  sort?: (a: string, b: string, hb: HandbookIndex) => number;
}

export interface FinderGroupHead {
  title: string;
  note?: string;
  /** Entry the group stands for (school, race, table…): linked from the group header. */
  linkId?: string;
}

export interface FinderGroupingDef {
  /** `?grupuj=` value; the first grouping is the default and stays out of the URL. */
  value: string;
  label: string;
  keyOf: (e: HandbookEntry, hb: HandbookIndex) => string;
  headOf: (key: string, hb: HandbookIndex) => FinderGroupHead;
  /** Group order without a query; default: first appearance (book order). Searching keeps best hit first. */
  sort?: (a: string, b: string, hb: HandbookIndex) => number;
  /** Link target derived from the group's entries when the key alone can't name one. */
  linkOfItems?: (items: HandbookEntry[]) => string | undefined;
}

export interface KindFinderConfig {
  placeholder: string;
  filters: FinderFilterDef[];
  /** Empty: a flat list. Otherwise "Bez grupowania" is appended as the last option. */
  groupings: FinderGroupingDef[];
  /** Row second line. `grouping` is the active grouping value ("" = none). */
  meta: (
    e: HandbookEntry,
    hb: HandbookIndex,
    grouping: string,
  ) => string | undefined;
}

export const NO_GROUPING = "brak";

const nameOf = (hb: HandbookIndex, id: string | undefined) =>
  (id && hb.byId.get(id)?.name) || "Inne";
const parentHead = (key: string, hb: HandbookIndex): FinderGroupHead => {
  const p = key ? hb.byId.get(key) : undefined;
  return p ? { title: entryTitle(hb, p), linkId: p.id } : { title: "Inne" };
};
const byNumber = (a: string, b: string) =>
  (Number(a) || Number.POSITIVE_INFINITY) -
  (Number(b) || Number.POSITIVE_INFINITY);
const join = (...parts: Array<string | false | undefined | null>) =>
  parts.filter(Boolean).join(" · ") || undefined;

/**
 * Class name for a `classId`. Advanced-book talents point at ids with no class entry ("class:rycerz_smierci"):
 * fall back to the class path with that slug ("Rycerz Śmierci"), then to the slug itself.
 */
function classLabel(hb: HandbookIndex, id: string): string {
  const own = hb.byId.get(id)?.name;
  if (own) return own;
  const slug = id.replace(/^class:/, "");
  const path = (hb.byKind.get("classPath") ?? []).find((p) =>
    p.id.endsWith(`:${slug}`),
  );
  if (path) return path.name;
  const words = slug.replace(/_/g, " ");
  return words.charAt(0).toLocaleUpperCase("pl") + words.slice(1);
}

const classIdOf = (e: HandbookEntry) =>
  "classId" in e && e.classId ? e.classId : "";
const ADVANCED = "zaawansowane";
const classFilter = (
  valuesOf: (e: HandbookEntry) => string = classIdOf,
): FinderFilterDef => ({
  param: "klasa",
  label: "Klasa",
  valuesOf: (e) => [valuesOf(e) || ADVANCED],
  labelOf: (v, hb) =>
    v === ADVANCED ? "Księgi zaawansowane" : classLabel(hb, v),
});
const classGrouping = (
  valuesOf: (e: HandbookEntry) => string = classIdOf,
): FinderGroupingDef => ({
  value: "klasa",
  label: "Klasa",
  keyOf: (e) => valuesOf(e) || ADVANCED,
  headOf: (k, hb) =>
    k === ADVANCED
      ? { title: "Księgi zaawansowane" }
      : { title: classLabel(hb, k), linkId: hb.byId.has(k) ? k : undefined },
});
const parentGrouping = (value: string, label: string): FinderGroupingDef => ({
  value,
  label,
  keyOf: (e) => e.parentId ?? "",
  headOf: parentHead,
});

/* ---------- abilities ---------- */

/** Where an ability comes from: its class (via school), "advanced books", or race/origin/creature/other. */
function abilitySource(e: HandbookEntry, hb: HandbookIndex): string {
  const parent = e.parentId ? hb.byId.get(e.parentId) : undefined;
  if (parent?.kind === "abilitySchool") return parent.classId || ADVANCED;
  if (
    parent?.kind === "race" ||
    parent?.kind === "origin" ||
    parent?.kind === "creature"
  )
    return parent.kind;
  return "inne";
}
const SOURCE_LABELS: Record<string, string> = {
  [ADVANCED]: "Księgi zaawansowane",
  race: "Rasy",
  origin: "Pochodzenia",
  creature: "Istoty",
  inne: "Inne",
};
/** Class schools first (the bulk), then advanced books, races, origins, creatures, the rest; book order inside. */
const SOURCE_RANK = (source: string) =>
  source.startsWith("class:")
    ? 0
    : [ADVANCED, "race", "origin", "creature"].indexOf(source) + 1 || 5;
const bySource = (a: string, b: string) => SOURCE_RANK(a) - SOURCE_RANK(b);
const circleOf = (e: HandbookEntry) =>
  e.kind === "ability" && e.circle ? String(e.circle) : "";
const activationsOf = (e: HandbookEntry) => {
  const a = "activation" in e ? e.activation : undefined;
  return a ? a.split("/").map((x) => x.trim()) : [];
};
const puOf = (e: HandbookEntry) =>
  e.puCost === undefined ? undefined : `${e.puCost} PU`;

const ability: KindFinderConfig = {
  placeholder: "Szukaj: kula ognia, leczenie, szarża…",
  filters: [
    {
      param: "zrodlo",
      label: "Źródło",
      valuesOf: (e, hb) => [abilitySource(e, hb)],
      labelOf: (v, hb) => SOURCE_LABELS[v] ?? nameOf(hb, v),
      sort: bySource,
    },
    {
      param: "krag",
      label: "Krąg",
      valuesOf: (e) => [circleOf(e)],
      labelOf: (v) => (v ? `Krąg ${roman(Number(v))}` : "Bez kręgu"),
      sort: byNumber,
    },
    {
      param: "akt",
      label: "Aktywacja",
      valuesOf: (e) => activationsOf(e),
    },
  ],
  groupings: [
    {
      ...parentGrouping("szkola", "Szkoła"),
      // "Wojownik · Furia": school names repeat across classes ("Oręż"…).
      headOf: (k, hb) => {
        const head = parentHead(k, hb);
        const p = hb.byId.get(k);
        const cls =
          p?.kind === "abilitySchool" && p.classId
            ? hb.byId.get(p.classId)?.name
            : undefined;
        return cls ? { ...head, title: `${cls} · ${head.title}` } : head;
      },
      // Rank a group by its source (the parent's own source: school → class, race, origin…).
      sort: (a, b, hb) => {
        const src = (id: string) => {
          const p = hb.byId.get(id);
          if (p?.kind === "abilitySchool") return p.classId || ADVANCED;
          return p?.kind ?? "inne";
        };
        return bySource(src(a), src(b));
      },
    },
    {
      value: "krag",
      label: "Krąg",
      keyOf: (e) => circleOf(e),
      headOf: (k) => ({ title: k ? `Krąg ${roman(Number(k))}` : "Bez kręgu" }),
      sort: byNumber,
    },
  ],
  meta: (e, hb, grouping) => {
    const act = "activation" in e ? e.activation : undefined;
    const circle = circleOf(e);
    return grouping === "szkola"
      ? join(act, circle && `Krąg ${roman(Number(circle))}`, puOf(e))
      : join(entryContext(hb, e), act, puOf(e));
  },
};

/* ---------- talents ---------- */

const levelOf = (e: HandbookEntry) =>
  "level" in e && typeof e.level === "number" ? String(e.level) : "";

const talent: KindFinderConfig = {
  placeholder: "Szukaj talentu…",
  filters: [
    classFilter(),
    {
      param: "poziom",
      label: "Poziom",
      valuesOf: (e) => [levelOf(e)],
      labelOf: (v) => (v ? `Poziom ${v}` : "Inne"),
      sort: byNumber,
    },
  ],
  groupings: [
    {
      ...parentGrouping("prog", "Klasa i poziom"),
      // Tiers without a class entry title as just "Talenty, poziom 5": name the class from the tier.
      headOf: (k, hb) => {
        const head = parentHead(k, hb);
        const tier = hb.byId.get(k);
        return tier && !head.title.includes(" · ")
          ? {
              ...head,
              title: `${classLabel(hb, classIdOf(tier))} · ${head.title}`,
            }
          : head;
      },
    },
    {
      value: "poziom",
      label: "Poziom",
      keyOf: levelOf,
      headOf: (k) => ({ title: k ? `Poziom ${k}` : "Inne" }),
      sort: byNumber,
    },
  ],
  meta: (e, hb, grouping) => {
    const act = "activation" in e ? e.activation : undefined;
    return grouping === "prog"
      ? join(act, puOf(e))
      : join(classLabel(hb, classIdOf(e)), act, puOf(e));
  },
};

/* ---------- creatures, keywords: `group` sections ---------- */

const sectionOf = (e: HandbookEntry) => groupOf(e) ?? "";
const sectionTitle = (k: string) => (k ? groupLabel(k).title : "Inne");

const creature: KindFinderConfig = {
  placeholder: "Szukaj istoty: wilk, imp, golem…",
  filters: [
    {
      param: "sekcja",
      label: "Sekcja",
      valuesOf: (e) => [sectionOf(e)],
      labelOf: sectionTitle,
    },
  ],
  groupings: [
    {
      value: "sekcja",
      label: "Sekcja",
      keyOf: sectionOf,
      headOf: (k) => (k ? groupLabel(k) : { title: "Inne" }),
    },
  ],
  meta: (e, hb) => entryMetaLine(e, hb),
};

/** Keywords sit under a rule (parent) and, for ability keywords, a `group` inside it. */
const keywordSection = (e: HandbookEntry) =>
  `${e.parentId ?? ""}|${groupOf(e) ?? ""}`;
const keywordHead = (k: string, hb: HandbookIndex): FinderGroupHead => {
  const [parentId, group] = k.split("|") as [string, string];
  if (group) return { ...groupLabel(group), linkId: parentId || undefined };
  return parentHead(parentId, hb);
};

const keyword: KindFinderConfig = {
  placeholder: "Szukaj słowa kluczowego…",
  filters: [
    {
      param: "sekcja",
      label: "Sekcja",
      valuesOf: (e) => [keywordSection(e)],
      labelOf: (v, hb) => keywordHead(v, hb).title,
    },
  ],
  groupings: [
    {
      value: "sekcja",
      label: "Sekcja",
      keyOf: keywordSection,
      headOf: keywordHead,
    },
  ],
  meta: (e, hb) => entryMetaLine(e, hb),
};

/* ---------- races, origins, paths, schools ---------- */

/** "Horda lub Neutralne", "Neutralne, Przymierze" → ["Horda", "Neutralne"]… */
const factionsOf = (e: HandbookEntry) => {
  const raw = "fields" in e ? e.fields?.Przynależność : undefined;
  if (!raw?.trim()) return ["nieokreślona"];
  return raw
    .split(/,|\blub\b/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.charAt(0).toLocaleUpperCase("pl") + x.slice(1));
};

const race: KindFinderConfig = {
  placeholder: "Szukaj rasy: krasnolud, troll…",
  filters: [
    {
      param: "frakcja",
      label: "Przynależność",
      valuesOf: factionsOf,
      labelOf: (v) => (v === "nieokreślona" ? "Nieokreślona" : v),
    },
  ],
  groupings: [],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const origin: KindFinderConfig = {
  placeholder: "Szukaj pochodzenia…",
  filters: [
    {
      param: "rasa",
      label: "Rasa",
      valuesOf: (e) => [e.parentId ?? ""],
      labelOf: (v, hb) => nameOf(hb, v),
    },
  ],
  groupings: [parentGrouping("rasa", "Rasa")],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const classPath: KindFinderConfig = {
  placeholder: "Szukaj ścieżki…",
  filters: [classFilter()],
  groupings: [classGrouping()],
  meta: (e, hb, grouping) =>
    grouping === "klasa"
      ? entryMetaLine(e, hb)
      : join(classLabel(hb, classIdOf(e)), entryMetaLine(e, hb)),
};

const abilitySchool: KindFinderConfig = {
  placeholder: "Szukaj szkoły lub księgi…",
  filters: [classFilter()],
  groupings: [classGrouping()],
  meta: (e, hb) => entryMetaLine(e, hb),
};

/* ---------- recipes, items ---------- */

const categoryOf = (e: HandbookEntry) =>
  ("category" in e && typeof e.category === "string" && e.category.trim()) ||
  "inne";

const recipe: KindFinderConfig = {
  placeholder: "Szukaj receptury: mikstura, gulasz…",
  filters: [
    { param: "kat", label: "Kategoria", valuesOf: (e) => [categoryOf(e)] },
  ],
  groupings: [
    {
      value: "kategoria",
      label: "Kategoria",
      keyOf: categoryOf,
      headOf: (k) => ({ title: k }),
    },
    parentGrouping("zrodlo", "Źródło"),
  ],
  meta: (e, hb, grouping) => {
    const line = entryMetaLine(e, hb);
    // The recipe line starts with the category; drop it when the group header already says it.
    return grouping === "kategoria" && line?.startsWith(categoryOf(e))
      ? line.slice(categoryOf(e).length).replace(/^ · /, "") || undefined
      : line;
  },
};

/** The table a category's items all come from, if exactly one. */
const singleParent = (items: HandbookEntry[]) => {
  const ids = new Set(items.map((e) => e.parentId));
  const [only] = ids;
  return ids.size === 1 ? only : undefined;
};

const item: KindFinderConfig = {
  placeholder: "Szukaj: miecz, pancerz, racje…",
  filters: [
    { param: "kat", label: "Kategoria", valuesOf: (e) => [categoryOf(e)] },
  ],
  groupings: [
    {
      value: "kategoria",
      label: "Kategoria",
      keyOf: categoryOf,
      headOf: (k) => ({ title: k }),
      linkOfItems: singleParent,
    },
    {
      value: "tabela",
      label: "Tabela",
      keyOf: (e) => e.parentId ?? "",
      headOf: (k, hb) => (k ? parentHead(k, hb) : { title: "Poza tabelami" }),
    },
  ],
  meta: (e, _hb, grouping) =>
    (e.kind === "item" ? itemMetaLine(e) : undefined) ||
    (grouping !== "kategoria" ? categoryOf(e) : undefined),
};

export const KIND_FINDERS: Partial<Record<EntryKind, KindFinderConfig>> = {
  ability,
  talent,
  creature,
  keyword,
  race,
  origin,
  classPath,
  abilitySchool,
  recipe,
  item,
};
