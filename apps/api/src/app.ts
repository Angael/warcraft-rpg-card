/**
 * Why: the HTTP surface of the API: Google sign-in, cookie sessions and per-user character CRUD under /api.
 * Use in: src/server.ts (real server) and tests (app.request with an in-memory DB and fake verifier).
 * Keep out: SQL (src/db.ts) and token crypto (src/google.ts).
 */
import { Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { cors } from "hono/cors";
import {
  type Db,
  SESSION_TTL_MS,
  type UserRow,
  envelopeSavedAt,
} from "./db.ts";
import type { VerifyGoogleToken } from "./google.ts";

const COOKIE = "wrpg_session";
const MAX_ENVELOPE_BYTES = 2 * 1024 * 1024;
const SLUG_RE = /^[^/\\\s]{1,128}$/u;

interface Options {
  db: Db;
  verifyGoogleToken: VerifyGoogleToken;
  secureCookies: boolean;
  corsOrigin?: string;
}

const publicUser = (u: UserRow) => ({
  id: String(u.id),
  email: u.email,
  name: u.name,
  picture: u.picture,
});

export function createApp({
  db,
  verifyGoogleToken,
  secureCookies,
  corsOrigin,
}: Options) {
  const app = new Hono<{ Variables: { user: UserRow } }>().basePath("/api");

  if (corsOrigin) app.use("*", cors({ origin: corsOrigin, credentials: true }));

  app.get("/health", (c) => c.text("ok"));

  app.post("/auth/google", async (c) => {
    const body = await c.req.json().catch(() => null);
    const idToken = body?.idToken;
    if (typeof idToken !== "string")
      return c.json({ error: "idToken required" }, 400);
    let identity: Awaited<ReturnType<VerifyGoogleToken>>;
    try {
      identity = await verifyGoogleToken(idToken);
    } catch {
      return c.json({ error: "invalid token" }, 401);
    }
    if (typeof body.nonce === "string" && identity.nonce !== body.nonce) {
      return c.json({ error: "nonce mismatch" }, 401);
    }
    const user = db.upsertUser({
      email: identity.email,
      googleSub: identity.sub,
      name: identity.name,
      picture: identity.picture,
    });
    setCookie(c, COOKIE, db.createSession(user.id), {
      httpOnly: true,
      secure: secureCookies,
      sameSite: "Lax",
      path: "/",
      maxAge: SESSION_TTL_MS / 1000,
    });
    return c.json({ user: publicUser(user) });
  });

  app.post("/auth/logout", (c) => {
    const sid = getCookie(c, COOKIE);
    if (sid) db.deleteSession(sid);
    deleteCookie(c, COOKIE, { path: "/" });
    return c.body(null, 204);
  });

  app.get("/auth/me", (c) => {
    const sid = getCookie(c, COOKIE);
    const user = sid ? db.sessionUser(sid) : null;
    return c.json({ user: user ? publicUser(user) : null });
  });

  app.use("/characters/*", async (c, next) => {
    const sid = getCookie(c, COOKIE);
    const user = sid ? db.sessionUser(sid) : null;
    if (!user) return c.json({ error: "unauthorized" }, 401);
    c.set("user", user);
    await next();
  });

  app.get("/characters", (c) => {
    const rows = db.listCharacters(c.get("user").id);
    return c.json(
      rows.map((row) => {
        const env = JSON.parse(row.data) as {
          character?: Record<string, unknown>;
          meta?: Record<string, unknown>;
        };
        const ch = env.character ?? {};
        return {
          slug: row.slug,
          name: typeof ch.name === "string" && ch.name ? ch.name : row.slug,
          savedAt: envelopeSavedAt(env) ?? row.saved_at,
          raceId: ch.raceId,
          classId: ch.classId,
          characterImageUrl: ch.characterImageUrl,
        };
      }),
    );
  });

  app.get("/characters/:slug", (c) => {
    const data = db.getCharacter(c.get("user").id, c.req.param("slug"));
    if (data === null) return c.json({ error: "not found" }, 404);
    return c.body(data, 200, { "Content-Type": "application/json" });
  });

  app.put("/characters/:slug", async (c) => {
    const slug = c.req.param("slug");
    if (!SLUG_RE.test(slug)) return c.json({ error: "bad slug" }, 400);
    const text = await c.req.text();
    if (text.length > MAX_ENVELOPE_BYTES)
      return c.json({ error: "too large" }, 413);
    let envelope: unknown;
    try {
      envelope = JSON.parse(text);
    } catch {
      return c.json({ error: "invalid json" }, 400);
    }
    if (
      !envelope ||
      typeof envelope !== "object" ||
      !("character" in envelope)
    ) {
      return c.json({ error: "envelope must contain character" }, 400);
    }
    const savedAt = envelopeSavedAt(envelope) ?? new Date().toISOString();
    db.putCharacter(c.get("user").id, slug, text, savedAt);
    return c.body(null, 204);
  });

  app.delete("/characters/:slug", (c) => {
    db.deleteCharacter(c.get("user").id, c.req.param("slug"));
    return c.body(null, 204);
  });

  return app;
}
