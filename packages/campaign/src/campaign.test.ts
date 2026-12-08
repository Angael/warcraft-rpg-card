import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type CampaignAction,
  type CampaignState,
  type CampaignView,
  EMPTY_CAMPAIGN_STATE,
  applyAction,
  isAllowed,
  parseAction,
  stateForPlayers,
  syncCharacters,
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
  kind,
  name,
  initiative: 15,
  maxHealth: 20,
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
  ])
    assert.equal(parseAction(bad), null, JSON.stringify(bad));
});
