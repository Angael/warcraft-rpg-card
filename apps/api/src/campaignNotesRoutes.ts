/**
 * Why: the GM's notes over HTTP: read them, change them one edit at a time, add pictures, PDFs and videos, and serve
 * those (with byte ranges, so a video can be wound). The GM sees and edits everything; a player reads only what is
 * shared, and to them the rest does not exist (404).
 * Pictures come as a form (with their size and small version); other files come as the bare body of a PUT and are
 * written to disk as they arrive.
 * Use in: addCampaignRoutes (campaignRoutes.ts), after its sign-in check.
 * Keep out: SQL (campaignNotesDb.ts), files on disk (noteFiles.ts) and the rules of the tree (packages/campaign).
 */
import {
  type CampaignNote,
  type CampaignNotes,
  FILE_HEAD_BYTES,
  IMAGE_TYPES,
  MAX_CAMPAIGN_FILE_BYTES,
  MAX_FILE_BYTES,
  MAX_NOTES,
  MAX_NOTE_TITLE,
  MAX_VIDEO_BYTES,
  applyNoteEdit,
  canReadHandout,
  characterParticipantId,
  copiesOf,
  fileTypeOf,
  insertNote,
  isNoteId,
  maxBytesOf,
  notesForPlayers,
  parseNoteEdit,
  usedBytesOf,
} from "@wrpg/campaign";
import type { Context, Hono } from "hono";
import type { CampaignRow } from "./campaignDb.ts";
import type { NotesChange } from "./campaignNotesDb.ts";
import type { Db, UserRow } from "./db.ts";
import type { NoteFileVariant, NoteFiles } from "./noteFiles.ts";

const MAX_THUMB_BYTES = 512 * 1024;
const MAX_SIDE = 30_000;
/** Room for the thumbnail, the fields and multipart itself. */
const MAX_UPLOAD_BYTES = MAX_FILE_BYTES + MAX_THUMB_BYTES + 16 * 1024;

type CampaignEnv = { Variables: { user: UserRow } };

const side = (value: unknown) => {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 && number <= MAX_SIDE
    ? number
    : undefined;
};

const bytesOf = async (value: unknown) =>
  value instanceof File ? new Uint8Array(await value.arrayBuffer()) : null;

const isImageType = (type: string) =>
  (IMAGE_TYPES as readonly string[]).includes(type);

/** `bytes=a-b`, `bytes=a-` or `bytes=-n` of a file of `size` bytes; null = the whole file, "bad" = cannot be served. */
export const byteRange = (
  header: string | undefined,
  size: number,
): { start: number; end: number } | null | "bad" => {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match) return null;
  const [, from = "", to = ""] = match;
  if (!from && !to) return "bad";
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start > end || start >= size ? "bad" : { start, end };
};

/** `If-None-Match`: `*` or a list of tags, compared weakly (a proxy that compresses marks them `W/`). */
const matchesETag = (header: string | undefined, etag: string) =>
  header
    ?.split(",")
    .map((tag) => tag.trim().replace(/^W\//, ""))
    .some((tag) => tag === "*" || tag === etag) ?? false;

export function addCampaignNotesRoutes(
  app: Hono<CampaignEnv>,
  db: Db,
  files: NoteFiles,
  campaigns: {
    open: (c: Context<CampaignEnv>) => {
      campaign: CampaignRow;
      isGm: boolean;
      owned: string[];
    } | null;
    changed: (id: string, forWhom: "all" | "gm") => void;
  },
) {
  const notFound = (c: Context) => c.json({ error: "not found" }, 404);
  const forbidden = (c: Context) => c.json({ error: "forbidden" }, 403);
  const tooLarge = (c: Context) => c.json({ error: "too large" }, 413);
  const noSpace = (c: Context) => c.json({ error: "no space left" }, 507);
  const tooMany = (c: Context) => c.json({ error: "too many notes" }, 409);
  const announce = (id: string, change: NotesChange) =>
    campaigns.changed(id, change.forPlayers ? "all" : "gm");

  app.get("/api/campaigns/:id/notes", (c) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    const { id } = open.campaign;
    const notes = db.notes(id);
    const { version, shared_version } = db.notesVersions(id);
    return c.json(
      (open.isGm
        ? { version, notes, usedBytes: usedBytesOf(notes) }
        : {
            version: shared_version,
            notes: notesForPlayers(notes, open.owned),
          }) satisfies CampaignNotes,
    );
  });

  app.post("/api/campaigns/:id/notes", async (c) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    const body: unknown = await c.req.json().catch(() => null);
    const edit =
      body && typeof body === "object"
        ? parseNoteEdit(body as Record<string, unknown>)
        : null;
    if (!edit) return c.json({ error: "bad edit" }, 400);
    const { id } = open.campaign;
    const notes = db.notes(id);
    if (
      edit.type === "deliver" &&
      !db
        .campaignMembers(id)
        .some(
          (m) => characterParticipantId(m.user_id, m.slug) === edit.recipient,
        )
    )
      return notFound(c);
    if (edit.type === "add" && notes.length >= MAX_NOTES) return tooMany(c);

    // A copy of files is a copy on disk too, and it takes space.
    let copied: CampaignNote[] = [];
    if (edit.type === "duplicate") {
      const copies = copiesOf(notes, edit.id, edit.ids);
      const isDone = notes.some(({ id }) => id === edit.ids[edit.id]);
      if (!copies && !isDone && notes.some(({ id }) => id === edit.id))
        return tooMany(c);
      copied = copies?.filter((note) => note.file) ?? [];
      if (usedBytesOf(notes) + usedBytesOf(copied) > MAX_CAMPAIGN_FILE_BYTES)
        return noSpace(c);
      const original = new Map(
        Object.entries(edit.ids).map(([from, to]) => [to, from]),
      );
      for (const copy of copied)
        await files.copy(id, original.get(copy.id) ?? "", copy.id);
    }

    const { version: before } = db.notesVersions(id);
    const change = db.updateNotes(id, (current) =>
      applyNoteEdit(current, edit, new Date().toISOString()),
    );
    if (change.version !== before) announce(id, change);
    const kept = new Set(change.notes.map((note) => note.id));
    await files.remove(id, [
      ...change.removed.filter((note) => note.file).map((note) => note.id),
      // Something changed meanwhile and the copy did not happen.
      ...copied.filter((copy) => !kept.has(copy.id)).map((copy) => copy.id),
    ]);
    return c.json({ version: change.version });
  });

  /** Puts a stored file's note into the tree; checks what can change while the file was written. */
  const addFileNote = async (
    c: Context<CampaignEnv>,
    campaignId: string,
    note: CampaignNote,
    place: { parentId?: unknown; beforeId?: unknown },
  ) => {
    // The campaign can be deleted while the file is being written.
    if (!db.campaign(campaignId)) {
      await files.removeCampaign(campaignId);
      return notFound(c);
    }
    const change = db.updateNotes(campaignId, (current) =>
      current.some((other) => other.id === note.id)
        ? current
        : insertNote(current, note, {
            parentId: isNoteId(place.parentId) ? place.parentId : null,
            beforeId: isNoteId(place.beforeId) ? place.beforeId : null,
          }),
    );
    announce(campaignId, change);
    return c.json({ version: change.version });
  };

  const titleOf = (value: unknown) =>
    typeof value === "string" ? value.slice(0, MAX_NOTE_TITLE) : "";

  /** A picture: the file, its small version and its size, as a form. */
  app.post("/api/campaigns/:id/notes/files", async (c) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    if (Number(c.req.header("content-length")) > MAX_UPLOAD_BYTES)
      return tooLarge(c);
    const form = await c.req.parseBody().catch(() => null);
    const bytes = await bytesOf(form?.file);
    if (!form || !bytes?.length || !isNoteId(form.id))
      return c.json({ error: "bad upload" }, 400);
    const type = fileTypeOf(bytes);
    if (!type) return c.json({ error: "unsupported type" }, 415);
    if (bytes.length > Math.min(maxBytesOf(type), MAX_FILE_BYTES))
      return tooLarge(c);
    const isImage = isImageType(type);
    const thumb = isImage ? await bytesOf(form.thumb) : null;
    const size = { width: side(form.width), height: side(form.height) };
    if (isImage && !(size.width && size.height))
      return c.json({ error: "bad size" }, 400);

    const { id } = open.campaign;
    const notes = db.notes(id);
    // The answer to the first try got lost: it is already here.
    if (notes.some((other) => other.id === form.id))
      return c.json({ version: db.notesVersions(id).version });
    if (notes.length >= MAX_NOTES) return tooMany(c);
    if (usedBytesOf(notes) + bytes.length > MAX_CAMPAIGN_FILE_BYTES)
      return noSpace(c);

    const note: CampaignNote = {
      id: form.id,
      parentId: null,
      kind: isImage ? "image" : "file",
      title: titleOf(form.title),
      text: "",
      sharedAt: null,
      file: { type, size: bytes.length, ...(isImage ? size : {}) },
    };
    await files.save(id, note.id, "file", bytes);
    if (
      thumb &&
      thumb.length <= MAX_THUMB_BYTES &&
      fileTypeOf(thumb)?.startsWith("image/")
    )
      await files.save(id, note.id, "thumb", thumb);
    return addFileNote(c, id, note, form);
  });

  /** A PDF or a video: the bare file as the body, the rest in the query. Written to disk as it comes. */
  app.put("/api/campaigns/:id/notes/files/:noteId", async (c) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    const noteId = c.req.param("noteId");
    const body = c.req.raw.body;
    if (!isNoteId(noteId) || !body) return c.json({ error: "bad upload" }, 400);
    const declared = Number(c.req.header("content-length"));
    if (declared > MAX_VIDEO_BYTES) return tooLarge(c);

    const { id } = open.campaign;
    const notes = db.notes(id);
    if (notes.some((other) => other.id === noteId))
      return c.json({ version: db.notesVersions(id).version });
    if (notes.length >= MAX_NOTES) return tooMany(c);
    const used = usedBytesOf(notes);
    if (declared && used + declared > MAX_CAMPAIGN_FILE_BYTES)
      return noSpace(c);

    const size = await files.receive(id, noteId, body, MAX_VIDEO_BYTES);
    if (size === null) return tooLarge(c);
    const type = size
      ? fileTypeOf(await files.head(id, noteId, FILE_HEAD_BYTES))
      : null;
    const refuse = async (response: Response) => {
      await files.discard(id, noteId);
      return response;
    };
    // Pictures need their size and small version: they come as a form.
    if (!type || isImageType(type))
      return refuse(c.json({ error: "unsupported type" }, 415));
    if (size > maxBytesOf(type)) return refuse(tooLarge(c));
    if (usedBytesOf(db.notes(id)) + size > MAX_CAMPAIGN_FILE_BYTES)
      return refuse(noSpace(c));
    await files.commit(id, noteId);
    const query = c.req.query();
    return addFileNote(
      c,
      id,
      {
        id: noteId,
        parentId: null,
        kind: "file",
        title: titleOf(query.title),
        text: "",
        sharedAt: null,
        file: { type, size },
      },
      query,
    );
  });

  const sendFile = async (
    c: Context<CampaignEnv>,
    variant: NoteFileVariant,
  ) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    const { id } = open.campaign;
    const note = db
      .notes(id)
      .find((other) => other.id === c.req.param("noteId"));
    if (!note?.file || (!open.isGm && !canReadHandout(note, open.owned)))
      return notFound(c);
    const thumb = Bun.file(files.path(id, note.id, "thumb"));
    // A picture without a small version is its own.
    const isThumb = variant === "thumb" && (await thumb.exists());
    const file = isThumb ? thumb : Bun.file(files.path(id, note.id, "file"));
    if (!(await file.exists())) return notFound(c);
    // The bytes of a file never change, only who may read them: the browser keeps them but asks each time.
    const caching = {
      ETag: `"${note.id}-${isThumb ? "thumb" : "file"}"`,
      "Cache-Control": "private, no-cache",
    };
    if (matchesETag(c.req.header("if-none-match"), caching.ETag))
      return new Response(null, { status: 304, headers: caching });
    const headers: Record<string, string> = {
      ...caching,
      "Content-Type": isThumb
        ? (fileTypeOf(
            new Uint8Array(await thumb.slice(0, FILE_HEAD_BYTES).arrayBuffer()),
          ) ?? "application/octet-stream")
        : note.file.type,
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    };
    // Videos are wound by asking for a part of the file.
    const range = byteRange(c.req.header("range"), file.size);
    if (range === "bad")
      return new Response(null, {
        status: 416,
        headers: { ...headers, "Content-Range": `bytes */${file.size}` },
      });
    if (range)
      return new Response(file.slice(range.start, range.end + 1), {
        status: 206,
        headers: {
          ...headers,
          "Content-Range": `bytes ${range.start}-${range.end}/${file.size}`,
          "Content-Length": String(range.end - range.start + 1),
        },
      });
    return new Response(file, { headers });
  };
  app.get("/api/campaigns/:id/notes/:noteId/file", (c) => sendFile(c, "file"));
  app.get("/api/campaigns/:id/notes/:noteId/thumb", (c) =>
    sendFile(c, "thumb"),
  );
}
