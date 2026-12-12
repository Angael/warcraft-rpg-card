/** Fight events on the server move each character's stored battle state (packages/campaign serverCombat.ts). */
import { expect, test } from "bun:test";
import {
  type CombatState,
  EMPTY_COMBAT,
  type UseRecord,
  readGmRevision,
} from "@wrpg/campaign";
import { table } from "./testTable.ts";

const LOA = "ability:sethrakowie:dzieci_loa_blyskawic";
const NAPIECIE = `${LOA}#napiecie`;
const BERSERKER = "ability:furia:stan_berserkera";
const LIMITS = { health: 20, energy: 10, stamina: 100, preparationPoints: 3 };

interface Stored {
  character: {
    battle: CombatState;
    resources: { health: number; energy: number };
  };
  meta: { gmRev?: number };
}

const emptyDelta = () => ({ values: {}, counters: {} });
const use = (energy: number, refund = 0): UseRecord => ({
  id: "use-1",
  key: "ability:orez:heroiczny_cios",
  facts: { kind: "other" },
  paid: { values: { energy }, counters: {} },
  outcome: [],
  refunded: { values: { energy: refund }, counters: {} },
  gained: emptyDelta(),
  replaced: [],
});
const battle = (state: Partial<CombatState> = {}): CombatState => ({
  ...EMPTY_COMBAT,
  ...state,
});

async function fight() {
  const t = await table();
  const slot = "characters/sali";
  const read = async () => (await (await t.ala.request(slot)).json()) as Stored;
  /** Saves Sali as her sheet would, having seen the server's edits up to `gmRev`. */
  const save = async (character: object, owned: string[], gmRev?: number) =>
    expect(
      (
        await t.ala.request(slot, "PUT", {
          character: { name: "Sali", schemaVersion: 8, ...character },
          meta: {
            savedAt: new Date().toISOString(),
            limits: LIMITS,
            combat: { owned },
            ...(gmRev === undefined ? {} : { gmRev }),
          },
        })
      ).status,
    ).toBe(204);
  const endTurn = async (round: number, activeId: string) =>
    expect(
      (await t.gm.act(t.id, { type: "endTurn", round, activeId })).status,
    ).toBe(200);
  return { ...t, read, save, endTurn };
}

test("a turn end gives Napięcie after 3 energy spent; a stale sheet keeps it; the fight end clears it", async () => {
  const { gm, id, sali, dalinar, read, save, endTurn } = await fight();
  await save({ resources: { health: 10, energy: 5 } }, [LOA]);
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);

  const started = await read();
  const seen = started.meta.gmRev;
  // The player used an ability that paid 3 energy during the turn.
  await save(
    {
      resources: { health: 10, energy: 3 },
      battle: battle({ turn: [use(3)] }),
    },
    [LOA],
    seen,
  );
  await endTurn(1, sali);
  const ended = await read();
  expect(ended.character.battle.counters[NAPIECIE]).toBe(1);

  // A sheet that has not seen the turn end saves its older battle: the server's one stays.
  await save(
    {
      resources: { health: 10, energy: 3 },
      battle: battle({ turn: [use(3)] }),
    },
    [LOA],
    seen,
  );
  expect((await read()).character.battle.counters[NAPIECIE]).toBe(1);

  await endTurn(1, dalinar);
  expect((await read()).character.battle.counters[NAPIECIE]).toBe(1);
  expect((await gm.act(id, { type: "endCombat" })).status).toBe(200);
  expect((await read()).character.battle.counters[NAPIECIE]).toBeUndefined();
});

test("too little spent gives nothing, and a round correction ends nobody's turn", async () => {
  const { gm, id, sali, read, save, endTurn } = await fight();
  await save({ resources: { health: 10, energy: 5 } }, [LOA]);
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  await save(
    {
      resources: { health: 10, energy: 3 },
      battle: battle({ turn: [use(3)] }),
    },
    [LOA],
    (await read()).meta.gmRev,
  );
  expect((await gm.act(id, { type: "setRound", round: 2 })).status).toBe(200);
  expect((await read()).character.battle.counters[NAPIECIE]).toBeUndefined();

  await save(
    {
      resources: { health: 10, energy: 3 },
      battle: battle({ turn: [use(3, 1)] }),
    },
    [LOA],
    (await read()).meta.gmRev,
  );
  await endTurn(2, sali);
  expect((await read()).character.battle.counters[NAPIECIE]).toBeUndefined();
});

test("an effect of 2 turns ends after its holder's second turn", async () => {
  const { gm, id, sali, dalinar, read, save, endTurn } = await fight();
  await save({ resources: { health: 10, energy: 5 } }, []);
  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  const effect = { entryId: "ability:orez:stan_bitewny", turnsLeft: 2 };
  await save(
    {
      resources: { health: 10, energy: 5 },
      battle: battle({ active: [effect] }),
    },
    [],
    (await read()).meta.gmRev,
  );
  await endTurn(1, sali);
  expect((await read()).character.battle.active).toEqual([
    { ...effect, turnsLeft: 1 },
  ]);
  await endTurn(1, dalinar);
  expect((await read()).character.battle.active).toEqual([
    { ...effect, turnsLeft: 1 },
  ]);
  await endTurn(2, sali);
  expect((await read()).character.battle.active).toEqual([]);
});

test("damage from the GM during a fight builds Gniew in Stan Berserkera", async () => {
  const { gm, id, sali, read, save, ala } = await fight();
  const berserker = {
    resources: { health: 10, energy: 2, energyName: "Gniew" },
    battle: battle({ active: [{ entryId: BERSERKER }] }),
  };
  await save(berserker, [BERSERKER]);
  const resources = `campaigns/${id}/characters/${sali}/resources`;

  // Out of a fight damage builds nothing.
  expect((await gm.request(resources, "PATCH", { health: 9 })).status).toBe(
    200,
  );
  expect((await read()).character.resources).toMatchObject({
    health: 9,
    energy: 2,
  });

  expect((await gm.act(id, { type: "startCombat" })).status).toBe(200);
  const started = (await read()).character.resources.energy;
  expect((await gm.request(resources, "PATCH", { health: 6 })).status).toBe(
    200,
  );
  expect((await read()).character.resources).toMatchObject({
    health: 6,
    energy: started + 1,
  });
  const rev = readGmRevision(await read());
  const edits = (await ala.campaign(id)).characters.find(
    (c) => c.participantId === sali,
  )?.resourceEdits;
  expect(edits).toContainEqual({ field: "health", value: 6, rev });
  expect(edits).toContainEqual({ field: "energy", value: started + 1, rev });
  // Healing is not damage.
  expect((await gm.request(resources, "PATCH", { health: 8 })).status).toBe(
    200,
  );
  expect((await read()).character.resources.energy).toBe(started + 1);

  await gm.act(id, {
    type: "setInCombat",
    participantId: sali,
    inCombat: false,
  });
  expect((await gm.request(resources, "PATCH", { health: 5 })).status).toBe(
    200,
  );
  expect((await read()).character.resources).toMatchObject({
    health: 5,
    energy: started + 1,
  });
});

test("fight start, renewal and upkeep run in order, even for consecutive solo turns", async () => {
  const { gm, id, sali, dalinar, save, read, endTurn } = await fight();
  const entryId = "ability:orez:wir_ostrzy";
  await save(
    {
      resources: { health: 10, energy: 0, energyName: "Gniew" },
      battle: battle({ active: [{ entryId, turnsLeft: 3 }] }),
    },
    ["talent:wojownik:15:zapas_gniewu"],
  );
  await gm.act(id, {
    type: "setInCombat",
    participantId: dalinar,
    inCombat: false,
  });
  await gm.act(id, { type: "startCombat" });
  const first = await read();
  // Three from the talent and one from renewal pay the full upkeep.
  expect(first.character.resources.energy).toBe(0);
  expect(first.character.battle.active).toHaveLength(1);
  await endTurn(1, sali);
  const next = await read();
  expect(next.character.resources.energy).toBe(1);
  expect(next.character.battle.active).toEqual([]);
});

test("time passing expires effects and renews pools at one owner-only revision", async () => {
  const { gm, ala, id, sali, read, save } = await fight();
  await save(
    {
      resources: { health: 10, energy: 1 },
      battle: battle({ active: [{ entryId: "timed", minutesLeft: 2 }] }),
    },
    [],
  );
  expect(
    (await gm.request(`campaigns/${id}/time`, "POST", { minutes: 2 })).status,
  ).toBe(200);
  const stored = await read();
  expect(stored.character.battle.active).toEqual([]);
  expect(stored.character.resources.energy).toBe(10);
  const edits = (await ala.campaign(id)).characters.find(
    (c) => c.participantId === sali,
  )?.resourceEdits;
  expect(edits).toContainEqual({
    field: "battle",
    value: stored.character.battle,
    rev: readGmRevision(stored),
  });
  expect(edits).toContainEqual({
    field: "energy",
    value: 10,
    rev: readGmRevision(stored),
  });
  await save(
    {
      resources: { health: 9, energy: 1 },
      battle: battle({ active: [{ entryId: "timed", minutesLeft: 2 }] }),
    },
    [],
  );
  const replayed = await read();
  expect(replayed.character.battle.active).toEqual([]);
  expect(replayed.character.resources).toMatchObject({ health: 9, energy: 10 });
  expect(replayed.meta.gmRev).toBe(stored.meta.gmRev);
  expect(
    (await gm.campaign(id)).characters.find((c) => c.participantId === sali)
      ?.resourceEdits,
  ).toBeUndefined();
});
