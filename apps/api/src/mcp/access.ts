/** Per-character policy and short-lived previews for the one configured MCP account. */
import type { Database } from "bun:sqlite";
import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
export interface McpConfig {
  user: number;
  key: string;
  texts: boolean;
}
export const access = z.enum(["private", "read", "write"]);
export const secret = () => randomBytes(32).toString("base64url");
export const digest = (s: string) =>
  createHash("sha256").update(s).digest("base64url");
export function mcpStore(db: Database) {
  db.run(
    `CREATE TABLE IF NOT EXISTS mcp_policy(user INTEGER,slug TEXT,mode TEXT NOT NULL, PRIMARY KEY(user,slug), FOREIGN KEY(user,slug) REFERENCES characters(user_id,slug) ON DELETE CASCADE)`,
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
    atomic: <T>(fn: () => T) => db.transaction(fn).immediate(),
  };
}
