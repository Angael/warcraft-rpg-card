import { expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "./app.ts";
import { MAX_VERSIONS, VERSION_INTERVAL_MS, openDb } from "./db.ts";

const make = (extra: { staticDir?: string } = {}) => {
  let lastNonce = "";
  const app = createApp({
    filesDir: "unused",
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
  // The first save of a new character never lands on another one's slug.
  const firstSave = (slug: string) =>
    t.app.request(`/api/characters/${slug}`, {
      method: "PUT",
      headers: { ...headers, "If-None-Match": "*" },
      body: JSON.stringify(envelope),
    });
  expect((await firstSave("zhaara")).status).toBe(412);
  expect((await firstSave("zhaara_2")).status).toBe(204);
  await t.app.request("/api/characters/zhaara_2", {
    method: "DELETE",
    headers,
  });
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
  for (const path of [
    "/wiki",
    "/wiki/klasy",
    "/wiki/wierzchowce",
    "/wiki/wpis/class%3Awojownik",
    "/wiki/wpis/class:wojownik",
  ]) {
    const page = await app.request(path);
    expect(page.headers.get("link")).toContain(`<${path}.md>`);
  }
  for (const path of [
    "/wiki/nope",
    "/wiki/wpis/class%3Anope",
    "/wiki/wpis/%ff",
  ]) {
    const page = await app.request(path);
    expect(page.headers.get("link")).toBeNull();
  }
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

test("admins delete other players' characters; others get 403", async () => {
  const t = make();
  const boss = await login(t, "boss@x.com");
  const player = await login(t, "p@x.com");
  // Same slug on both accounts: only the chosen one goes.
  for (const headers of [boss, player]) {
    await t.app.request("/api/characters/thrall", {
      method: "PUT",
      headers,
      body: JSON.stringify({
        character: { name: "Thrall" },
        meta: { savedAt: "2026-01-01T00:00:00Z" },
      }),
    });
  }
  const { user } = (await (
    await t.app.request("/api/auth/me", { headers: player })
  ).json()) as { user: { id: string } };
  const remove = async (headers: Record<string, string>, id = user.id) =>
    (
      await t.app.request(`/api/admin/users/${id}/characters/thrall`, {
        method: "DELETE",
        headers,
      })
    ).status;
  const saved = async (headers: Record<string, string>) =>
    (await t.app.request("/api/characters/thrall", { headers })).status;

  expect(await remove({})).toBe(401);
  expect(await remove(player)).toBe(403);
  expect(await remove(boss, "999")).toBe(404);
  expect(await saved(player)).toBe(200);

  expect(await remove(boss)).toBe(204);
  expect(await saved(player)).toBe(404);
  expect(await saved(boss)).toBe(200);
});

test("admins export every player's full saves; others are refused", async () => {
  const t = make();
  expect((await t.app.request("/api/admin/export")).status).toBe(401);
  const boss = await login(t, "boss@x.com");
  const player = await login(t, "p@x.com");
  const save = (name: string) => ({
    character: { name, schemaVersion: 3, notes: "kept" },
    meta: { savedAt: "2026-01-01T00:00:00Z" },
  });
  // Same slug on two accounts: both must be in the export.
  for (const [headers, name] of [
    [boss, "Boss Thrall"],
    [player, "Player Thrall"],
  ] as const) {
    await t.app.request("/api/characters/thrall", {
      method: "PUT",
      headers,
      body: JSON.stringify(save(name)),
    });
  }
  expect(
    (await t.app.request("/api/admin/export", { headers: player })).status,
  ).toBe(403);

  const res = await t.app.request("/api/admin/export", { headers: boss });
  const text = await res.text();
  expect(text).not.toContain("@x.com");
  const { characters } = JSON.parse(text) as {
    characters: { slug: string; owner: { id: string }; save: unknown }[];
  };
  expect(characters.map((c) => c.slug)).toEqual(["thrall", "thrall"]);
  expect(new Set(characters.map((c) => c.owner.id)).size).toBe(2);
  expect(characters.map((c) => c.save)).toEqual(
    expect.arrayContaining([save("Boss Thrall"), save("Player Thrall")]),
  );
});

test("admins import picked saves into chosen accounts", async () => {
  const t = make();
  const boss = await login(t, "boss@x.com");
  const player = await login(t, "p@x.com");
  const idOf = async (headers: { cookie: string }) =>
    (
      (await (await t.app.request("/api/auth/me", { headers })).json()) as {
        user: { id: string };
      }
    ).user.id;
  const bossId = await idOf(boss);
  const playerId = await idOf(player);
  const save = (name: string, schemaVersion = 3) => ({
    character: { name, schemaVersion },
    meta: { savedAt: "2026-01-01T00:00:00Z" },
  });
  await t.app.request("/api/characters/thrall", {
    method: "PUT",
    headers: player,
    body: JSON.stringify(save("Old Thrall")),
  });
  const run = (overwrite: boolean, characters: unknown[]) =>
    t.app.request("/api/admin/import", {
      method: "POST",
      headers: boss,
      body: JSON.stringify({ overwrite, characters }),
    });
  expect(
    (
      await t.app.request("/api/admin/import", {
        method: "POST",
        headers: player,
        body: "{}",
      })
    ).status,
  ).toBe(403);
  expect((await run(false, null as unknown as unknown[])).status).toBe(400);

  const items = [
    { ownerId: playerId, slug: "thrall", save: save("New Thrall") },
    { ownerId: bossId, slug: "jaina", save: save("Jaina") },
    { ownerId: "999", slug: "rexxar", save: save("Rexxar") },
    { ownerId: bossId, slug: "bad", save: { nope: 1 } },
  ];
  const first = (await (await run(false, items)).json()) as {
    results: { status: string }[];
  };
  expect(first.results.map((r) => r.status)).toEqual([
    "skipped",
    "imported",
    "no-owner",
    "invalid",
  ]);
  const read = async (url: string, headers: { cookie: string }) =>
    (
      (await (await t.app.request(url, { headers })).json()) as {
        character: { name: string };
      }
    ).character.name;
  expect(await read("/api/characters/thrall", player)).toBe("Old Thrall");
  expect(await read("/api/characters/jaina", boss)).toBe("Jaina");

  const second = (await (
    await run(true, [
      items[0],
      { ownerId: bossId, slug: "jaina", save: save("Jaina", 1) },
    ])
  ).json()) as { results: { status: string }[] };
  expect(second.results.map((r) => r.status)).toEqual(["imported", "outdated"]);
  expect(await read("/api/characters/thrall", player)).toBe("New Thrall");
});

test("a stale tab cannot replace a save with an older format", async () => {
  const t = make();
  const headers = await login(t, "boss@x.com");
  const me = (await (
    await t.app.request("/api/auth/me", { headers })
  ).json()) as { user: { id: string } };
  const own = "/api/characters/sali";
  const put = (url: string, schemaVersion: number | undefined, notes = "") =>
    t.app.request(url, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        character: { name: "Sali", schemaVersion, notes },
      }),
    });
  expect((await put(own, undefined)).status).toBe(204);
  expect((await put(own, 7, "new")).status).toBe(204);
  for (const url of [own, `/api/admin/users/${me.user.id}/characters/sali`]) {
    expect((await put(url, 6, "stale")).status).toBe(409);
    expect((await put(url, undefined, "stale")).status).toBe(409);
  }
  const stored = (await (await t.app.request(own, { headers })).json()) as {
    character: { notes: string };
  };
  expect(stored.character.notes).toBe("new");
  expect((await put(own, 7, "newer")).status).toBe(204);
});

test("replaced saves are kept: spaced out, on format changes, capped, per character", () => {
  const db = openDb(":memory:");
  const { id } = db.upsertUser({ email: "a@x.com" });
  const put = (schemaVersion: number, hp: number, now: number, slug = "sali") =>
    db.putCharacter(
      id,
      slug,
      JSON.stringify({ character: { schemaVersion, hp } }),
      "2026-01-01T00:00:00Z",
      now,
    );
  const kept = (slug = "sali") =>
    db
      .listCharacterVersions(id, slug)
      .map((row) => JSON.parse(row.data).character.hp);

  put(6, 1, 0);
  expect(kept()).toEqual([]);
  put(6, 2, 1);
  put(6, 3, 2); // too soon after the last kept save
  expect(kept()).toEqual([1]);
  put(7, 4, 3); // a format change always keeps the old save
  expect(kept()).toEqual([3, 1]);
  put(7, 5, 3 + VERSION_INTERVAL_MS);
  expect(kept()).toEqual([4, 3, 1]);

  put(7, 100, 0, "other");
  put(7, 101, 1, "other");
  for (let i = 2; i < 20; i++) put(7, i, i * VERSION_INTERVAL_MS);
  expect(kept()).toHaveLength(MAX_VERSIONS);
  expect(kept()[0]).toBe(18);
  expect(kept("other")).toEqual([100]);

  db.deleteCharacter(id, "sali");
  expect(kept()).toEqual([]);
  expect(kept("other")).toEqual([100]);
});

test("gzip character transfers preserve JSON and enforce the decoded size limit", async () => {
  const t = make();
  const headers = await login(t, "a@x.com");
  const url = "/api/characters/test";
  const put = (body: RequestInit["body"], encoding = "gzip") =>
    t.app.request(url, {
      method: "PUT",
      headers: { ...headers, "Content-Encoding": encoding },
      body,
    });
  const json = JSON.stringify({ character: { name: "Żółw".repeat(1000) } });
  expect((await put(Bun.gzipSync(json))).status).toBe(204);
  expect((await put("invalid")).status).toBe(400);
  expect((await put(json, "br")).status).toBe(415);
  expect((await put(Bun.gzipSync("x".repeat(2 ** 21 + 1)))).status).toBe(413);
  const get = (accept: string) =>
    t.app.request(url, { headers: { ...headers, "Accept-Encoding": accept } });
  const res = await get("gzip, deflate, br");
  expect(res.headers.get("Content-Encoding")).toBe("gzip");
  expect(res.headers.get("Vary")).toContain("Accept-Encoding");
  expect(
    new TextDecoder().decode(Bun.gunzipSync(await res.arrayBuffer())),
  ).toBe(json);
  expect(await (await get("gzip;q=0")).text()).toBe(json);
});
