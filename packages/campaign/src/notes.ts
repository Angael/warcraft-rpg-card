/**
 * Why: the GM's notes: a tree of folders, texts, pictures, PDFs and videos, and which of them the players can see. One flat
 * list in the order of the tree's siblings; a folder or a note can hold anything, a picture or a file holds nothing.
 * An edit is applied by the same function in the API and, before its answer, in the browser.
 * Use in: the API's notes routes and the web app's notes store. Keep out: file contents and storage.
 */
import { type NoteMap, type Shape, parseDrawing, parseMap } from "./drawing.ts";
import { isWorldDay } from "./world.ts";

export const MAX_NOTES = 1000;
export const MAX_NOTE_TITLE = 120;
export const MAX_NOTE_TEXT = 50_000;
/** Pictures and PDFs. */
export const MAX_FILE_BYTES = 25 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 200 * 1024 * 1024;
export const MAX_CAMPAIGN_FILE_BYTES = 500 * 1024 * 1024;

export const IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
] as const;
export const VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;
export const FILE_TYPES = [
  ...IMAGE_TYPES,
  "application/pdf",
  ...VIDEO_TYPES,
] as const;
export type NoteFileType = (typeof FILE_TYPES)[number];

export const isVideoType = (type: string | undefined) =>
  (VIDEO_TYPES as readonly (string | undefined)[]).includes(type);
/** The largest file of this type the API keeps. */
export const maxBytesOf = (type: NoteFileType) =>
  isVideoType(type) ? MAX_VIDEO_BYTES : MAX_FILE_BYTES;

export interface NoteFile {
  type: NoteFileType;
  size: number;
  /** Pictures only. */
  width?: number;
  height?: number;
}

export type NoteKind = "note" | "folder" | "image" | "file";

/** A folder or a note can have things inside it. */
export const canHold = (kind: NoteKind | undefined) =>
  kind === "note" || kind === "folder";

export interface CampaignNote {
  id: string;
  parentId: string | null;
  kind: NoteKind;
  title: string;
  /** A note's content, or what is written under a picture. A folder has none. */
  text: string;
  /** When the players got it; null = only the GM sees it. */
  sharedAt: string | null;
  /** A handout for the owner of this campaign character only. Never sent to players. */
  recipient?: string;
  /** The day of the campaign's calendar it is pinned to (world.ts). Players get it with a shared note. */
  day?: number;
  /** Of a picture or a file. */
  file?: NoteFile;
  /** Pictures only: it is a map. */
  map?: NoteMap;
  /** Pictures only: what the GM drew over it; never empty. */
  drawing?: Shape[];
  /** Pictures only: shown to the players without the drawing. */
  drawingHidden?: boolean;
}

/** `beforeId` null = last. */
interface NotePlace {
  parentId: string | null;
  beforeId: string | null;
}

/** Ids are made by the sender (`newNoteId`), so a note can be edited before the API answers. */
export type NoteEdit =
  /** `kind` left out = a note. A folder's text is always empty. */
  | ({
      type: "add";
      id: string;
      kind?: "note" | "folder";
      title: string;
      text: string;
    } & NotePlace)
  | { type: "update"; id: string; title?: string; text?: string }
  | ({ type: "place"; id: string } & NotePlace)
  /** `drawing` (pictures): shown with the drawing or without it; left out = as it was. */
  | { type: "share"; id: string; shared: boolean; drawing?: boolean }
  /** Shown to the owner of this campaign character only. */
  | { type: "deliver"; id: string; recipient: string }
  /** Pins it to a day of the campaign's calendar; null = to none. */
  | { type: "pin"; id: string; day: number | null }
  /** Pictures only; null = not a map any more. */
  | { type: "map"; id: string; map: NoteMap | null }
  /** Pictures only: the whole drawing, so sending it twice is the same as once. */
  | { type: "draw"; id: string; drawing: Shape[] }
  /** With everything in it. */
  | { type: "remove"; id: string }
  /**
   * A copy of the note and everything in it, right after it and hidden from the players. `ids` gives each copied id its
   * new one, made by the sender; it must name exactly the branch, or nothing happens.
   */
  | { type: "duplicate"; id: string; ids: Record<string, string> };

export interface CampaignNotes {
  /** Grows with every change the asker can see; the same number is in `CampaignView.notesVersion`. */
  version: number;
  notes: CampaignNote[];
  /** GM only: how many bytes the campaign's files take, out of `MAX_CAMPAIGN_FILE_BYTES`. */
  usedBytes?: number;
}

export const usedBytesOf = (notes: readonly CampaignNote[]) =>
  notes.reduce((sum, { file }) => sum + (file?.size ?? 0), 0);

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
  const {
    type,
    id,
    kind,
    title,
    text,
    parentId,
    beforeId,
    shared,
    ids,
    drawing,
    map,
  } = input;
  if (!isNoteId(id)) return null;
  switch (type) {
    case "add":
      return isText(title, MAX_NOTE_TITLE) &&
        isText(text, MAX_NOTE_TEXT) &&
        isPlaceId(parentId) &&
        isPlaceId(beforeId) &&
        (kind === undefined || kind === "note" || kind === "folder")
        ? {
            type,
            id,
            ...(kind === "folder" ? { kind } : {}),
            title,
            text: kind === "folder" ? "" : text,
            parentId,
            beforeId,
          }
        : null;
    case "duplicate": {
      if (!ids || typeof ids !== "object" || Array.isArray(ids)) return null;
      const entries = Object.entries(ids);
      return entries.length > 0 &&
        entries.length <= MAX_NOTES &&
        entries.every(([from, to]) => isNoteId(from) && isNoteId(to))
        ? { type, id, ids: Object.fromEntries(entries) }
        : null;
    }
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
    case "deliver":
      return typeof input.recipient === "string" &&
        input.recipient.startsWith("character:")
        ? { type, id, recipient: input.recipient }
        : null;
    case "share":
      return typeof shared === "boolean" &&
        (drawing === undefined || typeof drawing === "boolean")
        ? { type, id, shared, ...(drawing === undefined ? {} : { drawing }) }
        : null;
    case "pin":
      return input.day === null || isWorldDay(input.day)
        ? { type, id, day: input.day }
        : null;
    case "map": {
      if (map === null) return { type, id, map };
      const parsed = parseMap(map);
      return parsed ? { type, id, map: parsed } : null;
    }
    case "draw": {
      const parsed = parseDrawing(drawing);
      return parsed ? { type, id, drawing: parsed } : null;
    }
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
    parentId: canHold(parent?.kind) ? (parent?.id ?? null) : null,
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
    const { id, title, kind = "note" } = edit;
    const text = kind === "folder" ? "" : edit.text;
    return insertNote(
      notes,
      { id, title, text, kind, parentId: null, sharedAt: null },
      edit,
    );
  }
  if (!note) return notes;
  const replace = (next: CampaignNote) =>
    notes.map((other) => (other === note ? next : other));
  switch (edit.type) {
    case "update": {
      const { title = note.title } = edit;
      const text = note.kind === "folder" ? "" : (edit.text ?? note.text);
      return title === note.title && text === note.text
        ? notes
        : replace({ ...note, title, text });
    }
    case "deliver":
      if (note.kind === "folder" || note.sharedAt !== null) return notes;
      return replace({ ...note, sharedAt: now, recipient: edit.recipient });
    case "share": {
      // A folder has nothing of its own to show.
      if (note.kind === "folder") return notes;
      const hidden =
        note.kind === "image" && edit.drawing !== undefined
          ? !edit.drawing
          : (note.drawingHidden ?? false);
      if (
        edit.shared === (note.sharedAt !== null) &&
        hidden === (note.drawingHidden ?? false)
      )
        return notes;
      const { drawingHidden: _, recipient, ...rest } = note;
      return replace({
        ...rest,
        sharedAt:
          edit.shared === (note.sharedAt !== null)
            ? note.sharedAt
            : edit.shared
              ? now
              : null,
        ...(edit.shared && recipient ? { recipient } : {}),
        ...(hidden ? { drawingHidden: true } : {}),
      });
    }
    case "pin": {
      if (note.kind === "folder" || edit.day === (note.day ?? null))
        return notes;
      const { day: _, ...rest } = note;
      return replace(edit.day === null ? rest : { ...rest, day: edit.day });
    }
    case "map": {
      if (note.kind !== "image") return notes;
      if (JSON.stringify(edit.map) === JSON.stringify(note.map ?? null))
        return notes;
      const { map: _, ...rest } = note;
      return replace(edit.map ? { ...rest, map: edit.map } : rest);
    }
    case "draw": {
      if (note.kind !== "image") return notes;
      if (JSON.stringify(edit.drawing) === JSON.stringify(note.drawing ?? []))
        return notes;
      const { drawing: _, ...rest } = note;
      return replace(
        edit.drawing.length ? { ...rest, drawing: edit.drawing } : rest,
      );
    }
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
    case "duplicate":
      return duplicateNote(notes, note, edit.ids);
  }
};

/** The copies a `duplicate` edit would make, in the order they go into the list; null when the edit does not fit. */
export const copiesOf = (
  notes: readonly CampaignNote[],
  id: string,
  ids: Readonly<Record<string, string>>,
): CampaignNote[] | null => {
  const branch = branchIds(notes, id);
  const targets = new Set(Object.values(ids));
  const taken = new Set(notes.map((note) => note.id));
  if (
    Object.keys(ids).length !== branch.size ||
    targets.size !== branch.size ||
    [...branch].some((old) => !ids[old]) ||
    [...targets].some((target) => taken.has(target)) ||
    notes.length + branch.size > MAX_NOTES
  )
    return null;
  return notes
    .filter((note) => branch.has(note.id))
    .map(({ recipient: _, ...note }) => ({
      ...note,
      id: ids[note.id] as string,
      parentId:
        note.id === id ? note.parentId : (ids[note.parentId ?? ""] ?? null),
      title:
        note.id === id
          ? `${note.title} (kopia)`.slice(0, MAX_NOTE_TITLE)
          : note.title,
      sharedAt: null,
    }));
};

const duplicateNote = (
  notes: CampaignNote[],
  note: CampaignNote,
  ids: Readonly<Record<string, string>>,
): CampaignNote[] => {
  const copies = copiesOf(notes, note.id, ids);
  const top = copies?.find(({ id }) => id === ids[note.id]);
  if (!copies || !top) return notes;
  // Siblings are ordered by the list: right after the original in the list is right after it in the tree.
  const at = notes.indexOf(note) + 1;
  return [
    ...notes.slice(0, at),
    top,
    ...notes.slice(at),
    ...copies.filter((copy) => copy !== top),
  ];
};

/** New ids for everything a `duplicate` of this note copies. */
export const duplicateIds = (
  notes: readonly CampaignNote[],
  id: string,
): Record<string, string> =>
  Object.fromEntries(
    [...branchIds(notes, id)].map((old) => [old, newNoteId()]),
  );

/** Same access check for the list, original, thumbnail and byte ranges. */
export const canReadHandout = (note: CampaignNote, owned: readonly string[]) =>
  note.sharedAt !== null &&
  (note.recipient === undefined || owned.includes(note.recipient));

export const sharedNotes = (notes: readonly CampaignNote[]) =>
  notes
    .filter((note) => note.sharedAt !== null)
    .sort((a, b) => (b.sharedAt ?? "").localeCompare(a.sharedAt ?? ""));

/** The general player preview has no private recipients. */
export const notesForPlayers = (
  notes: readonly CampaignNote[],
  owned: readonly string[] = [],
): CampaignNote[] =>
  sharedNotes(notes)
    .filter((note) => canReadHandout(note, owned))
    .map(({ drawing, drawingHidden, recipient: _, ...note }) => ({
      ...note,
      parentId: null,
      ...(drawing && !drawingHidden ? { drawing } : {}),
    }));

const startsWith = (bytes: Uint8Array, text: string, at = 0) =>
  [...text].every((char, i) => bytes[at + i] === char.charCodeAt(0));

/** How many first bytes `fileTypeOf` needs. */
export const FILE_HEAD_BYTES = 64;

/** ISO base media brands (after "ftyp") of MP4 files browsers play. */
const MP4_BRANDS = [
  "isom",
  "iso2",
  "iso4",
  "iso5",
  "iso6",
  "mp41",
  "mp42",
  "avc1",
  "M4V ",
  "M4VP",
  "dash",
  "MSNV",
  "f4v ",
];

/** What the file really is, by its first bytes (`FILE_HEAD_BYTES`): names and declared types can lie. */
export const fileTypeOf = (bytes: Uint8Array): NoteFileType | null => {
  if (startsWith(bytes, "\x89PNG\r\n\x1a\n")) return "image/png";
  if (startsWith(bytes, "\xff\xd8\xff")) return "image/jpeg";
  if (startsWith(bytes, "GIF8")) return "image/gif";
  if (startsWith(bytes, "RIFF") && startsWith(bytes, "WEBP", 8))
    return "image/webp";
  if (startsWith(bytes, "ftypavif", 4) || startsWith(bytes, "ftypavis", 4))
    return "image/avif";
  if (startsWith(bytes, "%PDF-")) return "application/pdf";
  if (startsWith(bytes, "ftyp", 4)) {
    if (MP4_BRANDS.some((brand) => startsWith(bytes, brand, 8)))
      return "video/mp4";
    if (startsWith(bytes, "qt  ", 8)) return "video/quicktime";
    return null;
  }
  // Matroska's header names its kind: only "webm" is taken, not any MKV.
  if (startsWith(bytes, "\x1a\x45\xdf\xa3")) {
    const head = String.fromCharCode(...bytes.slice(4, FILE_HEAD_BYTES));
    return head.includes("webm") ? "video/webm" : null;
  }
  return null;
};
