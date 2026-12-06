/**
 * Why: the wiki's summary index (listing rows, backrefs, list-filter text), built once at import
 * from the eager `@wrpg/handbook` entries, plus full-entry lookup by id.
 * Use in: wiki pages and listings. Keep out: rendering and search ranking.
 */
import {
  HANDBOOK_ENTRIES,
  type HandbookEntry,
  SEARCH_ALIASES,
} from "@wrpg/handbook";
import { handbook } from "./handbookIndex";
import { buildWikiIndex } from "./wikiSummary";

export type { WikiIndex } from "./wikiSummary";

export const wikiIndex = buildWikiIndex(HANDBOOK_ENTRIES, SEARCH_ALIASES);

/** Full entry by id (retired ids resolve to their replacement). */
export function getEntry(id: string): HandbookEntry | undefined {
  return handbook.byId.get(id);
}

/** Full entries for ids, in order; unknown ids are skipped. */
export function getEntries(ids: readonly string[]): HandbookEntry[] {
  return ids.flatMap((id) => getEntry(id) ?? []);
}
