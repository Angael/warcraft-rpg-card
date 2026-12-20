/**
 * Why: centralize note sorting and filtering helpers.
 * Use in: note list UI and note-related selectors.
 * Keep out: modal state and persistence writes.
 */
import type { CharacterNote } from "@/types/character";
import { foldText, fuzzySearch, fuzzyTokens } from "./fuzzy";

export const NOTES_PANEL_ANCHOR_ID = "notatki";

export const sortNotesByCreatedDate = (
  notes: CharacterNote[],
): CharacterNote[] => {
  return [...notes].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
};

export const filterNotes = (
  notes: CharacterNote[],
  query: string,
): CharacterNote[] => {
  // Keeps the caller's (date) order; fuzzy on titles, literal on content.
  return fuzzySearch(notes, query, (note) => [note.title, note.content], {
    keepOrder: true,
  });
};

export const formatNoteCreatedAt = (value: string): string => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Nieznana data";
  return new Intl.DateTimeFormat("pl-PL", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

export const getNoteExcerpt = (content: string, maxLength = 160): string => {
  const normalized = content.trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength).trimEnd()}...`;
};

// Prefer the full phrase, then the most specific body token for mixed title/body searches.
export function notePreview(content: string, query: string, limit: number) {
  const tokens = fuzzyTokens(query);
  if (!tokens.length) return { before: getNoteExcerpt(content, limit) };
  const text = content.trim().replace(/\s+/g, " ").normalize("NFC");
  const folded = foldText(`_${text}_`).slice(1, -1);
  const hit = [
    tokens.join(" "),
    ...tokens.sort((a, b) => b.length - a.length),
  ].find((t) => folded.includes(t));
  if (!hit) return { before: getNoteExcerpt(content, limit) };
  // Folding drops quotes and combining marks. Keep the original spelling in the preview.
  const offset = folded.indexOf(hit);
  let first = offset;
  let end = offset + hit.length;
  for (const m of text.matchAll(/[„”"'’\p{M}]/gu)) {
    if (m.index >= end) break;
    if (m.index <= first) first++;
    end++;
  }
  let start = Math.max(0, first - Math.floor(limit / 5));
  if (start > 0 && text[start - 1] !== " ") {
    const space = text.indexOf(" ", start);
    if (space >= 0 && space < first) start = space + 1;
  }
  const stop = Math.max(end, start + limit);
  return {
    before: (start ? "… " : "") + text.slice(start, first),
    match: text.slice(first, end),
    after: text.slice(end, stop).trimEnd() + (stop < text.length ? "…" : ""),
  };
}
