/**
 * Why: the GM's notes over HTTP: read them, change them one edit at a time, add pictures and files, and serve those.
 * The GM sees and edits everything; a player reads only what is shared, and to them the rest does not exist (404).
 * Use in: addCampaignRoutes (campaignRoutes.ts), after its sign-in check.
 * Keep out: SQL (campaignNotesDb.ts), files on disk (noteFiles.ts) and the rules of the tree (packages/campaign).
 */
import {
  type CampaignNote,
  type CampaignNotes,
  IMAGE_TYPES,
  MAX_CAMPAIGN_FILE_BYTES,
  MAX_FILE_BYTES,
  MAX_NOTES,
  MAX_NOTE_TITLE,
  applyNoteEdit,
  fileTypeOf,
  insertNote,
  isNoteId,
  notesForPlayers,
  parseNoteEdit,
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

export function addCampaignNotesRoutes(
  app: Hono<CampaignEnv>,
  db: Db,
  files: NoteFiles,
  campaigns: {
    open: (c: Context<CampaignEnv>) => {
      campaign: CampaignRow;
      isGm: boolean;
    } | null;
    changed: (id: string, forWhom: "all" | "gm") => void;
  },
) {
  const notFound = (c: Context) => c.json({ error: "not found" }, 404);
  const forbidden = (c: Context) => c.json({ error: "forbidden" }, 403);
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
        ? { version, notes }
        : {
            version: shared_version,
            notes: notesForPlayers(notes),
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
    if (edit.type === "add" && db.notes(id).length >= MAX_NOTES)
      return c.json({ error: "too many notes" }, 409);
    const { version: before } = db.notesVersions(id);
    const change = db.updateNotes(id, (notes) =>
      applyNoteEdit(notes, edit, new Date().toISOString()),
    );
    if (change.version !== before) announce(id, change);
    await files.remove(
      id,
      change.removed.filter((note) => note.file).map((note) => note.id),
    );
    return c.json({ version: change.version });
  });

  app.post("/api/campaigns/:id/notes/files", async (c) => {
    const open = campaigns.open(c);
    if (!open) return notFound(c);
    if (!open.isGm) return forbidden(c);
    const tooLarge = () => c.json({ error: "too large" }, 413);
    if (Number(c.req.header("content-length")) > MAX_UPLOAD_BYTES)
      return tooLarge();
    const form = await c.req.parseBody().catch(() => null);
    const bytes = await bytesOf(form?.file);
    if (!form || !bytes?.length || !isNoteId(form.id))
      return c.json({ error: "bad upload" }, 400);
    if (bytes.length > MAX_FILE_BYTES) return tooLarge();
    const type = fileTypeOf(bytes);
    if (!type) return c.json({ error: "unsupported type" }, 415);
    const isImage = (IMAGE_TYPES as readonly string[]).includes(type);
    const thumb = isImage ? await bytesOf(form.thumb) : null;
    const size = { width: side(form.width), height: side(form.height) };
    if (isImage && !(size.width && size.height))
      return c.json({ error: "bad size" }, 400);

    const { id } = open.campaign;
    const notes = db.notes(id);
    // The answer to the first try got lost: it is already here.
    if (notes.some((other) => other.id === form.id))
      return c.json({ version: db.notesVersions(id).version });
    const used = notes.reduce((sum, { file }) => sum + (file?.size ?? 0), 0);
    if (notes.length >= MAX_NOTES)
      return c.json({ error: "too many notes" }, 409);
    if (used + bytes.length > MAX_CAMPAIGN_FILE_BYTES)
      return c.json({ error: "no space left" }, 507);

    const note: CampaignNote = {
      id: form.id,
      parentId: null,
      kind: isImage ? "image" : "file",
      title:
        typeof form.title === "string"
          ? form.title.slice(0, MAX_NOTE_TITLE)
          : "",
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
    // The campaign can be deleted while the file is being written.
    if (!db.campaign(id)) {
      await files.removeCampaign(id);
      return notFound(c);
    }
    const change = db.updateNotes(id, (current) =>
      current.some((other) => other.id === note.id)
        ? current
        : insertNote(current, note, {
            parentId: isNoteId(form.parentId) ? form.parentId : null,
            beforeId: isNoteId(form.beforeId) ? form.beforeId : null,
          }),
    );
    announce(id, change);
    return c.json({ version: change.version });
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
    if (!note?.file || (!open.isGm && !note.sharedAt)) return notFound(c);
    const thumb = Bun.file(files.path(id, note.id, "thumb"));
    // A picture without a small version is its own.
    const isThumb = variant === "thumb" && (await thumb.exists());
    const file = isThumb ? thumb : Bun.file(files.path(id, note.id, "file"));
    if (!(await file.exists())) return notFound(c);
    return new Response(file, {
      headers: {
        "Content-Type": isThumb
          ? (fileTypeOf(
              new Uint8Array(await thumb.slice(0, 16).arrayBuffer()),
            ) ?? "application/octet-stream")
          : note.file.type,
        "X-Content-Type-Options": "nosniff",
        // The bytes under an id never change. Private: only this browser keeps them, not a proxy.
        "Cache-Control": "private, max-age=604800, immutable",
      },
    });
  };
  app.get("/api/campaigns/:id/notes/:noteId/file", (c) => sendFile(c, "file"));
  app.get("/api/campaigns/:id/notes/:noteId/thumb", (c) =>
    sendFile(c, "thumb"),
  );
}
