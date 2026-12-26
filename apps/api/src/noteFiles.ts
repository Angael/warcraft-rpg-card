/**
 * Why: the pictures and files of the GM's notes on disk, beside the database and in the same volume: one folder per
 * campaign, `<note id>` for the file and `<note id>.thumb` for its small version, and `cover` for the campaign's picture. Big files (videos) are written as they
 * arrive, never held whole in memory.
 * Use in: campaignNotesRoutes.ts; file names also in unusedFiles.ts. Keep out: who may read them, and what is known about them (campaignNotesDb.ts).
 */
import { copyFile, mkdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { isNoteId } from "@wrpg/campaign";

export type NoteFileVariant = "file" | "thumb";

/** What a file on disk is, by its name; null = not a name this module writes. Keep it equal to the paths below. */
export type StoredFile =
  | { kind: "note"; noteId: string }
  | { kind: "cover" }
  | { kind: "part" };
export const storedFileOf = (name: string): StoredFile | null => {
  if (name.endsWith(".part"))
    return storedFileOf(name.slice(0, -".part".length)) && { kind: "part" };
  if (name === "cover") return { kind: "cover" };
  const noteId = name.replace(/\.thumb$/, "");
  return isNoteId(noteId) ? { kind: "note", noteId } : null;
};
export const isCampaignFolder = (name: string) => /^[\w-]+$/.test(name);

export function noteFiles(root: string) {
  const folder = (campaignId: string) => {
    // Both ids come from URLs; nothing else may ever reach the path.
    if (!isCampaignFolder(campaignId)) throw new Error("bad campaign id");
    return join(root, campaignId);
  };
  const path = (
    campaignId: string,
    noteId: string,
    variant: NoteFileVariant,
  ) => {
    if (!isNoteId(noteId)) throw new Error("bad note id");
    return join(
      folder(campaignId),
      variant === "thumb" ? `${noteId}.thumb` : noteId,
    );
  };
  const coverPath = (campaignId: string) => join(folder(campaignId), "cover");
  return {
    path,
    coverPath,
    saveCover: async (campaignId: string, bytes: Uint8Array<ArrayBuffer>) => {
      await mkdir(folder(campaignId), { recursive: true });
      const target = coverPath(campaignId);
      await Bun.write(`${target}.part`, bytes);
      await rename(`${target}.part`, target);
    },
    removeCover: (campaignId: string) =>
      rm(coverPath(campaignId), { force: true }),
    save: async (
      campaignId: string,
      noteId: string,
      variant: NoteFileVariant,
      bytes: Uint8Array<ArrayBuffer>,
    ) => {
      await mkdir(folder(campaignId), { recursive: true });
      const target = path(campaignId, noteId, variant);
      // A crash half way leaves a .part, never half a picture.
      await Bun.write(`${target}.part`, bytes);
      await rename(`${target}.part`, target);
    },
    /**
     * Writes a request body to `<note id>.part` as it arrives. Stops at `maxBytes`: then nothing is kept and the answer
     * is null. Otherwise the caller keeps it with `commit` or drops it with `discard`.
     */
    receive: async (
      campaignId: string,
      noteId: string,
      body: ReadableStream<Uint8Array>,
      maxBytes: number,
    ): Promise<number | null> => {
      await mkdir(folder(campaignId), { recursive: true });
      const part = `${path(campaignId, noteId, "file")}.part`;
      const writer = Bun.file(part).writer();
      const reader = body.getReader();
      let size = 0;
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          size += value.length;
          if (size > maxBytes) {
            await reader.cancel();
            break;
          }
          writer.write(value);
          await writer.flush();
        }
      } finally {
        await writer.end();
      }
      if (size <= maxBytes) return size;
      await rm(part, { force: true });
      return null;
    },
    /** The first bytes of what `receive` wrote. */
    head: async (campaignId: string, noteId: string, bytes: number) =>
      new Uint8Array(
        await Bun.file(`${path(campaignId, noteId, "file")}.part`)
          .slice(0, bytes)
          .arrayBuffer(),
      ),
    commit: (campaignId: string, noteId: string) => {
      const target = path(campaignId, noteId, "file");
      return rename(`${target}.part`, target);
    },
    discard: (campaignId: string, noteId: string) =>
      rm(`${path(campaignId, noteId, "file")}.part`, { force: true }),
    /** Copies a note's file and small version (if any) under another id. */
    copy: async (campaignId: string, from: string, to: string) => {
      for (const variant of ["file", "thumb"] as const) {
        const source = path(campaignId, from, variant);
        if (!(await Bun.file(source).exists())) continue;
        const target = path(campaignId, to, variant);
        await copyFile(source, `${target}.part`);
        await rename(`${target}.part`, target);
      }
    },
    remove: async (campaignId: string, noteIds: readonly string[]) => {
      await Promise.all(
        noteIds.flatMap((id) =>
          (["file", "thumb"] as const).map((variant) =>
            rm(path(campaignId, id, variant), { force: true }),
          ),
        ),
      );
    },
    removeCampaign: (campaignId: string) =>
      rm(folder(campaignId), { recursive: true, force: true }),
  };
}
export type NoteFiles = ReturnType<typeof noteFiles>;
