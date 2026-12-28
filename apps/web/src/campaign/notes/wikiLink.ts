/**
 * Why: the text side of the `[[` picker: which link is being typed at the caret, and the text once an entry is picked.
 * Use in: WikiLinkPicker. Keep out: searching the handbook, React and reading finished links (markdown/handbookLinks.ts).
 */

/** An unfinished `[[query`. */
export interface OpenLink {
  /** Where its `[[` begins. */
  start: number;
  caret: number;
  query: string;
}

/** The `[[query` that ends at the caret, on one line. None inside a finished `[[name|id]]`. */
export const openLinkAt = (text: string, caret: number): OpenLink | null => {
  const [typed, query = ""] =
    /\[\[([^[\]|\n]+)$/.exec(text.slice(0, caret)) ?? [];
  if (!typed || !query.trim()) return null;
  if (/^[^[\]|\n]*\|[^[\]|\n]*\]\]/.test(text.slice(caret))) return null;
  return { start: caret - typed.length, caret, query };
};

/** Puts the entry in place of the typed `[[query` (and of a `]]` right after it); `caret` is right after the link. */
export const insertLink = (
  text: string,
  { start, caret }: OpenLink,
  entry: { id: string; name: string },
) => {
  // These would end the link early (`LINK_MARKUP`); some path options have brackets in their name.
  const label = entry.name.replace(/[[\]|\n]/g, "");
  const before = `${text.slice(0, start)}[[${label}|${entry.id}]]`;
  return {
    text: before + text.slice(caret).replace(/^\]\]/, ""),
    caret: before.length,
  };
};
