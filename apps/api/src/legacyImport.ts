/**
 * Why: idempotent import of the old cloud export (users.json + characters.json): users upserted by email,
 * characters by (user, slug), `saved_at` from `meta.savedAt` or the export's `updateTime`.
 * Use in: scripts/seed.ts (local DB) and POST /api/admin/import (remote DB, token-gated).
 */
import { type Db, envelopeSavedAt } from "./db.ts";

export interface ExportUser {
  uid: string;
  email?: string | null;
  googleSub?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
}

export interface ExportCharacter {
  uid: string;
  slug: string;
  updateTime?: string;
  data: unknown;
}

export interface ImportResult {
  users: number;
  characters: number;
  skipped: string[];
  totalUsers: number;
  totalCharacters: number;
}

export function importLegacyExport(
  db: Db,
  users: ExportUser[],
  characters: ExportCharacter[],
): ImportResult {
  const skipped: string[] = [];
  const userIdByUid = new Map<string, number>();
  let imported = 0;
  db.raw.transaction(() => {
    for (const u of users) {
      if (!u.email) {
        skipped.push(`user ${u.uid}: no email`);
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
    for (const ch of characters) {
      const userId = userIdByUid.get(ch.uid);
      if (userId === undefined) {
        skipped.push(`character ${ch.slug}: unknown uid`);
        continue;
      }
      const savedAt =
        envelopeSavedAt(ch.data) ?? ch.updateTime ?? new Date().toISOString();
      db.putCharacter(userId, ch.slug, JSON.stringify(ch.data), savedAt);
      imported++;
    }
  })();
  return {
    users: userIdByUid.size,
    characters: imported,
    skipped,
    totalUsers: db.count("users"),
    totalCharacters: db.count("characters"),
  };
}
