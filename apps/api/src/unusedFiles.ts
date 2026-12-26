/**
 * Why: deletes campaign files nothing uses any more. Deleting a note or a campaign removes its files at once; this
 * catches what stayed behind (a crash half way, an upload cut off, a failed delete).
 * Losing a used file is the worst that can happen here, so a file goes only when all of this is true:
 * - its name is one noteFiles.ts writes, in a campaign's folder; anything else (links too) is never touched,
 * - no campaign or note in the database uses it, asked right before deleting,
 * - every check for UNUSED_DAYS found it unused, and it was not written in that time.
 * One pass is synchronous on purpose: no request can run between the question and the delete.
 * Use in: server.ts. Keep out: SQL (unusedFilesDb.ts) and file names (noteFiles.ts).
 */
import { readdirSync, rmdirSync, statSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import type { Db } from "./db.ts";
import {
  type StoredFile,
  isCampaignFolder,
  storedFileOf,
} from "./noteFiles.ts";

const DAY_MS = 24 * 60 * 60 * 1000;
export const UNUSED_DAYS = 30;

const isUsed = (db: Db, campaignId: string, file: StoredFile) => {
  switch (file.kind) {
    case "note":
      return db.usesNoteFile(campaignId, file.noteId);
    case "cover":
      return db.usesCover(campaignId);
    // An upload that never finished; one still going is too fresh to be deleted.
    case "part":
      return false;
  }
};

const errorCode = (error: unknown) => (error as NodeJS.ErrnoException).code;

const listFolder = (path: string) => {
  try {
    return readdirSync(path, { withFileTypes: true });
  } catch (error) {
    // No campaign has had a file yet.
    if (errorCode(error) === "ENOENT") return [];
    throw error;
  }
};

/** One check of the whole folder. Returns the deleted files, as `<campaign id>/<file>`. */
export function removeUnusedFiles(
  db: Db,
  root: string,
  now: number = Date.now(),
): string[] {
  const before = db.unusedFileMarks();
  // Only what is unused now is marked again: a file back in use starts from zero next time.
  const marks = new Map<string, number>();
  const old: { path: string; campaignId: string; file: StoredFile }[] = [];
  const folders = listFolder(root).filter(
    (entry) => entry.isDirectory() && isCampaignFolder(entry.name),
  );
  for (const { name: campaignId } of folders)
    for (const entry of listFolder(join(root, campaignId))) {
      const file = entry.isFile() ? storedFileOf(entry.name) : null;
      if (!file || isUsed(db, campaignId, file)) continue;
      const path = `${campaignId}/${entry.name}`;
      const { mtimeMs, ctimeMs } = statSync(join(root, path));
      const since = Math.max(before.get(path) ?? now, mtimeMs, ctimeMs);
      marks.set(path, Math.ceil(since));
      if (before.has(path) && now - since >= UNUSED_DAYS * DAY_MS)
        old.push({ path, campaignId, file });
    }
  db.replaceUnusedFileMarks(marks);

  const removed: string[] = [];
  for (const { path, campaignId, file } of old) {
    if (isUsed(db, campaignId, file)) continue;
    try {
      unlinkSync(join(root, path));
      removed.push(path);
    } catch (error) {
      // It stays marked, so the next check tries again.
      console.error(`unused file not deleted: ${path}`, error);
    }
  }
  for (const { name: campaignId } of folders) {
    if (db.campaignExists(campaignId)) continue;
    try {
      // Only ever an empty folder: rmdir refuses any other.
      rmdirSync(join(root, campaignId));
    } catch {}
  }
  return removed;
}

/** Checks now (the server restarts with every deploy) and then once a day. A failed check never stops the server. */
export function scheduleUnusedFiles(db: Db, root: string) {
  const check = () => {
    try {
      const removed = removeUnusedFiles(db, root);
      if (removed.length)
        console.log(
          `deleted ${removed.length} unused files: ${removed.join(", ")}`,
        );
    } catch (error) {
      console.error("check for unused files failed", error);
    }
  };
  check();
  setInterval(check, DAY_MS).unref();
}
