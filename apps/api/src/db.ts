/**
 * Why: the whole persistence layer of the API: one SQLite file binding user emails to their character envelopes.
 * putCharacter refuses a save in an older format than the stored one (a tab left open across a deploy) and
 * keeps replaced saves in `character_versions`, so an overwritten character can be restored by hand.
 * Use in: the Hono app and API tests.
 * Campaign tables and queries are in campaignDb.ts, campaignNotesDb.ts and unusedFilesDb.ts.
 * Keep out: HTTP, cookies and Google token checks.
 */
import { Database } from "bun:sqlite";
import { randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import {
  type PoolField,
  type ResourceValues,
  applyResourceValues,
  canEditResources,
  editedFields,
  pendingXpOf,
  readGmRevision,
  reconcileResourceEdits,
  savedRenewalFacts,
} from "@wrpg/campaign";
import { campaignQueries } from "./campaignDb.ts";
import { campaignNotesQueries } from "./campaignNotesDb.ts";
import { mcpStore } from "./mcp/access.ts";
import { unusedFilesQueries } from "./unusedFilesDb.ts";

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

/** Autosave writes every few seconds, so replaced saves are kept at most this often (always on a format change and around agent edits). */
export const VERSION_INTERVAL_MS = 30 * 60 * 1000;
/** Of the regular versions, and separately of the extra ones. */
export const MAX_VERSIONS = 10;

export function openDb(path: string) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path, { create: true });
  db.run("PRAGMA journal_mode = WAL");
  db.run("PRAGMA foreign_keys = ON");
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    google_sub TEXT,
    name TEXT,
    picture TEXT,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS characters (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL,
    data TEXT NOT NULL,
    saved_at TEXT NOT NULL,
    PRIMARY KEY (user_id, slug)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS character_versions (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slug TEXT NOT NULL,
    data TEXT NOT NULL,
    saved_at TEXT NOT NULL,
    replaced_at INTEGER NOT NULL
  )`);
  // `extra`: kept outside the usual interval (agent edits). They have a limit of their own, so they never push out
  // the regular history.
  if (
    !db
      .query<{ name: string }, []>("PRAGMA table_info(character_versions)")
      .all()
      .some(({ name }) => name === "extra")
  )
    db.run(
      "ALTER TABLE character_versions ADD COLUMN extra INTEGER NOT NULL DEFAULT 0",
    );
  db.run(
    "CREATE INDEX IF NOT EXISTS character_versions_slot ON character_versions (user_id, slug, id)",
  );
  db.run(`CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  )`);

  const upsertUserStmt = db.query<
    UserRow,
    [string, string | null, string | null, string | null]
  >(`
    INSERT INTO users (email, google_sub, name, picture) VALUES (?, ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET
      google_sub = COALESCE(excluded.google_sub, google_sub),
      name = COALESCE(excluded.name, name),
      picture = COALESCE(excluded.picture, picture)
    RETURNING id, email, google_sub, name, picture`);
  const listStmt = db.query<
    { slug: string; data: string; saved_at: string },
    [number]
  >(
    "SELECT slug, data, saved_at FROM characters WHERE user_id = ? ORDER BY saved_at DESC",
  );
  const listAllStmt = db.query<
    {
      slug: string;
      data: string;
      saved_at: string;
      user_id: number;
      email: string;
      user_name: string | null;
    },
    []
  >(`
    SELECT c.slug, c.data, c.saved_at, u.id AS user_id, u.email, u.name AS user_name
    FROM characters c JOIN users u ON u.id = c.user_id
    ORDER BY c.saved_at DESC`);
  const userByIdStmt = db.query<UserRow, [number]>(
    "SELECT id, email, google_sub, name, picture FROM users WHERE id = ?",
  );
  const getStmt = db.query<{ data: string }, [number, string]>(
    "SELECT data FROM characters WHERE user_id = ? AND slug = ?",
  );
  const putStmt = db.query<unknown, [number, string, string, string]>(`
    INSERT INTO characters (user_id, slug, data, saved_at) VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, slug) DO UPDATE SET data = excluded.data, saved_at = excluded.saved_at`);
  const deleteStmt = db.query<unknown, [number, string]>(
    "DELETE FROM characters WHERE user_id = ? AND slug = ?",
  );
  const lastVersionStmt = db.query<{ replaced_at: number }, [number, string]>(
    "SELECT replaced_at FROM character_versions WHERE user_id = ? AND slug = ? AND extra = 0 ORDER BY id DESC LIMIT 1",
  );
  const keepVersionStmt = db.query<unknown, [number, number, number, string]>(`
    INSERT INTO character_versions (user_id, slug, data, saved_at, replaced_at, extra)
    SELECT user_id, slug, data, saved_at, ?, ? FROM characters WHERE user_id = ? AND slug = ?`);
  const pruneVersionsStmt = db.query<
    unknown,
    [number, string, number, number, string, number, number]
  >(`
    DELETE FROM character_versions WHERE user_id = ? AND slug = ? AND extra = ? AND id NOT IN (
      SELECT id FROM character_versions WHERE user_id = ? AND slug = ? AND extra = ? ORDER BY id DESC LIMIT ?)`);
  const listVersionsStmt = db.query<
    { data: string; saved_at: string; replaced_at: number },
    [number, string]
  >(
    "SELECT data, saved_at, replaced_at FROM character_versions WHERE user_id = ? AND slug = ? ORDER BY id DESC",
  );
  const deleteVersionsStmt = db.query<unknown, [number, string]>(
    "DELETE FROM character_versions WHERE user_id = ? AND slug = ?",
  );
  const createSessionStmt = db.query<unknown, [string, number, number]>(
    "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
  );
  const sessionUserStmt = db.query<UserRow, [string, number]>(`
    SELECT u.id, u.email, u.google_sub, u.name, u.picture FROM sessions s
    JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > ?`);
  const deleteSessionStmt = db.query<unknown, [string]>(
    "DELETE FROM sessions WHERE id = ?",
  );
  const pruneSessionsStmt = db.query<unknown, [number]>(
    "DELETE FROM sessions WHERE expires_at <= ?",
  );

  const campaign = campaignQueries(db);
  const campaignNotes = campaignNotesQueries(db);
  const unusedFiles = unusedFilesQueries(db);

  /** `always` keeps the save also within the interval, as an extra version. */
  const keepReplacedSave = (
    userId: number,
    slug: string,
    now: number,
    { formatChanged = false, always = false } = {},
  ) => {
    const last = lastVersionStmt.get(userId, slug);
    const regular =
      formatChanged || !last || now - last.replaced_at >= VERSION_INTERVAL_MS;
    if (!regular && !always) return;
    const extra = regular ? 0 : 1;
    keepVersionStmt.run(now, extra, userId, slug);
    pruneVersionsStmt.run(
      userId,
      slug,
      extra,
      userId,
      slug,
      extra,
      MAX_VERSIONS,
    );
  };

  const putCharacter = db.transaction(
    (
      userId: number,
      slug: string,
      data: string,
      savedAt: string,
      now: number,
      forceVersion = false,
    ): boolean => {
      const stored = getStmt.get(userId, slug)?.data;
      let nextData = data;
      if (stored !== undefined) {
        const storedEnvelope = JSON.parse(stored) as SaveEnvelope;
        const storedVersion = envelopeSchemaVersion(storedEnvelope);
        const incoming = JSON.parse(data) as SaveEnvelope;
        const version = envelopeSchemaVersion(incoming);
        if (version < storedVersion) return false;
        // An open tab may not know an agent's edit yet and save over it: that edit stays in the history.
        keepReplacedSave(userId, slug, now, {
          formatChanged: version > storedVersion,
          always:
            forceVersion || storedEnvelope.meta?.keepWhenReplaced === true,
        });
        // Only the server sets the mark, whatever a client sends back.
        const { keepWhenReplaced: sent, ...meta } = incoming.meta ?? {};
        if (forceVersion || sent !== undefined) {
          incoming.meta = forceVersion
            ? { ...meta, keepWhenReplaced: true }
            : meta;
          nextData = JSON.stringify(incoming);
        }
        if (canEditResources(incoming.character)) {
          const seen = readGmRevision(incoming);
          const edits = campaign.resourceEdits(userId, slug);
          if (edits.some(({ rev }) => rev > seen)) {
            const { values, newest: gmRev } = reconcileResourceEdits(
              edits,
              seen,
              savedRenewalFacts(incoming.character, incoming),
            );
            nextData = patchResourceSave(
              incoming,
              incoming.character,
              values,
              gmRev,
            );
          }
        }
      }
      putStmt.run(userId, slug, nextData, savedAt);
      return true;
    },
  );
  /** Computes edits from the stored save. Only a write returns true, so callers can notify its owner. */
  const editResources = db.transaction(
    (
      userId: number,
      slug: string,
      edit:
        | ResourceValues
        | ((character: unknown, envelope: SaveEnvelope) => ResourceValues),
      mode?: "turnGain",
    ): boolean | "unchanged" => {
      const data = getStmt.get(userId, slug)?.data;
      if (!data) return false;
      const envelope = JSON.parse(data) as SaveEnvelope;
      if (!canEditResources(envelope.character)) return false;
      const values =
        typeof edit === "function" ? edit(envelope.character, envelope) : edit;
      const edited = editedFields(values);
      if (!edited.length) return "unchanged";

      const now = Date.now();
      const savedAt = new Date(now).toISOString();
      const previous = campaign.resourceEdits(userId, slug);
      const rev =
        Math.max(
          now - 1,
          readGmRevision(envelope),
          ...previous.map((edit) => edit.rev),
        ) + 1;
      for (const [field, value] of edited) {
        const from =
          mode === "turnGain"
            ? envelope.character.resources[field as PoolField]
            : undefined;
        const gain =
          typeof from === "number" && value > from
            ? {
                after: previous.find((e) => e.field === field)?.rev ?? 0,
                amount: value - from,
              }
            : undefined;
        campaign.rememberResourceEdit(userId, slug, {
          field,
          value,
          rev,
          gain,
        });
      }
      keepReplacedSave(userId, slug, now);
      putStmt.run(
        userId,
        slug,
        patchResourceSave(envelope, envelope.character, values, rev, savedAt),
        savedAt,
      );
      return true;
    },
  );

  const deleteCharacter = db.transaction((userId: number, slug: string) => {
    deleteStmt.run(userId, slug);
    deleteVersionsStmt.run(userId, slug);
  });

  return {
    ...campaign,
    mcp: mcpStore(db),
    ...campaignNotes,
    ...unusedFiles,
    editResources: editResources.immediate,
    /** Adds raw session XP to what waits in the save; false for a missing or old-format save. */
    awardXp: (userId: number, slug: string, xp: number) =>
      editResources.immediate(userId, slug, (character) => ({
        pendingXp: pendingXpOf(character) + xp,
      })) === true,
    upsertUser: (u: UpsertUser): UserRow =>
      upsertUserStmt.get(
        u.email.trim().toLowerCase(),
        u.googleSub ?? null,
        u.name ?? null,
        u.picture ?? null,
      ) as UserRow,
    listCharacters: (userId: number) => listStmt.all(userId),
    /** Every user's characters with their owner, newest first (admin view). */
    listAllCharacters: () => listAllStmt.all(),
    userById: (userId: number): UserRow | null =>
      userByIdStmt.get(userId) ?? null,
    getCharacter: (userId: number, slug: string): string | null =>
      getStmt.get(userId, slug)?.data ?? null,
    /** False (nothing written) when the stored save has a newer format than `data`. */
    putCharacter: (
      userId: number,
      slug: string,
      data: string,
      savedAt: string,
      now: number = Date.now(),
      forceVersion = false,
    ): boolean =>
      putCharacter.immediate(userId, slug, data, savedAt, now, forceVersion),
    /** Replaced saves of a character, newest first. */
    listCharacterVersions: (userId: number, slug: string) =>
      listVersionsStmt.all(userId, slug),
    /** Deletes the character and its kept versions. */
    deleteCharacter: (userId: number, slug: string) => {
      deleteCharacter(userId, slug);
    },
    createSession: (userId: number): string => {
      const now = Date.now();
      pruneSessionsStmt.run(now);
      const id = randomBytes(32).toString("base64url");
      createSessionStmt.run(id, userId, now + SESSION_TTL_MS);
      return id;
    },
    sessionUser: (sessionId: string): UserRow | null =>
      sessionUserStmt.get(sessionId, Date.now()) ?? null,
    deleteSession: (sessionId: string) => {
      deleteSessionStmt.run(sessionId);
    },
  };
}

interface SaveEnvelope {
  character: unknown;
  meta?: Record<string, unknown>;
}

function patchResourceSave(
  envelope: SaveEnvelope,
  character: Parameters<typeof applyResourceValues>[0],
  values: ResourceValues,
  gmRev: number,
  savedAt?: string,
): string {
  const { saveHash: _saveHash, ...meta } = envelope.meta ?? {};
  return JSON.stringify({
    ...envelope,
    character: applyResourceValues(character, values),
    meta: { ...meta, gmRev, ...(savedAt === undefined ? {} : { savedAt }) },
  });
}

export type Db = ReturnType<typeof openDb>;

/** Save format of a character envelope; saves from before `schemaVersion` existed are v1. */
export function envelopeSchemaVersion(envelope: unknown): number {
  const version = (
    envelope as { character?: { schemaVersion?: unknown } | null } | null
  )?.character?.schemaVersion;
  return typeof version === "number" ? version : 1;
}

/** `meta.savedAt` of a character envelope, if it has a usable one. */
export function envelopeSavedAt(envelope: unknown): string | null {
  const meta = (envelope as { meta?: { savedAt?: unknown } } | null)?.meta;
  return typeof meta?.savedAt === "string" && meta.savedAt
    ? meta.savedAt
    : null;
}
