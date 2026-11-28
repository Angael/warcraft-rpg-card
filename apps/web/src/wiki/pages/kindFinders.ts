/**
 * Why: per-kind setup of the wiki finder pages (WikiFinderPage): a fixed, sensible list order for each kind (outer groups, sub-groups, item order) and the muted second line of a row; no user-facing filter/sort controls, search narrows the list. Kinds without a config keep the plain grouped list (WikiKindPage): classes, skills, ingredients, supplements, rules and tables.
 * Use in: WikiKindPage (does this kind have a finder?) and WikiFinderPage (rendering it).
 * Keep out: React and rendering; search ranking (lib/search).
 */
import type { EntryKind, HandbookEntry } from "@wrpg/handbook";
import { itemMetaLine } from "../components/Entry";
import { entryMetaLine } from "../lib/entryMeta";
import {
  type HandbookIndex,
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

export interface FinderGroupHead {
  title: string;
  note?: string;
  /** Entry the group stands for (school, race, table…): linked from the group header. */
  linkId?: string;
}

/** One grouping level. Keys only need to be unique inside the parent group. */
export interface FinderLevelDef {
  keyOf: (e: HandbookEntry, hb: HandbookIndex) => string;
  headOf: (key: string, hb: HandbookIndex) => FinderGroupHead;
  /** Group order without a query; default: first appearance (book order). Searching puts the best hit first. */
  sort?: (a: string, b: string, hb: HandbookIndex) => number;
  /** Link target derived from the group's entries when the key alone can't name one. */
  linkOfItems?: (items: HandbookEntry[]) => string | undefined;
}

export interface KindFinderConfig {
  placeholder: string;
  /** Fixed grouping, outermost first: none (flat list), one level, or groups with sub-groups. */
  levels: [] | [FinderLevelDef] | [FinderLevelDef, FinderLevelDef];
  /** Item order inside the innermost group without a query; default: by name. */
  sortItems?: (a: HandbookEntry, b: HandbookEntry, hb: HandbookIndex) => number;
  /** Row second line; leave out what the group headers already say. */
  meta: (e: HandbookEntry, hb: HandbookIndex) => string | undefined;
}

export const byName = (a: HandbookEntry, b: HandbookEntry) =>
  a.name.localeCompare(b.name, "pl");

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

/** Book order of the core classes; ids without a class entry (advanced books) after them, by name. */
function byClass(a: string, b: string, hb: HandbookIndex): number {
  const classes = hb.byKind.get("class") ?? [];
  const rank = (id: string) => {
    const i = classes.findIndex((c) => c.id === id);
    return i < 0 ? classes.length + (id === ADVANCED ? 1 : 0) : i;
  };
  return (
    rank(a) - rank(b) ||
    classLabel(hb, a).localeCompare(classLabel(hb, b), "pl")
  );
}
const classLevel = (
  keyOf: (e: HandbookEntry, hb: HandbookIndex) => string = classIdOf,
): FinderLevelDef => ({
  keyOf: (e, hb) => keyOf(e, hb) || ADVANCED,
  headOf: (k, hb) =>
    k === ADVANCED
      ? { title: "Księgi zaawansowane" }
      : { title: classLabel(hb, k), linkId: hb.byId.has(k) ? k : undefined },
  sort: byClass,
});
const parentLevel = (sort?: FinderLevelDef["sort"]): FinderLevelDef => ({
  keyOf: (e) => e.parentId ?? "",
  headOf: parentHead,
  sort,
});
const byParentName = (a: string, b: string, hb: HandbookIndex) =>
  parentHead(a, hb).title.localeCompare(parentHead(b, hb).title, "pl");

/* ---------- abilities: source › school/race/creature › circle, name ---------- */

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
/** Classes (book order) first, then advanced books, races, origins, creatures, the rest. */
const SOURCE_TAIL = [ADVANCED, "race", "origin", "creature", "inne"];
const bySource = (a: string, b: string, hb: HandbookIndex) => {
  const ta = SOURCE_TAIL.indexOf(a);
  const tb = SOURCE_TAIL.indexOf(b);
  if (ta < 0 && tb < 0) return byClass(a, b, hb);
  return ta - tb;
};
const circleOf = (e: HandbookEntry) =>
  e.kind === "ability" && e.circle ? String(e.circle) : "";
const puOf = (e: HandbookEntry) =>
  e.puCost === undefined ? undefined : `${e.puCost} PU`;

const ability: KindFinderConfig = {
  placeholder: "Szukaj: kula ognia, leczenie, szarża…",
  levels: [
    {
      keyOf: abilitySource,
      headOf: (k, hb) =>
        SOURCE_LABELS[k]
          ? { title: SOURCE_LABELS[k] }
          : {
              title: classLabel(hb, k),
              linkId: hb.byId.has(k) ? k : undefined,
            },
      sort: bySource,
    },
    // Schools in book order; races, origins and creatures by name.
    parentLevel((a, b, hb) => {
      const school = (id: string) => hb.byId.get(id)?.kind === "abilitySchool";
      return school(a) && school(b) ? 0 : byParentName(a, b, hb);
    }),
  ],
  sortItems: (a, b) => byNumber(circleOf(a), circleOf(b)) || byName(a, b),
  meta: (e) => {
    const circle = circleOf(e);
    return join(
      "activation" in e ? e.activation : undefined,
      circle && `Krąg ${roman(Number(circle))}`,
      puOf(e),
    );
  },
};

/** The parent (table, tier…) a group's entries all come from, if exactly one. */
const singleParent = (items: HandbookEntry[]) => {
  const ids = new Set(items.map((e) => e.parentId));
  const [only] = ids;
  return ids.size === 1 ? only : undefined;
};

/* ---------- talents: class › tier level, name ---------- */

const levelOf = (e: HandbookEntry) =>
  "level" in e && typeof e.level === "number" ? String(e.level) : "";

const talent: KindFinderConfig = {
  placeholder: "Szukaj talentu…",
  levels: [
    classLevel(),
    // By level, not tier entry: some classes have a second tier set per level (…:5 and …:5_2).
    {
      keyOf: (e, hb) => {
        const tier = e.parentId ? hb.byId.get(e.parentId) : undefined;
        return (tier && levelOf(tier)) || levelOf(e);
      },
      headOf: (k) => ({ title: k ? `Poziom ${k}` : "Inne" }),
      sort: byNumber,
      linkOfItems: singleParent,
    },
  ],
  meta: (e) => join("activation" in e ? e.activation : undefined, puOf(e)),
};

/* ---------- creatures, keywords: book sections, name ---------- */

const sectionOf = (e: HandbookEntry) => groupOf(e) ?? "";

const creature: KindFinderConfig = {
  placeholder: "Szukaj istoty: wilk, imp, golem…",
  levels: [
    {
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
  levels: [{ keyOf: keywordSection, headOf: keywordHead }],
  meta: (e, hb) => entryMetaLine(e, hb),
};

/* ---------- races, origins, paths, schools ---------- */

const race: KindFinderConfig = {
  placeholder: "Szukaj rasy: krasnolud, troll…",
  levels: [],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const origin: KindFinderConfig = {
  placeholder: "Szukaj pochodzenia…",
  levels: [parentLevel(byParentName)],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const classPath: KindFinderConfig = {
  placeholder: "Szukaj ścieżki…",
  levels: [classLevel()],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const abilitySchool: KindFinderConfig = {
  placeholder: "Szukaj szkoły lub księgi…",
  levels: [classLevel()],
  meta: (e, hb) => entryMetaLine(e, hb),
};

/* ---------- recipes, items: category (book order), name ---------- */

const categoryOf = (e: HandbookEntry) =>
  ("category" in e && typeof e.category === "string" && e.category.trim()) ||
  "inne";

const recipe: KindFinderConfig = {
  placeholder: "Szukaj receptury: mikstura, gulasz…",
  levels: [{ keyOf: categoryOf, headOf: (k) => ({ title: k }) }],
  meta: (e, hb) => {
    const line = entryMetaLine(e, hb);
    // The recipe line starts with the category, which the group header already says.
    return line?.startsWith(categoryOf(e))
      ? line.slice(categoryOf(e).length).replace(/^ · /, "") || undefined
      : line;
  },
};

const item: KindFinderConfig = {
  placeholder: "Szukaj: miecz, pancerz, racje…",
  levels: [
    {
      keyOf: categoryOf,
      headOf: (k) => ({ title: k }),
      linkOfItems: singleParent,
    },
  ],
  meta: (e) => (e.kind === "item" ? itemMetaLine(e) : undefined),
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
