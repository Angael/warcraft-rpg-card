import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";

const make = (extra: { staticDir?: string } = {}) => {
  let lastNonce = "";
  const app = createApp({
    db: openDb(":memory:"),
    googleClientId: "client",
    secureCookies: false,
    importToken: "secret",
    verifyGoogleToken: async (token) => {
      if (!token.startsWith("ok:")) throw new Error("bad");
      return {
        sub: "sub-1",
        email: token.slice(3),
        name: "A",
        picture: null,
        nonce: lastNonce,
      };
    },
    ...extra,
  });
  return {
    app,
    setNonce: (n: string) => {
      lastNonce = n;
    },
  };
};

async function login(t: ReturnType<typeof make>, email: string) {
  const start = await t.app.request(
    "http://x/api/auth/google/start?return=/info",
  );
  const google = new URL(start.headers.get("location") ?? "");
  expect(google.searchParams.get("redirect_uri")).toBe(
    "http://x/api/auth/google/callback",
  );
  const state = google.searchParams.get("state") ?? "";
  t.setNonce(state);
  const cb = await t.app.request("http://x/api/auth/google/callback", {
    method: "POST",
    body: new URLSearchParams({ id_token: `ok:${email}`, state }),
  });
  expect(cb.status).toBe(303);
  expect(cb.headers.get("location")).toBe("/info");
  return { cookie: (cb.headers.get("set-cookie") ?? "").split(";")[0] };
}

test("login, character CRUD and logout", async () => {
  const t = make();
  expect((await t.app.request("/api/characters")).status).toBe(401);
  const forged = await t.app.request("/api/auth/google/callback", {
    method: "POST",
    body: new URLSearchParams({ id_token: "ok:a@x.com", state: "x.y" }),
  });
  expect(forged.headers.get("location")).toBe("/?login=failed");

  const headers = await login(t, "A@x.com");
  const me = (await (
    await t.app.request("/api/auth/me", { headers })
  ).json()) as {
    user: { email: string };
  };
  expect(me.user.email).toBe("a@x.com");

  const envelope = {
    character: { name: "Zhaara", raceId: "orc" },
    meta: { savedAt: "2026-01-01T00:00:00Z" },
  };
  const put = await t.app.request("/api/characters/zhaara", {
    method: "PUT",
    headers,
    body: JSON.stringify(envelope),
  });
  expect(put.status).toBe(204);
  expect(
    await (await t.app.request("/api/characters", { headers })).json(),
  ).toEqual([
    {
      slug: "zhaara",
      name: "Zhaara",
      savedAt: "2026-01-01T00:00:00Z",
      raceId: "orc",
    },
  ]);
  expect(
    await (await t.app.request("/api/characters/zhaara", { headers })).json(),
  ).toEqual(envelope);
  await t.app.request("/api/characters/zhaara", { method: "DELETE", headers });
  expect(
    (await t.app.request("/api/characters/zhaara", { headers })).status,
  ).toBe(404);

  await t.app.request("/api/auth/logout", { method: "POST", headers });
  expect((await t.app.request("/api/characters", { headers })).status).toBe(
    401,
  );
});

test("admin import is token-gated and idempotent", async () => {
  const t = make();
  const body = JSON.stringify({
    users: [{ uid: "u1", email: "B@x.com", googleSub: "g" }],
    characters: [
      {
        uid: "u1",
        slug: "a",
        updateTime: "2026-01-01",
        data: { character: { name: "A" } },
      },
    ],
  });
  expect(
    (await t.app.request("/api/admin/import", { method: "POST", body })).status,
  ).toBe(404);
  const auth = { authorization: "Bearer secret" };
  await t.app.request("/api/admin/import", {
    method: "POST",
    headers: auth,
    body,
  });
  const res = await t.app.request("/api/admin/import", {
    method: "POST",
    headers: auth,
    body,
  });
  expect(await res.json()).toMatchObject({
    users: 1,
    characters: 1,
    totalUsers: 1,
    totalCharacters: 1,
  });
});

test("serves the SPA with index.html fallback", async () => {
  const dir = mkdtempSync(join(tmpdir(), "wrpg-spa-"));
  mkdirSync(join(dir, "assets"));
  writeFileSync(join(dir, "index.html"), "<!doctype html>app");
  writeFileSync(join(dir, "assets", "a.js"), "x");
  const { app } = make({ staticDir: dir });
  const deep = await app.request("/info");
  expect(await deep.text()).toBe("<!doctype html>app");
  expect(deep.headers.get("cache-control")).toBe("no-cache");
  const asset = await app.request("/assets/a.js");
  expect(asset.headers.get("cache-control")).toContain("immutable");
  expect((await app.request("/api/nope")).status).toBe(404);
});
