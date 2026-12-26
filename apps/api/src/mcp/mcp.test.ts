/** Exercise the real HTTP transport, including access changes between calls on the same connection. */
import { expect, test } from "bun:test";
import { PRIVATE_TEXTS } from "../campaignRoutes";
import { make as fixture } from "../testTable";
import { digest, mcpConfig, secret } from "./access";
const key = secret();
function make() {
  const config = { key, user: 1, texts: true };
  return { ...fixture(config), config };
}
type Test = ReturnType<typeof make>;
function agent(t: Test, user: number) {
  expect(user).toBe(t.config.user);
  const token = key;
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

  const preview = await call("update_character", args);
  const edit = () =>
    call("update_character", {
      ...args,
      previewId: preview.previewId,
      confirmedByUser: true,
      dryRun: false,
    });
  expect(
    await call("update_character", {
      ...args,
      dryRun: false,
      confirmedByUser: true,
    }),
  ).toBeNull();
  expect(
    await call("update_character", {
      ...args,
      previewId: preview.previewId,
      dryRun: false,
    }),
  ).toBeNull();
  const other = await call("update_character", args);
  expect(
    await call("update_character", {
      ...args,
      actions: [...args.actions, ...args.actions],
      previewId: other.previewId,
      dryRun: false,
      confirmedByUser: true,
    }),
  ).toBeNull();
  expect((await edit()).summary.experience.level).toBe(2);
  expect(await edit()).toBeNull();
  expect(t.db.listCharacterVersions(u.id, slug)).toHaveLength(1);
  const copy = await call("clone_character", {
    slug,
    name: "Copy",
    dryRun: false,
  });
  expect(copy.slug).not.toBe(slug);
  const copyArgs = { ...args, slug: copy.slug, revision: copy.revision };
  const beforeLock = await call("update_character", copyArgs);
  expect(beforeLock.previewId).toBeTruthy();
  const lock = await t.app.request("/api/mcp/settings", {
    method: "POST",
    headers: {
      ...u.headers,
      origin: "http://localhost",
      "content-type": "application/json",
    },
    body: JSON.stringify({ type: "policy", slug: copy.slug, mode: "read" }),
  });
  expect(lock.status).toBe(200);
  expect(
    await call("update_character", {
      ...args,
      slug: copy.slug,
      revision: copy.revision,
      confirmedByUser: true,
      previewId: beforeLock.previewId,
      dryRun: false,
    }),
  ).toBeNull();
  t.db.mcp.set(u.id, slug, "private");
  expect(await call("get_character", { slug })).toBeNull();
  expect(await call("list_characters")).toHaveLength(1);

  const stranger = await t.user("two", "outside");
  expect(await call("get_character", { slug: "outside" })).toBeNull();
  expect((await stranger.request("mcp/settings")).status).toBe(404);
});
async function confirmed(call: ReturnType<typeof agent>, args: object) {
  const { previewId } = await call("update_character", {
    ...args,
    dryRun: true,
  });
  return call("update_character", {
    ...args,
    previewId,
    confirmedByUser: true,
    dryRun: false,
  });
}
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
  const update = await confirmed(call, {
    slug,
    revision,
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
    ({ revision } = await confirmed(call, {
      slug,
      revision,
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

  const read = async () =>
    JSON.stringify(
      await agent(t, u.id)("get_character", { slug, section: "all" }),
    );
  t.config.texts = false;
  expect(await read()).not.toContain("SECRET");
  t.config.texts = true;
  const all = await read();
  for (const key of Object.keys(PRIVATE_TEXTS))
    expect(all).toContain(key === "notes" ? "SECRET" : `SECRET ${key}`);
});

test("Only the configured key may call character tools. No campaign or wiki tools are exposed", async () => {
  const t = make();
  const u = await t.user("one", "original");
  const list = (token: string) =>
    t.app.request("/mcp", {
      method: "POST",
      headers: {
        ...u.headers,
        authorization: `Bearer ${token}`,
        accept: "application/json, text/event-stream",
        "content-type": "application/json",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
    });
  expect((await list(secret())).status).toBe(401);
  expect((await fixture().app.request("/mcp")).status).toBe(404);
  const { result } = (await (await list(key)).json()) as {
    result: { tools: { name: string }[] };
  };
  expect(result.tools.map((t) => t.name).sort()).toEqual([
    "clone_character",
    "create_character",
    "explain_stat",
    "get_available_upgrades",
    "get_character",
    "get_pending_choices",
    "get_progression",
    "list_characters",
    "update_character",
  ]);
  expect((await agent(t, u.id)("list_characters"))[0].editable).toBe(false);
  expect(
    (
      await t.app.request("/api/mcp/settings", {
        headers: { authorization: `Bearer ${key}` },
      })
    ).status,
  ).toBe(404);
});

test("explain_stat gives the sheet's formula and terms for every owned pool", async () => {
  const t = make();
  const u = await t.user("warrior");
  const call = agent(t, u.id);
  const { slug } = await call("create_character", { ...input, level: 10 });
  const all = await call("explain_stat", { slug });
  for (const stat of [
    "health",
    "stamina",
    "preparationPoints",
    "destinyPoints",
    "rage",
    "triumph",
  ]) {
    const explanation = await call("explain_stat", { slug, stat });
    expect(explanation.text).toMatch(/^Maksimum: .+/);
    expect(explanation.result).toBe(String(all.resources[stat].max));
    expect(explanation.terms[0].value).toBe(
      explanation.max - explanation.bonus.total,
    );
    expect(all.formulas[stat]).toEqual(explanation);
  }
  expect(await call("explain_stat", { slug, stat: "energy" })).toBeNull();
});

test("missing MCP configuration stays quiet and invalid values warn without exposing secrets", () => {
  const warnings: string[] = [];
  const warn = (message: string) => warnings.push(message);
  expect(mcpConfig({}, warn)).toBeUndefined();
  expect(mcpConfig({ MCP_USER_ID: "1", MCP_API_KEY: key }, warn)).toEqual({
    user: 1,
    key,
    texts: false,
  });
  expect(warnings).toEqual([]);
  for (const env of [
    { MCP_API_KEY: key },
    { MCP_USER_ID: "1" },
    { MCP_API_KEY: "short-secret", MCP_USER_ID: "1" },
    { MCP_API_KEY: key, MCP_USER_ID: "wrong" },
  ])
    expect(mcpConfig(env, warn)).toBeUndefined();
  expect(warnings).toHaveLength(4);
  expect(warnings[0]).toContain("MCP_USER_ID");
  expect(warnings[1]).toContain("MCP_API_KEY");
  expect(warnings[2]).toContain("32");
  expect(warnings[3]).toContain("positive integer");
  expect(warnings.join()).not.toContain(key);
  expect(warnings.join()).not.toContain("short-secret");
});
