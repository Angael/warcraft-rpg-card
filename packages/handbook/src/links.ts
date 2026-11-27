/**
 * Why: manual entry-link markup in handbook text — `[[visible text|kind:entry_id]]` — shared by the
 * validator (target ids must exist) and the web wiki (rendering links, plain text for search).
 * Use in: anything that reads handbook strings. Keep out: rendering and data loading.
 */

/** `[[label|id]]`; label is shown verbatim (inflected forms welcome), id is the target entry id. */
export const LINK_MARKUP = /\[\[([^[\]|\n]+)\|([a-zA-Z]+(?::[a-z0-9_]+)+)\]\]/g;

/** Replaces `[[label|id]]` with `label`. */
export const stripLinks = (text: string): string =>
  text.replace(LINK_MARKUP, "$1");

/** Target ids of all manual links in a string. */
export const linkTargets = (text: string): string[] =>
  [...text.matchAll(LINK_MARKUP)].map((m) => m[2]!);
