/**
 * Why: entry-kind labels, wiki URL slugs and href builders that the sheet chrome and hub need without
 * pulling the ~3 MB handbook data or the wiki renderers into the initial bundle.
 * Use in: hub, wiki pages, quick find, any link into the wiki.
 * Keep out: anything that imports handbook data or React.
 */
import { plural } from "@/lib/plural";
import type { EntryKind } from "@wrpg/handbook";

export const WIKI_ROOT = "/wiki";

export const KIND_LABELS: Record<EntryKind, string> = {
  rule: "Zasady",
  keyword: "Słowa kluczowe",
  race: "Rasy",
  origin: "Pochodzenia",
  class: "Klasy",
  classPath: "Ścieżki",
  pathLevel: "Poziomy ścieżek",
  pathOption: "Opcje ścieżek",
  skill: "Umiejętności",
  abilitySchool: "Księgi zdolności",
  ability: "Zdolności",
  talentTier: "Progi talentów",
  talent: "Talenty",
  creature: "Istoty",
  table: "Tabele",
  item: "Przedmioty",
  recipe: "Receptury",
  ingredient: "Składniki",
  supplement: "Dodatki",
};

/** Singular labels for badges. */
export const KIND_SINGULAR: Record<EntryKind, string> = {
  rule: "Zasada",
  keyword: "Słowo kluczowe",
  race: "Rasa",
  origin: "Pochodzenie",
  class: "Klasa",
  classPath: "Ścieżka",
  pathLevel: "Poziom ścieżki",
  pathOption: "Opcja ścieżki",
  skill: "Umiejętność",
  abilitySchool: "Księga",
  ability: "Zdolność",
  talentTier: "Próg talentów",
  talent: "Talent",
  creature: "Istota",
  table: "Tabela",
  item: "Przedmiot",
  recipe: "Receptura",
  ingredient: "Składnik",
  supplement: "Dodatek",
};

/** Polish URL slug per kind: /wiki/<slug>. */
export const KIND_SLUGS: Record<EntryKind, string> = {
  rule: "zasady",
  keyword: "slowa-kluczowe",
  race: "rasy",
  origin: "pochodzenia",
  class: "klasy",
  classPath: "sciezki",
  pathLevel: "poziomy-sciezek",
  pathOption: "opcje-sciezek",
  skill: "umiejetnosci",
  abilitySchool: "szkoly",
  ability: "zdolnosci",
  talentTier: "progi-talentow",
  talent: "talenty",
  creature: "istoty",
  table: "tabele",
  item: "przedmioty",
  recipe: "receptury",
  ingredient: "skladniki",
  supplement: "dodatki",
};

const KIND_BY_SLUG = new Map(
  (Object.entries(KIND_SLUGS) as Array<[EntryKind, string]>).map(
    ([kind, slug]) => [slug, kind],
  ),
);

export function kindFromSlug(slug: string | undefined): EntryKind | undefined {
  return slug ? KIND_BY_SLUG.get(slug) : undefined;
}

/** Wiki sections in display order (hub tiles + wiki home). */
export const BROWSE_KINDS: EntryKind[] = [
  "race",
  "origin",
  "class",
  "classPath",
  "abilitySchool",
  "ability",
  "talent",
  "skill",
  "rule",
  "keyword",
  "table",
  "creature",
  "item",
  "recipe",
  "ingredient",
  "supplement",
];

/** The mount comparison: a page of its own beside the kind lists. */
export const MOUNTS_SLUG = "wierzchowce";
export const MOUNTS_HREF = `${WIKI_ROOT}/${MOUNTS_SLUG}`;

/** The world map, also a page of its own. */
export const MAP_SLUG = "mapa";
export const MAP_HREF = `${WIKI_ROOT}/${MAP_SLUG}`;

export const kindHref = (kind: EntryKind) => `${WIKI_ROOT}/${KIND_SLUGS[kind]}`;

/** Entry ids contain ":" so they are URI-encoded. Path levels open their path page at that level. */
export function entryHref(id: string): string {
  const lvl = /^pathLevel:(.+):(\d+)$/.exec(id);
  if (lvl)
    return `${WIKI_ROOT}/wpis/${encodeURIComponent(`classPath:${lvl[1]}`)}#poziom-${lvl[2]}`;
  return `${WIKI_ROOT}/wpis/${encodeURIComponent(id)}`;
}

/** Polish count forms per kind: [1, 2–4, 5+] ("1 poziom", "3 poziomy", "12 poziomów"). */
const KIND_FORMS: Record<EntryKind, [string, string, string]> = {
  rule: ["zasada", "zasady", "zasad"],
  keyword: ["termin", "terminy", "terminów"],
  race: ["rasa", "rasy", "ras"],
  origin: ["pochodzenie", "pochodzenia", "pochodzeń"],
  class: ["klasa", "klasy", "klas"],
  classPath: ["ścieżka", "ścieżki", "ścieżek"],
  pathLevel: ["poziom", "poziomy", "poziomów"],
  pathOption: ["opcja", "opcje", "opcji"],
  skill: ["umiejętność", "umiejętności", "umiejętności"],
  abilitySchool: ["księga", "księgi", "ksiąg"],
  ability: ["zdolność", "zdolności", "zdolności"],
  talentTier: ["próg talentów", "progi talentów", "progów talentów"],
  talent: ["talent", "talenty", "talentów"],
  creature: ["istota", "istoty", "istot"],
  table: ["tabela", "tabele", "tabel"],
  item: ["przedmiot", "przedmioty", "przedmiotów"],
  recipe: ["receptura", "receptury", "receptur"],
  ingredient: ["składnik", "składniki", "składników"],
  supplement: ["dodatek", "dodatki", "dodatków"],
};

export const countOf = (n: number, forms: [string, string, string]) =>
  `${n} ${plural(n, ...forms)}`;

/** "12 poziomów", "1 pochodzenie", "3 zdolności". */
export const countLabel = (kind: EntryKind, n: number) =>
  countOf(n, KIND_FORMS[kind]);

/** True when `href` (from entryHref) leads to the page at `pathname` with no in-page anchor, i.e. a no-op link. */
export function isSamePageHref(href: string, pathname: string): boolean {
  if (href.includes("#")) return false;
  const dec = (p: string) => {
    try {
      return decodeURIComponent(p);
    } catch {
      return p;
    }
  };
  return dec(href) === dec(pathname);
}
