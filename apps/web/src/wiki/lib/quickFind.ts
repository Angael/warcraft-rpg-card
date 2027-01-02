/**
 * Why: quick find mixes two lists, pages ("Strony") and handbook entries ("Wpisy"). Pages normally go first, but an
 * entry the player named outright ("pech" → Pech) must not sit under a page that only matched loosely.
 * Use in: quick find dialog; the first row of the first group is what Enter opens.
 * Keep out: React, scoring inside one list (lib/search, lib/pageTargets).
 */
import { type PageHit, type PageTarget, searchPages } from "./pageTargets";
import { type SearchDoc, type SearchHit, normalize, search } from "./search";

const MAX_BEST = 3;

export interface QuickFindResults {
  /** Entries that match the query better than any page; shown above the pages. Empty when there are no pages. */
  best: SearchHit[];
  pages: PageTarget[];
  entries: SearchHit[];
}

/** Does an entry with this (folded) name answer the query better than the page? */
function beatsPage(name: string, query: string, page: PageHit): boolean {
  if (name === query) return page.match !== "label";
  return (
    name.startsWith(query) && (page.match === "alias" || page.match === "typo")
  );
}

export function quickFind(
  docs: SearchDoc[],
  query: string,
  limit = 40,
): QuickFindResults {
  const q = normalize(query);
  const hits = search(docs, query, { limit });
  const tokens = q.split(/\s+/);
  const named = hits.some((h) => {
    const name = normalize(h.entry.name);
    return tokens.every((t) => name.includes(t));
  });
  // A page reached only by assuming a typo is noise once the query is literally in some entry's name.
  const pages = searchPages(query).filter((p) => !named || p.match !== "typo");
  const top = pages[0];
  const best = top
    ? hits
        .filter((h) => beatsPage(normalize(h.entry.name), q, top))
        .slice(0, MAX_BEST)
    : [];
  return {
    best,
    pages: pages.map((p) => p.page),
    entries: hits.filter((h) => !best.includes(h)),
  };
}
