/** OAuth public clients with exact redirect matching and S256. Only browser sessions administer grants.
 * Bearer credentials work exclusively on /mcp, never on a cookie-authenticated route. */
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import type { Context, Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { z } from "zod";
import type { Db, UserRow } from "../db";
import { access, digest, permissions } from "./access";
import { type Saved, persist, serve } from "./tools";

const redirect = z
  .url()
  .max(2048)
  .refine((raw) => {
    if (!URL.canParse(raw)) return false;
    const u = new URL(raw);
    return (
      !u.hash &&
      !u.username &&
      !u.password &&
      (u.protocol === "https:" ||
        (u.protocol === "http:" &&
          ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname)))
    );
  });
const registration = z.object({
  client_name: z.string().trim().min(1).max(100).default("Klient MCP"),
  redirect_uris: z.array(redirect).min(1).max(10),
  token_endpoint_auth_method: z.literal("none").optional(),
});
const request = z.object({
  client_id: z.string(),
  redirect_uri: redirect,
  response_type: z.literal("code"),
  code_challenge_method: z.literal("S256"),
  code_challenge: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  state: z.string().max(2048).optional(),
  resource: z.string().optional(),
  scope: z.literal("mcp").optional(),
});
const scopes = z.array(permissions).max(6);
const command = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("token"),
    name: z.string().trim().min(1).max(80),
    scopes,
  }),
  z.object({ type: z.literal("authorize"), request, scopes }),
  z.object({ type: z.literal("revoke"), id: z.int() }),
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
) {
  const keys = db.mcp;
  const resource = (c: Context) => `${origin(c)}/mcp`;
  const limit = bodyLimit({ maxSize: 128 * 1024 });
  app.use("/integracje", async (c, next) => {
    await next();
    c.header("Content-Security-Policy", "frame-ancestors 'none'");
    c.header("Referrer-Policy", "no-referrer");
  });
  for (const path of [
    "/.well-known/oauth-protected-resource",
    "/.well-known/oauth-protected-resource/mcp",
  ])
    app.get(path, (c) =>
      c.json({
        resource: resource(c),
        authorization_servers: [origin(c)],
        scopes_supported: ["mcp"],
      }),
    );
  app.get("/.well-known/oauth-authorization-server", (c) => {
    const issuer = origin(c);
    return c.json({
      issuer,
      authorization_endpoint: `${issuer}/api/mcp/authorize`,
      registration_endpoint: `${issuer}/api/mcp/register`,
      token_endpoint: `${issuer}/api/mcp/token`,
      response_types_supported: ["code"],
      grant_types_supported: ["authorization_code"],
      token_endpoint_auth_methods_supported: ["none"],
      code_challenge_methods_supported: ["S256"],
      scopes_supported: ["mcp"],
    });
  });
  app.use("/api/mcp/*", async (c, next) => {
    c.header("Cache-Control", "no-store");
    await next();
  });
  app.post("/api/mcp/register", limit, async (c) => {
    const result = registration.safeParse(await c.req.json().catch(() => null));
    if (!result.success)
      return c.json({ error: "invalid_client_metadata" }, 400);
    const { client_name: name, redirect_uris: redirects } = result.data;
    const client_id = keys.register({ name, redirects });
    if (!client_id) return c.json({ error: "temporarily_unavailable" }, 429);
    return c.json(
      {
        ...result.data,
        client_id,
        token_endpoint_auth_method: "none",
        grant_types: ["authorization_code"],
        response_types: ["code"],
      },
      201,
    );
  });
  function validate(c: Context, input: unknown) {
    const r = request.safeParse(input);
    if (!r.success) return null;
    const q = r.data;
    const client = keys.client(q.client_id);
    if (
      !client?.redirects.includes(q.redirect_uri) ||
      (q.resource && q.resource !== resource(c))
    )
      return null;
    return { client, q };
  }
  app.get("/api/mcp/authorize", (c) => {
    const result = validate(c, c.req.query());
    if (!result) return c.json({ error: "invalid_request" }, 400);
    return c.redirect(
      `/integracje?${new URLSearchParams(result.q).toString()}`,
    );
  });
  app.post("/api/mcp/token", limit, async (c) => {
    const form = await c.req.parseBody();
    const code = typeof form.code === "string" && keys.consume(form.code);
    if (
      !code ||
      form.grant_type !== "authorization_code" ||
      code.client !== form.client_id ||
      code.redirect !== form.redirect_uri ||
      typeof form.code_verifier !== "string" ||
      !/^[A-Za-z0-9._~-]{43,128}$/.test(form.code_verifier) ||
      digest(form.code_verifier) !== code.challenge ||
      (form.resource !== undefined && form.resource !== resource(c))
    )
      return c.json({ error: "invalid_grant" }, 400);
    const { user, client, name, scopes } = code;
    return c.json({
      access_token: keys.connect({ user, client, name, scopes }),
      expires_in: 2592000,
      token_type: "Bearer",
      scope: "mcp",
    });
  });
  app.get("/api/mcp/settings", (c) => {
    const u = session(c);
    if (!u) return c.json({ error: "unauthorized" }, 401);
    const consent = validate(c, c.req.query());
    return c.json({
      url: resource(c),
      client: consent
        ? { name: consent.client.name, redirect: consent.q.redirect_uri }
        : null,
      connections: keys.connections(u.id),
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
      case "authorize": {
        const valid = validate(c, a.request);
        if (!valid) return c.json({ error: "invalid_request" }, 400);
        const { q, client } = valid;
        const target = new URL(q.redirect_uri);
        const code = keys.code({
          user,
          name: `${client.name} (${target.host})`,
          client: q.client_id,
          redirect: q.redirect_uri,
          challenge: q.code_challenge,
          scopes: a.scopes,
        });
        target.searchParams.set("code", code);
        if (q.state !== undefined) target.searchParams.set("state", q.state);
        target.searchParams.set("iss", origin(c));
        return c.json({ redirect: target.href });
      }
      case "token":
        return c.json({
          token: keys.connect({ user, name: a.name, scopes: a.scopes }),
        });
      case "revoke":
        keys.revoke(user, a.id);
        break;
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
    const key = c.req
      .header("authorization")
      ?.match(/^Bearer ([\w-]{43})$/i)?.[1];
    const grant = key && keys.authenticate(key);
    if (!grant) {
      c.header(
        "WWW-Authenticate",
        `Bearer resource_metadata="${origin(c)}/.well-known/oauth-protected-resource/mcp"`,
      );
      return c.json({ error: "unauthorized" }, 401);
    }
    if (c.req.header("origin") && c.req.header("origin") !== origin(c))
      return c.body(null, 403);
    if (c.req.method !== "POST") return c.body(null, 405, { Allow: "POST" });
    return serve(c.req.raw, db, grant, origin(c), saved, () =>
      keys.active(key),
    );
  });
}
