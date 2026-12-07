import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type CampaignAction,
  type CampaignState,
  EMPTY_CAMPAIGN_STATE,
  applyAction,
  isAllowed,
  parseAction,
  stateForPlayers,
  syncCharacters,
  turnsUntil,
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

test("initiative sorts high to low, characters before NPCs on a tie, unrolled last", () => {
  const state = run(
    party,
    { type: "addNpc", name: "Ork", initiative: 15, maxHealth: 20 },
    { type: "setInitiative", participantId: "b", initiative: 15 },
    { type: "setInitiative", participantId: "c", initiative: 20 },
    { type: "sortByInitiative" },
  );
  assert.deepEqual(
    state.participants.map((p) => p.name ?? p.id),
    ["c", "b", "Ork", "a"],
  );
  assert.equal(
    stateForPlayers(state).participants.some((p) => "health" in p),
    false,
  );
  assert.equal(of(state, state.participants[2]!.id).health?.current, 20);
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
  for (const bad of [
    null,
    {},
    { type: "nope", participantId: "a" },
    { ...valid, turns: 0 },
    { ...valid, turns: 1.5 },
    { ...valid, name: "  " },
    { ...valid, tone: "red" },
    { ...valid, keywordId: "ability:x" },
    { type: "move", participantId: "a", by: 5 },
    { type: "setNpcHealth", participantId: "a", current: "3" },
  ])
    assert.equal(parseAction(bad), null, JSON.stringify(bad));
});
