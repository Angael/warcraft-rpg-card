/** Exercise the offline checker on a restored database with a hidden map and a cover. */
import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { newNoteId } from "@wrpg/campaign";
import { checkBackup } from "./checkBackup.ts";
import { openDb } from "./db.ts";
import { noteFiles } from "./noteFiles.ts";

test("an intact database alone cannot restore maps or covers", async () => {
  const root = mkdtempSync(join(tmpdir(), "restore-"));
  try {
    const path = join(root, "wrpg.sqlite");
    const id = newNoteId();
    const files = noteFiles(join(root, "campaign-files"));
    const owner = openDb(path).upsertUser({ email: "gm@example.test" });
    const db = new Database(path);
    db.run(
      "INSERT INTO campaigns(id,name,gm_user_id,invite_code,state,cover) VALUES('a','Test',?,'code','{}','v1')",
      [owner.id],
    );
    db.run(
      "INSERT INTO campaign_notes(campaign_id,id,position,kind,title,text,file_type,file_size) VALUES('a',?,0,'image','Map','','image/png',3)",
      [id],
    );
    db.close();
    expect(() => checkBackup(path)).toThrow(/cover/);
    await files.saveCover("a", new Uint8Array([1]));
    expect(() => checkBackup(path)).toThrow(id);
    await files.save("a", id, "file", new Uint8Array([1]));
    expect(() => checkBackup(path)).toThrow(/size/);
    await files.save("a", id, "file", new Uint8Array([1, 2, 3]));
    expect(checkBackup(path)).toBe(2);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
