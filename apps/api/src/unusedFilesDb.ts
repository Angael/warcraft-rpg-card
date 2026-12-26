/**
 * Why: what the database knows about files on disk: whether a campaign still uses one, and since when each unused one
 * has been seen unused. The marks live in the database on purpose: with a new or restored database the waiting starts
 * again, so files it does not know yet are not taken for old rubbish.
 * Use in: openDb (db.ts), for unusedFiles.ts. Keep out: the disk itself and the decision to delete.
 */
import type { Database } from "bun:sqlite";

export function unusedFilesQueries(db: Database) {
  db.run(`CREATE TABLE IF NOT EXISTS unused_files (
    path TEXT PRIMARY KEY,
    since INTEGER NOT NULL
  )`);
  const campaignStmt = db.query<{ cover: string | null }, [string]>(
    "SELECT cover FROM campaigns WHERE id = ?",
  );
  const noteStmt = db.query<unknown, [string, string]>(
    "SELECT 1 FROM campaign_notes WHERE campaign_id = ? AND id = ?",
  );
  const marksStmt = db.query<{ path: string; since: number }, []>(
    "SELECT path, since FROM unused_files",
  );
  const clearStmt = db.query<unknown, []>("DELETE FROM unused_files");
  const markStmt = db.query<unknown, [string, number]>(
    "INSERT INTO unused_files (path, since) VALUES (?, ?)",
  );
  return {
    campaignExists: (id: string) => campaignStmt.get(id) !== null,
    usesCover: (campaignId: string) =>
      (campaignStmt.get(campaignId)?.cover ?? null) !== null,
    /** Any note counts, also one that says it has no file. */
    usesNoteFile: (campaignId: string, noteId: string) =>
      noteStmt.get(campaignId, noteId) !== null,
    unusedFileMarks: () =>
      new Map(marksStmt.all().map(({ path, since }) => [path, since])),
    replaceUnusedFileMarks: db.transaction(
      (marks: ReadonlyMap<string, number>) => {
        clearStmt.run();
        for (const [path, since] of marks) markStmt.run(path, since);
      },
    ).immediate,
  };
}
