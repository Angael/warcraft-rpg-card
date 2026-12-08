import { expect, test } from "bun:test";
import type {
  CampaignAction,
  CampaignSummary,
  CampaignView,
} from "@wrpg/campaign";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";

function make() {
  const db = openDb(":memory:");
  const app = createApp({
    db,
    googleClientId: "client",
    verifyGoogleToken: async () => {
      throw new Error("unused");
    },
    secureCookies: false,
  });
  /** A signed-in user with one saved character per slug. */
  const user = async (name: string, ...slugs: string[]) => {
    const { id } = db.upsertUser({ email: `${name}@x.com`, name });
    const headers = { cookie: `wrpg_session=${db.createSession(id)}` };
    const request = (path: string, method = "GET", body?: unknown) =>
      app.request(`/api/${path}`, {
        method,
        headers,
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
    const save = (slug: string, extra: object = {}) =>
      request(`characters/${slug}`, "PUT", {
        character: { name: slug, schemaVersion: 7, ...extra },
        meta: { savedAt: new Date().toISOString() },
      });
    for (const slug of slugs) await save(slug);
    const campaign = async (id: string) =>
      (await (await request(`campaigns/${id}`)).json()) as CampaignView;
    const act = (id: string, action: CampaignAction) =>
      request(`campaigns/${id}/actions`, "POST", action);
    return { id, request, save, campaign, act };
  };
  return { app, user };
}

async function table() {
  const t = make();
  const gm = await t.user("gm");
  const ala = await t.user("ala", "sali");
  const olek = await t.user("olek", "dalinar");
  const stranger = await t.user("obcy", "x");
  const created = (await (
    await gm.request("campaigns", "POST", { name: " Wyprawa " })
  ).json()) as CampaignView;
  const join = `campaigns/invites/${created.inviteCode}`;
  expect((await ala.request(join, "POST", { slug: "sali" })).status).toBe(200);
  expect((await olek.request(join, "POST", { slug: "dalinar" })).status).toBe(
    200,
  );
  return {
    ...t,
    gm,
    ala,
    olek,
    stranger,
    id: created.id,
    join,
    sali: `character:${ala.id}:sali`,
    dalinar: `character:${olek.id}:dalinar`,
  };
}

test("players join by invite, see each other and nobody else gets in", async () => {
  const { app, gm, ala, stranger, id, join, sali, dalinar } = await table();
  expect((await app.request("/api/campaigns")).status).toBe(401);

  const view = await ala.campaign(id);
  expect(view.name).toBe("Wyprawa");
  expect(view.role).toBe("player");
  expect(view.inviteCode).toBeUndefined();
  expect(view.state.participants.map((p) => p.id)).toEqual([sali, dalinar]);
  expect(view.characters.map((c) => [c.name, c.ownerName, c.isMine])).toEqual([
    ["sali", "ala", true],
    ["dalinar", "olek", false],
  ]);
  expect(JSON.stringify(view)).not.toContain("@x.com");

  for (const path of ["", "/events", `/characters/${sali}`])
    expect((await stranger.request(`campaigns/${id}${path}`)).status).toBe(404);
  expect((await stranger.act(id, { type: "startCombat" })).status).toBe(404);
  expect((await stranger.request(join, "POST", { slug: "sali" })).status).toBe(
    404,
  );

  const list = (await (
    await ala.request("campaigns")
  ).json()) as CampaignSummary[];
  expect(list).toEqual([
    {
      id,
      name: "Wyprawa",
      role: "player",
      gmName: "gm",
      characterCount: 2,
      inCombat: false,
      mySlugs: ["sali"],
    },
  ]);

  // A new invite link stops the old one.
  expect((await ala.request(`campaigns/${id}/invite`, "POST")).status).toBe(
    403,
  );
  expect((await gm.request(`campaigns/${id}/invite`, "POST")).status).toBe(200);
  expect((await stranger.request(join)).status).toBe(404);
});

test("shared saves leave out the player's private texts", async () => {
  const { ala, olek, id, sali } = await table();
  await ala.save("sali", {
    resources: { health: 7 },
    notes: [{ content: "sekret" }],
    scratchNotes: "sekret",
    background: "sekret",
    phobias: "sekret",
    manias: "sekret",
    migration: { original: "sekret" },
  });
  const res = await olek.request(`campaigns/${id}/characters/${sali}`);
  const text = await res.text();
  expect(text).toContain('"health":7');
  expect(text).not.toContain("sekret");
});

test("a character is in one campaign at a time and can leave or be removed", async () => {
  const { gm, ala, olek, id, join, sali, dalinar } = await table();
  const other = (await (
    await olek.request("campaigns", "POST", { name: "Inna" })
  ).json()) as CampaignView;
  const otherJoin = `campaigns/invites/${other.inviteCode}`;
  expect((await ala.request(otherJoin, "POST", { slug: "sali" })).status).toBe(
    409,
  );
  expect((await ala.request(join, "POST", { slug: "sali" })).status).toBe(200);
  expect((await ala.campaign(id)).characters).toHaveLength(2);

  const character = `campaigns/${id}/characters`;
  expect((await ala.request(`${character}/${dalinar}`, "DELETE")).status).toBe(
    403,
  );
  expect((await gm.request(`${character}/${dalinar}`, "DELETE")).status).toBe(
    204,
  );
  expect((await olek.request(`campaigns/${id}`)).status).toBe(404);
  expect((await ala.request(`${character}/${sali}`, "DELETE")).status).toBe(
    204,
  );
  expect((await ala.request(otherJoin, "POST", { slug: "sali" })).status).toBe(
    200,
  );
});

test("the GM runs the fight; a player ends only their own turn; enemy health is the GM's", async () => {
  const { gm, ala, olek, id, sali, dalinar } = await table();
  await gm.act(id, {
    type: "addNpc",
    kind: "enemy",
    name: "Ork",
    initiative: null,
    maxHealth: 20,
  });
  const gmState = (await gm.campaign(id)).state;
  expect(gmState.bench).toHaveLength(1);
  const enemy = gmState.bench[0]!;
  expect(enemy.name).toBe("Ork");
  const playerState = (await ala.campaign(id)).state;
  expect(playerState.bench).toEqual([]);
  expect(playerState.participants.map((p) => p.id)).toEqual([sali, dalinar]);
  expect(
    (
      await gm.act(id, {
        type: "place",
        participantId: enemy.id,
        to: "table",
        beforeId: null,
      })
    ).status,
  ).toBe(200);
  const visible = (await ala.campaign(id)).state.participants[2];
  expect(visible?.name).toBe("Ork");
  expect(visible).not.toHaveProperty("health");

  expect((await ala.act(id, { type: "startCombat" })).status).toBe(403);
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  const turn = { type: "endTurn", round: 1, activeId: sali } as const;
  expect((await olek.act(id, turn)).status).toBe(403);
  expect((await ala.act(id, turn)).status).toBe(200);
  expect((await ala.campaign(id)).state.combat).toEqual({
    round: 1,
    activeId: dalinar,
  });
  expect((await gm.campaign(id)).state.participants[2]?.health).toEqual({
    current: 20,
    max: 20,
  });
  expect(
    (await ala.campaign(id)).state.participants[2]?.health,
  ).toBeUndefined();
  expect(
    (await gm.request(`campaigns/${id}/actions`, "POST", { type: "x" })).status,
  ).toBe(400);

  // Deleting the save of the character on turn passes the turn on.
  await olek.request("characters/dalinar", "DELETE");
  const { state } = await gm.campaign(id);
  expect(state.participants).toHaveLength(2);
  expect(state.combat?.activeId).toBe(state.participants[1]?.id ?? "");
});

test("a save of a character in the campaign reaches the event stream", async () => {
  const { ala, olek, id } = await table();
  const before = (await olek.campaign(id)).version;
  const res = await olek.request(`campaigns/${id}/events`);
  const reader = res.body!.getReader();
  const next = async () =>
    new TextDecoder().decode((await reader.read()).value);
  expect(await next()).toContain("event: changed");
  const second = next();
  await ala.save("sali", { resources: { health: 3 } });
  expect(await second).toContain("event: changed");
  expect((await olek.campaign(id)).version).toBeGreaterThan(before);
  await reader.cancel();
});

test("deleting a campaign is the GM's and leaves the characters", async () => {
  const { gm, ala, id } = await table();
  expect((await ala.request(`campaigns/${id}`, "DELETE")).status).toBe(403);
  expect((await gm.request(`campaigns/${id}`, "DELETE")).status).toBe(204);
  expect((await ala.request(`campaigns/${id}`)).status).toBe(404);
  expect((await ala.request("characters/sali")).status).toBe(200);
});

test("only the GM can rename the campaign, using the same name rules as create", async () => {
  const { gm, ala, stranger, id } = await table();
  const path = `campaigns/${id}`;
  expect((await ala.request(path, "PATCH", { name: "Zmiana" })).status).toBe(
    403,
  );
  expect(
    (await stranger.request(path, "PATCH", { name: "Zmiana" })).status,
  ).toBe(404);
  const bad = await gm.request(path, "PATCH", { name: " " });
  expect(bad.status).toBe(400);
  expect(await bad.json()).toEqual({ error: "bad name" });

  const before = await gm.campaign(id);
  const stream = await ala.request(`${path}/events`);
  const reader = stream.body!.getReader();
  try {
    await reader.read();
    const res = await gm.request(path, "PATCH", { name: "  Nowa wyprawa  " });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      ...before,
      name: "Nowa wyprawa",
      version: before.version + 1,
    });
    expect(new TextDecoder().decode((await reader.read()).value)).toContain(
      "event: changed",
    );
    expect((await ala.campaign(id)).name).toBe("Nowa wyprawa");
  } finally {
    await reader.cancel();
  }
});
