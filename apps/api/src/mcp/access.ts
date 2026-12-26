/** Persistent MCP grants and per-slot policy. Only the signed-in settings page changes existing permissions. */
import type { Database } from "bun:sqlite";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";

export const permissions = z.enum([
  "read",
  "texts",
  "party",
  "notes",
  "create",
  "edit",
]);
export type Permission = z.infer<typeof permissions>;
export const access = z.enum(["private", "read", "write"]);
export const secret = () => randomBytes(32).toString("base64url");
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("base64url");
export type Grant = {
  user: number;
  scopes: Permission[];
  name: string;
  client?: string;
};
type Code = Grant & { redirect: string; challenge: string };
type Client = { name: string; redirects: string[] };
const day = 86400000;
export const MAX_PENDING_CLIENTS = 1000;
export function mcpStore(db: Database) {
  db.run(
    `CREATE TABLE IF NOT EXISTS mcp_policy(user INTEGER,slug TEXT,mode TEXT NOT NULL, PRIMARY KEY(user,slug), FOREIGN KEY(user,slug) REFERENCES characters(user_id,slug) ON DELETE CASCADE)`,
  );
  db.run(
    `CREATE TABLE IF NOT EXISTS mcp_keys(id INTEGER PRIMARY KEY, hash TEXT UNIQUE,kind TEXT,user INTEGER REFERENCES users(id) ON DELETE CASCADE,payload TEXT,expires INTEGER,last_used INTEGER)`,
  );
  const policy = (user: number, slug: string) =>
    db
      .query<{ mode: z.infer<typeof access> }, [number, string]>(
        "SELECT mode FROM mcp_policy WHERE user=? AND slug=?",
      )
      .get(user, slug)?.mode ?? "read";
  const set = (user: number, slug: string, mode: z.infer<typeof access>) =>
    db.run("INSERT OR REPLACE INTO mcp_policy VALUES(?,?,?)", [
      user,
      slug,
      mode,
    ]);
  function issue(kind: string, data: Grant | Code | Client, ttl: number) {
    const key = secret();
    db.run("DELETE FROM mcp_keys WHERE expires<=?", [Date.now()]);
    db.run(
      "INSERT INTO mcp_keys(hash,kind,user,payload,expires) VALUES(?,?,?,?,?)",
      [
        digest(key),
        kind,
        "user" in data ? data.user : null,
        JSON.stringify(data),
        Date.now() + ttl,
      ],
    );
    return key;
  }
  function lookup<T>(kind: string, key: string): T | null {
    const row = db
      .query<{ payload: string }, [string, string, number]>(
        "SELECT payload FROM mcp_keys WHERE hash=? AND kind=? AND expires>?",
      )
      .get(digest(key), kind, Date.now());
    return row ? JSON.parse(row.payload) : null;
  }
  return {
    policy,
    set,
    // Registrations are public, so those never consented to are bounded. A flood pushes out the oldest ones
    // instead of refusing new clients.
    register: (client: Client) => {
      const key = issue("client", client, day);
      db.run(
        "DELETE FROM mcp_keys WHERE id IN (SELECT id FROM mcp_keys WHERE kind='client' AND last_used IS NULL ORDER BY id DESC LIMIT -1 OFFSET ?)",
        [MAX_PENDING_CLIENTS],
      );
      return key;
    },
    client: (key: string) => lookup<Client>("client", key),
    code: (data: Code) => {
      if (data.client)
        db.run(
          "UPDATE mcp_keys SET last_used=?,expires=? WHERE kind='client' AND hash=?",
          [Date.now(), Date.now() + 365 * day, digest(data.client)],
        );
      return issue("code", data, 120000);
    },
    active: (key: string) => !!lookup<Grant>("token", key),
    consume: db.transaction((key: string) => {
      const data = lookup<Code>("code", key);
      if (data) db.run("DELETE FROM mcp_keys WHERE hash=?", [digest(key)]);
      return data;
    }).immediate,
    connect: (grant: Grant) => issue("token", grant, 30 * day),
    authenticate: (key: string) => {
      const grant = lookup<Grant>("token", key);
      if (grant)
        db.run("UPDATE mcp_keys SET last_used=? WHERE hash=?", [
          Date.now(),
          digest(key),
        ]);
      return grant;
    },
    connections: (user: number) =>
      db
        .query<
          {
            id: number;
            payload: string;
            expires: number;
            last_used: number | null;
          },
          [number, number]
        >(
          "SELECT id,payload,expires,last_used FROM mcp_keys WHERE user=? AND kind='token' AND expires>?",
        )
        .all(user, Date.now())
        .map(({ payload, ...row }) => {
          const { name, scopes } = JSON.parse(payload) as Grant;
          return { ...row, name, scopes };
        }),
    revoke: (user: number, id: number) =>
      db.run("DELETE FROM mcp_keys WHERE user=? AND id=? AND kind='token'", [
        user,
        id,
      ]),
    atomic: <T>(fn: () => T) => db.transaction(fn).immediate(),
  };
}
