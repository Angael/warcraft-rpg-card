/**
 * Why: per-kind setup of the wiki finder pages (WikiFinderPage): a fixed, sensible list order for each kind (outer groups, sub-groups, item order) and the muted second line of a row; no user-facing filter/sort controls, search narrows the list. Every browsable kind has one; only the hidden helper kinds (path levels/options, talent tiers) keep the plain grouped list (WikiKindPage).
 * Use in: WikiKindPage (does this kind have a finder?) and WikiFinderPage (rendering it).
 * Keep out: React and rendering; search ranking (lib/search).
 */
import { foldText } from "@/lib/fuzzy";
import type { EntryKind, HandbookEntry, HandbookImage } from "@wrpg/handbook";
import { itemMetaLine } from "../components/Entry";
import { entryMetaLine, snippet } from "../lib/entryMeta";
import {
  type HandbookIndex,
  backrefs,
  classEmblem,
  entryTitle,
  groupLabel,
  groupOf,
  roman,
} from "../lib/handbook";
import { countLabel, kindHref, plural } from "../lib/kinds";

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
  /** Crest shown before the title (class groups). */
  emblem?: HandbookImage;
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
  /**
   * How much room the picture gets: `list` (default; kinds with no or few pictures: a small icon at most),
   * `media` (most entries have one and it helps tell them apart: 44px thumbnails), `gallery` (every entry has a
   * portrait and the art is the point: a grid of picture cards).
   */
  view?: "list" | "media" | "gallery";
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

/** Group header for a class key: its name, a link to it and its crest. */
const classHead = (hb: HandbookIndex, id: string): FinderGroupHead => ({
  title: classLabel(hb, id),
  linkId: hb.byId.has(id) ? id : undefined,
  emblem: classEmblem(hb, id)?.image,
});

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
    k === ADVANCED ? { title: "Księgi zaawansowane" } : classHead(hb, k),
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
        SOURCE_LABELS[k] ? { title: SOURCE_LABELS[k] } : classHead(hb, k),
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
  view: "gallery",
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
  view: "gallery",
  levels: [],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const origin: KindFinderConfig = {
  placeholder: "Szukaj pochodzenia…",
  view: "media",
  levels: [parentLevel(byParentName)],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const classPath: KindFinderConfig = {
  placeholder: "Szukaj ścieżki…",
  view: "gallery",
  levels: [classLevel()],
  meta: (e, hb) => entryMetaLine(e, hb),
};

const abilitySchool: KindFinderConfig = {
  placeholder: "Szukaj szkoły lub księgi…",
  levels: [classLevel()],
  // Book order: a class's schools read as its handbook chapter (core school first), advanced books as printed.
  sortItems: (a, b, hb) => {
    const list = hb.byKind.get("abilitySchool") ?? [];
    return list.indexOf(a) - list.indexOf(b);
  },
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

/* ---------- tables: book section, book order ---------- */

/**
 * Parentless tables by book page: chapter 9 "Tabele Dodatkowe" opens with the item supplement, the Pech and
 * Szaleństwo tables; everything after them is one table per path/ability. Pages follow the handbook version
 * (10.1.0); a table outside every range lands in "Tabele dodatkowe".
 */
const TABLE_PAGE_SECTIONS: Array<{
  from: number;
  to: number;
  key: string;
  head: FinderGroupHead;
}> = [
  {
    from: 432,
    to: 432,
    key: "kuchnia",
    head: {
      title: "Księga kucharska",
      linkId: "rule:zasady_ogolne_ksiega_kucharska",
    },
  },
  {
    from: 487,
    to: 493,
    key: "ekwipunek",
    head: { title: "Ekwipunek", note: "suplement przedmiotów" },
  },
  {
    from: 494,
    to: 494,
    key: "pech",
    head: { title: "Pech", linkId: "keyword:pech" },
  },
  {
    from: 495,
    to: 496,
    key: "szalenstwo",
    head: { title: "Szaleństwo", linkId: "keyword:szalenstwo" },
  },
];
const TABLE_PARENT_SECTIONS: Partial<Record<EntryKind, string>> = {
  rule: "zasady",
  skill: "zasady",
  ability: "zdolnosci",
  talent: "zdolnosci",
  abilitySchool: "zdolnosci",
  supplement: "dodatki",
};
const TABLE_SECTION_HEADS: Record<string, FinderGroupHead> = {
  zasady: { title: "Zasady i rozwój postaci" },
  zdolnosci: { title: "Zdolności i talenty" },
  dodatki: { title: "Dodatki" },
  inne: { title: "Tabele dodatkowe", note: "ścieżki, zdolności i zasady" },
  ...Object.fromEntries(TABLE_PAGE_SECTIONS.map((s) => [s.key, s.head])),
};

function tableSection(e: HandbookEntry, hb: HandbookIndex): string {
  const parent = e.parentId ? hb.byId.get(e.parentId) : undefined;
  if (parent) return TABLE_PARENT_SECTIONS[parent.kind] ?? "inne";
  return (
    TABLE_PAGE_SECTIONS.find((s) => e.page >= s.from && e.page <= s.to)?.key ??
    "inne"
  );
}

/**
 * What a table belongs to: its parent, else (for the catch-all section) the path option / ability / rule that
 * links it. Left out when it only repeats the table's name; equipment tables don't name the odd linking option.
 */
function tableOwner(e: HandbookEntry, hb: HandbookIndex): string | undefined {
  const owner =
    (e.parentId ? hb.byId.get(e.parentId) : undefined) ??
    (tableSection(e, hb) === "inne"
      ? backrefs(hb, e.id).find((r) =>
          ["pathOption", "ability", "talent", "rule"].includes(r.kind),
        )
      : undefined);
  if (!owner) return undefined;
  const label =
    owner.kind === "pathOption"
      ? [hb.byId.get(owner.classPathId)?.name, owner.name]
          .filter(Boolean)
          .join(": ")
      : entryTitle(hb, owner);
  return foldText(label) === foldText(e.name) ? undefined : label;
}

const ROW_FORMS: [string, string, string] = ["wiersz", "wiersze", "wierszy"];

const table: KindFinderConfig = {
  placeholder: "Szukaj tabeli: pancerz, szaleństwo, ewolucja…",
  levels: [
    {
      keyOf: tableSection,
      headOf: (k) => TABLE_SECTION_HEADS[k] ?? { title: "Inne" },
    },
  ],
  // Book order: tables read as a chapter (weapons before armour, one path's tables together).
  sortItems: (a, b) => a.page - b.page,
  meta: (e, hb) =>
    join(
      tableOwner(e, hb),
      e.kind === "table" &&
        e.rows.length > 0 &&
        plural(e.rows.length, ROW_FORMS),
    ),
};

/* ---------- rules, supplements: book chapter, book order ---------- */

/** One book chapter: entries from page `from` up to the next chapter's start. */
interface Chapter {
  from: number;
  key: string;
  head: FinderGroupHead;
}

/** Key of the chapter holding `page`: the last one starting at or before it (chapters sorted by `from`). */
const chapterOf = (chapters: Chapter[], page: number) =>
  [...chapters].reverse().find((c) => page >= c.from)?.key ?? chapters[0]!.key;

/** A grouping level from chapter starts; a key may repeat (a chapter resuming after an inserted one). */
const chapterLevel = (chapters: Chapter[]): FinderLevelDef => {
  const heads = new Map(chapters.map((c) => [c.key, c.head]));
  return {
    keyOf: (e) => chapterOf(chapters, e.page),
    headOf: (k, hb) => {
      const h = heads.get(k) ?? { title: "Inne" };
      return h.linkId && !hb.byId.has(h.linkId)
        ? { ...h, linkId: undefined }
        : h;
    },
  };
};

const byPage = (a: HandbookEntry, b: HandbookEntry) => a.page - b.page;

/**
 * Quest reward, snippet, or for an entry with no text of its own what it holds: "12 istot" (a summon list),
 * "3 receptury".
 * Children first, else the entries it links.
 */
function textOrContents(
  e: HandbookEntry,
  hb: HandbookIndex,
): string | undefined {
  // Quest steps (Kowal: Adept…) read best by what they give.
  if ("quest" in e && e.quest?.reward) return `Nagroda: ${e.quest.reward}`;
  const line = entryMetaLine(e, hb);
  if (line) return line;
  const kids = hb.children.get(e.id) ?? [];
  const pool = kids.length
    ? kids
    : (("refs" in e && e.refs) || []).flatMap((id) => hb.byId.get(id) ?? []);
  const counts = new Map<EntryKind, number>();
  for (const k of pool) counts.set(k.kind, (counts.get(k.kind) ?? 0) + 1);
  const [kind, n] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? [];
  return kind && n ? countLabel(kind, n) : undefined;
}

/** Rules sit loose across the whole book; pages follow the handbook version (10.1.0). */
const RULE_CHAPTERS: Chapter[] = [
  {
    from: 1,
    key: "podstawy",
    head: { title: "Zasady podstawowe", linkId: "rule:zasady_podstawowe" },
  },
  { from: 15, key: "postac", head: { title: "Tworzenie i rozwój postaci" } },
  {
    from: 20,
    key: "rasy",
    head: { title: "Rasy, klasy i umiejętności" },
  },
  {
    from: 194,
    key: "przywolane",
    head: { title: "Istoty przywołane", linkId: "rule:istoty_przywolane" },
  },
  { from: 248, key: "zdolnosci", head: { title: "Zdolności i księgi" } },
  {
    from: 485,
    key: "tabele",
    head: { title: "Tabele dodatkowe", linkId: "supplement:tabele_dodatkowe" },
  },
  {
    from: 497,
    key: "wierzchowce",
    head: {
      title: "Wierzchowce i towarzysze",
      linkId: "rule:zasady_walki_na_wierzchowcu",
    },
  },
  { from: 499, key: "tabele", head: { title: "Tabele dodatkowe" } },
  {
    from: 557,
    key: "bestiariusz",
    head: { title: "Bestiariusz", linkId: "rule:bestiariusz_wstep" },
  },
];

const rule: KindFinderConfig = {
  placeholder: "Szukaj zasady: odpoczynek, szarża, awans…",
  levels: [chapterLevel(RULE_CHAPTERS)],
  sortItems: byPage,
  meta: textOrContents,
};

const SUPPLEMENT_CHAPTERS: Chapter[] = [
  {
    from: 1,
    key: "ksiegi",
    head: {
      title: "Księgi zaawansowane",
      linkId: "supplement:ksiegi_zaawansowane",
    },
  },
  {
    from: 485,
    key: "tabele",
    head: { title: "Tabele dodatkowe", linkId: "supplement:tabele_dodatkowe" },
  },
];

const supplement: KindFinderConfig = {
  placeholder: "Szukaj dodatku: kowal, smocze stada, mikstury…",
  levels: [chapterLevel(SUPPLEMENT_CHAPTERS)],
  sortItems: byPage,
  meta: textOrContents,
};

/* ---------- classes, skills, ingredients: book order ---------- */

const field = (e: HandbookEntry, key: string) =>
  ("fields" in e && e.fields?.[key]?.trim()) || undefined;

const klass: KindFinderConfig = {
  placeholder: "Szukaj klasy: wojownik, mag…",
  view: "gallery",
  levels: [],
  sortItems: byPage,
  meta: (e, hb) =>
    join(entryMetaLine(e, hb), field(e, "Dostępny typ pancerza")),
};

const SKILL_CATEGORIES: Record<string, string> = {
  basic: "Umiejętności podstawowe",
  battle: "Umiejętności bitewne",
  advanced: "Umiejętności zaawansowane",
};

const skill: KindFinderConfig = {
  placeholder: "Szukaj umiejętności: unik, akrobatyka…",
  levels: [
    {
      keyOf: (e) => (e.kind === "skill" ? e.category : ""),
      headOf: (k, hb) => ({
        title: SKILL_CATEGORIES[k] ?? "Inne",
        linkId: hb.byId.has(`rule:umiejetnosci:${k}`)
          ? `rule:umiejetnosci:${k}`
          : undefined,
      }),
    },
  ],
  sortItems: byPage,
  meta: (e) =>
    e.kind === "skill"
      ? join(e.characteristics.join(" / "), snippet(e, 90))
      : undefined,
};

const ingredient: KindFinderConfig = {
  placeholder: "Szukaj składnika: lotos, korzeń…",
  view: "media",
  levels: [parentLevel()],
  // Book order runs from common to rare.
  sortItems: byPage,
  meta: (e) =>
    join(
      field(e, "Pospolitość") && `Pospolitość ${field(e, "Pospolitość")}`,
      field(e, "Teren"),
    ),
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
  table,
  rule,
  supplement,
  class: klass,
  skill,
  ingredient,
};
