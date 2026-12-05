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
    adminEmails: ["Boss@x.com"],
    secureCookies: false,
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
    headers: { cookie: (start.headers.get("set-cookie") ?? "").split(";")[0] },
    body: new URLSearchParams({ id_token: `ok:${email}`, state }),
  });
  expect(cb.status).toBe(303);
  expect(cb.headers.get("location")).toBe("/info");
  const cookies = cb.headers.getSetCookie();
  expect(cookies.find((cookie) => cookie.startsWith("__Host-"))).toContain(
    "Max-Age=0",
  );
  const session = cookies.find((cookie) => cookie.startsWith("wrpg_session="));
  return { cookie: session?.split(";")[0] ?? "" };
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

test("Google callback requires the initiating browser's cookie", async () => {
  const t = make();
  const start = () => t.app.request("/api/auth/google/start");
  const attempt = await start();
  const attemptCookie = attempt.headers.get("set-cookie") ?? "";
  expect(attemptCookie).toContain("HttpOnly");
  expect(attemptCookie).toContain("Secure");
  expect(attemptCookie).toContain("SameSite=None");
  const state =
    new URL(attempt.headers.get("location") ?? "").searchParams.get("state") ??
    "";
  t.setNonce(state);
  const otherCookie = (await start()).headers.get("set-cookie") ?? "";

  for (const cookie of ["", otherCookie.split(";")[0]]) {
    const res = await t.app.request("/api/auth/google/callback", {
      method: "POST",
      headers: { cookie },
      body: new URLSearchParams({ id_token: "ok:b@x.com", state }),
    });
    expect(res.headers.get("location")).toBe("/?login=failed");
    expect(res.headers.getSetCookie()).toEqual([]);
  }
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

test("admins read and save other players' characters; others get 403", async () => {
  const t = make();
  const player = await login(t, "p@x.com");
  const envelope = {
    character: { name: "Thrall", raceId: "orc" },
    meta: { savedAt: "2026-01-01T00:00:00Z" },
  };
  await t.app.request("/api/characters/thrall", {
    method: "PUT",
    headers: player,
    body: JSON.stringify(envelope),
  });
  const playerMe = (await (
    await t.app.request("/api/auth/me", { headers: player })
  ).json()) as { user: { id: string; isAdmin: boolean } };
  expect(playerMe.user.isAdmin).toBe(false);
  expect(
    (await t.app.request("/api/admin/characters", { headers: player })).status,
  ).toBe(403);

  const boss = await login(t, "boss@x.com");
  const bossMe = (await (
    await t.app.request("/api/auth/me", { headers: boss })
  ).json()) as { user: { isAdmin: boolean } };
  expect(bossMe.user.isAdmin).toBe(true);
  const list = (await (
    await t.app.request("/api/admin/characters", { headers: boss })
  ).json()) as { slug: string; owner: { id: string; email: string } }[];
  expect(list).toHaveLength(1);
  expect(list[0]?.owner.email).toBe("p@x.com");

  const url = `/api/admin/users/${playerMe.user.id}/characters/thrall`;
  expect(await (await t.app.request(url, { headers: boss })).json()).toEqual(
    envelope,
  );
  const edited = {
    ...envelope,
    character: { name: "Thrall", raceId: "human" },
  };
  const put = await t.app.request(url, {
    method: "PUT",
    headers: boss,
    body: JSON.stringify(edited),
  });
  expect(put.status).toBe(204);
  // Saved into the player's own account, not the admin's.
  expect(
    await (
      await t.app.request("/api/characters/thrall", { headers: player })
    ).json(),
  ).toEqual(edited);
  expect(
    await (await t.app.request("/api/characters", { headers: boss })).json(),
  ).toEqual([]);
  expect(
    (
      await t.app.request("/api/admin/users/999/characters/thrall", {
        method: "PUT",
        headers: boss,
        body: JSON.stringify(edited),
      })
    ).status,
  ).toBe(404);
});
