/** Offline restore check for a copy of the campaign volume. Never open it via openDb, which runs migrations. */
import { Database } from "bun:sqlite";
import { lstatSync } from "node:fs";
import { dirname, join } from "node:path";
import { noteFiles } from "./noteFiles.ts";

export function checkBackup(databasePath: string) {
  const db = new Database(databasePath, { readonly: true });
  const files = noteFiles(join(dirname(databasePath), "campaign-files"));
  try {
    if (
      db.query("PRAGMA integrity_check").values().flat().join() !== "ok" ||
      db.query("PRAGMA foreign_key_check").get()
    )
      throw new Error("SQLite integrity check failed");
    let checked = 0;
    const check = (path: string, expected?: number) => {
      const file = lstatSync(path);
      if (
        !file.isFile() ||
        !file.size ||
        (expected !== undefined && file.size !== expected)
      )
        throw new Error(`Invalid file or size: ${path}`);
      checked++;
    };
    for (const { id } of db
      .query<{ id: string }, []>(
        "SELECT id FROM campaigns WHERE cover IS NOT NULL",
      )
      .all())
      check(files.coverPath(id));
    for (const row of db
      .query<{ id: string; campaign_id: string; file_size: number }, []>(
        "SELECT campaign_id,id,file_size FROM campaign_notes WHERE file_type IS NOT NULL",
      )
      .all())
      check(files.path(row.campaign_id, row.id, "file"), row.file_size);
    return checked;
  } finally {
    db.close();
  }
}

if (import.meta.main) {
  const path = process.argv[2];
  if (!path)
    throw new Error("Usage: bun src/checkBackup.ts /restore/wrpg.sqlite");
  console.log(`SQLite OK, verified ${checkBackup(path)} campaign files`);
}
