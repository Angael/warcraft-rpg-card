import assert from "node:assert/strict";
import { test } from "node:test";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";

const make = () =>
  createApp({
    db: openDb(":memory:"),
    secureCookies: false,
    verifyGoogleToken: async (token) => {
      if (!token.startsWith("ok:")) throw new Error("bad");
      return {
        sub: "sub-1",
        email: token.slice(3),
        name: "A",
        picture: null,
        nonce: "n",
      };
    },
  });

test("login, character CRUD and logout", async () => {
  const app = make();
  assert.equal((await app.request("/api/characters")).status, 401);
  const bad = await app.request("/api/auth/google", {
    method: "POST",
    body: JSON.stringify({ idToken: "nope" }),
  });
  assert.equal(bad.status, 401);
  const login = await app.request("/api/auth/google", {
    method: "POST",
    body: JSON.stringify({ idToken: "ok:A@x.com", nonce: "n" }),
  });
  assert.equal(login.status, 200);
  const cookie = (login.headers.get("set-cookie") ?? "").split(";")[0];
  const headers = { cookie };
  const me = (await (
    await app.request("/api/auth/me", { headers })
  ).json()) as { user: { email: string } };
  assert.equal(me.user.email, "a@x.com");

  const envelope = {
    character: { name: "Zhaara", raceId: "orc" },
    meta: { savedAt: "2026-01-01T00:00:00Z" },
  };
  const put = await app.request("/api/characters/zhaara", {
    method: "PUT",
    headers,
    body: JSON.stringify(envelope),
  });
  assert.equal(put.status, 204);
  const list = await (await app.request("/api/characters", { headers })).json();
  assert.deepEqual(list, [
    {
      slug: "zhaara",
      name: "Zhaara",
      savedAt: "2026-01-01T00:00:00Z",
      raceId: "orc",
    },
  ]);
  assert.deepEqual(
    await (await app.request("/api/characters/zhaara", { headers })).json(),
    envelope,
  );
  await app.request("/api/characters/zhaara", { method: "DELETE", headers });
  assert.equal(
    (await app.request("/api/characters/zhaara", { headers })).status,
    404,
  );

  await app.request("/api/auth/logout", { method: "POST", headers });
  assert.equal((await app.request("/api/characters", { headers })).status, 401);
});
