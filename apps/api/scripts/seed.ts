/**
 * Why: one-off (idempotent) import of the legacy cloud export into SQLite: users by email, characters by (user, slug).
 * Use: `DATABASE_PATH=... node scripts/seed.ts <export dir with users.json + characters.json>`.
 * The export contains emails; it lives outside the repo and must never be committed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { envelopeSavedAt, openDb } from "../src/db.ts";

interface ExportUser {
  uid: string;
  email?: string | null;
  googleSub?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
}
interface ExportCharacter {
  uid: string;
  slug: string;
  updateTime?: string;
  data: unknown;
}

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node scripts/seed.ts <export-dir>");
  process.exit(1);
}
const users = JSON.parse(
  readFileSync(join(dir, "users.json"), "utf8"),
) as ExportUser[];
const characters = JSON.parse(
  readFileSync(join(dir, "characters.json"), "utf8"),
) as ExportCharacter[];
const db = openDb(process.env.DATABASE_PATH ?? "./data/wrpg.sqlite");

const userIdByUid = new Map<string, number>();
db.raw.exec("BEGIN");
for (const u of users) {
  if (!u.email) {
    console.warn(`skip user ${u.uid}: no email`);
    continue;
  }
  const row = db.upsertUser({
    email: u.email,
    googleSub: u.googleSub,
    name: u.displayName,
    picture: u.photoURL,
  });
  userIdByUid.set(u.uid, row.id);
}
let imported = 0;
for (const ch of characters) {
  const userId = userIdByUid.get(ch.uid);
  if (userId === undefined) {
    console.warn(`skip character ${ch.slug}: unknown uid`);
    continue;
  }
  const savedAt =
    envelopeSavedAt(ch.data) ?? ch.updateTime ?? new Date().toISOString();
  db.putCharacter(userId, ch.slug, JSON.stringify(ch.data), savedAt);
  imported++;
}
db.raw.exec("COMMIT");
const count = (sql: string) => (db.raw.prepare(sql).get() as { n: number }).n;
console.log(
  `imported ${userIdByUid.size} users, ${imported} characters; db now has ${count("SELECT COUNT(*) n FROM users")} users, ${count("SELECT COUNT(*) n FROM characters")} characters`,
);
