/** Bearer access is limited to one configured account. Only its browser session manages policy and recovery. */
import { timingSafeEqual } from "node:crypto";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import type { Context, Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { z } from "zod";
import type { Db, UserRow } from "../db";
import { type McpConfig, access, digest } from "./access";
import { type Saved, persist, serve } from "./tools";

const command = z.discriminatedUnion("type", [
  z.object({ type: z.literal("policy"), slug: z.string(), mode: access }),
  z.object({
    type: z.literal("restore"),
    slug: z.string(),
    version: z.string(),
    revision: z.string(),
  }),
]);
export function addMcp(
  app: Hono<{ Variables: { user: UserRow } }>,
  db: Db,
  origin: (c: Context) => string,
  session: (c: Context) => UserRow | null,
  saved: Saved,
  config?: McpConfig,
) {
  const keys = db.mcp;
  const resource = (c: Context) => `${origin(c)}/mcp`;
  const limit = bodyLimit({ maxSize: 128 * 1024 });
  app.use("/integracje", async (c, next) => {
    await next();
    c.header("Content-Security-Policy", "frame-ancestors 'none'");
    c.header("Referrer-Policy", "no-referrer");
  });
  app.use("/api/mcp/*", async (c, next) => {
    if (!config || session(c)?.id !== config.user) return c.notFound();
    c.header("Cache-Control", "no-store");
    await next();
  });
  app.get("/api/mcp/settings", (c) => {
    const u = session(c);
    if (!u) return c.json({ error: "unauthorized" }, 401);
    return c.json({
      url: resource(c),
      texts: config?.texts,
      characters: db.listCharacters(u.id).map(({ slug, data }) => ({
        slug,
        name: JSON.parse(data).character?.name || slug,
        mode: keys.policy(u.id, slug),
        revision: digest(data),
        versions: db
          .listCharacterVersions(u.id, slug)
          .map((v) => ({ id: digest(v.data), date: v.replaced_at })),
      })),
    });
  });
  app.post("/api/mcp/settings", limit, async (c) => {
    const u = session(c);
    if (
      !u ||
      c.req.header("origin") !== origin(c) ||
      c.req.header("content-type") !== "application/json"
    )
      return c.json({ error: "forbidden" }, 403);
    const user = u.id;
    const result = command.safeParse(await c.req.json().catch(() => null));
    if (!result.success) return c.json({ error: "invalid_request" }, 400);
    const a = result.data;
    switch (a.type) {
      case "policy":
        if (!db.getCharacter(user, a.slug)) return c.notFound();
        keys.set(user, a.slug, a.mode);
        break;
      case "restore": {
        const old = db.getCharacter(user, a.slug);
        const version = db
          .listCharacterVersions(user, a.slug)
          .find((v) => digest(v.data) === a.version);
        if (!version || !old || digest(old) !== a.revision)
          return c.json({ error: "conflict" }, 409);
        const character = await parseStoredCharacterAsync(
          JSON.parse(version.data),
        );
        if (!character || db.getCharacter(user, a.slug) !== old)
          return c.json({ error: "conflict" }, 409);
        db.mcp.atomic(() =>
          persist(db, user, a.slug, character, old, version.data),
        );
        saved(user, a.slug);
        break;
      }
    }
    return c.json({ ok: true });
  });
  app.all("/mcp", limit, async (c) => {
    if (!config || config.key.length < 32 || !Number.isSafeInteger(config.user))
      return c.notFound();
    const key = c.req.header("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
    if (
      !key ||
      !timingSafeEqual(
        Buffer.from(digest(key)),
        Buffer.from(digest(config.key)),
      ) ||
      !db.userById(config.user)
    ) {
      c.header("WWW-Authenticate", "Bearer");
      return c.json({ error: "unauthorized" }, 401);
    }
    if (c.req.header("origin") && c.req.header("origin") !== origin(c))
      return c.body(null, 403);
    if (c.req.method !== "POST") return c.body(null, 405, { Allow: "POST" });
    return serve(c.req.raw, db, config, saved);
  });
}
