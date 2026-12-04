/**
 * Why: the whole HTTP surface: Google sign-in, cookie sessions, per-user character CRUD under /api, a token-gated
 * one-off import, and (in production) the built SPA with an index.html fallback.
 * Use in: src/server.ts (real server) and tests (app.request with an in-memory DB and fake verifier).
 * Keep out: SQL (src/db.ts) and token crypto (src/google.ts).
 */
import { timingSafeEqual } from "node:crypto";
import { type Context, Hono } from "hono";
import { serveStatic } from "hono/bun";
import { compress } from "hono/compress";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import {
  type Db,
  SESSION_TTL_MS,
  type UserRow,
  envelopeSavedAt,
} from "./db.ts";
import {
  type VerifyGoogleToken,
  createState,
  googleAuthUrl,
  readState,
} from "./google.ts";
import {
  type ExportCharacter,
  type ExportUser,
  importLegacyExport,
} from "./legacyImport.ts";

const COOKIE = "wrpg_session";
const MAX_ENVELOPE_BYTES = 2 * 1024 * 1024;
const SLUG_RE = /^[^/\\\s]{1,128}$/u;
const CALLBACK_PATH = "/api/auth/google/callback";

export interface AppOptions {
  db: Db;
  googleClientId: string;
  verifyGoogleToken: VerifyGoogleToken;
  secureCookies: boolean;
  /** Public origin (https://host); derived from forwarded headers when unset. */
  publicUrl?: string;
  /** Enables POST /api/admin/import when set. */
  importToken?: string;
  /** Built SPA directory to serve; unset in dev (Vite serves the app and proxies /api). */
  staticDir?: string;
}

const publicUser = (u: UserRow) => ({
  id: String(u.id),
  email: u.email,
  name: u.name,
  picture: u.picture,
});

/** Only same-origin absolute paths, so the state can't redirect elsewhere. */
const safeReturnPath = (value: string | undefined) =>
  value?.startsWith("/") && !value.startsWith("//") ? value : "/";

export function createApp(opts: AppOptions) {
  const { db } = opts;
  const app = new Hono<{ Variables: { user: UserRow } }>();

  const origin = (c: Context) => {
    if (opts.publicUrl) return opts.publicUrl.replace(/\/$/, "");
    const url = new URL(c.req.url);
    const proto =
      c.req.header("x-forwarded-proto")?.split(",")[0] ??
      url.protocol.slice(0, -1);
    const host =
      c.req.header("x-forwarded-host") ?? c.req.header("host") ?? url.host;
    return `${proto}://${host}`;
  };

  app.get("/api/health", (c) => c.text("ok"));

  app.get("/api/auth/google/start", (c) => {
    const state = createState(safeReturnPath(c.req.query("return")));
    return c.redirect(
      googleAuthUrl(opts.googleClientId, origin(c) + CALLBACK_PATH, state),
    );
  });

  // Google posts the ID token here (form_post): verify, open a session, go back into the app.
  app.post(CALLBACK_PATH, async (c) => {
    const form = await c.req.parseBody();
    const idToken = form.id_token;
    const state = form.state;
    const returnTo = typeof state === "string" ? readState(state) : null;
    if (typeof idToken !== "string" || returnTo === null) {
      return c.redirect("/?login=failed", 303);
    }
    let identity: Awaited<ReturnType<VerifyGoogleToken>>;
    try {
      identity = await opts.verifyGoogleToken(idToken);
    } catch {
      return c.redirect("/?login=failed", 303);
    }
    if (identity.nonce !== state) return c.redirect("/?login=failed", 303);
    const user = db.upsertUser({
      email: identity.email,
      googleSub: identity.sub,
      name: identity.name,
      picture: identity.picture,
    });
    setCookie(c, COOKIE, db.createSession(user.id), {
      httpOnly: true,
      secure: opts.secureCookies,
      sameSite: "Lax",
      path: "/",
      maxAge: SESSION_TTL_MS / 1000,
    });
    return c.redirect(returnTo, 303);
  });

  app.post("/api/auth/logout", (c) => {
    const sid = getCookie(c, COOKIE);
    if (sid) db.deleteSession(sid);
    deleteCookie(c, COOKIE, { path: "/" });
    return c.body(null, 204);
  });

  app.get("/api/auth/me", (c) => {
    const sid = getCookie(c, COOKIE);
    const user = sid ? db.sessionUser(sid) : null;
    return c.json({ user: user ? publicUser(user) : null });
  });

  app.post("/api/admin/import", async (c) => {
    const token = opts.importToken;
    const given = c.req.header("authorization")?.replace(/^Bearer /, "") ?? "";
    if (
      !token ||
      given.length !== token.length ||
      !timingSafeEqual(Buffer.from(given), Buffer.from(token))
    ) {
      return c.json({ error: "not found" }, 404);
    }
    const body = (await c.req.json()) as {
      users: ExportUser[];
      characters: ExportCharacter[];
    };
    return c.json(
      importLegacyExport(db, body.users ?? [], body.characters ?? []),
    );
  });

  app.use("/api/characters/*", async (c, next) => {
    const sid = getCookie(c, COOKIE);
    const user = sid ? db.sessionUser(sid) : null;
    if (!user) return c.json({ error: "unauthorized" }, 401);
    c.set("user", user);
    await next();
  });

  app.get("/api/characters", (c) => {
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

  app.get("/api/characters/:slug", (c) => {
    const data = db.getCharacter(c.get("user").id, c.req.param("slug"));
    if (data === null) return c.json({ error: "not found" }, 404);
    return c.body(data, 200, { "Content-Type": "application/json" });
  });

  app.put("/api/characters/:slug", async (c) => {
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
    db.putCharacter(
      c.get("user").id,
      slug,
      text,
      envelopeSavedAt(envelope) ?? new Date().toISOString(),
    );
    return c.body(null, 204);
  });

  app.delete("/api/characters/:slug", (c) => {
    db.deleteCharacter(c.get("user").id, c.req.param("slug"));
    return c.body(null, 204);
  });

  app.all("/api/*", (c) => c.json({ error: "not found" }, 404));

  if (opts.staticDir) {
    const root = opts.staticDir;
    app.use("*", compress());
    app.use("*", async (c, next) => {
      await next();
      if (c.res.headers.get("Content-Type")?.startsWith("text/html")) {
        c.header("Cache-Control", "no-cache");
      }
    });
    // Vite puts content-hashed files under /assets: cache them forever; everything else revalidates.
    app.use("/assets/*", async (c, next) => {
      await next();
      if (c.res.ok)
        c.header("Cache-Control", "public, max-age=31536000, immutable");
    });
    app.use("*", serveStatic({ root }));
    app.get("*", serveStatic({ root, path: "index.html" }), (c) =>
      c.notFound(),
    );
  }

  return app;
}
