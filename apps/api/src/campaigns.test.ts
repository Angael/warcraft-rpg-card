import { expect, test } from "bun:test";
import {
  type CampaignAction,
  type CampaignInvite,
  type CampaignSummary,
  type CampaignView,
  RENEWAL_RULES,
} from "@wrpg/campaign";
import { make, table } from "./testTable.ts";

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
    companions: [{ id: "a", name: "Zgryz", health: 3, note: "sekret" }],
    migration: { original: "sekret" },
  });
  const res = await olek.request(`campaigns/${id}/characters/${sali}`);
  const text = await res.text();
  expect(text).toContain('"health":7');
  expect(text).toContain("Zgryz");
  expect(text).not.toContain("sekret");
});

test("the GM's notes on participants never reach a player", async () => {
  const { gm, ala, id, sali } = await table();
  const note = {
    type: "setGmNote",
    participantId: sali,
    note: "sekret",
  } as const;
  expect((await ala.act(id, note)).status).toBe(403);
  expect((await gm.act(id, note)).status).toBe(200);
  expect((await gm.campaign(id)).state.participants[0]?.gmNote).toBe("sekret");

  expect(JSON.stringify(await ala.campaign(id))).not.toContain("sekret");
  const own = await ala.act(id, {
    type: "setInitiative",
    participantId: sali,
    initiative: 12,
  });
  expect(own.status).toBe(200);
  expect(await own.text()).not.toContain("sekret");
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
    id: "npc:test-ork",
    kind: "enemy",
    name: "Ork",
    initiative: null,
    health: { current: 20, max: 20 },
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

interface ResourceSaveResponse {
  character: { resources: Record<string, number> };
  meta: { gmRev: number; savedAt: string; saveHash?: string };
}

test("turns renew the next character's energy up to its cap and reapply it to stale saves", async () => {
  const { gm, ala, olek, id, sali, dalinar } = await table();
  const saliSlot = "characters/sali";
  const dalinarSlot = "characters/dalinar";
  const save = {
    character: {
      name: "Dalinar",
      schemaVersion: 10,
      resources: { health: 9, energy: 2 },
    },
    meta: {
      savedAt: "2025-01-01T00:00:00.000Z",
      gmRev: 1,
      limits: { health: 10, energy: 4, stamina: 100, preparationPoints: 3 },
    },
  };
  expect((await olek.request(dalinarSlot, "PUT", save)).status).toBe(204);
  expect(
    (
      await ala.request(saliSlot, "PUT", {
        ...save,
        character: {
          ...save.character,
          name: "Sali",
          resources: { health: 9, energy: 4 },
        },
      })
    ).status,
  ).toBe(204);
  const npc = "npc:test-ork";
  expect(
    (
      await gm.act(id, {
        type: "addNpc",
        id: npc,
        kind: "enemy",
        name: "Ork",
        initiative: null,
        health: null,
      })
    ).status,
  ).toBe(200);
  expect(
    (
      await gm.act(id, {
        type: "place",
        participantId: npc,
        to: "table",
        beforeId: null,
      })
    ).status,
  ).toBe(200);

  const saliBefore = await (await ala.request(saliSlot)).text();
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  expect(await (await ala.request(saliSlot)).text()).toBe(saliBefore);
  expect(
    (await ala.act(id, { type: "endTurn", round: 1, activeId: sali })).status,
  ).toBe(200);
  const dalinarAfter = await (await olek.request(dalinarSlot)).text();
  const renewed = JSON.parse(dalinarAfter) as ResourceSaveResponse;
  expect(renewed.character.resources.energy).toBe(3);
  expect(renewed.meta.gmRev).toBeGreaterThan(save.meta.gmRev);
  const ownerEntry = (await olek.campaign(id)).characters.find(
    (entry) => entry.participantId === dalinar,
  );
  expect(ownerEntry?.resourceEdits).toEqual([
    {
      field: "energy",
      value: 3,
      rev: renewed.meta.gmRev,
      gain: { after: 0, amount: 1 },
    },
  ]);

  expect((await gm.act(id, { type: "setRound", round: 2 })).status).toBe(200);
  expect(await (await olek.request(dalinarSlot)).text()).toBe(dalinarAfter);
  expect(await (await ala.request(saliSlot)).text()).toBe(saliBefore);
  expect(
    (await olek.act(id, { type: "endTurn", round: 2, activeId: dalinar }))
      .status,
  ).toBe(200);
  expect((await olek.campaign(id)).state.combat?.activeId).toBe(npc);
  expect(await (await olek.request(dalinarSlot)).text()).toBe(dalinarAfter);
  expect(await (await ala.request(saliSlot)).text()).toBe(saliBefore);
  expect(
    (await gm.act(id, { type: "endTurn", round: 2, activeId: npc })).status,
  ).toBe(200);
  expect((await ala.campaign(id)).state.combat?.activeId).toBe(sali);
  expect(await (await ala.request(saliSlot)).text()).toBe(saliBefore);

  expect((await olek.request(dalinarSlot, "PUT", save)).status).toBe(204);
  expect(await (await olek.request(dalinarSlot)).json()).toMatchObject({
    character: { resources: { energy: 3 } },
    meta: { gmRev: renewed.meta.gmRev, limits: save.meta.limits },
  });
  expect(
    (await ala.act(id, { type: "endTurn", round: 3, activeId: sali })).status,
  ).toBe(200);
  expect(await (await olek.request(dalinarSlot)).json()).toMatchObject({
    character: { resources: { energy: 4 } },
  });
});

test("rage builds at turn start and clears when the GM ends combat", async () => {
  const { gm, ala, olek, id } = await table();
  const slot = "characters/sali";
  expect(
    (
      await ala.save(
        "sali",
        {
          resources: { health: 9, rage: 2 },
        },
        { renewalIds: ["ability:furia:gniew"] },
      )
    ).status,
  ).toBe(204);
  expect(
    (
      await olek.save("dalinar", {
        resources: { health: 9, energy: 2 },
      })
    ).status,
  ).toBe(204);
  const dalinarBefore = await (await olek.request("characters/dalinar")).text();
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  expect(await (await ala.request(slot)).json()).toMatchObject({
    character: { resources: { rage: 3 } },
  });
  expect((await gm.act(id, { type: "endCombat" })).status).toBe(200);
  expect(await (await ala.request(slot)).json()).toMatchObject({
    character: { resources: { rage: 0 } },
  });
  expect(await (await olek.request("characters/dalinar")).text()).toBe(
    dalinarBefore,
  );
});

test("the GM passes time to renew resources with limits, reset rage and refill daily preparation", async () => {
  const { gm, ala, olek, stranger, id, join } = await table();
  const url = `campaigns/${id}/time`;
  const slot = "characters/sali";
  const resources = { health: 9, energy: 2, stamina: 20, preparationPoints: 1 };
  const limits = { health: 12, energy: 4, stamina: 100, preparationPoints: 3 };
  expect(
    (
      await ala.request(slot, "PUT", {
        character: { name: "Sali", schemaVersion: 10, resources },
        meta: { limits },
      })
    ).status,
  ).toBe(204);
  expect(
    (
      await olek.save("dalinar", {
        resources: { ...resources, energy: undefined, rage: 2 },
      })
    ).status,
  ).toBe(204);
  const legacy = {
    character: { name: "Old", resources: { health: { current: 9, max: 10 } } },
  };
  expect((await ala.request("characters/old", "PUT", legacy)).status).toBe(204);
  expect((await ala.request(join, "POST", { slug: "old" })).status).toBe(200);
  expect((await ala.request(url, "POST", { minutes: 60 })).status).toBe(403);
  expect((await stranger.request(url, "POST", { minutes: 60 })).status).toBe(
    404,
  );
  expect(
    (await gm.request(url, "POST", { minutes: 60, newDay: "yes" })).status,
  ).toBe(400);

  expect((await ala.campaign(id)).state.lastTimePassed).toBeUndefined();
  const before = Date.now();
  expect((await gm.request(url, "POST", { minutes: 60 })).status).toBe(200);
  const { lastTimePassed } = (await ala.campaign(id)).state;
  expect(lastTimePassed).toMatchObject({ minutes: 60, newDay: false });
  expect(lastTimePassed?.at).toBeGreaterThanOrEqual(before);
  expect(await (await ala.request(slot)).json()).toMatchObject({
    character: { resources: { ...resources, energy: 4, stamina: 80 } },
  });
  const rageAfter = await (await olek.request("characters/dalinar")).text();
  expect(JSON.parse(rageAfter)).toMatchObject({
    character: { resources: { health: 9, rage: 0, stamina: 20 } },
  });
  expect(
    (await gm.request(url, "POST", { minutes: 480, newDay: true })).status,
  ).toBe(200);
  expect((await gm.campaign(id)).state.lastTimePassed).toMatchObject({
    minutes: 480,
    newDay: true,
  });
  expect(await (await ala.request(slot)).json()).toMatchObject({
    character: {
      resources: { health: 10, energy: 4, stamina: 100, preparationPoints: 3 },
    },
  });
  expect(await (await olek.request("characters/dalinar")).text()).toBe(
    rageAfter,
  );
  expect(await (await ala.request("characters/old")).json()).toEqual(legacy);
});

test("the GM turns on the calendar; players plan in it, never see secrets, and time moves the date", async () => {
  const { gm, ala, olek, id } = await table();
  const act = (who: typeof gm, action: object) =>
    who.request(`campaigns/${id}/actions`, "POST", action);
  const sali = (await ala.campaign(id)).characters.find((c) => c.isMine)
    ?.participantId as string;
  const on = { type: "setFeature", feature: "calendar", on: true };
  const event = {
    id: "event-001",
    day: 12_060,
    icon: "music",
    color: "rose",
    title: "Bal",
  } as const;
  const put = (participantId: string | null, change = {}) => ({
    type: "putEvent",
    participantId,
    event: { ...event, ...change },
  });
  expect((await ala.campaign(id)).state.world).toBeUndefined();
  expect((await act(ala, on)).status).toBe(403);
  expect((await act(gm, on)).status).toBe(200);
  expect(
    (await act(gm, put(null, { id: "event-gm1", secret: true }))).status,
  ).toBe(200);

  expect((await act(ala, put(sali))).status).toBe(200);
  // Nobody speaks for the GM or for somebody else's character.
  expect((await act(olek, put(null))).status).toBe(403);
  expect((await act(olek, put(sali))).status).toBe(403);
  expect((await olek.campaign(id)).state.world?.events).toEqual([
    { ...event, byId: sali },
  ]);
  expect((await gm.campaign(id)).state.world?.events).toHaveLength(2);

  const today = (await gm.campaign(id)).state.world?.day as number;
  await gm.request(`campaigns/${id}/time`, "POST", {
    minutes: 480,
    newDay: true,
  });
  expect((await olek.campaign(id)).state.world?.day).toBe(today + 1);
});

test("the GM edits a stored resource and only the owner receives its revisions", async () => {
  const { db, gm, ala, olek, id, sali } = await table();
  const slot = "characters/sali";
  const member = `campaigns/${id}/characters/${sali}`;
  const savedAt = "2024-01-01T00:00:00.000Z";
  const before = {
    character: {
      name: "Sali",
      schemaVersion: 10,
      resources: { health: 9, energy: 7 },
    },
    meta: { savedAt, saveHash: "old" },
  };
  expect((await ala.request(slot, "PUT", before)).status).toBe(204);
  const oldVersion = (await ala.campaign(id)).version;
  const patched = await gm.request(`${member}/resources`, "PATCH", {
    health: -5,
    stamina: 3,
  });
  expect(patched.status).toBe(200);
  const gmView = (await patched.json()) as CampaignView;
  expect(gmView.version).toBeGreaterThan(oldVersion);
  const shared = (await (await olek.request(member)).json()) as Pick<
    ResourceSaveResponse,
    "character"
  >;
  expect(shared.character.resources).toEqual({
    health: -5,
    energy: 7,
    stamina: 3,
  });

  const stored = (await (
    await ala.request(slot)
  ).json()) as ResourceSaveResponse;
  expect(stored.character.resources).toEqual(shared.character.resources);
  expect(stored.meta.savedAt).not.toBe(savedAt);
  expect(stored.meta.saveHash).toBeUndefined();
  const { gmRev } = stored.meta;
  expect(gmRev).toBeGreaterThan(0);
  const ownerEntry = (await ala.campaign(id)).characters.find(
    (entry) => entry.participantId === sali,
  );
  expect(ownerEntry?.savedAt).toBe(stored.meta.savedAt);
  expect(ownerEntry?.resourceEdits).toEqual([
    { field: "health", value: -5, rev: gmRev },
    { field: "stamina", value: 3, rev: gmRev },
  ]);
  for (const view of [gmView, await olek.campaign(id)]) {
    expect(
      view.characters.find((entry) => entry.participantId === sali)
        ?.resourceEdits,
    ).toBeUndefined();
  }
  expect(db.listCharacterVersions(ala.id, "sali")).toHaveLength(1);
});

test("resource edits require the GM, a campaign member, valid values and a current-format save", async () => {
  const { gm, ala, stranger, id, sali, join } = await table();
  const url = `campaigns/${id}/characters/${sali}/resources`;
  expect((await ala.request(url, "PATCH", { health: 1 })).status).toBe(403);
  expect((await stranger.request(url, "PATCH", { health: 1 })).status).toBe(
    404,
  );
  expect(
    (
      await gm.request(
        `campaigns/${id}/characters/missing/resources`,
        "PATCH",
        { health: 1 },
      )
    ).status,
  ).toBe(404);
  expect((await gm.request(url, "PATCH", { health: 1.5 })).status).toBe(400);
  const legacy = {
    character: { name: "Old", resources: { health: { current: 9, max: 10 } } },
  };
  expect((await ala.request("characters/old", "PUT", legacy)).status).toBe(204);
  expect((await ala.request(join, "POST", { slug: "old" })).status).toBe(200);
  const refused = await gm.request(
    `campaigns/${id}/characters/character:${ala.id}:old/resources`,
    "PATCH",
    { health: 1 },
  );
  expect(refused.status).toBe(409);
  expect(await refused.json()).toEqual({ error: "old save format" });
});

test("the GM awards XP: it adds to what waits in the save, and only the GM may", async () => {
  const { gm, ala, olek, id, sali } = await table();
  const slot = "characters/sali";
  const url = `campaigns/${id}/xp`;
  const save = {
    character: {
      name: "Sali",
      schemaVersion: 10,
      resources: { health: 9 },
      experience: { level: 2, currentXP: 10, sessionRawXP: 0 },
    },
    meta: { savedAt: "2024-01-01T00:00:00.000Z" },
  };
  expect((await ala.request(slot, "PUT", save)).status).toBe(204);
  const award = { xp: 30, participantIds: [sali] };
  expect((await ala.request(url, "POST", award)).status).toBe(403);
  expect(
    (await gm.request(url, "POST", { xp: 0, participantIds: [sali] })).status,
  ).toBe(400);
  expect(
    (await gm.request(url, "POST", { xp: 5, participantIds: ["nobody"] }))
      .status,
  ).toBe(404);
  expect((await gm.request(url, "POST", award)).status).toBe(200);
  expect((await gm.request(url, "POST", { ...award, xp: 12 })).status).toBe(
    200,
  );
  const stored = (await (await ala.request(slot)).json()) as {
    character: { experience: Record<string, number> };
    meta: { gmRev: number };
  };
  expect(stored.character.experience).toEqual({
    level: 2,
    currentXP: 10,
    sessionRawXP: 42,
  });
  const entry = (await ala.campaign(id)).characters.find(
    (character) => character.participantId === sali,
  );
  expect(entry?.resourceEdits).toEqual([
    { field: "pendingXp", value: 42, rev: stored.meta.gmRev },
  ]);
  expect(
    (await olek.campaign(id)).characters.find((c) => c.participantId === sali)
      ?.resourceEdits,
  ).toBeUndefined();
});

test("PU from the GM reaches the save and survives a save made before it", async () => {
  const { gm, ala, id, sali } = await table();
  const slot = "characters/sali";
  const url = `campaigns/${id}/characters/${sali}/resources`;
  const own = { id: "a", pu: 1, reason: "Trening" };
  const save = {
    character: {
      name: "Sali",
      schemaVersion: 14,
      resources: { health: 9 },
      extraPu: [own],
    },
    meta: { savedAt: "2024-01-01T00:00:00.000Z" },
  };
  const stored = async () =>
    ((await (await ala.request(slot)).json()) as typeof save).character.extraPu;
  expect((await ala.request(slot, "PUT", save)).status).toBe(204);
  expect((await ala.request(url, "PATCH", { gmPu: 2 })).status).toBe(403);
  expect((await gm.request(url, "PATCH", { gmPu: 2 })).status).toBe(200);
  const given = [own, { id: "gm", pu: 2, reason: "" }];
  expect(await stored()).toEqual(given);
  expect((await ala.request(slot, "PUT", save)).status).toBe(204);
  expect(await stored()).toEqual(given);
  expect((await gm.request(url, "PATCH", { gmPu: 0 })).status).toBe(200);
  expect(await stored()).toEqual([own]);
});

test("player and admin saves only lose fields changed by newer GM revisions", async () => {
  const { user, gm, ala, id, sali, join } = await table();
  const admin = await user("admin");
  const member = `campaigns/${id}/characters/${sali}`;
  const slot = "characters/sali";
  const save = (health: number, stamina: number, gmRev?: number) => ({
    character: {
      schemaVersion: 10,
      name: "Sali",
      scratchNotes: "player edit",
      resources: { health, energy: 15, stamina },
    },
    meta: { savedAt: "2025-01-01T00:00:00.000Z", gmRev },
  });
  const put = async (data: ReturnType<typeof save>) =>
    expect((await ala.request(slot, "PUT", data)).status).toBe(204);
  const read = async () =>
    (await (await ala.request(slot)).json()) as ResourceSaveResponse;
  await put(save(8, 3));
  expect(
    (await gm.request(`${member}/resources`, "PATCH", { health: 5 })).status,
  ).toBe(200);
  const firstRev: number = (await read()).meta.gmRev;
  await put(save(2, 4));
  expect(await read()).toMatchObject({
    character: {
      scratchNotes: "player edit",
      resources: { health: 5, stamina: 4, energy: 15 },
    },
    meta: { gmRev: firstRev },
  });

  expect(
    (await gm.request(`${member}/resources`, "PATCH", { stamina: 9 })).status,
  ).toBe(200);
  const secondRev: number = (await read()).meta.gmRev;
  expect(secondRev).toBeGreaterThan(firstRev);
  const adminUrl = `admin/users/${ala.id}/characters/sali`;
  expect(
    (await admin.request(adminUrl, "PUT", save(2, 4, firstRev))).status,
  ).toBe(204);
  expect(await read()).toMatchObject({
    character: { resources: { health: 2, stamina: 9 } },
    meta: { gmRev: secondRev },
  });
  await put(save(1, 4, secondRev));
  expect(await read()).toMatchObject({
    character: { resources: { health: 1, stamina: 4 } },
    meta: { gmRev: secondRev },
  });

  expect((await ala.request(member, "DELETE")).status).toBe(204);
  expect((await ala.request(join, "POST", { slug: "sali" })).status).toBe(200);
  expect(
    (await ala.campaign(id)).characters.find(
      (entry) => entry.participantId === sali,
    )?.resourceEdits,
  ).toBeUndefined();
  expect(
    (await gm.request(`${member}/resources`, "PATCH", { health: 4 })).status,
  ).toBe(200);
  expect((await read()).meta.gmRev).toBeGreaterThan(secondRev);
});

test("PUT keeps the original bytes for a save outside campaigns", async () => {
  const { app, user } = make();
  const { headers } = await user("ala", "solo");
  const url = "/api/characters/solo";
  const data =
    '{ "character": { "schemaVersion": 10, "resources": { "health": 10 } }, "meta": { "saveHash": "as sent" } }\n';
  expect(
    (await app.request(url, { method: "PUT", headers, body: data })).status,
  ).toBe(204);
  expect(await (await app.request(url, { headers })).text()).toBe(data);
});

test("an invite shows the table before signing in, and nothing private", async () => {
  const { app, gm, ala, id, join } = await table();
  await ala.save("sali", { raceId: "race:elfy", notes: ["tajne"] });
  const res = await app.request(`/api/${join}`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({
    id,
    name: "Wyprawa",
    gmName: "gm",
    characters: [{ name: "sali", raceId: "race:elfy" }, { name: "dalinar" }],
  });
  // A signed-in viewer learns which seat is theirs (by slug: names repeat), and only theirs.
  const seen = (await (await ala.request(join)).json()) as CampaignInvite;
  expect(seen.characters.map((c) => c.mySlug)).toEqual(["sali", undefined]);
  // Joining still needs an account, and a replaced link shows nothing.
  expect((await app.request(`/api/${join}`, { method: "POST" })).status).toBe(
    401,
  );
  await gm.request(`campaigns/${id}/invite`, "POST");
  expect((await app.request(`/api/${join}`)).status).toBe(404);
});

test("the GM sets the campaign's picture; members and invitees see it, nobody else", async () => {
  const { app, gm, ala, stranger, id } = await table();
  const png = Buffer.from("\x89PNG\r\n\x1a\n0000 cover", "latin1");
  const put = (who: { headers: Record<string, string> }, body: Uint8Array) =>
    app.request(`/api/campaigns/${id}/cover`, {
      method: "PUT",
      headers: who.headers,
      body,
    });
  expect((await put(ala, png)).status).toBe(403);
  expect((await put(gm, Buffer.from("<svg></svg>"))).status).toBe(415);
  const view = (await (await put(gm, png)).json()) as CampaignView;
  expect(view.coverUrl).toMatch(new RegExp(`^/api/campaigns/${id}/cover\\?v=`));

  const asAla = await app.request(view.coverUrl ?? "", {
    headers: ala.headers,
  });
  expect(asAla.headers.get("content-type")).toBe("image/png");
  expect(Buffer.from(await asAla.arrayBuffer())).toEqual(png);
  expect((await stranger.request(`campaigns/${id}/cover`)).status).toBe(404);

  const list = (await (
    await ala.request("campaigns")
  ).json()) as CampaignSummary[];
  expect(list[0]?.coverUrl).toBe(view.coverUrl);
  const invite = (await (
    await app.request(`/api/campaigns/invites/${view.inviteCode}`)
  ).json()) as CampaignInvite;
  expect(invite.coverUrl).toMatch(/^\/api\/campaigns\/invites\/.+\/cover\?v=/);
  expect((await app.request(invite.coverUrl ?? "")).status).toBe(200);

  const removed = (await (
    await gm.request(`campaigns/${id}/cover`, "DELETE")
  ).json()) as CampaignView;
  expect(removed.coverUrl).toBeUndefined();
  expect((await ala.request(`campaigns/${id}/cover`)).status).toBe(404);
});

test("a turn given back in the same round is not counted again", async () => {
  const { gm, ala, sali, dalinar, id } = await table();
  const energy = async () =>
    (
      (await (
        await ala.request("characters/sali")
      ).json()) as ResourceSaveResponse
    ).character.resources.energy;
  await ala.save("sali", { resources: { health: 9, energy: 2 } });
  await gm.act(id, { type: "startCombat" });
  expect(await energy()).toBe(3);
  await gm.act(id, { type: "endTurn", activeId: sali, round: 1 });
  await gm.act(id, { type: "setTurn", participantId: sali });
  expect(await energy()).toBe(3);
  await gm.act(id, { type: "endTurn", activeId: sali, round: 1 });
  await gm.act(id, { type: "endTurn", activeId: dalinar, round: 1 });
  expect(await energy()).toBe(4);
});

test("the owner can pause only natural energy for three turn starts without paying for an action", async () => {
  const { gm, ala, olek, sali, dalinar, id } = await table();
  await ala.save(
    "sali",
    { resources: { health: 9, energy: 2 } },
    { limits: ENERGY_LIMITS },
  );
  const energy = async () =>
    (
      (await (
        await ala.request("characters/sali")
      ).json()) as ResourceSaveResponse
    ).character.resources.energy;
  await gm.act(id, { type: "startCombat" });
  const action = {
    type: "setEnergyHold",
    participantId: sali,
    hold: {
      abilityId: "ability:powietrze:furia_burzy",
      turns: 3,
    },
  } as const;
  expect((await olek.act(id, action)).status).toBe(403);
  expect((await ala.act(id, action)).status).toBe(200);
  expect(await energy()).toBe(3);
  for (let round = 1; round <= 4; round++) {
    await gm.act(id, { type: "endTurn", activeId: sali, round });
    await gm.act(id, { type: "endTurn", activeId: dalinar, round });
    expect(await energy()).toBe(round <= 3 ? 3 : 4);
  }
});

test("the app counts a character's own rules and answers on its save, each turn once", async () => {
  const { gm, ala, olek, sali, dalinar, id } = await table();
  const put = (
    player: typeof ala,
    slug: string,
    resources: Record<string, unknown>,
    renewalIds: string[],
  ) =>
    player.request(`characters/${slug}`, "PUT", {
      character: { name: slug, schemaVersion: 10, resources },
      meta: {
        limits: {
          health: 20,
          energy: 10,
          rage: 10,
          stamina: 9,
          preparationPoints: 2,
        },
        renewalIds,
      },
    });
  const resourcesOf = async (player: typeof ala, slug: string) =>
    (
      (await (
        await player.request(`characters/${slug}`)
      ).json()) as ResourceSaveResponse
    ).character.resources;
  const energy = async (player: typeof ala, slug: string) =>
    (await resourcesOf(player, slug)).energy;
  const zapas = "talent:wojownik:15:zapas_gniewu";
  const apetyt = "ability:pandareni:wielki_apetyt";
  await put(ala, "sali", { health: 9, rage: 0 }, [
    zapas,
    "ability:furia:gniew",
  ]);
  await put(olek, "dalinar", { health: 9, energy: 2 }, [apetyt]);

  await gm.act(id, { type: "startCombat" });
  // Three points of the opening and the first turn's own one.
  expect((await resourcesOf(ala, "sali")).rage).toBe(4);
  await ala.act(id, { type: "endTurn", activeId: sali, round: 1 });
  // Nobody answered yet: only the certain point.
  expect(await energy(olek, "dalinar")).toBe(3);

  const answer = {
    type: "answerRenewal",
    participantId: dalinar,
    ruleId: apetyt,
    yes: true,
  } as const;
  expect((await ala.act(id, answer)).status).toBe(403);
  await olek.act(id, answer);
  expect(await energy(olek, "dalinar")).toBe(4);
  await olek.act(id, answer);
  expect(await energy(olek, "dalinar")).toBe(4);

  // A question of the turn: Mroczne Serce, once per turn.
  const heart = "ability:mistrzostwo_cieni:mroczne_serce";
  await put(ala, "sali", { health: 9, rage: 4 }, []);
  await put(olek, "dalinar", { health: 9, energy: 4 }, [heart]);
  await olek.act(id, { type: "endTurn", activeId: dalinar, round: 1 });
  await ala.act(id, { type: "endTurn", activeId: sali, round: 2 });
  expect(await energy(olek, "dalinar")).toBe(5);
  await olek.act(id, { ...answer, ruleId: heart });
  await olek.act(id, { ...answer, ruleId: heart });
  expect(await energy(olek, "dalinar")).toBe(6);

  await gm.act(id, { type: "endCombat" });
  expect((await resourcesOf(ala, "sali")).rage).toBe(0);
  const after = (await olek.campaign(id)).state.participants.find(
    (p) => p.id === dalinar,
  );
  expect(after?.renewal).toEqual({ answers: { [apetyt]: true } });
});

test("the pools of a character renew on its save, and the GM edits each, the player's own too", async () => {
  const { gm, ala, sali, dalinar, id } = await table();
  await ala.request("characters/sali", "PUT", {
    character: {
      name: "Sali",
      schemaVersion: 10,
      resources: {
        health: 9,
        energy: 2,
        rage: 0,
        triumph: 1,
        custom: [{ id: "a", name: "Ładunki", current: 2, max: 5 }],
      },
      companions: [{ id: "wolf", health: null }],
    },
    meta: {
      limits: {
        health: 20,
        energy: 6,
        rage: 10,
        stamina: 9,
        preparationPoints: 2,
        triumph: 3,
      },
      renewalIds: ["ability:furia:gniew"],
    },
  });
  const pools = async () => {
    const { character } = (await (
      await ala.request("characters/sali")
    ).json()) as ResourceSaveResponse;
    const { energy, rage, triumph, custom } = character.resources as Record<
      string,
      unknown
    >;
    return { energy, rage, triumph, custom };
  };
  const charges = { id: "a", name: "Ładunki", current: 2, max: 5 };
  const rest = { triumph: 1, custom: [charges] };

  await gm.act(id, { type: "startCombat" });
  await gm.act(id, { type: "setTurn", participantId: dalinar });
  await gm.act(id, { type: "setTurn", participantId: sali });
  expect(await pools()).toEqual({ energy: 3, rage: 1, ...rest });

  expect(
    (
      await gm.request(
        `campaigns/${id}/characters/${sali}/resources`,
        "PATCH",
        { energy: 5, triumph: 2, "custom:a": 4, "companion:wolf": 6 },
      )
    ).status,
  ).toBe(200);
  const edited = { triumph: 2, custom: [{ ...charges, current: 4 }] };
  expect(await pools()).toEqual({ energy: 5, rage: 1, ...edited });
  expect(await (await ala.request("characters/sali")).json()).toMatchObject({
    character: { companions: [{ id: "wolf", health: 6 }] },
  });

  await gm.act(id, { type: "endCombat" });
  expect(await pools()).toEqual({ energy: 5, rage: 0, ...edited });
});

const ENERGY_LIMITS = {
  health: 20,
  energy: 10,
  stamina: 9,
  preparationPoints: 2,
};

/** Energia of a character with 2 of it: after the first turn's certain point, then after each answer. */
const ASKED = [
  ["ability:pandareni:wielki_apetyt", "start", 3, { yes: 4, no: 3 }],
  [
    "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
    "start",
    3,
    { yes: 4, no: 3 },
  ],
  ["ability:cien:forma_cienia", "start", 2, { yes: 2, no: 3 }],
  ["ability:mistrzostwo_cieni:mroczne_serce", "start", 3, { yes: 4, no: 3 }],
  ["talent:czarnoksieznik:5:potega_samotnosci", "end", 3, { yes: 3, no: 4 }],
  ["pathOption:lotr:blazen:1:jazda_na_monocyklu", "end", 3, { yes: 4, no: 3 }],
  [
    "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych",
    "start",
    3,
    { yes: 4, no: 3 },
  ],
  [
    "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow",
    "start",
    3,
    { yes: 4, no: 3 },
  ],
  [
    "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
    "end",
    3,
    { yes: 4, no: 3 },
  ],
] as const;

/** The same for rules that give to other pools: the character's resources before, and after a yes. */
const ASKED_OF_OTHERS = [
  [
    "pathOption:wojownik:gladiator:16:mistrz_areny",
    "end",
    { health: 9, rage: 2 },
    { health: 9, rage: 3 },
  ],
  [
    "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow",
    "start",
    { health: 9, rage: 2 },
    { health: 9, rage: 3 },
  ],
  [
    "ability:furia:ulepszony_stan_berserkera",
    "end",
    { health: 9, rage: 6 },
    { health: 11, rage: 6 },
  ],
  [
    "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
    "end",
    { health: 9, energy: 2, stamina: 4 },
    { health: 10, energy: 4, stamina: 5 },
  ],
] as const;

test("every rule that asks is one of the tested ones", () => {
  const tested = [...ASKED, ...ASKED_OF_OTHERS].map(([id]): string => id);
  expect([...new Set(tested)].sort()).toEqual(
    RENEWAL_RULES.filter(({ use }) => use !== "auto")
      .map(({ id }) => id)
      .sort(),
  );
});

test.each(
  ASKED.flatMap(([ruleId, at, certain, after]) => [
    { ruleId, at, certain, yes: true, expected: after.yes },
    { ruleId, at, certain, yes: false, expected: after.no },
  ]),
)(
  "the player's answer is written on the save: $ruleId, $yes",
  async ({ ruleId, at, certain, yes, expected }) => {
    const { gm, ala, sali, id } = await table();
    await ala.save(
      "sali",
      { resources: { health: 9, energy: 2 } },
      { limits: ENERGY_LIMITS, renewalIds: [ruleId] },
    );
    const energy = async () =>
      (
        (await (
          await ala.request("characters/sali")
        ).json()) as ResourceSaveResponse
      ).character.resources.energy;
    const owed = async () =>
      (await ala.campaign(id)).state.participants.find((p) => p.id === sali)
        ?.renewal?.owed;

    await gm.act(id, { type: "startCombat" });
    if (at === "end") {
      expect(await owed()).toBeUndefined();
      await ala.act(id, { type: "endTurn", activeId: sali, round: 1 });
    }
    expect(await owed()).toEqual({ [ruleId]: 1 });
    expect(await energy()).toBe(certain);

    const answer = {
      type: "answerRenewal",
      participantId: sali,
      ruleId,
      yes,
    } as const;
    expect((await ala.act(id, answer)).status).toBe(200);
    expect(await energy()).toBe(expected);
    expect(await owed()).toBeUndefined();
    await ala.act(id, answer);
    expect(await energy()).toBe(expected);
  },
);

test.each(ASKED_OF_OTHERS.map(([...row]) => row))(
  "a yes is written on every pool the rule gives to: %s",
  async (ruleId, at, before, after) => {
    const { gm, ala, sali, id } = await table();
    await ala.save(
      "sali",
      { resources: before },
      { limits: { ...ENERGY_LIMITS, rage: 10 }, renewalIds: [ruleId] },
    );
    await gm.act(id, { type: "startCombat" });
    if (at === "end")
      await ala.act(id, { type: "endTurn", activeId: sali, round: 1 });
    await ala.act(id, {
      type: "answerRenewal",
      participantId: sali,
      ruleId,
      yes: true,
    });
    const { character } = (await (
      await ala.request("characters/sali")
    ).json()) as ResourceSaveResponse;
    expect(character.resources).toMatchObject(after);
  },
);

test("a spend queued across a turn start keeps the gain exactly once, until a GM correction", async () => {
  const { gm, ala, id, sali } = await table();
  const spend = (energy: number, gmRev = 0) =>
    ala.save(
      "sali",
      { resources: { health: 10, energy } },
      { limits: ENERGY_LIMITS, gmRev },
    );
  const read = async () =>
    (await (
      await ala.request("characters/sali")
    ).json()) as ResourceSaveResponse;
  await spend(3);
  await gm.act(id, { type: "startCombat" });
  const turn = await read();
  expect(turn.character.resources.energy).toBe(4);
  for (const n of [1, 1, 0]) {
    expect((await spend(n)).status).toBe(204);
    expect((await read()).character.resources.energy).toBe(n + 1);
  }
  await spend(0, turn.meta.gmRev);
  expect((await read()).character.resources.energy).toBe(0);
  await gm.request(`campaigns/${id}/characters/${sali}/resources`, "PATCH", {
    energy: 3,
  });
  await spend(1, turn.meta.gmRev);
  expect((await read()).character.resources.energy).toBe(3);
});
