/** Exercise the real HTTP transport, including access changes between calls on the same connection. */
import { expect, test } from "bun:test";
import { newNoteId } from "@wrpg/campaign";
import { PRIVATE_TEXTS } from "../campaignRoutes";
import { make, table } from "../testTable";
import {
  MAX_PENDING_CLIENTS,
  type Permission,
  digest,
  permissions,
  secret,
} from "./access";

type Test = ReturnType<typeof make>;
function agent(
  t: Test,
  user: number,
  token = t.db.mcp.connect({ user, name: "test", scopes: permissions.options }),
) {
  return async (name: string, args: object = {}) => {
    const r = await t.app.request("/mcp", {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        accept: "application/json, text/event-stream",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name, arguments: args },
      }),
    });
    const response = (await r.json()) as {
      result?: { isError?: boolean; content: { text: string }[] };
    };
    if (!response.result) throw Error(JSON.stringify(response));
    return response.result.isError
      ? null
      : JSON.parse(response.result.content[0].text);
  };
}
test("MCP never discloses GM notes by search, known ID, hidden parent, or after sharing is revoked", async () => {
  const t = await table();
  const call = agent(t, t.ala.id);
  const edit = async (body: object) =>
    expect(
      (await t.gm.request(`campaigns/${t.id}/notes`, "POST", body)).status,
    ).toBe(200);
  const hidden = newNoteId();
  const visible = newNoteId();
  for (const [id, title, parentId] of [
    [hidden, "SECRET", null],
    [visible, "Tawerna", hidden],
  ])
    await edit({
      type: "add",
      id,
      title,
      text: `${title} text`,
      parentId,
      beforeId: null,
    });
  await edit({ type: "share", id: visible, shared: true });
  const slug = "sali";
  expect(
    await call("search_campaign_notes", { slug, query: "SECRET" }),
  ).toEqual([]);
  expect(await call("get_campaign_note", { slug, id: hidden })).toBeNull();
  expect(await call("search_campaign_notes", { slug })).toEqual([
    { id: visible, title: "Tawerna", kind: "note" },
  ]);
  expect(await call("get_campaign_note", { slug, id: visible })).toEqual({
    id: visible,
    title: "Tawerna",
    kind: "note",
    text: "Tawerna text",
  });
  expect(
    await agent(t, t.stranger.id)("get_campaign_note", { slug, id: visible }),
  ).toBeNull();
  await edit({ type: "share", id: visible, shared: false });
  expect(await call("get_campaign_note", { slug, id: visible })).toBeNull();
  expect(await call("search_campaign_notes", { slug })).toEqual([]);
});
const input = {
  name: "Varian",
  raceId: "race:ludzie",
  originId: "origin:ludzie:krolestwo_stormwind",
  classId: "class:wojownik",
  pathId: "classPath:wojownik:gladiator",
  grantChoices: { "class:wojownik/characteristic": "sta" },
  dryRun: false,
};
test("wizard, clone, permissions, atomic edits, stale writes and history", async () => {
  const t = make();
  const u = await t.user("one");
  const call = agent(t, u.id);
  expect(
    (await call("create_character", { ...input, grantChoices: {} })).complete,
  ).toBe(false);
  expect(t.db.listCharacters(u.id)).toHaveLength(0);
  const { slug, revision } = await call("create_character", input);
  expect((await call("get_character", { slug })).result.name).toBe("Varian");
  const args = { slug, revision, actions: [{ type: "level_up" }] };
  expect((await call("update_character", args)).summary.experience.level).toBe(
    2,
  );
  expect(
    await call("update_character", {
      ...args,
      actions: [
        ...args.actions,
        { type: "learn_ability", abilityId: "invalid" },
      ],
      dryRun: false,
    }),
  ).toBeNull();
  expect(t.db.listCharacterVersions(u.id, slug)).toHaveLength(0);
  const edit = () => call("update_character", { ...args, dryRun: false });
  expect((await edit()).summary.experience.level).toBe(2);
  expect(await edit()).toBeNull();
  expect(t.db.listCharacterVersions(u.id, slug)).toHaveLength(1);
  const copy = await call("clone_character", {
    slug,
    name: "Copy",
    dryRun: false,
  });
  expect(copy.slug).not.toBe(slug);
  t.db.mcp.set(u.id, copy.slug, "read");
  expect(
    await call("update_character", {
      ...args,
      slug: copy.slug,
      revision: copy.revision,
      dryRun: false,
    }),
  ).toBeNull();
  t.db.mcp.set(u.id, slug, "private");
  expect(await call("get_character", { slug })).toBeNull();
  expect(await call("list_characters")).toHaveLength(1);
  expect(
    await agent(t, (await t.user("two")).id)("get_character", {
      slug: copy.slug,
    }),
  ).toBeNull();
});
test("OAuth binds consent, redirect and single-use code to PKCE. Cookies alone never authorize tools", async () => {
  const t = make();
  const u = await t.user("oauth");
  const post = (path: string, data: object) =>
    t.app.request(`/api/mcp/${path}`, {
      method: "POST",
      headers: {
        ...u.headers,
        origin: "http://localhost",
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
  expect((await t.app.request("/mcp", { headers: u.headers })).status).toBe(
    401,
  );
  const redirect_uri = "https://example.org/cb";
  const { client_id } = (await (
    await post("register", { redirect_uris: [redirect_uri] })
  ).json()) as { client_id: string };
  const verifier = secret();
  const request = {
    client_id,
    redirect_uri,
    code_challenge: digest(verifier),
    code_challenge_method: "S256",
    response_type: "code",
  };
  const authorize = (q: object) =>
    post("settings", { type: "authorize", request: q, scopes: ["read"] });
  expect(
    (await authorize({ ...request, redirect_uri: "https://evil.example/" }))
      .status,
  ).toBe(400);
  const consent = await authorize(request);
  expect(consent.status).toBe(200);
  const code = new URL(
    ((await consent.json()) as { redirect: string }).redirect,
  ).searchParams.get("code")!;
  const redeem = () =>
    t.app.request("/api/mcp/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id,
        redirect_uri,
        code,
        code_verifier: verifier,
        grant_type: "authorization_code",
      }),
    });
  const { access_token } = (await (await redeem()).json()) as {
    access_token: string;
  };
  expect(access_token).toBeTruthy();
  expect((await redeem()).status).toBe(400);
  const call = agent(t, u.id, access_token);
  expect((await call("get_game_overview")).version).toBe("10.1.0");
  expect(await call("create_character", input)).toBeNull();
  await post("settings", {
    type: "revoke",
    id: t.db.mcp.connections(u.id)[0].id,
  });
  expect(t.db.mcp.authenticate(access_token)).toBeNull();
});

test("the sheet engine prices purchases and the browser restores the previous version, including private text", async () => {
  const t = make();
  const u = await t.user("builder");
  const call = agent(t, u.id);
  const { slug, revision } = await call("create_character", {
    ...input,
    level: 15,
  });
  const { paths, talents } = await call("get_pending_choices", { slug });
  const { offers } = await call("get_available_upgrades", { slug });
  const abilityId = offers.find(
    (o: { state: { affordable: boolean }; unmet: unknown[] }) =>
      o.state.affordable && !o.unmet.length,
  ).id;
  const update = await call("update_character", {
    slug,
    revision,
    dryRun: false,
    actions: [
      {
        type: "select_path",
        pathLevelId: paths[0].id,
        optionIds: [paths[0].options[0]],
      },
      {
        type: "select_talent",
        level: talents[0].level,
        talentId: talents[0].talentIds[0],
      },
      { type: "learn_ability", abilityId },
      { type: "write", field: "background", text: "PRIVATE" },
    ],
  });
  expect(update.abilities).toContain(abilityId);
  expect(update.decisions.talentIds).toContain(talents[0].talentIds[0]);
  expect(
    (await call("explain_stat", { slug, stat: "speed" })).text,
  ).toBeTruthy();
  const limited = agent(
    t,
    u.id,
    t.db.mcp.connect({ user: u.id, name: "reader", scopes: ["read"] }),
  );
  expect(
    JSON.stringify(await limited("get_character", { slug, section: "all" })),
  ).not.toContain("PRIVATE");
  expect(
    (await call("get_character", { slug, section: "background" })).result,
  ).toBe("PRIVATE");
  const restore = (revision: string) =>
    t.app.request("/api/mcp/settings", {
      method: "POST",
      headers: {
        ...u.headers,
        origin: "http://localhost",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        type: "restore",
        revision,
        slug,
        version: digest(t.db.listCharacterVersions(u.id, slug)[0].data),
      }),
    });
  expect((await restore(revision)).status).toBe(409);
  expect((await restore(update.revision)).status).toBe(200);
  expect(
    (await call("get_character", { slug, section: "background" })).result,
  ).toBe("");
  expect(t.db.listCharacterVersions(u.id, slug)).toHaveLength(2);
  t.db.deleteCharacter(u.id, slug);
  expect(t.db.mcp.policy(u.id, slug)).toBe("read");
});

test("party summaries exclude enemies, private text and hidden allies, even with every scope", async () => {
  const t = await table();
  const call = agent(t, t.ala.id);
  await t.olek.save("dalinar", {
    background: "SECRET",
    notes: [{ text: "SECRET" }],
    gear: [{ name: "Topór", notes: "SECRET" }],
  });
  for (const [kind, name] of [
    ["enemy", "SECRET enemy"],
    ["ally", "Ork"],
    ["ally", "SECRET hidden"],
  ] as const) {
    const id = `npc:test-${name.split(" ").at(-1)}`;
    expect(
      (
        await t.gm.act(t.id, {
          type: "addNpc",
          id,
          kind,
          name,
          initiative: null,
          health: { current: 10, max: 10 },
        })
      ).status,
    ).toBe(200);
    if (!name.endsWith("hidden"))
      expect(
        (
          await t.gm.act(t.id, {
            type: "place",
            participantId: id,
            to: "table",
            beforeId: null,
          })
        ).status,
      ).toBe(200);
  }
  const result = await call("get_campaign", { slug: "sali" });
  expect(result.allies).toEqual([
    { name: "Ork", health: { current: 10, max: 10 } },
  ]);
  expect(JSON.stringify(result)).toContain("Topór");
  expect(JSON.stringify(result)).not.toContain("SECRET");
  const limited = agent(
    t,
    t.ala.id,
    t.db.mcp.connect({ user: t.ala.id, name: "reader", scopes: ["read"] }),
  );
  for (const tool of ["get_campaign", "search_campaign_notes"])
    expect(await limited(tool, { slug: "sali" })).toBeNull();
});

test("personal tokens are issued only from the same origin, and cannot administer access", async () => {
  const t = make();
  const u = await t.user("owner", "protected");
  const path = "/api/mcp/settings";
  const post = (headers: Record<string, string>, body: object) =>
    t.app.request(path, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "http://localhost",
        ...headers,
      },
      body: JSON.stringify(body),
    });
  const body = { type: "token", name: "test", scopes: permissions.options };
  expect(
    (await post({ ...u.headers, origin: "https://other.example" }, body))
      .status,
  ).toBe(403);
  const { token } = (await (await post(u.headers, body)).json()) as {
    token: string;
  };
  expect(token).toBeTruthy();
  expect(
    (
      await post(
        { authorization: `Bearer ${token}` },
        { type: "policy", slug: "protected", mode: "write" },
      )
    ).status,
  ).toBe(403);
  expect(t.db.mcp.policy(u.id, "protected")).toBe("read");
  expect(await (await u.request("mcp/settings")).text()).not.toContain(token);
  const call = agent(t, u.id, token);
  const [race] = await call("search_entries", { kind: "race", limit: 1 });
  expect((await call("get_entries", { ids: [race.id] }))[0].id).toBe(race.id);
  expect(
    (await call("search_handbook", { page: race.page }))[0].text.length,
  ).toBeGreaterThan(10);
});

test("development is bought in the sheet's paid steps only", async () => {
  const t = make();
  const u = await t.user("dev");
  const call = agent(t, u.id);
  const { slug, revision } = await call("create_character", {
    ...input,
    level: 10,
  });
  const develop = (...targets: number[]) =>
    call("update_character", {
      slug,
      revision,
      actions: targets.map((target) => ({
        type: "develop",
        stat: "STR",
        target,
      })),
    });
  const before = (await call("get_character", { slug })).result;
  const after = (await develop(5, 20)).summary;
  expect(after.stats.STR.total - before.stats.STR.total).toBe(20);
  expect(after.pu.general.spent).toBe(10);
  for (const wrong of [[1], [4], [25], [100], [10, 5], [5, 5]])
    await expect(develop(...wrong).then((r) => r ?? "refused")).resolves.toBe(
      "refused",
    );
});

test("a created character starts rested at its level", async () => {
  const t = make();
  const u = await t.user("fresh");
  const { slug } = await agent(t, u.id)("create_character", {
    ...input,
    level: 10,
  });
  const { character, meta } = JSON.parse(t.db.getCharacter(u.id, slug)!);
  const { health, stamina, triumph } = meta.limits;
  expect(character.resources).toMatchObject({
    health,
    stamina,
    triumph,
    rage: 0,
  });
});

test("an agent's edit saved over by a stale tab stays in the history, and edits keep the regular history", async () => {
  const t = make();
  const u = await t.user("tab");
  const call = agent(t, u.id);
  const created = await call("create_character", input);
  const { slug } = created;
  const stale = t.db.getCharacter(u.id, slug)!;
  const now = Date.now();
  const day = 86400000;
  for (let i = 9; i > 0; i--)
    t.db.putCharacter(u.id, slug, stale, "", now - i * day);
  const versions = () => t.db.listCharacterVersions(u.id, slug);
  const daily = () => versions().filter((v) => v.replaced_at < now - day / 2);
  expect(daily()).toHaveLength(9);
  let { revision } = await call("get_character", { slug });
  for (let i = 0; i < 15; i++)
    ({ revision } = await call("update_character", {
      slug,
      revision,
      dryRun: false,
      actions: [{ type: "write", field: "background", text: `EDIT ${i}` }],
    }));
  expect(daily()).toHaveLength(9);
  expect(versions()).toHaveLength(20);
  const tab = { method: "PUT", headers: u.headers, body: stale };
  // The tab autosaves on: only its first save replaces the agent's edit.
  for (let i = 0; i < 3; i++)
    expect((await t.app.request(`/api/characters/${slug}`, tab)).status).toBe(
      204,
    );
  expect(versions()[0].data).toContain("EDIT 14");
  expect(versions().filter((v) => v.data.includes("EDIT 14"))).toHaveLength(1);
});

test("a flood of registrations never refuses a new client or drops a consented one", () => {
  const { db } = make();
  const { mcp } = db;
  const { id } = db.upsertUser({ email: "a@x.com" });
  const client = { name: "x", redirects: ["https://example.org/cb"] };
  const consented = mcp.register(client);
  mcp.code({
    user: id,
    scopes: [],
    name: "x",
    client: consented,
    redirect: client.redirects[0],
    challenge: "",
  });
  const oldest = mcp.register(client);
  for (let i = 0; i < MAX_PENDING_CLIENTS; i++) mcp.register(client);
  expect(mcp.client(oldest)).toBeNull();
  expect(mcp.client(mcp.register(client))).toEqual(client);
  expect(mcp.client(consented)).toEqual(client);
});

test("without the texts permission no private text of the campaign list, nor any note, is returned", async () => {
  const t = make();
  const u = await t.user("texts");
  const { slug } = await agent(t, u.id)("create_character", input);
  const save = JSON.parse(t.db.getCharacter(u.id, slug)!);
  for (const key of Object.keys(PRIVATE_TEXTS))
    if (typeof save.character[key] === "string")
      save.character[key] = `SECRET ${key}`;
  save.character.notes = [
    { id: "n", title: "SECRET", content: "", createdAt: "2026-01-01" },
  ];
  t.db.putCharacter(u.id, slug, JSON.stringify(save), "");
  const read = (scopes: Permission[]) =>
    agent(
      t,
      u.id,
      t.db.mcp.connect({ user: u.id, name: "r", scopes }),
    )("get_character", { slug, section: "all" }).then((r) => JSON.stringify(r));
  expect(await read(["read"])).not.toContain("SECRET");
  const all = await read(["read", "texts"]);
  for (const key of Object.keys(PRIVATE_TEXTS))
    expect(all).toContain(key === "notes" ? "SECRET" : `SECRET ${key}`);
});
