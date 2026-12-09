/**
 * Why: the GM's notes: a tree of texts, pictures and files, and which of them the players can see. One flat list in the
 * order of the tree's siblings; a note can hold anything, a picture or a file holds nothing.
 * An edit is applied by the same function in the API and, before its answer, in the browser.
 * Use in: the API's notes routes and the web app's notes store. Keep out: file contents and storage.
 */
export const MAX_NOTES = 1000;
export const MAX_NOTE_TITLE = 120;
export const MAX_NOTE_TEXT = 50_000;
export const MAX_FILE_BYTES = 25 * 1024 * 1024;
export const MAX_CAMPAIGN_FILE_BYTES = 500 * 1024 * 1024;

export const IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
] as const;
export const FILE_TYPES = [...IMAGE_TYPES, "application/pdf"] as const;
export type NoteFileType = (typeof FILE_TYPES)[number];

export interface NoteFile {
  type: NoteFileType;
  size: number;
  /** Pictures only. */
  width?: number;
  height?: number;
}

export interface CampaignNote {
  id: string;
  parentId: string | null;
  kind: "note" | "image" | "file";
  title: string;
  /** A note's content, or what is written under a picture. */
  text: string;
  /** When the players got it; null = only the GM sees it. */
  sharedAt: string | null;
  /** Of a picture or a file. */
  file?: NoteFile;
}

/** `beforeId` null = last. */
interface NotePlace {
  parentId: string | null;
  beforeId: string | null;
}

/** Ids are made by the sender (`newNoteId`), so a note can be edited before the API answers. */
export type NoteEdit =
  | ({ type: "add"; id: string; title: string; text: string } & NotePlace)
  | { type: "update"; id: string; title?: string; text?: string }
  | ({ type: "place"; id: string } & NotePlace)
  | { type: "share"; id: string; shared: boolean }
  /** With everything in it. */
  | { type: "remove"; id: string };

export interface CampaignNotes {
  /** Grows with every change the asker can see; the same number is in `CampaignView.notesVersion`. */
  version: number;
  notes: CampaignNote[];
}

const ID = /^[\w-]{8,40}$/;
export const isNoteId = (id: unknown): id is string =>
  typeof id === "string" && ID.test(id);
export const newNoteId = () => crypto.randomUUID();

const isText = (value: unknown, max: number): value is string =>
  typeof value === "string" && value.length <= max;
const isPlaceId = (id: unknown): id is string | null =>
  id === null || isNoteId(id);

export const parseNoteEdit = (
  input: Record<string, unknown>,
): NoteEdit | null => {
  const { type, id, title, text, parentId, beforeId, shared } = input;
  if (!isNoteId(id)) return null;
  switch (type) {
    case "add":
      return isText(title, MAX_NOTE_TITLE) &&
        isText(text, MAX_NOTE_TEXT) &&
        isPlaceId(parentId) &&
        isPlaceId(beforeId)
        ? { type, id, title, text, parentId, beforeId }
        : null;
    case "update":
      return (title === undefined || isText(title, MAX_NOTE_TITLE)) &&
        (text === undefined || isText(text, MAX_NOTE_TEXT))
        ? {
            type,
            id,
            ...(title === undefined ? {} : { title }),
            ...(text === undefined ? {} : { text }),
          }
        : null;
    case "place":
      return isPlaceId(parentId) && isPlaceId(beforeId)
        ? { type, id, parentId, beforeId }
        : null;
    case "share":
      return typeof shared === "boolean" ? { type, id, shared } : null;
    case "remove":
      return { type, id };
    default:
      return null;
  }
};

export const childrenOf = (
  notes: readonly CampaignNote[],
  parentId: string | null,
) => notes.filter((note) => note.parentId === parentId);

/** The note's id and the ids of everything in it. */
export const branchIds = (
  notes: readonly CampaignNote[],
  id: string,
): Set<string> => {
  const ids = new Set([id]);
  // A set grows while it is walked, so this reaches every level.
  for (const parent of ids)
    for (const note of notes) if (note.parentId === parent) ids.add(note.id);
  return ids;
};

/** Puts the note in its place. A parent that is gone or cannot hold it means the top level. */
export const insertNote = (
  notes: readonly CampaignNote[],
  note: CampaignNote,
  { parentId, beforeId }: NotePlace,
): CampaignNote[] => {
  const parent = notes.find(({ id }) => id === parentId);
  const placed = {
    ...note,
    parentId: parent?.kind === "note" ? parent.id : null,
  };
  const before = notes.findIndex(
    ({ id, parentId }) => id === beforeId && parentId === placed.parentId,
  );
  return before < 0
    ? [...notes, placed]
    : [...notes.slice(0, before), placed, ...notes.slice(before)];
};

/** Returns the same list when the edit changes nothing, so an edit can be applied twice. */
export const applyNoteEdit = (
  notes: CampaignNote[],
  edit: NoteEdit,
  now: string,
): CampaignNote[] => {
  const note = notes.find(({ id }) => id === edit.id);
  if (edit.type === "add") {
    if (note || notes.length >= MAX_NOTES) return notes;
    const { id, title, text } = edit;
    return insertNote(
      notes,
      { id, title, text, kind: "note", parentId: null, sharedAt: null },
      edit,
    );
  }
  if (!note) return notes;
  const replace = (next: CampaignNote) =>
    notes.map((other) => (other === note ? next : other));
  switch (edit.type) {
    case "update": {
      const { title = note.title, text = note.text } = edit;
      return title === note.title && text === note.text
        ? notes
        : replace({ ...note, title, text });
    }
    case "share":
      return edit.shared === (note.sharedAt !== null)
        ? notes
        : replace({ ...note, sharedAt: edit.shared ? now : null });
    case "place": {
      // Into itself = nowhere.
      if (edit.beforeId === note.id) return notes;
      if (edit.parentId && branchIds(notes, note.id).has(edit.parentId))
        return notes;
      const next = insertNote(
        notes.filter((other) => other !== note),
        note,
        edit,
      );
      const siblings = (list: CampaignNote[]) =>
        childrenOf(
          list,
          next.find(({ id }) => id === note.id)?.parentId ?? null,
        )
          .map(({ id }) => id)
          .join();
      return siblings(next) === siblings(notes) ? notes : next;
    }
    case "remove": {
      const gone = branchIds(notes, note.id);
      return notes.filter(({ id }) => !gone.has(id));
    }
  }
};

/** What the GM shows, the newest first. Where it lies in the GM's notes is not the players' business. */
export const notesForPlayers = (
  notes: readonly CampaignNote[],
): CampaignNote[] =>
  notes
    .filter((note) => note.sharedAt !== null)
    .map((note) => ({ ...note, parentId: null }))
    .sort((a, b) => (b.sharedAt ?? "").localeCompare(a.sharedAt ?? ""));

const startsWith = (bytes: Uint8Array, text: string, at = 0) =>
  [...text].every((char, i) => bytes[at + i] === char.charCodeAt(0));

/** What the file really is, by its first bytes: names and declared types can lie. */
export const fileTypeOf = (bytes: Uint8Array): NoteFileType | null => {
  if (startsWith(bytes, "\x89PNG\r\n\x1a\n")) return "image/png";
  if (startsWith(bytes, "\xff\xd8\xff")) return "image/jpeg";
  if (startsWith(bytes, "GIF8")) return "image/gif";
  if (startsWith(bytes, "RIFF") && startsWith(bytes, "WEBP", 8))
    return "image/webp";
  if (startsWith(bytes, "ftypavif", 4) || startsWith(bytes, "ftypavis", 4))
    return "image/avif";
  if (startsWith(bytes, "%PDF-")) return "application/pdf";
  return null;
};
