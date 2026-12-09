/**
 * Why: the pictures and files of the GM's notes on disk, beside the database and in the same volume: one folder per
 * campaign, `<note id>` for the file and `<note id>.thumb` for its small version.
 * Use in: campaignNotesRoutes.ts. Keep out: who may read them, and what is known about them (campaignNotesDb.ts).
 */
import { mkdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { isNoteId } from "@wrpg/campaign";

export type NoteFileVariant = "file" | "thumb";

export function noteFiles(root: string) {
  const folder = (campaignId: string) => {
    // Both ids come from URLs; nothing else may ever reach the path.
    if (!/^[\w-]+$/.test(campaignId)) throw new Error("bad campaign id");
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
  return {
    path,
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
