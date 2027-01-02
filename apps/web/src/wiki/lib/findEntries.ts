/**
 * Why: looking an entry up by what was typed, the same in every search box; with nothing typed yet, the entries opened last.
 * Use in: quick find, the search on the GM's screen (HandbookSearch).
 * Keep out: the ranking itself (search.ts) and how results look.
 */
import { handbook } from "./handbookIndex";
import { readRecentEntries } from "./recentEntries";
import {
  type SearchDoc,
  type SearchHit,
  buildSearchDocs,
  search,
} from "./search";

let docs: SearchDoc[] | undefined;
/** Built on the first search and shared by every search box. */
export const searchDocs = () => {
  docs ??= buildSearchDocs(handbook.entries, handbook.aliases);
  return docs;
};

export const recentEntries = (limit: number): SearchHit[] =>
  readRecentEntries()
    .flatMap(({ id }) => handbook.byId.get(id) ?? [])
    .slice(0, limit)
    .map((entry) => ({ entry, score: 0 }));

export const findEntries = (
  query: string,
  { limit, recent }: { limit: number; recent: number },
): SearchHit[] =>
  query.trim() ? search(searchDocs(), query, { limit }) : recentEntries(recent);
