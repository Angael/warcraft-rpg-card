import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type CampaignAction,
  type CampaignState,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  MAX_NPCS,
  applyAction,
  freeNpcName,
  healthCondition,
  isAllowed,
  newNpcId,
  parseAction,
  sessionStart,
  startedTurn,
  stateForPlayers,
  syncCharacters,
  turnStartedBy,
  turnsUntil,
  viewForPlayer,
} from "./index.ts";

let ids = 0;
const run = (state: CampaignState, ...actions: CampaignAction[]) =>
  actions.reduce((s, a) => applyAction(s, a, () => `id${++ids}`), state);
const endTurn = (state: CampaignState) =>
  state.combat ? run(state, { type: "endTurn", ...state.combat }) : state;
const party = syncCharacters(EMPTY_CAMPAIGN_STATE, ["a", "b", "c"]);
const started = run(party, { type: "startCombat" });
const of = (state: CampaignState, id: string) => {
  const found = state.participants.find((p) => p.id === id);
  assert.ok(found);
  return found;
};
const stun = (participantId: string, turns: number | null): CampaignAction => ({
  type: "addStatus",
  participantId,
  name: "Ogłuszenie",
  note: "",
  turns,
  tone: "danger",
});

test("turns go around the order, skip those out of the fight and count rounds", () => {
  const state = run(started, {
    type: "setInCombat",
    participantId: "b",
    inCombat: false,
  });
  assert.deepEqual(state.combat, { round: 1, activeId: "a" });
  assert.equal(turnsUntil(state, "c"), 1);
  assert.equal(turnsUntil(state, "b"), null);
  const second = endTurn(state);
  assert.deepEqual(second.combat, { round: 1, activeId: "c" });
  assert.deepEqual(endTurn(second).combat, { round: 2, activeId: "a" });
});

test("the same turn ends once when two people click", () => {
  const click: CampaignAction = { type: "endTurn", round: 1, activeId: "a" };
  assert.equal(run(started, click, click).combat?.activeId, "b");
});

test("a status lasts to the end of its holder's last turn, then is reported as ended", () => {
  let state = run(started, stun("b", 1));
  state = endTurn(state);
  assert.equal(state.combat?.activeId, "b");
  assert.equal(of(state, "b").statuses.length, 1, "holds during b's turn");
  state = endTurn(state);
  assert.deepEqual(of(state, "b").statuses, []);
  assert.deepEqual(of(state, "b").ended, ["Ogłuszenie"]);
  state = endTurn(endTurn(endTurn(state)));
  assert.deepEqual(of(state, "b").ended, [], "cleared after b's next turn");
});

test("a status without a limit stays, and the same name replaces instead of adding up", () => {
  let state = run(started, stun("a", 3), stun("a", null));
  assert.equal(of(state, "a").statuses.length, 1);
  for (let i = 0; i < 9; i++) state = endTurn(state);
  assert.equal(of(state, "a").statuses[0]?.turns, null);
});

test("the turn passes on when the one on turn leaves, also around the end of the order", () => {
  assert.deepEqual(syncCharacters(started, ["b", "c"]).combat, {
    round: 1,
    activeId: "b",
  });
  const last = run(started, { type: "setTurn", participantId: "c" });
  assert.deepEqual(syncCharacters(last, ["a", "b"]).combat, {
    round: 2,
    activeId: "a",
  });
  assert.equal(syncCharacters(started, []).combat, null);
});

const addNpc = (
  name: string,
  kind: "npc" | "enemy" = "enemy",
): CampaignAction => ({
  type: "addNpc",
  id: newNpcId(),
  kind,
  name,
  initiative: 15,
  health: { current: 20, max: 20 },
});
const place = (
  participantId: string,
  to: "table" | "bench",
  beforeId: string | null = null,
): CampaignAction => ({ type: "place", participantId, to, beforeId });
const updateNpc = (
  participantId: string,
  fields: Omit<
    Extract<CampaignAction, { type: "updateNpc" }>,
    "type" | "participantId"
  >,
): CampaignAction => ({ type: "updateNpc", participantId, ...fields });
const order = (state: CampaignState) => state.participants.map((p) => p.id);

test("combat starts in initiative order, with tied characters first and unrolled participants last", () => {
  const prepared = run(party, addNpc("Ork"), addNpc("Zwiadowca", "npc"));
  const [enemy, npc] = prepared.bench;
  assert.ok(enemy && npc);
  const state = run(
    prepared,
    place(enemy.id, "table", "a"),
    place(npc.id, "table", "a"),
    { type: "setInitiative", participantId: "b", initiative: 15 },
    { type: "setInitiative", participantId: "c", initiative: 20 },
    { type: "setInCombat", participantId: "c", inCombat: false },
    { type: "startCombat" },
  );
  assert.deepEqual(order(state), ["c", "b", enemy.id, npc.id, "a"]);
  assert.deepEqual(state.combat, { round: 1, activeId: "b" });
});

test("initiative is rolled right before a fight, and forgotten when there is none", () => {
  const rolls = run(
    party,
    { type: "callInitiative" },
    { type: "setInitiative", participantId: "b", initiative: 15 },
  );
  assert.equal(rolls.rolling, true);
  assert.equal(rolls.combat, null);
  assert.equal(stateForPlayers(rolls).rolling, true);
  assert.equal(run(rolls, { type: "callInitiative" }), rolls);

  const fight = run(rolls, { type: "startCombat" });
  assert.equal(fight.rolling, undefined);
  assert.deepEqual(fight.combat, { round: 1, activeId: "b" });
  assert.equal(run(fight, { type: "callInitiative" }), fight);

  const none = run(rolls, { type: "cancelInitiative" });
  assert.equal(none.rolling, undefined);
  assert.equal(of(none, "b").initiative, null);
  assert.equal(run(party, { type: "cancelInitiative" }), party);
  assert.equal(
    run(EMPTY_CAMPAIGN_STATE, { type: "callInitiative" }),
    EMPTY_CAMPAIGN_STATE,
  );
});

test("place reorders the table and keeps the current turn and initiative", () => {
  const state = run(started, {
    type: "setInitiative",
    participantId: "c",
    initiative: 15,
  });
  const first = run(state, place("c", "table", "a"));
  assert.deepEqual(order(first), ["c", "a", "b"]);
  assert.equal(first.combat, state.combat);
  assert.equal(of(first, "c").initiative, 15);
  assert.equal(run(first, place("c", "table", "a")), first);
  assert.equal(run(first, place("c", "table", "c")), first);
  assert.equal(run(first, place("c", "bench")), first);
  assert.equal(run(first, place("missing", "table")), first);
  assert.deepEqual(order(run(first, place("c", "table"))), ["a", "b", "c"]);
  assert.deepEqual(order(run(first, place("c", "table", "missing"))), [
    "a",
    "b",
    "c",
  ]);
});

test("place moves creatures between lists and passes the turn when the active creature leaves", () => {
  const prepared = run(started, addNpc("Ork"));
  const [enemy] = prepared.bench;
  assert.ok(enemy);
  assert.equal(prepared.participants, started.participants);
  const seated = run(prepared, place(enemy.id, "table", "b"));
  assert.deepEqual(order(seated), ["a", enemy.id, "b", "c"]);
  assert.deepEqual(seated.bench, []);
  const onTurn = endTurn(seated);
  assert.equal(onTurn.combat?.activeId, enemy.id);
  const moved = run(onTurn, place(enemy.id, "bench"));
  assert.deepEqual(order(moved), ["a", "b", "c"]);
  assert.deepEqual(moved.bench, [enemy]);
  assert.deepEqual(moved.combat, { round: 1, activeId: "b" });
  assert.equal(
    run(syncCharacters(onTurn, []), place(enemy.id, "bench")).combat,
    null,
  );
});

test("the GM can edit a creature's name, kind and health on either list", () => {
  const prepared = run(party, addNpc("Ork"));
  const [enemy] = prepared.bench;
  assert.ok(enemy);
  const changed = run(
    prepared,
    updateNpc(enemy.id, {
      name: "Wódz",
      kind: "npc",
      health: { current: 30, max: 25 },
    }),
  );
  assert.deepEqual(changed.bench[0], {
    ...enemy,
    name: "Wódz",
    kind: "npc",
    health: { current: 25, max: 25 },
  });
  const noHealth = run(
    changed,
    place(enemy.id, "table"),
    updateNpc(enemy.id, { health: null }),
  );
  assert.equal("health" in of(noHealth, enemy.id), false);
  assert.equal(of(noHealth, enemy.id).name, "Wódz");
  assert.equal(run(changed, updateNpc("a", { kind: "enemy" })), changed);
});

test("changing the round keeps the turn and every status", () => {
  const state = run(started, stun("a", 1), { type: "setRound", round: 5 });
  assert.deepEqual(state.combat, { round: 5, activeId: "a" });
  assert.equal(of(state, "a").statuses[0]?.turns, 1);
  assert.equal(run(party, { type: "setRound", round: 5 }), party);
});

test("a creature is added once per id and never above the limit", () => {
  const ork = addNpc("Ork");
  const once = run(party, ork);
  assert.equal(run(once, ork), once);
  const full = run(
    party,
    ...Array.from({ length: MAX_NPCS }, () => addNpc("Ork")),
  );
  assert.equal(run(full, addNpc("Ork")), full);
});

test("creatures added without a name are numbered", () => {
  let state = party;
  for (let i = 0; i < 3; i++)
    state = run(state, addNpc(freeNpcName(state, "Wróg")));
  assert.deepEqual(
    state.bench.map((p) => p.name),
    ["Wróg", "Wróg 2", "Wróg 3"],
  );
  // Also when one is already on the table, and a free number in between is used again.
  const [first, second] = state.bench;
  assert.ok(first && second);
  const played = run(state, place(first.id, "table", null), {
    type: "removeNpc",
    participantId: second.id,
  });
  assert.equal(freeNpcName(played, "Wróg"), "Wróg 2");
  assert.equal(freeNpcName(played, "NPC"), "NPC");
});

test("a clone copies the creature next to it under the next free name", () => {
  const prepared = run(started, addNpc("Ork"), addNpc("Goblin"));
  const [enemy, goblin] = prepared.bench;
  assert.ok(enemy && goblin);
  const clone = (participantId: string): CampaignAction => ({
    type: "cloneNpc",
    participantId,
    id: newNpcId(),
  });
  const hurt = run(
    prepared,
    stun(enemy.id, 2),
    updateNpc(enemy.id, { health: { current: 7, max: 20 } }),
  );
  const cloned = run(hurt, clone(enemy.id));
  assert.deepEqual(
    cloned.bench.map((p) => p.name),
    ["Ork", "Ork 2", "Goblin"],
  );
  assert.deepEqual(
    { ...cloned.bench[1], id: enemy.id, name: "Ork" },
    hurt.bench[0],
  );
  const onTable = run(cloned, place(enemy.id, "table", "b"), clone(enemy.id));
  assert.deepEqual(
    onTable.participants.map((p) => p.name),
    [undefined, "Ork", "Ork 3", undefined, undefined],
  );
  assert.equal(onTable.combat, cloned.combat);
  const long = run(party, addNpc("x".repeat(60)));
  const copy = run(long, clone(long.bench[0]?.id ?? "")).bench[1];
  assert.equal(copy?.name, `${"x".repeat(58)} 2`);
  assert.equal(run(started, clone("a")), started);
});

test("numeric statuses validate, replace by name and leave on the holder's last turn", () => {
  const base = stun("a", 1);
  for (const effect of [
    null,
    {},
    { stat: "health", amount: 1 },
    ...[0, 1.5, -100, "1"].map((amount) => ({ stat: "armor", amount })),
  ]) {
    assert.equal(parseAction({ ...base, effect }), null);
  }
  const penalized = parseAction({
    ...base,
    effect: { stat: "armor", amount: -2 },
  });
  const corrected = parseAction({
    ...base,
    effect: { stat: "armor", amount: 3, extra: true },
  });
  assert.ok(penalized && corrected);
  const state = run(started, penalized, corrected);
  assert.deepEqual(
    of(state, "a").statuses.map((s) => s.effect),
    [{ stat: "armor", amount: 3 }],
  );
  const status = of(state, "a").statuses[0];
  assert.ok(status);
  const edit = {
    type: "setStatusTurns",
    participantId: "a",
    statusId: status.id,
    turns: 1,
    effect: null,
  };
  const clear = parseAction(edit);
  assert.ok(clear);
  assert.equal(isAllowed(clear, { isGm: false, ownIds: ["a"] }), false);
  assert.equal(
    parseAction({ ...edit, effect: { stat: "armor", amount: 0 } }),
    null,
  );
  const cleared = of(run(state, clear), "a").statuses[0];
  assert.equal(cleared?.effect, undefined);
  assert.equal(cleared?.id, status.id);
  assert.deepEqual(of(endTurn(state), "a").statuses, []);
});

test("the bench accepts statuses and initiative but takes no turns", () => {
  const prepared = run(started, addNpc("Ork"));
  const [enemy] = prepared.bench;
  assert.ok(enemy);
  const marked = run(prepared, stun(enemy.id, 2), {
    type: "setInitiative",
    participantId: enemy.id,
    initiative: 20,
  });
  const status = marked.bench[0]?.statuses[0];
  assert.ok(status);
  assert.equal(marked.bench[0]?.initiative, 20);
  assert.equal(
    run(marked, { type: "setTurn", participantId: enemy.id }),
    marked,
  );
  assert.equal(
    run(marked, {
      type: "setInCombat",
      participantId: enemy.id,
      inCombat: false,
    }),
    marked,
  );
  assert.equal(endTurn(marked).bench, marked.bench);
  const edited = run(marked, {
    type: "setStatusTurns",
    participantId: enemy.id,
    statusId: status.id,
    turns: 1,
  });
  assert.equal(edited.bench[0]?.statuses[0]?.turns, 1);
  const cleared = run(
    edited,
    {
      type: "removeStatus",
      participantId: enemy.id,
      statusId: status.id,
    },
    { type: "endCombat" },
  );
  assert.deepEqual(cleared.bench[0], { ...enemy, initiative: null });
  assert.deepEqual(
    run(cleared, { type: "removeNpc", participantId: enemy.id }).bench,
    [],
  );
});

test("player state and preview hide the bench and creature health", () => {
  const prepared = run(party, addNpc("Ork"), addNpc("Zwiadowca", "npc"));
  const [enemy] = prepared.bench;
  assert.ok(enemy);
  const state = run(prepared, place(enemy.id, "table"));
  const publicState = stateForPlayers(state);
  assert.deepEqual(publicState.bench, []);
  assert.equal(of(publicState, enemy.id).name, enemy.name);
  assert.equal("health" in of(publicState, enemy.id), false);

  const view: CampaignView = {
    id: "campaign",
    name: "Wyprawa",
    role: "gm",
    gmName: "Ala",
    version: 3,
    notesVersion: 0,
    inviteCode: "secret",
    state,
    characters: [
      {
        participantId: "a",
        name: "Grom",
        ownerName: "Ala",
        isMine: true,
        savedAt: "today",
      },
    ],
  };
  const preview = viewForPlayer(view);
  assert.equal(preview.role, "player");
  assert.equal("inviteCode" in preview, false);
  assert.deepEqual(preview.state, publicState);
  assert.deepEqual(preview.characters, [
    { ...view.characters[0], isMine: false },
  ]);
  assert.equal(view.characters[0]?.isMine, true);
});

test("players may only end their own turn and roll their own initiative", () => {
  const me = { isGm: false, ownIds: ["a"] };
  assert.ok(isAllowed({ type: "endTurn", round: 1, activeId: "a" }, me));
  assert.ok(!isAllowed({ type: "endTurn", round: 1, activeId: "b" }, me));
  assert.ok(
    isAllowed({ type: "setInitiative", participantId: "a", initiative: 3 }, me),
  );
  assert.ok(!isAllowed(stun("a", 1), me));
  assert.ok(!isAllowed({ type: "endCombat" }, me));
});

test("rejects malformed actions", () => {
  const valid = stun("a", 2);
  assert.deepEqual(parseAction(valid), valid);
  assert.deepEqual(parseAction(place("a", "bench")), place("a", "bench"));
  for (const action of [
    addNpc("Ork"),
    { type: "cloneNpc", participantId: "npc:1", id: newNpcId() },
    { type: "setRound", round: 2 },
    { type: "callInitiative" },
    { type: "cancelInitiative" },
  ])
    assert.deepEqual(parseAction(action), action);
  assert.deepEqual(
    parseAction(updateNpc("a", { name: "  Wódz ", kind: "npc", health: null })),
    updateNpc("a", { name: "Wódz", kind: "npc", health: null }),
  );
  for (const bad of [
    null,
    {},
    { type: "nope", participantId: "a" },
    { ...valid, turns: 0 },
    { ...valid, turns: 1.5 },
    { ...valid, name: "  " },
    { ...valid, tone: "red" },
    { ...valid, keywordId: "ability:x" },
    { ...place("a", "table"), to: "floor" },
    { ...place("a", "table"), beforeId: 2 },
    { ...place("a", "table"), beforeId: undefined },
    updateNpc("a", {}),
    updateNpc("a", { name: " " }),
    updateNpc("a", { name: "x".repeat(61) }),
    updateNpc("a", { health: { current: 1, max: 0 } }),
    updateNpc("a", { health: { current: -100_000, max: 1 } }),
    updateNpc("a", { health: { current: 1.5, max: 2 } }),
    { ...updateNpc("a", { name: "Ork" }), kind: "character" },
    { ...addNpc("Ork"), kind: "character" },
    { ...addNpc("Ork"), kind: undefined },
    { ...addNpc("Ork"), id: "a" },
    { ...addNpc("Ork"), health: { current: 1, max: 0 } },
    { type: "cloneNpc", participantId: "npc:1", id: "a" },
    { type: "setRound", round: 0 },
    { type: "setRound", round: 1.5 },
  ])
    assert.equal(parseAction(bad), null, JSON.stringify(bad));
});

test("the GM's notes on participants are kept by id, limited and never reach players", () => {
  const note = (participantId: string, text: string): CampaignAction => ({
    type: "setGmNote",
    participantId,
    note: text,
  });
  const prepared = run(party, addNpc("Ork"));
  const [enemy] = prepared.bench;
  assert.ok(enemy);
  let state = run(
    prepared,
    note("a", "Boi się ognia"),
    note(enemy.id, "Kłamie"),
  );
  assert.equal(of(state, "a").gmNote, "Boi się ognia");
  assert.equal(state.bench[0]?.gmNote, "Kłamie");
  state = run(state, place(enemy.id, "table"));
  assert.equal(of(state, enemy.id).gmNote, "Kłamie");

  const players = JSON.stringify(stateForPlayers(state));
  assert.equal(players.includes("Kłamie"), false);
  assert.equal(players.includes("ognia"), false);
  const preview = viewForPlayer({
    id: "c",
    name: "W",
    role: "gm",
    gmName: "Ala",
    version: 1,
    notesVersion: 0,
    state,
    characters: [],
  });
  assert.equal(JSON.stringify(preview).includes("ognia"), false);

  assert.equal("gmNote" in of(run(state, note("a", "")), "a"), false);
  assert.equal(
    parseAction({
      type: "setGmNote",
      participantId: "a",
      note: "x".repeat(2001),
    }),
    null,
  );
  assert.deepEqual(
    parseAction({ type: "setGmNote", participantId: "a", note: " x " }),
    { type: "setGmNote", participantId: "a", note: "x" },
  );
  assert.equal(
    isAllowed(note("a", "x"), { isGm: false, ownIds: ["a"] }),
    false,
  );
});

test("players see an ally's health, not other creatures'", () => {
  const prepared = run(party, {
    type: "addNpc",
    id: "npc:ally-0001",
    kind: "ally",
    name: "Strażnik",
    initiative: null,
    health: { current: 5, max: 8 },
  });
  const state = run(prepared, {
    type: "place",
    participantId: "npc:ally-0001",
    to: "table",
    beforeId: null,
  });
  assert.deepEqual(of(stateForPlayers(state), "npc:ally-0001").health, {
    current: 5,
    max: 8,
  });
});

test("players see other creatures' condition, a rounded share of health, never the numbers", () => {
  const prepared = run(party, {
    type: "addNpc",
    id: "npc:ogre-0001",
    kind: "enemy",
    name: "Ogr",
    initiative: null,
    health: { current: 14, max: 40 },
  });
  const state = run(prepared, {
    type: "place",
    participantId: "npc:ogre-0001",
    to: "table",
    beforeId: null,
  });
  const ogre = of(stateForPlayers(state), "npc:ogre-0001");
  assert.equal("health" in ogre, false);
  assert.equal(ogre.condition, 0.35);
  assert.equal(healthCondition({ current: 40, max: 40 }), 1);
  assert.equal(healthCondition({ current: 1, max: 1000 }), 0.05);
  assert.equal(healthCondition({ current: 0, max: 40 }), 0);
  assert.equal(healthCondition({ current: -5, max: 40 }), 0);
});

test("a status remembers the turns it was given, and setting them starts the count again", () => {
  const given = run(started, {
    type: "addStatus",
    participantId: "a",
    name: "Ogłuszenie",
    note: "",
    turns: 2,
    tone: "warning",
  });
  const [status] = of(endTurn(given), "a").statuses;
  assert.equal(status?.turns, 1);
  assert.equal(status?.total, 2);
  assert.ok(status);
  const reset = run(endTurn(given), {
    type: "setStatusTurns",
    participantId: "a",
    statusId: status.id,
    turns: null,
  });
  assert.equal("total" in (of(reset, "a").statuses[0] ?? {}), false);
});

test("startedTurn detects combat start, a new active participant and a new round", () => {
  assert.equal(startedTurn(party, started), "a");
  assert.equal(startedTurn(started, endTurn(started)), "b");
  assert.equal(startedTurn(started, started), null);
  assert.equal(
    startedTurn(started, run(started, { type: "setRound", round: 2 })),
    "a",
  );
  assert.equal(startedTurn(started, run(started, { type: "endCombat" })), null);
  const setRound = { type: "setRound", round: 2 } as const;
  assert.equal(turnStartedBy(started, setRound, run(started, setRound)), null);
  const next = { type: "endTurn", round: 1, activeId: "a" } as const;
  assert.equal(turnStartedBy(started, next, run(started, next)), "b");
});

test("passing time is remembered past a fight's end, and never comes from a request", () => {
  const passed = { minutes: 60, newDay: false, at: 1_000 };
  const state = run(started, { type: "timePassed", ...passed });
  assert.deepEqual(state.lastTimePassed, passed);
  assert.equal(state.combat, started.combat);
  assert.deepEqual(run(state, { type: "endCombat" }).lastTimePassed, passed);
  assert.equal(parseAction({ type: "timePassed", ...passed }), null);
});

test("the start of a session is remembered after more time passes", () => {
  const begun = { minutes: 0, newDay: false, newSession: true, at: 1_000 };
  const state = run(started, { type: "timePassed", ...begun });
  assert.equal(sessionStart(state), 1_000);
  const later = { minutes: 60, newDay: false, at: 2_000 };
  assert.equal(
    sessionStart(run(state, { type: "timePassed", ...later })),
    1_000,
  );
  assert.equal(sessionStart(started), undefined);
  // A campaign saved before the start had its own field.
  assert.equal(sessionStart({ lastTimePassed: begun }), 1_000);
  assert.equal(sessionStart({ lastTimePassed: later }), undefined);
});

test("only the owner answers a rule that asks; the day's answer lasts until the next day", () => {
  const answer = (ruleId: string, yes = true) =>
    ({
      type: "answerRenewal",
      participantId: "a",
      ruleId,
      yes,
    }) as const;
  const appetite = "ability:pandareni:wielki_apetyt";
  const heart = "ability:mistrzostwo_cieni:mroczne_serce";
  assert.deepEqual(parseAction(answer(appetite)), answer(appetite));
  assert.equal(parseAction(answer("ability:cien:nie_ma")), null);
  // Counted by itself: nothing to answer.
  assert.equal(parseAction(answer("talent:wojownik:15:zapas_gniewu")), null);
  assert.ok(isAllowed(answer(heart), { isGm: false, ownIds: ["a"] }));
  assert.ok(!isAllowed(answer(heart), { isGm: false, ownIds: ["b"] }));

  const asked = run(
    party,
    { type: "startCombat" },
    {
      type: "renewalCounted",
      participantId: "a",
      renewal: { started: true, round: 1, owed: { [appetite]: 1, [heart]: 1 } },
    },
  );
  // The screen closes before the API has paid: the action itself clears what was owed.
  const answered = run(asked, answer(heart), answer(appetite));
  assert.deepEqual(of(answered, "a").renewal, {
    started: true,
    round: 1,
    answers: { [appetite]: true },
  });
  const after = run(answered, { type: "endCombat" });
  assert.deepEqual(of(after, "a").renewal, { answers: { [appetite]: true } });
  const morning = run(after, {
    type: "timePassed",
    minutes: 480,
    newDay: true,
    at: 1,
  });
  assert.equal(of(morning, "a").renewal, undefined);
  assert.equal(morning.clock, 480);
  assert.equal(morning.days, 1);
  assert.equal(morning.fights, 1);
  assert.equal(run(morning, { type: "startCombat" }).fights, 2);
});

test("a corrected round neither repeats the turn being played nor skips the next", () => {
  const counted = run(party, { type: "startCombat" });
  const activeId = counted.combat?.activeId as string;
  const played = run(counted, {
    type: "renewalCounted",
    participantId: activeId,
    renewal: { started: true, round: 1 },
  });
  const corrected = run(played, { type: "setRound", round: 5 });
  assert.equal(of(corrected, activeId).renewal?.round, 5);
  assert.equal(
    parseAction({
      type: "renewalCounted",
      participantId: activeId,
      renewal: {},
    }),
    null,
  );
});

test("a companion is offered, taken once and finished by its giver", () => {
  const offer = {
    type: "offerCompanion",
    participantId: "a",
    companionId: "wolf",
    toId: "b",
  } as const;
  const named = { companionId: "wolf", fromId: "a" } as const;
  assert.deepEqual(parseAction(offer), offer);
  assert.equal(parseAction({ ...offer, companionId: "../x" }), null);
  assert.ok(isAllowed(offer, { isGm: false, ownIds: ["a"] }));
  assert.ok(!isAllowed(offer, { isGm: false, ownIds: ["b"] }));

  const offered = run(party, offer);
  assert.deepEqual(offered.offers, [
    { fromId: "a", toId: "b", companionId: "wolf" },
  ]);
  assert.equal(run(party, { ...offer, toId: "a" }), party);
  assert.equal(run(party, { ...offer, toId: "nobody" }), party);

  const take = { type: "takeCompanion", ...named } as const;
  assert.equal(run(offered, { ...take, participantId: "c" }), offered);
  const taken = run(offered, { ...take, participantId: "b" });
  assert.equal(taken.offers?.[0]?.taken, true);
  // Too late to hand it to somebody else or to refuse it.
  assert.equal(run(taken, { ...offer, toId: "c" }), taken);
  const drop = { type: "dropOffer", ...named } as const;
  assert.equal(run(taken, { ...drop, participantId: "b" }), taken);
  assert.deepEqual(run(taken, { ...drop, participantId: "a" }), party);

  // The taker says when their save has it.
  const receive = { type: "receiveCompanion", ...named } as const;
  const action = { ...receive, participantId: "b" };
  assert.deepEqual(parseAction(action), action);
  assert.ok(isAllowed(action, { isGm: false, ownIds: ["b"] }));
  assert.equal(run(offered, action), offered);
  assert.equal(run(taken, { ...receive, participantId: "a" }), taken);
  const received = run(taken, action);
  assert.equal(received.offers?.[0]?.received, true);
  assert.equal(run(received, action), received);
  // The giver still has to let it go, also when the taker has left.
  assert.equal(syncCharacters(taken, ["a", "c"]).offers, undefined);
  assert.equal(syncCharacters(received, ["a", "c"]).offers?.length, 1);
  assert.equal(syncCharacters(received, ["b", "c"]).offers, undefined);

  // Refused, or one side left the campaign.
  assert.deepEqual(run(offered, { ...drop, participantId: "b" }), party);
  assert.equal(run(offered, { ...drop, participantId: "c" }), offered);
  assert.equal(syncCharacters(offered, ["a", "c"]).offers, undefined);
  assert.equal(syncCharacters(offered, ["a", "b"]).offers?.length, 1);
});

test("energy holds are known, owner controlled and cleared after the fight", () => {
  const hold = {
    abilityId: "ability:cien:siec_mysli",
    turns: null,
  } as const;
  const a = { type: "setEnergyHold", participantId: "a", hold } as const;
  assert.deepEqual(parseAction(a), a);
  for (const bad of [
    { ...hold, turns: 100 },
    { ...hold, abilityId: "ability:orez:heroiczny_cios" },
  ])
    assert.equal(parseAction({ ...a, hold: bad }), null);
  assert.equal(isAllowed(a, { isGm: false, ownIds: ["b"] }), false);
  assert.equal(isAllowed(a, { isGm: false, ownIds: ["a"] }), true);
  assert.equal(run(party, a), party);
  const active = run(started, a, a);
  assert.deepEqual(of(active, "a").renewal?.holds, [hold]);
  assert.equal(
    of(run(active, { ...a, hold: { ...hold, turns: 0 } }), "a").renewal,
    undefined,
  );
  assert.equal(of(run(active, { type: "endCombat" }), "a").renewal, undefined);
});
