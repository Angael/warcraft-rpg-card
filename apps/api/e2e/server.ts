/**
 * Why: the API for browser tests with several signed-in players: an in-memory database and
 * `POST /api/test/login` instead of Google. Never part of the production image (which compiles src/server.ts).
 * Use in: apps/web/playwright.config.ts.
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Hono } from "hono";
import { setCookie } from "hono/cookie";
import { createApp } from "../src/app.ts";
import { openDb } from "../src/db.ts";

const db = openDb(":memory:");
const server = new Hono();

server.post("/api/test/login", async (c) => {
  const user = db.upsertUser(
    (await c.req.json()) as { email: string; name: string },
  );
  setCookie(c, "wrpg_session", db.createSession(user.id), { path: "/" });
  return c.body(null, 204);
});
server.route(
  "/",
  createApp({
    db,
    filesDir: mkdtempSync(join(tmpdir(), "wrpg-e2e-")),
    googleClientId: "test",
    verifyGoogleToken: () => Promise.reject(new Error("no Google in tests")),
    secureCookies: false,
  }),
);

Bun.serve({
  port: Number(process.env.PORT),
  fetch: server.fetch,
  idleTimeout: 60,
});
