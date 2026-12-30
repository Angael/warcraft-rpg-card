/** Per-character policy, short-lived previews for edits across accounts and the log of admin overrides. */
import type { Database } from "bun:sqlite";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import type { Difference } from "./edit";
export interface McpConfig {
  key: string;
}
/** Missing settings disable MCP. Report misconfiguration without logging any credential. */
export function mcpConfig(
  env: NodeJS.ProcessEnv,
  warn: (message: string) => void = console.warn,
): McpConfig | undefined {
  const key = env.MCP_API_KEY;
  if (!key) return;
  if (key.length < 32 || /\s/.test(key)) {
    warn(
      "MCP disabled. MCP_API_KEY must contain at least 32 characters and no whitespace",
    );
    return;
  }
  return { key };
}
export const access = z.enum(["read", "write"]);
export const secret = () => randomBytes(32).toString("base64url");
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("base64url");
export function mcpStore(db: Database) {
  db.run(
    `CREATE TABLE IF NOT EXISTS mcp_policy(user INTEGER,slug TEXT,mode TEXT NOT NULL, PRIMARY KEY(user,slug), FOREIGN KEY(user,slug) REFERENCES characters(user_id,slug) ON DELETE CASCADE)`,
  );
  // Previously hidden slots remain locked for edits.
  db.run("UPDATE mcp_policy SET mode='read' WHERE mode='private'");
  // Shown to the owner, so entries are never pruned. They go only with the character.
  db.run(
    `CREATE TABLE IF NOT EXISTS mcp_admin_edits(id INTEGER PRIMARY KEY, user INTEGER NOT NULL, slug TEXT NOT NULL, at INTEGER NOT NULL, reason TEXT NOT NULL, changes TEXT NOT NULL, FOREIGN KEY(user,slug) REFERENCES characters(user_id,slug) ON DELETE CASCADE)`,
  );
  db.run(
    "CREATE INDEX IF NOT EXISTS mcp_admin_edits_slot ON mcp_admin_edits(user,slug,id)",
  );
  const policy = (user: number, slug: string) =>
    db
      .query<{ mode: z.infer<typeof access> }, [number, string]>(
        "SELECT mode FROM mcp_policy WHERE user=? AND slug=?",
      )
      .get(user, slug)?.mode ?? "read";

  const previews = new Map<
    string,
    { user: number; slug: string; signature: string; expires: number }
  >();
  function set(user: number, slug: string, mode: z.infer<typeof access>) {
    for (const [key, p] of previews)
      if (p.user === user && p.slug === slug) previews.delete(key);
    db.run("INSERT OR REPLACE INTO mcp_policy VALUES(?,?,?)", [
      user,
      slug,
      mode,
    ]);
  }
  return {
    policy,
    set,
    preview(user: number, slug: string, signature: string) {
      const key = secret();
      for (const [id, p] of previews)
        if (p.expires <= Date.now() || previews.size >= 100)
          previews.delete(id);
      previews.set(key, {
        user,
        slug,
        signature,
        expires: Date.now() + 600000,
      });
      return key;
    },
    consume(key: string, user: number, slug: string, signature: string) {
      const p = previews.get(key);
      previews.delete(key);
      return (
        p &&
        p.expires > Date.now() &&
        p.user === user &&
        p.slug === slug &&
        p.signature === signature
      );
    },
    logAdminEdit(
      user: number,
      slug: string,
      edit: { at: number; reason: string; changes: Difference[] },
    ) {
      db.run(
        "INSERT INTO mcp_admin_edits(user,slug,at,reason,changes) VALUES(?,?,?,?,?)",
        [user, slug, edit.at, edit.reason, JSON.stringify(edit.changes)],
      );
    },
    /** Changes an admin made past the owner's setting, newest first. */
    adminEdits: (user: number, slug: string) =>
      db
        .query<
          { at: number; reason: string; changes: string },
          [number, string]
        >(
          "SELECT at,reason,changes FROM mcp_admin_edits WHERE user=? AND slug=? ORDER BY id DESC",
        )
        .all(user, slug)
        .map((edit) => ({
          ...edit,
          changes: JSON.parse(edit.changes) as Difference[],
        })),
    atomic: <T>(fn: () => T) => db.transaction(fn).immediate(),
  };
}
