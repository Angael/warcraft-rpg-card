import { TAB_TO_PATH } from "@/components/shell/sheetPaths";
import { typoMatch } from "@/lib/fuzzy";
/**
 * Why: quick find only indexes handbook entries, so section names ("przedmioty", "istoty") and app pages
 * ("karta", "ekwipunek") never matched. This is a small list of navigation targets (wiki section lists, wiki home,
 * sheet tabs, home, character creator) with hidden synonyms, matched by word prefix.
 * Use in: lib/quickFind ("Strony" group of the quick find dialog).
 * Keep out: React, handbook data, entry ranking (lib/search).
 */
import type { EntryKind } from "@wrpg/handbook";
import {
  BROWSE_KINDS,
  KIND_LABELS,
  MAP_HREF,
  MOUNTS_HREF,
  WIKI_ROOT,
  kindHref,
} from "./kinds";
import { normalize } from "./search";

export interface PageTarget {
  id: string;
  label: string;
  href: string;
  /** Wiki section kind (drives the marker); app pages have none. */
  kind?: EntryKind;
  hint: string;
  /** Hidden synonyms, matched like the label but never displayed. */
  aliases: string[];
}

const KIND_ALIASES: Partial<Record<EntryKind, string[]>> = {
  item: [
    "przedmiot",
    "ekwipunek",
    "sprzęt",
    "broń",
    "bronie",
    "zbroje",
    "pancerze",
    "wyposażenie",
    "lista przedmiotów",
  ],
  creature: [
    "potwory",
    "bestiariusz",
    "stwory",
    "wrogowie",
    "przeciwnicy",
    "npc",
  ],
  ability: ["czary", "zaklęcia", "magia", "moce", "umiejki"],
  abilitySchool: ["szkoły magii", "księgi", "szkoły zdolności"],
  talent: ["talent"],
  recipe: [
    "receptura",
    "przepisy",
    "mikstury",
    "eliksiry",
    "alchemia",
    "gotowanie",
  ],
  ingredient: ["składnik", "zioła", "reagenty", "alchemia"],
  race: ["rasa", "lud", "narody"],
  origin: ["pochodzenie", "tło", "historia postaci"],
  class: ["klasa", "profesje"],
  classPath: ["ścieżka", "ścieżki klasowe", "specjalizacje"],
  skill: ["umiejętność", "skille"],
  rule: ["zasada", "reguły", "mechanika"],
  keyword: ["słowo kluczowe", "terminy", "pojęcia", "słownik", "glosariusz"],
  table: ["tabela"],
  supplement: ["dodatek", "rozszerzenia"],
};

const APP_PAGES: Omit<PageTarget, "id">[] = [
  {
    label: "Strona główna",
    href: "/",
    hint: "Start, lista postaci",
    aliases: ["home", "start", "postacie", "lista postaci"],
  },
  {
    label: "Podręcznik",
    href: WIKI_ROOT,
    hint: "Wszystkie działy podręcznika",
    aliases: ["wiki", "handbook", "księga zasad"],
  },
  {
    label: "Wierzchowce",
    href: MOUNTS_HREF,
    kind: "creature",
    hint: "Porównanie w podręczniku",
    aliases: ["mounty", "konie", "jazda konna", "rumaki"],
  },
  {
    label: "Mapa świata",
    href: MAP_HREF,
    hint: "Krainy i miasta Azeroth",
    aliases: [
      "azeroth",
      "krainy",
      "miasta",
      "kontynenty",
      "atlas",
      "geografia",
    ],
  },
  {
    label: "Karta postaci — Informacje",
    href: TAB_TO_PATH.info,
    hint: "Karta postaci",
    aliases: ["karta", "postać", "profil", "info", "umiejętności postaci"],
  },
  {
    label: "Karta postaci — Walka",
    href: TAB_TO_PATH.battle,
    hint: "Karta postaci",
    aliases: ["walka", "bitwa", "atak", "obrona"],
  },
  {
    label: "Karta postaci — Statystyki",
    href: TAB_TO_PATH.combat,
    hint: "Karta postaci",
    aliases: ["statystyki", "cechy", "staty"],
  },
  {
    label: "Karta postaci — Klasa",
    href: TAB_TO_PATH.class,
    hint: "Karta postaci",
    aliases: ["klasa", "ścieżka", "awans"],
  },
  {
    label: "Karta postaci — Ekwipunek",
    href: TAB_TO_PATH.equipment,
    hint: "Karta postaci",
    aliases: ["ekwipunek", "przedmioty", "plecak", "eq", "broń", "zbroja"],
  },
  {
    label: "Karta postaci — Towarzysze",
    href: TAB_TO_PATH.companions,
    hint: "Karta postaci",
    aliases: [
      "wierzchowce postaci",
      "przyzwańce",
      "przywołane istoty",
      "summony",
      "pet",
    ],
  },
  {
    label: "Karta postaci — Zdolności",
    href: TAB_TO_PATH.abilities,
    hint: "Karta postaci",
    aliases: ["zdolności", "czary", "zaklęcia"],
  },
  {
    label: "Kreator postaci",
    href: "/create",
    hint: "Nowa postać",
    aliases: ["nowa postać", "stwórz postać", "kreator", "tworzenie postaci"],
  },
];

export const PAGE_TARGETS: PageTarget[] = [
  ...BROWSE_KINDS.map((kind) => ({
    id: `page:kind:${kind}`,
    label: KIND_LABELS[kind],
    href: kindHref(kind),
    kind,
    hint: "Dział podręcznika",
    aliases: KIND_ALIASES[kind] ?? [],
  })),
  ...APP_PAGES.map((p) => ({ ...p, id: `page:${p.href}` })),
];

const words = (s: string) =>
  normalize(s)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/**
 * How a page matched: its whole label, whole words of the label or an alias, the start of a label word, the start of
 * a hidden alias word, or only by assuming a typo.
 */
export type PageMatch = "label" | "words" | "prefix" | "alias" | "typo";

export interface PageHit {
  page: PageTarget;
  match: PageMatch;
}

/**
 * Every query token must prefix a word of the label or one alias (or match one with a typo, ranked lower);
 * label hits rank above alias hits.
 */
function matchPage(
  page: PageTarget,
  tokens: string[],
): (PageHit & { score: number }) | undefined {
  const fields = [page.label, ...page.aliases].map(words);
  let best: (PageHit & { score: number }) | undefined;
  fields.forEach((ws, i) => {
    const isLabel = i === 0;
    const prefix = tokens.every((t) => ws.some((w) => w.startsWith(t)));
    const typo =
      !prefix &&
      tokens.every((t) => ws.some((w) => w.startsWith(t) || typoMatch(t, w)));
    if (!prefix && !typo) return;
    const exact = tokens.every((t) => ws.includes(t));
    const score = (exact ? 100 : prefix ? 50 : 30) - (isLabel ? 0 : 10);
    if (best && best.score >= score) return;
    let match: PageMatch = "typo";
    if (isLabel && ws.join(" ") === tokens.join(" ")) match = "label";
    else if (exact) match = "words";
    else if (prefix) match = isLabel ? "prefix" : "alias";
    best = { page, match, score };
  });
  return best;
}

/** Page targets for a query (needs 3+ letters in total, so "k" alone doesn't list every page). */
export function searchPages(query: string, limit = 3): PageHit[] {
  const tokens = words(query);
  if (!tokens.length || tokens.join("").length < 3) return [];
  return PAGE_TARGETS.flatMap((t) => matchPage(t, tokens) ?? [])
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
