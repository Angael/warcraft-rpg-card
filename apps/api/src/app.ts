import { serveStatic } from "@hono/bun";
/**
 * Why: the HTTP surface for Google sign-in, cookie sessions, per-user character CRUD,
 * admin access to every user's characters (emails listed in ADMIN_EMAILS), and (in production) the built SPA with an index.html fallback.
 * Use in: src/server.ts (real server) and tests (app.request with an in-memory DB and fake verifier).
 * Keep out: campaigns (src/campaignRoutes.ts), SQL (src/db.ts) and token crypto (src/google.ts).
 */
import { type Context, Hono } from "hono";
import { compress } from "hono/compress";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { addCampaignRoutes } from "./campaignRoutes.ts";
import {
  type Db,
  SESSION_TTL_MS,
  type UpsertUser,
  type UserRow,
  envelopeSavedAt,
} from "./db.ts";
import { DEV_LOGIN_PATH, addDevLogin } from "./devLogin.ts";
import {
  STATE_TTL_SECONDS,
  type VerifyGoogleToken,
  createState,
  googleAuthUrl,
  readState,
} from "./google.ts";
import { addMcp } from "./mcp/routes";
import { noteFiles } from "./noteFiles.ts";
import { addWikiMarkdown } from "./wikiMarkdown";

const COOKIE = "wrpg_session";
const GOOGLE_ATTEMPT_COOKIE = "__Host-wrpg_google_attempt";
const googleAttemptCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  path: "/",
} as const;
const MAX_ENVELOPE_BYTES = 2 * 1024 * 1024;
const SLUG_RE = /^[^/\\\s]{1,128}$/u;
const CALLBACK_PATH = "/api/auth/google/callback";

export interface AppOptions {
  mcp?: import("./mcp/access").McpConfig;
  db: Db;
  /** Folder of the pictures and files in campaign notes. */
  filesDir: string;
  googleClientId: string;
  verifyGoogleToken: VerifyGoogleToken;
  secureCookies: boolean;
  /** Sign in by picking a name instead of Google (devLogin.ts). Never in production. */
  devLogin?: boolean;
  /** Public origin (https://host); derived from forwarded headers when unset. */
  publicUrl?: string;
  /** Lowercased emails allowed to read, save and delete every user's characters (`/api/admin/*`). */
  adminEmails?: readonly string[];
  /** Built SPA directory to serve; unset in dev (Vite serves the app and proxies /api). */
  staticDir?: string;
}

const publicUser = (u: UserRow) => ({
  id: String(u.id),
  email: u.email,
  name: u.name,
  picture: u.picture,
});

/** Listing row of a stored envelope: the fields the character pickers show. */
const characterMeta = (row: {
  slug: string;
  data: string;
  saved_at: string;
}) => {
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
    schemaVersion: ch.schemaVersion,
  };
};

type EnvelopeCheck =
  | { ok: true; text: string; savedAt: string }
  | { ok: false; status: 400 | 413; error: string };

/** Validate a PUT body (slug + envelope JSON) before it is stored. */
const checkEnvelope = (slug: string, text: string): EnvelopeCheck => {
  if (!SLUG_RE.test(slug)) return { ok: false, status: 400, error: "bad slug" };
  if (text.length > MAX_ENVELOPE_BYTES)
    return { ok: false, status: 413, error: "too large" };
  let envelope: unknown;
  try {
    envelope = JSON.parse(text);
  } catch {
    return { ok: false, status: 400, error: "invalid json" };
  }
  if (!envelope || typeof envelope !== "object" || !("character" in envelope)) {
    return {
      ok: false,
      status: 400,
      error: "envelope must contain character",
    };
  }
  return {
    ok: true,
    text,
    savedAt: envelopeSavedAt(envelope) ?? new Date().toISOString(),
  };
};

/** Answer to a save in an older format than the stored one: the client runs outdated code. */
const OUTDATED_SAVE = { error: "outdated save format" } as const;

/** Only same-origin absolute paths, so the state can't redirect elsewhere. */
const safeReturnPath = (value: string | undefined) =>
  value?.startsWith("/") && !value.startsWith("//") && !/[\\\t\r\n]/.test(value)
    ? value
    : "/";

export function createApp(opts: AppOptions) {
  const { db } = opts;
  const app = new Hono<{ Variables: { user: UserRow } }>();
  const adminEmails = new Set(
    (opts.adminEmails ?? []).map((e) => e.trim().toLowerCase()),
  );
  const isAdmin = (u: UserRow) => adminEmails.has(u.email.toLowerCase());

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

  const signIn = (c: Context, identity: UpsertUser) => {
    const user = db.upsertUser(identity);
    setCookie(c, COOKIE, db.createSession(user.id), {
      httpOnly: true,
      secure: opts.secureCookies,
      sameSite: "Lax",
      path: "/",
      maxAge: SESSION_TTL_MS / 1000,
    });
  };

  if (opts.devLogin) addDevLogin(app, safeReturnPath, signIn);

  app.get("/api/auth/google/start", (c) => {
    if (opts.devLogin) {
      const back = safeReturnPath(c.req.query("return"));
      return c.redirect(
        `${DEV_LOGIN_PATH}?${new URLSearchParams({ return: back })}`,
      );
    }
    const { state, browserBinding } = createState(
      safeReturnPath(c.req.query("return")),
    );
    // Google's cross-site form POST needs SameSite=None on this short-lived cookie.
    setCookie(c, GOOGLE_ATTEMPT_COOKIE, browserBinding, {
      ...googleAttemptCookieOptions,
      maxAge: STATE_TTL_SECONDS,
    });
    return c.redirect(
      googleAuthUrl(opts.googleClientId, origin(c) + CALLBACK_PATH, state),
    );
  });

  // Google posts the ID token here (form_post): verify, open a session, go back into the app.
  app.post(CALLBACK_PATH, async (c) => {
    const form = await c.req.parseBody();
    const idToken = form.id_token;
    const state = form.state;
    const browserBinding = getCookie(c, GOOGLE_ATTEMPT_COOKIE);
    const returnTo =
      typeof state === "string" && browserBinding
        ? readState(state, browserBinding)
        : null;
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
    deleteCookie(c, GOOGLE_ATTEMPT_COOKIE, googleAttemptCookieOptions);
    signIn(c, {
      email: identity.email,
      googleSub: identity.sub,
      name: identity.name,
      picture: identity.picture,
    });
    return c.redirect(returnTo, 303);
  });

  app.post("/api/auth/logout", (c) => {
    const sid = getCookie(c, COOKIE);
    if (sid) db.deleteSession(sid);
    deleteCookie(c, COOKIE, { path: "/" });
    return c.body(null, 204);
  });

  const sessionUser = (c: Context) => {
    const sid = getCookie(c, COOKIE);
    return sid ? db.sessionUser(sid) : null;
  };

  app.get("/api/auth/me", (c) => {
    const user = sessionUser(c);
    return c.json({
      user: user
        ? {
            ...publicUser(user),
            isAdmin: isAdmin(user),
            ...(opts.mcp ? { mcpEnabled: true } : {}),
          }
        : null,
    });
  });

  const campaigns = addCampaignRoutes(
    app,
    db,
    noteFiles(opts.filesDir),
    sessionUser,
  );
  const markdownCompression = compress({
    contentTypeFilter: /^text\/markdown\b/i,
  });
  app.use("/wiki.md", markdownCompression);
  app.use("/wiki/*", markdownCompression);
  addWikiMarkdown(app);
  addMcp(app, db, origin, sessionUser, campaigns.characterSaved, opts.mcp);
  const gzip = compress({ encoding: "gzip", threshold: 0 });
  app.use("/api/characters/*", gzip);
  app.use("/api/admin/users/:userId/characters/*", gzip);

  app.use("/api/characters/*", async (c, next) => {
    const user = sessionUser(c);
    if (!user) return c.json({ error: "unauthorized" }, 401);
    c.set("user", user);
    await next();
  });

  // Players and admins read, save and delete under the same rules; only whose character it is differs.
  const sendCharacter = (c: Context, userId: number, slug: string) => {
    const data = db.getCharacter(userId, slug);
    if (data === null) return c.json({ error: "not found" }, 404);
    return c.body(data, 200, { "Content-Type": "application/json" });
  };

  const storeCharacter = async (c: Context, userId: number, slug: string) => {
    const encoding =
      c.req.header("Content-Encoding")?.toLowerCase() ?? "identity";
    if (encoding !== "identity" && encoding !== "gzip")
      return c.json({ error: "unsupported encoding" }, 415);

    let text = "";
    try {
      const body = c.req.raw.body;
      if (!body) return c.json({ error: "missing body" }, 400);
      const stream =
        encoding === "gzip"
          ? body.pipeThrough(new DecompressionStream("gzip"))
          : body;
      // Bound the decoded payload before buffering it, even for highly compressible input.
      const decoder = new TextDecoder();
      let bytes = 0;
      for await (const chunk of stream) {
        bytes += chunk.byteLength;
        if (bytes > MAX_ENVELOPE_BYTES)
          return c.json({ error: "too large" }, 413);
        text += decoder.decode(chunk, { stream: true });
      }
      text += decoder.decode();
    } catch {
      return c.json({ error: "invalid body" }, 400);
    }
    const check = checkEnvelope(slug, text);
    if (!check.ok) return c.json({ error: check.error }, check.status);
    // `If-None-Match: *` = the first save of a new character: never over another one with the same slug.
    if (
      c.req.header("If-None-Match") === "*" &&
      db.getCharacter(userId, slug) !== null
    )
      return c.json({ error: "slug taken" }, 412);
    if (!db.putCharacter(userId, slug, check.text, check.savedAt))
      return c.json(OUTDATED_SAVE, 409);
    campaigns.characterSaved(userId, slug);
    return c.body(null, 204);
  };

  const removeCharacter = (c: Context, userId: number, slug: string) => {
    campaigns.characterDeleted(userId, slug, () =>
      db.deleteCharacter(userId, slug),
    );
    return c.body(null, 204);
  };

  app.get("/api/characters", (c) => {
    const rows = db.listCharacters(c.get("user").id);
    return c.json(rows.map(characterMeta));
  });

  app.get("/api/characters/:slug", (c) =>
    sendCharacter(c, c.get("user").id, c.req.param("slug")),
  );

  app.put("/api/characters/:slug", (c) =>
    storeCharacter(c, c.get("user").id, c.req.param("slug")),
  );

  app.delete("/api/characters/:slug", (c) =>
    removeCharacter(c, c.get("user").id, c.req.param("slug")),
  );

  // Admin: open, save and delete any user's character.
  app.use("/api/admin/*", async (c, next) => {
    const user = sessionUser(c);
    if (!user) return c.json({ error: "unauthorized" }, 401);
    if (!isAdmin(user)) return c.json({ error: "forbidden" }, 403);
    c.set("user", user);
    await next();
  });

  app.get("/api/admin/characters", (c) =>
    c.json(
      db.listAllCharacters().map((row) => ({
        ...characterMeta(row),
        owner: {
          id: String(row.user_id),
          email: row.email,
          name: row.user_name,
        },
      })),
    ),
  );

  // Every stored save untouched (no migration), in one file for checking offline. Owner emails stay out of it.
  app.get("/api/admin/export", (c) =>
    c.json({
      exportedAt: new Date().toISOString(),
      characters: db.listAllCharacters().map((row) => ({
        owner: { id: String(row.user_id), name: row.user_name },
        slug: row.slug,
        savedAt: row.saved_at,
        save: JSON.parse(row.data) as unknown,
      })),
    }),
  );

  // Puts picked saves from an export file back, each into the account the client chose (its original owner or the
  // admin's own). Existing saves are kept unless `overwrite`; a replaced save stays in character_versions.
  app.post("/api/admin/import", async (c) => {
    let body: unknown;
    try {
      body = await c.req.json();
    } catch {
      return c.json({ error: "invalid json" }, 400);
    }
    const { characters, overwrite } = (body ?? {}) as {
      characters?: unknown;
      overwrite?: unknown;
    };
    if (!Array.isArray(characters))
      return c.json({ error: "characters must be a list" }, 400);
    const results = characters.map((item: unknown) => {
      const {
        ownerId: rawOwner,
        slug,
        save,
      } = (item ?? {}) as {
        ownerId?: unknown;
        slug?: unknown;
        save?: unknown;
      };
      const ownerId = String(rawOwner);
      const key = { ownerId, slug: String(slug) };
      const id = Number(rawOwner);
      if (!Number.isInteger(id) || !db.userById(id))
        return { ...key, status: "no-owner" as const };
      if (typeof slug !== "string")
        return { ...key, status: "invalid" as const };
      const check = checkEnvelope(slug, JSON.stringify(save ?? null));
      if (!check.ok) return { ...key, status: "invalid" as const };
      if (overwrite !== true && db.getCharacter(id, slug) !== null)
        return { ...key, status: "skipped" as const };
      return {
        ...key,
        status: db.putCharacter(id, slug, check.text, check.savedAt)
          ? ("imported" as const)
          : ("outdated" as const),
      };
    });
    return c.json({ results });
  });

  const ownerId = (c: Context) => {
    const id = Number(c.req.param("userId"));
    return Number.isInteger(id) && db.userById(id) ? id : null;
  };

  app.get("/api/admin/users/:userId/characters/:slug", (c) => {
    const id = ownerId(c);
    if (id === null) return c.json({ error: "not found" }, 404);
    return sendCharacter(c, id, c.req.param("slug"));
  });

  app.put("/api/admin/users/:userId/characters/:slug", (c) => {
    const id = ownerId(c);
    if (id === null) return c.json({ error: "user not found" }, 404);
    return storeCharacter(c, id, c.req.param("slug"));
  });

  app.delete("/api/admin/users/:userId/characters/:slug", (c) => {
    const id = ownerId(c);
    if (id === null) return c.json({ error: "user not found" }, 404);
    return removeCharacter(c, id, c.req.param("slug"));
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
