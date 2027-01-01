/** Using abilities: what is paid, how long it rests or lasts, and taking it back (handbook p. 10–11). */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { CampaignState, Participant } from "@wrpg/campaign";
import {
  ABILITY_TEXT_INDEX,
  ENGINE_ABILITY_INDEX,
  readAbilityUses,
} from "@wrpg/handbook";
import { beforeAll, describe, expect, it } from "vitest";
import { applyUse, fullPrice, timesPrice, undoUse } from "./applyUse";
import {
  type Moment,
  cleanUses,
  momentOf,
  statusOf,
  usesAfterTime,
} from "./useStatus";
import { type OwnUse, numberOf, usesOf, withOption } from "./uses";

/** One with Energia, one with Gniew. */
let mage: Character;
let warrior: Character;
beforeAll(async () => {
  const one = await parseStoredCharacterAsync(sali);
  const other = await parseStoredCharacterAsync(dalinar);
  if (!one?.resources.energy || !other?.resources.rage)
    throw new Error("fixtures");
  mage = {
    ...one,
    resources: {
      ...one.resources,
      energy: { ...one.resources.energy, current: 10 },
    },
  };
  warrior = {
    ...other,
    resources: {
      ...other.resources,
      rage: { ...other.resources.rage, current: 7 },
    },
  };
});

const at = (turn: number, more: Partial<Moment> = {}): Moment => ({
  fight: 1,
  turn,
  clock: 0,
  day: 0,
  ...more,
});
const PEACE: Moment = { clock: 0, day: 0 };
const useOf = (id: string): OwnUse => {
  const [use] = usesOf(mage, id);
  if (!use) throw new Error(id);
  return use;
};
const plain = (change: Partial<OwnUse>): OwnUse => ({
  key: "x",
  abilityId: "x",
  name: "x",
  prices: [],
  certain: false,
  limits: [],
  ...change,
});

describe("the price", () => {
  it("half of the Energia on a failure, rounded down; Gniew in full", () => {
    const energy = plain({
      prices: [{ resource: "energy", pool: "energy", amount: 5 }],
    });
    expect(
      applyUse(mage, energy, "failure", energy.prices, at(1)).character
        .resources.energy?.current,
    ).toBe(8);
    const rage = plain({
      prices: [{ resource: "rage", pool: "rage", amount: 3 }],
    });
    expect(
      applyUse(warrior, rage, "failure", rage.prices, at(1)).character.resources
        .rage?.current,
    ).toBe(4);
  });

  it("a portal: its opening once, the rest for each creature that passes", () => {
    const { options = [] } = useOf("ability:ksiega_mocy_tajemnych:portal");
    expect(
      options.map((option) =>
        fullPrice(option, 3).map((it) => [it.resource, it.amount]),
      ),
    ).toEqual([
      [["energy", 7]],
      [
        ["energy", 13],
        ["pyl-magiczny", 1],
      ],
      [
        ["energy", 19],
        ["krysztal-magiczny", 1],
      ],
    ]);
  });

  it("hits before it make it cheaper, never below zero", () => {
    const use = useOf("ability:rozbiorka:energia_naboju");
    expect(
      [0, 3, 9].map((hits) => fullPrice(use, hits).map((it) => it.amount)),
    ).toEqual([[5], [2], [0]]);
  });

  it("whole when the ability says so itself", () => {
    const use = plain({
      fullOnFail: true,
      prices: [{ resource: "energy", pool: "energy", amount: 5 }],
    });
    const { character } = applyUse(mage, use, "failure", use.prices, at(1));
    expect(character.resources.energy?.current).toBe(5);
  });

  it("is multiplied by the targets, and undo gives it back", () => {
    const use = useOf("ability:ksiega_dominacji:psychiczny_atak");
    expect(use.per?.label).toBe("Cele");
    const { character, undo } = applyUse(
      mage,
      use,
      "success",
      timesPrice(use.prices, 3),
      at(1),
    );
    expect(character.resources.energy?.current).toBe(4);
    // Points gained in the meantime stay.
    const later = {
      ...character,
      resources: { ...character.resources, energy: { current: 5, max: 20 } },
    };
    expect(undoUse(later, undo).resources.energy?.current).toBe(11);
  });

  it("without a pool on the sheet takes nothing", () => {
    const use = plain({ prices: [{ resource: "scrap", amount: 2 }] });
    const { character } = applyUse(mage, use, "success", use.prices, at(1));
    expect(character.resources).toEqual(mage.resources);
  });
});

describe("rest", () => {
  const used = (use: OwnUse, result: "success" | "failure", then: Moment) =>
    applyUse(mage, use, result, [], then).character.uses?.[use.key];

  it("raz na 4 tury: ready on the fourth turn after", () => {
    const use = plain({ limits: [{ times: 1, every: 4, unit: "turn" }] });
    const record = used(use, "success", at(3));
    expect(statusOf(use, record, at(3))).toEqual({
      kind: "rest",
      left: 4,
      of: 4,
    });
    expect(statusOf(use, record, at(6))).toMatchObject({ left: 1 });
    expect(statusOf(use, record, at(7))).toEqual({ kind: "ready" });
    expect(statusOf(use, record, at(1, { fight: 2 }))).toEqual({
      kind: "ready",
    });
    expect(statusOf(use, record, PEACE)).toEqual({ kind: "ready" });
  });

  it("after a failure only this turn", () => {
    const use = plain({ limits: [{ times: 1, every: 4, unit: "turn" }] });
    const record = used(use, "failure", at(3));
    expect(statusOf(use, record, at(3))).toMatchObject({
      kind: "rest",
      left: 1,
    });
    expect(statusOf(use, record, at(4))).toEqual({ kind: "ready" });
  });

  it("a failure that does not count rests nothing", () => {
    const use = useOf("ability:chodzacy_po_wietrze:ognista_piesc");
    expect(statusOf(use, used(use, "failure", at(3)), at(3)).kind).toBe(
      "ready",
    );
    expect(statusOf(use, used(use, "success", at(3)), at(3)).kind).toBe("rest");
  });

  it("raz na walkę and raz na dzień: after a failure five turns", () => {
    for (const unit of ["fight", "day"] as const) {
      const use = plain({ limits: [{ times: 1, every: 1, unit }] });
      const record = used(use, "failure", at(2));
      expect(statusOf(use, record, at(6))).toMatchObject({ kind: "rest" });
      expect(statusOf(use, record, at(7))).toEqual({ kind: "ready" });
    }
  });

  it("raz na walkę and raz na dzień: until the next one", () => {
    const fight = plain({ limits: [{ times: 1, every: 1, unit: "fight" }] });
    const inFight = used(fight, "success", at(2));
    expect(statusOf(fight, inFight, at(9))).toMatchObject({
      until: "Po walce",
    });
    expect(statusOf(fight, inFight, at(1, { fight: 2 })).kind).toBe("ready");
    const day = plain({ limits: [{ times: 1, every: 1, unit: "day" }] });
    const today = used(day, "success", at(2));
    expect(statusOf(day, today, PEACE)).toMatchObject({ until: "Jutro" });
    expect(statusOf(day, today, { clock: 480, day: 1 }).kind).toBe("ready");
  });

  it("three a day and once in two turns count together", () => {
    const use = plain({
      limits: [
        { times: 1, every: 2, unit: "turn" },
        { times: 3, every: 1, unit: "day" },
      ],
    });
    let character = mage;
    for (const turn of [1, 3, 5])
      character = applyUse(character, use, "success", [], at(turn)).character;
    const record = character.uses?.x;
    expect(statusOf(use, record, at(9))).toMatchObject({ until: "Jutro" });
    const two = { log: record?.log?.slice(0, 2) ?? [] };
    expect(statusOf(use, two, at(5))).toEqual({
      kind: "ready",
      left: 1,
      of: 3,
    });
  });

  it("time passed on the sheet alone frees an hour's rest", () => {
    const use = plain({ limits: [{ times: 1, every: 1, unit: "hour" }] });
    const uses = applyUse(mage, use, "success", [], PEACE).character.uses;
    expect(statusOf(use, uses?.x, PEACE)).toMatchObject({
      until: "Za godzinę",
    });
    const half = usesAfterTime(uses, { minutes: 30, newDay: false });
    expect(statusOf(use, half?.x, PEACE)).toMatchObject({ until: "Za 30 min" });
    const whole = usesAfterTime(half, { minutes: 30, newDay: false });
    expect(statusOf(use, whole?.x, PEACE).kind).toBe("ready");
  });
});

describe("what stays on", () => {
  it("runs out after its turns and with the fight", () => {
    const use = plain({ stays: { turns: 3, single: true } });
    const record = applyUse(mage, use, "success", [], at(2)).character.uses?.x;
    expect(statusOf(use, record, at(2))).toEqual({
      kind: "on",
      left: 3,
      of: 3,
    });
    expect(statusOf(use, record, at(4))).toMatchObject({ left: 1 });
    expect(statusOf(use, record, at(5)).kind).toBe("ready");
    expect(statusOf(use, record, PEACE).kind).toBe("ready");
  });

  it("is due for its price from the next turn, and once a turn", () => {
    const use = useOf("ability:powietrze:burza_z_piorunami");
    const cast = applyUse(mage, use, "success", use.prices, at(1)).character;
    expect(statusOf(use, cast.uses?.[use.key], at(1))).toEqual({
      kind: "on",
      left: 5,
      of: 5,
    });
    expect(statusOf(use, cast.uses?.[use.key], at(2))).toMatchObject({
      isDue: true,
    });
    const kept = applyUse(
      cast,
      use,
      "upkeep",
      use.stays?.upkeep ?? [],
      at(2),
    ).character;
    expect(kept.resources.energy?.current).toBe(10 - 6 - 3);
    expect(statusOf(use, kept.uses?.[use.key], at(2))).not.toHaveProperty(
      "isDue",
    );
    // "Podtrzymywane (4)": four turns after the one of the use.
    expect(statusOf(use, kept.uses?.[use.key], at(5)).kind).toBe("on");
    expect(statusOf(use, kept.uses?.[use.key], at(6)).kind).toBe("ready");
    const ended = applyUse(kept, use, "ended", [], at(2)).character;
    expect(statusOf(use, ended.uses?.[use.key], at(2)).kind).toBe("ready");
  });

  it("a failed test of keeping it up costs half and ends it", () => {
    const use = useOf("ability:ksiega_magii_chaosu:promien_zaglady");
    expect(use.stays?.rolled).toBe(true);
    const cast = applyUse(mage, use, "success", [], at(1)).character;
    const { character } = applyUse(
      cast,
      use,
      "dropped",
      use.stays?.upkeep ?? [],
      at(2),
    );
    expect(character.resources.energy?.current).toBe(10 - 1);
    expect(statusOf(use, character.uses?.[use.key], at(2)).kind).toBe("ready");
  });

  it("Burza z piorunami is tested again every turn, in a natural storm too", () => {
    const use = useOf("ability:powietrze:burza_z_piorunami");
    for (const [option, half] of [
      ["usual", 1],
      ["storm", 0],
    ] as const) {
      const own = withOption(use, option);
      expect(own.stays?.rolled).toBe(true);
      const cast = applyUse(mage, own, "success", [], at(1)).character;
      const { character } = applyUse(
        cast,
        own,
        "dropped",
        own.stays?.upkeep ?? [],
        at(2),
      );
      expect(character.resources.energy?.current).toBe(10 - half);
      expect(statusOf(use, character.uses?.[use.key], at(2)).kind).toBe(
        "ready",
      );
    }
  });

  it("everything printed as sustained asks how the test went, unless it is certain", () => {
    const sustained = Object.entries(ABILITY_TEXT_INDEX.abilities).filter(
      ([, entry]) => /podtrzymywane/i.test(entry?.fields?.Typ ?? ""),
    );
    const untested = sustained.flatMap(([id, entry]) =>
      entry && !readAbilityUses(id, entry, undefined)[0]?.stays?.rolled
        ? [id]
        : [],
    );
    expect(sustained).toHaveLength(12);
    expect(untested).toEqual(["ability:ksiega_tarczownika:sciana_mocy"]);
  });

  it("the picked price decides how it is kept up, and the save remembers it", () => {
    const use = useOf("ability:powietrze:burza_z_piorunami");
    const inStorm = withOption(use, "storm");
    expect(inStorm.stays?.upkeep).toMatchObject([{ amount: 1 }]);
    const { character } = applyUse(mage, inStorm, "success", [], at(1));
    const saved = cleanUses(character.uses)?.[use.key];
    expect(saved?.on?.option).toBe("storm");
  });

  it("a stance of a path stays after it is paid for and after a reload", () => {
    const id =
      "pathOption:kaplan:wyznawca_swietego_swiatla:22:niebianska_forma";
    const priest = { ...mage, pathOptionIds: [...mage.pathOptionIds, id] };
    const [use] = usesOf(priest, id);
    if (!use) throw new Error(id);
    const { character } = applyUse(priest, use, "success", use.prices, PEACE);
    expect(character.resources.energy?.current).toBeLessThan(10);
    expect(character.activeStanceId).toBe(id);
    expect(characterFromSave(toSave(character)).activeStanceId).toBe(id);
  });

  it("one that is not the only one may be cast again", () => {
    const use = plain({ stays: { turns: 3 } });
    const record = applyUse(mage, use, "success", [], at(1)).character.uses?.x;
    expect(statusOf(use, record, at(1))).toMatchObject({ isAgain: true });
  });

  it("a stance is the character's stance, and undo returns the one before", () => {
    const use = useOf("ability:orez:stan_bitewny");
    const { character, undo } = applyUse(mage, use, "success", [], PEACE);
    expect(character.activeStanceId).toBe("ability:orez:stan_bitewny");
    expect(statusOf(use, undefined, PEACE, character.activeStanceId).kind).toBe(
      "on",
    );
    expect(undoUse(character, undo).activeStanceId).toBeUndefined();
  });
});

it("the turn before one's own still belongs to the round before", () => {
  const participant = (id: string) => ({ id, inCombat: true }) as Participant;
  const state = (activeId: string): CampaignState => ({
    combat: { round: 3, activeId },
    fights: 2,
    participants: [participant("a"), participant("b")],
    bench: [],
  });
  expect(momentOf(state("a"), participant("b")).turn).toBe(2);
  expect(momentOf(state("b"), participant("b")).turn).toBe(3);
  expect(momentOf(state("b"), participant("a"))).toMatchObject({
    fight: 2,
    turn: 3,
  });
});

it("uses go through the save, and rubbish in it does not", () => {
  const use = plain({
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { minutes: 60 },
  });
  const { character } = applyUse(mage, use, "success", [], at(1));
  expect(characterFromSave(toSave(character)).uses).toEqual(character.uses);
  expect(cleanUses({ a: 1, b: { log: "x" }, c: { on: {} } })).toBeUndefined();
});

const VALUES = {
  STR: 50,
  AGY: 50,
  STA: 50,
  INT: 50,
  SPT: 50,
  CHA: 50,
  PER: 50,
  WS: 50,
  UM: 50,
  SM: 5,
  MBB: 5,
  MBS: 5,
  LVL: 10,
};

it("every action of the handbook has numbers this sheet can count", () => {
  for (const [id, entry] of Object.entries(ABILITY_TEXT_INDEX.abilities)) {
    // An action of a form that is off, or of an "Awans" to come, has no button.
    const read = readAbilityUses(
      id,
      entry,
      ENGINE_ABILITY_INDEX.mechanics[id],
    ).filter(({ needs }) => !needs?.on);
    const own = usesOf(mage, id);
    expect(own.length, id).toBe(read.length);
    read.forEach((use, i) => {
      const mine = own[i];
      const amounts = [
        ...use.cost,
        ...(use.options ?? []).flatMap(({ cost }) => cost),
        ...(use.stays?.upkeep ?? []),
      ].map(({ amount }) => amount);
      for (const amount of [
        ...amounts,
        use.per?.max,
        use.stays?.turns,
        use.stays?.minutes,
        ...use.limits.map(({ times }) => times),
      ])
        expect(numberOf(amount ?? 1, VALUES), `${id}: ${amount}`).toBeDefined();
      expect(new Set(own.map(({ key }) => key)).size, id).toBe(own.length);
      expect(mine?.calls?.length !== 0, `${id}: calls nobody`).toBe(true);
    });
  }
});
