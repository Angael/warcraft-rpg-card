/**
 * Why: the whole persistence layer of the API: one SQLite file binding user emails to their character envelopes.
 * Use in: the Hono app (src/app.ts) and the seed script.
 * Keep out: HTTP, cookies and Google token checks.
 */
import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface UserRow {
  id: number;
  email: string;
  google_sub: string | null;
  name: string | null;
  picture: string | null;
}

export interface UpsertUser {
  email: string;
  googleSub?: string | null;
  name?: string | null;
  picture?: string | null;
}

export const SESSION_TTL_MS = 60 * 24 * 60 * 60 * 1000;

export function openDb(path: string) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      google_sub TEXT,
      name TEXT,
      picture TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
    CREATE TABLE IF NOT EXISTS characters (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      slug TEXT NOT NULL,
      data TEXT NOT NULL,
      saved_at TEXT NOT NULL,
      PRIMARY KEY (user_id, slug)
    );
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
  `);

  const upsertUserStmt = db.prepare(`
    INSERT INTO users (email, google_sub, name, picture) VALUES (?, ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET
      google_sub = COALESCE(excluded.google_sub, google_sub),
      name = COALESCE(excluded.name, name),
      picture = COALESCE(excluded.picture, picture)
    RETURNING id, email, google_sub, name, picture`);
  const listStmt = db.prepare(
    "SELECT slug, data, saved_at FROM characters WHERE user_id = ? ORDER BY saved_at DESC",
  );
  const getStmt = db.prepare(
    "SELECT data FROM characters WHERE user_id = ? AND slug = ?",
  );
  const putStmt = db.prepare(`
    INSERT INTO characters (user_id, slug, data, saved_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, slug) DO UPDATE SET data = excluded.data, saved_at = excluded.saved_at`);
  const deleteStmt = db.prepare(
    "DELETE FROM characters WHERE user_id = ? AND slug = ?",
  );
  const createSessionStmt = db.prepare(
    "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
  );
  const sessionUserStmt = db.prepare(`
    SELECT u.id, u.email, u.google_sub, u.name, u.picture FROM sessions s
    JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > ?`);
  const deleteSessionStmt = db.prepare("DELETE FROM sessions WHERE id = ?");
  const pruneSessionsStmt = db.prepare(
    "DELETE FROM sessions WHERE expires_at <= ?",
  );

  return {
    raw: db,
    upsertUser: (u: UpsertUser): UserRow =>
      upsertUserStmt.get(
        u.email.trim().toLowerCase(),
        u.googleSub ?? null,
        u.name ?? null,
        u.picture ?? null,
      ) as unknown as UserRow,
    listCharacters: (userId: number) =>
      listStmt.all(userId) as unknown as {
        slug: string;
        data: string;
        saved_at: string;
      }[],
    getCharacter: (userId: number, slug: string): string | null =>
      (getStmt.get(userId, slug) as { data: string } | undefined)?.data ?? null,
    putCharacter: (
      userId: number,
      slug: string,
      data: string,
      savedAt: string,
    ) => putStmt.run(userId, slug, data, savedAt),
    deleteCharacter: (userId: number, slug: string) =>
      deleteStmt.run(userId, slug),
    createSession: (userId: number): string => {
      const now = Date.now();
      pruneSessionsStmt.run(now);
      const id = randomBytes(32).toString("base64url");
      createSessionStmt.run(id, userId, now + SESSION_TTL_MS);
      return id;
    },
    sessionUser: (sessionId: string): UserRow | null =>
      (sessionUserStmt.get(sessionId, Date.now()) as UserRow | undefined) ??
      null,
    deleteSession: (sessionId: string) => deleteSessionStmt.run(sessionId),
  };
}

export type Db = ReturnType<typeof openDb>;

/** `meta.savedAt` of a character envelope, if it has a usable one. */
export function envelopeSavedAt(envelope: unknown): string | null {
  const meta = (envelope as { meta?: { savedAt?: unknown } } | null)?.meta;
  return typeof meta?.savedAt === "string" && meta.savedAt
    ? meta.savedAt
    : null;
}
