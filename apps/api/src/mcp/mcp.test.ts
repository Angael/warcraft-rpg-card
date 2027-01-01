/** Exercise the real HTTP transport, including access changes between calls on the same connection. */
import { expect, test } from "bun:test";
import { PRIVATE_TEXTS } from "../campaignRoutes";
import { make as fixture } from "../testTable";
import { digest, mcpConfig, secret } from "./access";
const key = secret();
function make() {
  return fixture({ key });
}
type Test = ReturnType<typeof make>;
function agent(t: Test, user: number, errors = false) {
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
        params: {
          name,
          arguments:
            name === "list_characters" ? args : { ownerId: user, ...args },
        },
      }),
    });
    const response = (await r.json()) as {
      result?: { isError?: boolean; content: { text: string }[] };
    };
    if (!response.result) throw Error(JSON.stringify(response));
    return response.result.isError
      ? errors
        ? response.result.content[0].text
        : null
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
    targetOwnerId: u.id,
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
});

test("one key reads identical slugs across accounts, while settings, previews and writes stay scoped", async () => {
  const t = make();
  const a = await t.user("one");
  const b = await t.user("two");
  const call = agent(t, a.id);
  const { slug, revision } = await call("create_character", input);
  const data = t.db.getCharacter(a.id, slug)!;
  t.db.putCharacter(b.id, slug, data, "");
  const rows = await call("list_characters");
  expect(rows).toHaveLength(2);
  expect(rows).toContainEqual(
    expect.objectContaining({ ownerId: b.id, slug, editable: false }),
  );
  expect(JSON.stringify(rows)).not.toContain("@x.com");
  expect(
    (await call("get_character", { ownerId: b.id, slug })).result.name,
  ).toBe("Varian");
  const args = { slug, revision, actions: [{ type: "level_up" }] };
  const { previewId } = await call("update_character", args);
  const edit = {
    ...args,
    ownerId: b.id,
    previewId,
    confirmedByUser: true,
    dryRun: false,
  };
  expect(await call("update_character", edit)).toBeNull();
  const settings = await (await b.request("mcp/settings")).json();
  expect(settings).toMatchObject({
    ownerId: b.id,
    characters: [{ slug, mode: "read" }],
  });
  expect(
    (
      await t.app.request("/api/mcp/settings", {
        method: "POST",
        headers: {
          ...b.headers,
          origin: "http://localhost",
          "content-type": "application/json",
        },
        body: JSON.stringify({ type: "policy", slug, mode: "write" }),
      })
    ).status,
  ).toBe(200);
  expect(await call("update_character", edit)).toBeNull();
  expect(t.db.getCharacter(b.id, slug)).toBe(data);
  expect(
    (await confirmed(call, { ...args, ownerId: b.id })).summary.experience
      .level,
  ).toBe(2);
  expect(t.db.getCharacter(a.id, slug)).toBe(data);
  const copy = await call("clone_character", {
    slug,
    name: "Copy",
    targetOwnerId: b.id,
    dryRun: false,
  });
  expect(t.db.getCharacter(b.id, copy.slug)).toBeTruthy();
  expect(t.db.getCharacter(a.id, copy.slug)).toBeNull();
  expect(await call("create_character", { ...input, ownerId: 999 })).toBeNull();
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
  const { abilities, experience } = (
    await call("get_character", { slug, section: "inputs" })
  ).result;
  expect(
    abilities.find((a: { abilityId: string }) => a.abilityId === abilityId)
      .takenAtLevel,
  ).toBe(experience.level);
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

test("the key reads notes and all character texts even on another account", async () => {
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

  const other = await t.user("other");
  const read = async () =>
    JSON.stringify(
      await agent(t, other.id)("get_character", {
        ownerId: u.id,
        slug,
        section: "all",
      }),
    );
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
    "DANGEROUSLY_ADMIN_OVERRIDE_CHARACTER",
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
  expect(mcpConfig({ MCP_API_KEY: key }, warn)).toEqual({ key });
  expect(warnings).toEqual([]);
  for (const value of ["short-secret", `${key} `])
    expect(mcpConfig({ MCP_API_KEY: value }, warn)).toBeUndefined();
  expect(warnings).toHaveLength(2);
  expect(warnings[0]).toContain("MCP_API_KEY");
  expect(warnings[0]).toContain("32");
  expect(warnings.join()).not.toContain(key);
  expect(warnings.join()).not.toContain("short-secret");
});

test("manual edits round-trip player inputs, show diffs and debt, and can be undone", async () => {
  const t = make();
  const u = await t.user("editor");
  const call = agent(t, u.id);
  const { slug, revision } = await call("create_character", {
    ...input,
    skipKit: true,
  });
  const read = async (section = "inputs") =>
    (await call("get_character", { slug, section })).result;
  expect((await read("edit_schema")).properties.gear).toBeTruthy();
  const fields = {
    name: "Test",
    physicalAttributes: { appearance: "Blue" },
    characterImageUrl: "https://example.org/a.png",
    faithOrPatron: "Sun",
    affiliation: "Team",
    profession: "Mage",
    madness: 3,
    phobias: "A",
    manias: "B",
    background: "History",
    scratchNotes: "Memo",
    notes: [
      {
        id: "n",
        createdAt: "2026-01-01",
        title: "Quest",
        content: "Find the key",
      },
    ],
    experience: { level: 11, currentXP: 12, sessionRawXP: 8 },
    characteristics: { STA: { base: 30, development: 15 } },
    skillRanks: { "skill:akrobatyka": 2 },
    combat: { reactions: 2 },
    gear: [
      {
        id: "belt",
        name: "Belt",
        type: "other",
        notes: "+5 STR",
        enabledBonuses: [0],
      },
      { id: "cap", name: "Cap", type: "armor", slot: "Głowa", armorValue: 2 },
      {
        id: "root",
        alchemyId: "ingredient:korzen_ziemny",
        name: "Korzeń Ziemny",
        count: 3,
      },
    ],
    equipment: { currency: { gold: 3, copper: 6 } },
    companions: [
      {
        id: "horse",
        kind: "mount",
        active: true,
        name: "Horse",
        health: null,
        note: "Fast",
        block: {
          type: "Horse",
          size: "Duży",
          abilities: [],
          stats: { capacity: "50" },
          characteristics: {},
        },
      },
    ],
    riddenCompanionId: "horse",
    resources: {
      health: 10,
      stamina: 2,
      rage: 1,
      custom: [{ id: "a", name: "A", current: 1, max: 4 }],
    },
    abilities: [
      {
        abilityId: "ability:ludzie:determinacja",
        bought: false,
        helperNote: "Reminder",
        favorite: true,
      },
      {
        abilityId: "ability:orez:heroiczny_cios",
        bought: true,
        takenAtLevel: 5,
      },
      { name: "Custom", description: "Gift", bought: true, puCost: 1000 },
    ],
    permanentBonuses: [{ name: "Bonus", description: "Gift", effect: "Free" }],
    modifiers: [
      {
        id: "m",
        target: { kind: "characteristic", stat: "STA" },
        amount: 2,
        source: "gm",
        label: "Gift",
        temporary: false,
        freeFromGm: true,
      },
    ],
    alchemy: {
      herbalismPrepSpentTotal: 4,
    },
    quests: {
      "ability:ksiega_inskrypcji:tajemnica_dalaranu": {
        counts: [2],
        done: true,
      },
    },
  };
  const args = {
    slug,
    revision,
    actions: [
      { type: "edit", fields },
      { type: "move_gear", ids: ["cap"], to: "horse" },
      { type: "choose", key: "class:wojownik/characteristic", optionId: "cha" },
    ],
  };
  const preview = await call("update_character", args);
  expect(preview.changes).toContainEqual({
    field: "notes.0",
    before: null,
    after: fields.notes[0],
  });
  expect(preview.changes).toContainEqual(
    expect.objectContaining({ field: "gear.0" }),
  );
  expect(preview.warnings.join()).toContain("PU: -");
  expect((await read()).notes).toEqual([]);
  const edited = await confirmed(call, args);
  const { skillRanks, ...expected } = fields;
  const result = await read();
  // The race's own charge comes with it, whatever the edit says.
  const charge = expect.objectContaining({ id: "determinacja", current: 0 });
  expect(result).toMatchObject({
    ...expected,
    resources: {
      ...expected.resources,
      custom: [...expected.resources.custom, charge],
    },
    grantChoices: { "class:wojownik/characteristic": "cha" },
  });
  expect(result.gear[1]).toMatchObject({ carriedBy: "horse", stowed: true });
  expect(result.skills["skill:akrobatyka"].boughtLevels).toHaveLength(2);
  const clear = {
    gear: [],
    notes: [],
    companions: [],
    abilities: [],
    permanentBonuses: [],
    modifiers: [],
    resources: { custom: [] },
    skillRanks: { "skill:akrobatyka": 0 },
    quests: {},
    experience: { level: 1 },
    characteristics: { STA: { development: 0 } },
  };
  expect(
    await confirmed(call, {
      slug,
      revision: edited.revision,
      actions: [{ type: "edit", fields: clear }],
    }),
  ).toBeTruthy();
  const reset = await read();
  expect(reset).toMatchObject({
    gear: [],
    notes: [],
    companions: [],
    riddenCompanionId: null,
    abilities: [],
    modifiers: [],
    resources: { custom: [charge] },
    experience: { level: 1 },
    characteristics: { STA: { development: 0 } },
  });
  expect(reset.skills["skill:akrobatyka"]).toBeUndefined();
  expect(reset.quests).toBeUndefined();
});

test("rebuilding a sheet removes lost decisions in the preview and leaves the original intact", async () => {
  const t = make();
  const u = await t.user("reroll");
  const call = agent(t, u.id);
  const original = await call("create_character", { ...input, level: 11 });
  const { slug, revision } = await call("clone_character", {
    slug: original.slug,
    name: "Copy",
    targetOwnerId: u.id,
    dryRun: false,
  });
  const { paths, talents } = await call("get_pending_choices", { slug });
  const first = paths[0];
  const picked = await confirmed(call, {
    slug,
    revision,
    actions: [
      {
        type: "select_path",
        pathLevelId: first.id,
        optionIds: first.options.slice(0, first.choose),
      },
      {
        type: "select_talent",
        level: talents[0].level,
        talentId: talents[0].talentIds[0],
      },
    ],
  });
  const args = {
    slug,
    revision: picked.revision,
    actions: [
      { type: "edit", fields: { pathId: "classPath:wojownik:rycerz" } },
    ],
  };
  const preview = await call("update_character", args);
  expect(preview.changes).toContainEqual({
    field: "pathOptionIds.0",
    before: first.options[0],
    after: null,
  });
  const changed = await confirmed(call, args);
  expect(changed.decisions.pathOptionIds).toEqual([]);
  expect((await call("get_character", { slug: original.slug })).revision).toBe(
    original.revision,
  );
  const other = await confirmed(call, {
    slug,
    revision: changed.revision,
    actions: [
      {
        type: "edit",
        fields: {
          raceId: "race:centaury",
          originId: "",
          classId: "class:mag",
          pathId: "classPath:mag:alchemik",
        },
      },
    ],
  });
  expect(other.decisions.talentIds).toEqual([]);
  expect(other.decisions.grantChoices).toEqual({});
});

test("invalid inputs reject the entire batch with the action index", async () => {
  const t = make();
  const u = await t.user("invalid");
  const call = agent(t, u.id, true);
  const { slug, revision } = await call("create_character", input);
  for (const fields of [
    { schemaVersion: 13 },
    { migration: {} },
    { meta: {} },
    { stats: {} },
    { characteristics: { STA: { total: 30 } } },
    { resources: { health: { max: 1 } } },
    { gear: [{ id: "a", name: "A", bad: true }] },
    { gear: [{ id: "a", name: "A", alchemyId: "recipe:bad" }] },
    { alchemy: { ingredientStockById: {} } },
    { raceId: "race:nope" },
    { pathId: "bad" },
    { experience: { level: "11" } },
    { abilities: [{ abilityId: "unknown", bought: true }] },
    { grantChoices: { "class:wojownik/characteristic": "unknown" } },
    { skills: { bad: { boughtLevels: [1] } } },
    { riddenCompanionId: "missing" },
    { alchemy: { knownRecipeIds: ["bad"] } },
  ]) {
    const result = await call("update_character", {
      slug,
      revision,
      actions: [
        { type: "edit", fields: { name: "Changed" } },
        { type: "edit", fields },
      ],
    });
    expect(result).toContain("actions[1]");
  }
  expect((await call("get_character", { slug })).revision).toBe(revision);
});

test("an admin override changes a read-only character only after its own preview, and the owner sees it", async () => {
  const t = make();
  const u = await t.user("owner");
  const call = agent(t, u.id, true);
  const created = await call("create_character", input);
  const { slug } = created;
  const settings = (body: object) =>
    t.app.request("/api/mcp/settings", {
      method: "POST",
      headers: {
        ...u.headers,
        origin: "http://localhost",
        "content-type": "application/json",
      },
      body: JSON.stringify({ slug, ...body }),
    });
  const read = async () => {
    const { characters } = (await (await u.request("mcp/settings")).json()) as {
      characters: {
        revision: string;
        versions: { id: string; date: number }[];
        adminEdits: { at: number }[];
      }[];
    };
    return characters[0];
  };
  const item = (id: string, name: string) => ({ id, name, type: "other" });
  const edit = (revision: string, ...gear: object[]) => ({
    slug,
    revision,
    actions: [{ type: "edit", fields: { gear } }],
  });
  const tool = "DANGEROUSLY_ADMIN_OVERRIDE_CHARACTER";
  const reason = "Usunięcie duplikatu";
  const [a, b, c] = [item("a", "Znak"), item("b", "Znak"), item("c", "Kosa")];

  // The owner allows edits: the regular tool is the one to use.
  expect(await call(tool, { ...edit(created.revision, a), reason })).toContain(
    "update_character",
  );
  const { revision } = await confirmed(call, edit(created.revision, a, b, c));
  await settings({ type: "policy", mode: "read" });

  const args = edit(revision, a, { ...c, damage: "1d10" });
  const commit = { confirmedByUser: true, dryRun: false };
  const regular = await call("update_character", args);
  expect(regular.previewId).toBeUndefined();
  expect(await call(tool, args)).toBeString();
  expect(await call(tool, { ...args, ...commit, reason })).toContain("podgląd");
  expect(await call(tool, { ...edit(revision, a, b, c), reason })).toBe(
    "Brak zmian",
  );

  const preview = await call(tool, { ...args, reason });
  expect(preview).toMatchObject({
    adminOverride: true,
    ownerId: u.id,
    ownerName: "owner",
    character: "Varian",
    reason,
  });
  expect(preview.warning).toContain("STOP");
  // Removing an item does not report the ones after it as changed.
  expect(
    preview.changes.map((d: { field: string; item: string }) => [
      d.field,
      d.item,
    ]),
  ).toEqual([
    ["gear.1", "Znak"],
    ["gear.2.damage", "Kosa"],
  ]);
  const { previewId } = preview;
  for (const wrong of [
    { reason: "Zupełnie inny powód" },
    { confirmedByUser: false },
  ]) {
    const { previewId } = await call(tool, { ...args, reason });
    expect(
      await call(tool, { ...args, reason, previewId, ...commit, ...wrong }),
    ).toContain("podgląd");
  }
  expect(
    await call("update_character", { ...args, previewId, ...commit }),
  ).toBe("Niedostępne");
  expect((await read()).adminEdits).toEqual([]);

  const saved = await call(tool, { ...args, reason, previewId, ...commit });
  expect(saved.revision).not.toBe(revision);
  const after = await read();
  expect(after).toMatchObject({
    mode: "read",
    revision: saved.revision,
    adminEdits: [{ reason, changes: preview.changes }],
  });
  // The state from before the change is one click away.
  expect(after.versions[0].date).toBe(after.adminEdits[0].at);
  await settings({
    type: "restore",
    revision: after.revision,
    version: after.versions[0].id,
  });
  expect(
    (await call("get_character", { slug, section: "gear" })).result,
  ).toHaveLength(3);
  expect((await read()).adminEdits).toHaveLength(1);
  // The log belongs to the character, not to a new one at the same address.
  const data = t.db.getCharacter(u.id, slug)!;
  t.db.deleteCharacter(u.id, slug);
  t.db.putCharacter(u.id, slug, data, "");
  expect(t.db.mcp.adminEdits(u.id, slug)).toEqual([]);
});

test("reordering a list is shown in the preview", async () => {
  const t = make();
  const u = await t.user("order");
  const call = agent(t, u.id);
  const { slug, revision } = await call("create_character", input);
  const gear = (...ids: string[]) => [
    {
      type: "edit",
      fields: { gear: ids.map((id) => ({ id, name: id, type: "other" })) },
    },
  ];
  const first = await confirmed(call, {
    slug,
    revision,
    actions: gear("a", "b"),
  });
  const { changes } = await call("update_character", {
    slug,
    revision: first.revision,
    actions: gear("b", "a"),
  });
  expect(changes).toEqual([
    { field: "gear.order", before: ["a", "b"], after: ["b", "a"] },
  ]);
});
