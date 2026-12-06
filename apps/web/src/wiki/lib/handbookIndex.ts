/**
 * Why: the full-entry handbook index (by id, kind, name, children, aliases), built once at import
 * from the eager `@wrpg/handbook` entries.
 * Use in: quick find, linkify, hover previews, the creation wizard, entry pages (full text).
 * Keep out: listing summaries (wikiIndex.ts) and rendering.
 */
import { HANDBOOK_ENTRIES, SEARCH_ALIASES } from "@wrpg/handbook";
import { type HandbookIndex, buildIndex } from "./handbook";

export const handbook: HandbookIndex = buildIndex(
  HANDBOOK_ENTRIES,
  SEARCH_ALIASES,
);
