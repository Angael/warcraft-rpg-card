/**
 * Why: centralize note sorting and filtering helpers.
 * Use in: note list UI and note-related selectors.
 * Keep out: modal state and persistence writes.
 */
import type { CharacterNote } from "@/types/character";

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
  const normalizedQuery = query.trim().toLocaleLowerCase("pl-PL");
  if (!normalizedQuery) return notes;

  return notes.filter((note) => {
    const title = note.title.toLocaleLowerCase("pl-PL");
    const content = note.content.toLocaleLowerCase("pl-PL");
    return title.includes(normalizedQuery) || content.includes(normalizedQuery);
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
