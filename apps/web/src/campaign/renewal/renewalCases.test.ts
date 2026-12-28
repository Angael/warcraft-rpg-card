/**
 * Every rule of RENEWAL_RULES on a real character that owns it: from the handbook entry through the save the API reads
 * to the points. A question must come at its moment, pay exactly what its answer says, and nothing on the other one.
 */
import { toPersistedCharacter } from "@/domain/save/persist";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  RENEWAL_RULES,
  type RenewalFacts,
  type RenewalStep,
  type ResourceValues,
  answerStep,
  fightStartStep,
  savedRenewalFacts,
  turnEndStep,
  turnStartStep,
} from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import {
  MOCK_CHARACTER_PARTICIPANT as ME,
  MOCK_CHARACTER_ID,
  mockCampaign,
} from "../mockCampaign";
import { withResourceValues } from "../resourceValues";
import { questionText, sheetRenewalOf } from "./ownRenewal";
import { soloStep, soloTable } from "./soloTurns";
import { questionNow } from "./useOwnRenewal";

interface Who {
  activeStanceId?: string;
  race?: string;
  /** "class" or "class:path". */
  class: string;
  level: number;
  abilities?: string[];
  pathOptions?: string[];
  talents?: string[];
  grantChoices?: Record<string, string>;
}

const characterOf = (who: Who): Character => {
  const base = createDefaultCharacter();
  const [classId, path] = who.class.split(":");
  const pathId = path ? `classPath:${classId}:${path}` : "";
  return characterFromSave(
    toSave({
      ...base,
      isCreated: true,
      activeStanceId: who.activeStanceId,
      raceId: `race:${who.race ?? "ludzie"}`,
      classId: `class:${classId}`,
      pathId,
      classPathId: pathId,
      pathOptionIds: who.pathOptions ?? [],
      talentIds: who.talents ?? [],
      grantChoices: who.grantChoices ?? {},
      experience: { ...base.experience, level: who.level },
      abilities: {
        ...base.abilities,
        abilities: (who.abilities ?? []).map((abilityId) => ({
          abilityId,
          bought: true,
          grantedBySourceIds: [],
        })),
      },
    } as Character),
  );
};

/** A fight of one character, counted from its save as the API does it and shown by the sheet as the player sees it. */
const fightOf = (who: Who, values: ResourceValues) => {
  let character = withResourceValues(characterOf(who), values);
  let me = { ...ME };
  let round = 0;
  const { state } = mockCampaign(MOCK_CHARACTER_ID);
  const count = (step: (facts: RenewalFacts) => RenewalStep) => {
    const envelope = toPersistedCharacter(character);
    const facts = savedRenewalFacts(envelope.character, envelope);
    if (!facts) throw new Error("The save has no resources");
    const { values, renewal } = step(facts);
    character = withResourceValues(character, values);
    me = { ...me, renewal };
  };
  const ask = () =>
    questionNow({ sheet: sheetRenewalOf(character), participant: me, state });
  return {
    begin: () => count((facts) => fightStartStep(me, facts)),
    startTurn: () => {
      round += 1;
      count((facts) => turnStartStep(me, facts, round));
    },
    endTurn: () => count((facts) => turnEndStep(me, facts)),
    ask,
    text: () => {
      const rule = ask();
      return rule && questionText(rule, sheetRenewalOf(character), me);
    },
    answer: (ruleId: string, yes: boolean) =>
      count((facts) => answerStep(me, facts, ruleId, yes)),
    pools: () => sheetRenewalOf(character).facts.current,
    max: () => sheetRenewalOf(character).facts.limits,
  };
};

const WATER =
  "pathOption:szaman:kultysta_mlota_zmierzchu:22:zywiolowe_wywyzszenie";
const RUNIC = "ability:czarna_ksiega_smierci:moc_runiczna";

interface AskCase extends Who {
  rule: string;
  /** The turn's certain points before the answer. */
  certain: 0 | 1;
  at: "start" | "end";
  /** What the two buttons say. */
  yes: string;
  no: string;
  pays: "yes" | "no";
  daily?: true;
  /** What the rule gives, and the pools before the fight; a point of Energia, from 1, when absent. */
  gives?: ResourceValues;
  before?: ResourceValues;
}

const ASKED: AskCase[] = [
  {
    rule: "ability:pandareni:wielki_apetyt",
    race: "pandareni",
    class: "mnich",
    level: 5,
    abilities: ["ability:pandareni:wielki_apetyt"],
    certain: 1,
    at: "start",
    yes: "Energia +1 przez 4 tury",
    no: "Bez zmian",
    pays: "yes",
    daily: true,
  },
  {
    rule: "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
    class: "lowca:wybraniec_dzikich_ostepow",
    level: 8,
    pathOptions: [
      "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
    ],
    certain: 1,
    at: "start",
    yes: "Energia +1 co turę",
    no: "Bez zmian",
    pays: "yes",
    daily: true,
  },
  {
    rule: "ability:cien:forma_cienia",
    class: "kaplan",
    level: 10,
    abilities: ["ability:cien:forma_cienia"],
    certain: 0,
    at: "start",
    yes: "Bez zmian",
    no: "Energia +1",
    pays: "no",
  },
  {
    rule: "ability:mistrzostwo_cieni:mroczne_serce",
    class: "lotr",
    level: 10,
    abilities: ["ability:mistrzostwo_cieni:mroczne_serce"],
    certain: 1,
    at: "start",
    yes: "Energia +1",
    no: "Bez zmian",
    pays: "yes",
  },
  {
    rule: "talent:czarnoksieznik:5:potega_samotnosci",
    class: "czarnoksieznik",
    level: 6,
    talents: ["talent:czarnoksieznik:5:potega_samotnosci"],
    certain: 1,
    at: "end",
    yes: "Bez zmian",
    no: "Energia +1",
    pays: "no",
  },
  {
    rule: "pathOption:lotr:blazen:1:jazda_na_monocyklu",
    class: "lotr:blazen",
    level: 5,
    pathOptions: ["pathOption:lotr:blazen:1:jazda_na_monocyklu"],
    certain: 1,
    at: "end",
    yes: "Energia +1",
    no: "Bez zmian",
    pays: "yes",
  },
  {
    rule: "pathOption:wojownik:gladiator:16:mistrz_areny",
    class: "wojownik:gladiator",
    level: 16,
    pathOptions: ["pathOption:wojownik:gladiator:16:mistrz_areny"],
    certain: 1,
    at: "end",
    yes: "Gniew +1",
    no: "Bez zmian",
    pays: "yes",
    gives: { rage: 1 },
    before: { rage: 1 },
  },
  {
    rule: "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow",
    class: "wojownik:dziki_barbarzynca",
    level: 22,
    pathOptions: ["pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow"],
    certain: 1,
    at: "start",
    yes: "Gniew +1",
    no: "Bez zmian",
    pays: "yes",
    gives: { rage: 1 },
    before: { rage: 1 },
  },
  {
    rule: "pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych",
    class: "mag:akolita_kultu_potepionych",
    level: 18,
    pathOptions: ["pathOption:mag:akolita_kultu_potepionych:18:armia_umarlych"],
    certain: 1,
    at: "start",
    yes: "Energia +1",
    no: "Bez zmian",
    pays: "yes",
  },
  {
    rule: "pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow",
    class: "kaplan:dziedzic_starozytnych",
    level: 17,
    pathOptions: ["pathOption:kaplan:dziedzic_starozytnych:17:armie_bogow"],
    certain: 1,
    at: "start",
    yes: "Energia +1",
    no: "Bez zmian",
    pays: "yes",
  },
  {
    rule: "pathOption:majster:inzynieria_plagi:12:duma_konstruktora",
    class: "majster:inzynieria_plagi",
    level: 12,
    pathOptions: ["pathOption:majster:inzynieria_plagi:12:duma_konstruktora"],
    certain: 1,
    at: "end",
    yes: "Zdrowie +1, Energia +1, Kondycja +1",
    no: "Bez zmian",
    pays: "yes",
    gives: { health: 1, energy: 1, stamina: 1 },
    before: { health: 1, energy: 1, stamina: 1 },
  },
];

interface CountedCase extends Who {
  name: string;
  rules: string[];
  before: ResourceValues;
  /** Pools after the fight's start, the first turn's start and its end. */
  begin: ResourceValues;
  start: ResourceValues;
  end: ResourceValues;
}

const berserk = {
  class: "wojownik",
  level: 10,
  abilities: [
    "ability:furia:ulepszony_stan_berserkera",
    "ability:furia:stan_berserkera",
  ],
  activeStanceId: "ability:furia:stan_berserkera",
};
const COUNTED: CountedCase[] = [
  {
    ...berserk,
    name: "Active Berserker at six rage",
    rules: [berserk.abilities[0]!],
    before: { health: 1, rage: 5 },
    begin: { health: 1 },
    start: { health: 1, rage: 6 },
    end: { health: 3 },
  },

  {
    name: "Gladiator with Zapas Gniewu",
    rules: [
      "talent:wojownik:15:zapas_gniewu",
      "pathOption:wojownik:gladiator:11:opt_2",
    ],
    class: "wojownik:gladiator",
    level: 15,
    talents: ["talent:wojownik:15:zapas_gniewu"],
    pathOptions: ["pathOption:wojownik:gladiator:11:opt_2"],
    before: { rage: 0 },
    begin: { rage: 4 },
    start: { rage: 5 },
    end: { rage: 5 },
  },
  {
    name: "Gladiator with his path's point alone",
    rules: ["pathOption:wojownik:gladiator:11:opt_2"],
    class: "wojownik:gladiator",
    level: 11,
    pathOptions: ["pathOption:wojownik:gladiator:11:opt_2"],
    before: { rage: 0 },
    begin: { rage: 1 },
    start: { rage: 2 },
    end: { rage: 2 },
  },
  {
    name: "Rycerz Śmierci",
    rules: [],
    class: "paladyn:rycerz_smierci",
    level: 10,
    abilities: [RUNIC],
    before: { energy: 1, runicPower: 0 },
    begin: { energy: 1, runicPower: 3 },
    start: { energy: 2, runicPower: 3 },
    end: { energy: 2, runicPower: 4 },
  },
  {
    name: "Rycerz Śmierci with Ostateczna moc",
    rules: ["pathOption:paladyn:rycerz_smierci:22:ostateczna_moc"],
    class: "paladyn:rycerz_smierci",
    level: 22,
    abilities: [RUNIC],
    pathOptions: ["pathOption:paladyn:rycerz_smierci:22:ostateczna_moc"],
    before: { energy: 1, runicPower: 0 },
    begin: { energy: 1, runicPower: 6 },
    start: { energy: 2, runicPower: 6 },
    end: { energy: 2, runicPower: 6 },
  },
  {
    name: "Drakkari at a third of their health",
    rules: ["ability:plemiona_trolli_trolle_drakkari:upor_polnocy"],
    race: "plemiona_trolli",
    class: "lowca",
    level: 5,
    abilities: ["ability:plemiona_trolli_trolle_drakkari:upor_polnocy"],
    before: { energy: 1, health: 1 },
    begin: { energy: 1 },
    start: { energy: 3 },
    end: { energy: 3 },
  },
  {
    name: "Dinomanta with Dar Gonka",
    rules: ["pathOption:druid:dinomanta:14:dar_gonka"],
    race: "plemiona_trolli",
    class: "druid:dinomanta",
    level: 14,
    pathOptions: ["pathOption:druid:dinomanta:14:dar_gonka"],
    before: { energy: 1, destinyPoints: 0 },
    begin: { energy: 1, destinyPoints: 1 },
    start: { energy: 2, destinyPoints: 1 },
    end: { energy: 2, destinyPoints: 1 },
  },
  {
    name: "Szaman raised by Water",
    rules: [`${WATER}#woda`],
    race: "orkowie",
    class: "szaman:kultysta_mlota_zmierzchu",
    level: 22,
    pathOptions: [WATER],
    grantChoices: { [`${WATER}/zywiol`]: "woda" },
    before: { energy: 1 },
    begin: { energy: 1 },
    start: { energy: 3 },
    end: { energy: 3 },
  },
];

it("covers every rule there is", () => {
  expect(
    [
      ...ASKED.map(({ rule }) => rule),
      ...new Set(COUNTED.flatMap(({ rules }) => rules)),
    ].sort(),
  ).toEqual(RENEWAL_RULES.map(({ id }) => id).sort());
});

describe.each(COUNTED)("$name", ({ before, begin, start, end, ...who }) => {
  it("gets its points without a question", () => {
    const fight = fightOf(who, before);
    fight.begin();
    expect(fight.pools()).toMatchObject(begin);
    fight.startTurn();
    expect(fight.pools()).toMatchObject(start);
    fight.endTurn();
    expect(fight.pools()).toMatchObject(end);
    expect(fight.ask()).toBeUndefined();
  });
});

describe.each(ASKED)("$rule", (who) => {
  const { rule, certain, at, pays, daily } = who;
  const { gives = { energy: 1 }, before = { energy: 1 } } = who;
  const paid = Object.keys(gives) as (keyof ResourceValues)[];
  /** `before` with the certain points of so many turns and so many paid answers. Kondycja never grows by itself. */
  const poolsAfter = (turns: number, answers: number) =>
    Object.fromEntries(
      paid.map((pool) => [
        pool,
        (before[pool] ?? 0) +
          (pool === "energy" || pool === "rage" ? certain * turns : 0) +
          (gives[pool] ?? 0) * answers,
      ]),
    );
  /** Up to the moment the question is about, in the first turn. */
  const toTheQuestion = () => {
    const fight = fightOf(who, before);
    fight.begin();
    expect(fight.ask()?.id).toBe(daily ? rule : undefined);
    fight.startTurn();
    if (at === "end") {
      expect(fight.ask()).toBeUndefined();
      fight.endTurn();
    }
    expect(fight.pools()).toMatchObject(poolsAfter(1, 0));
    return fight;
  };

  it("asks and says what each answer gives", () => {
    const text = toTheQuestion().text();
    expect(text).toMatchObject({ ruleId: rule, yes: who.yes, no: who.no });
    expect(text?.question).toMatch(/^Czy .+\?$/);
    expect(text?.source).toBeTruthy();
  });

  it("adds the points for the paying answer, once", () => {
    const fight = toTheQuestion();
    fight.answer(rule, pays === "yes");
    expect(fight.pools()).toMatchObject(poolsAfter(1, 1));
    expect(fight.ask()).toBeUndefined();
    fight.answer(rule, pays === "yes");
    expect(fight.pools()).toMatchObject(poolsAfter(1, 1));
  });

  it("adds nothing for the other answer", () => {
    const fight = toTheQuestion();
    fight.answer(rule, pays !== "yes");
    expect(fight.pools()).toMatchObject(poolsAfter(1, 0));
    expect(fight.ask()).toBeUndefined();
  });

  it(daily
    ? "counts by itself in the next turn"
    : "asks again in the next turn, and pays again", () => {
    const fight = toTheQuestion();
    fight.answer(rule, pays === "yes");
    if (at === "start") fight.endTurn();
    fight.startTurn();
    if (at === "end") fight.endTurn();
    if (daily) {
      expect(fight.ask()).toBeUndefined();
    } else {
      expect(fight.ask()?.id).toBe(rule);
      expect(fight.pools()).toMatchObject(poolsAfter(2, 1));
      fight.answer(rule, pays === "yes");
    }
    expect(fight.pools()).toMatchObject(poolsAfter(2, 2));
  });

  it("does not ask about points that would not fit", () => {
    const max = fightOf(who, {}).max();
    const full = Object.fromEntries(
      paid.map((pool) => [
        pool,
        (max as ResourceValues | null)?.[pool] ?? Number.NaN,
      ]),
    );
    const fight = fightOf(who, { ...before, ...full });
    fight.begin();
    if (daily) fight.answer(rule, true);
    fight.startTurn();
    fight.endTurn();
    expect(fight.ask()).toBeUndefined();
    expect(fight.pools()).toMatchObject(full);
  });
});

it("Ulepszony Stan Berserkera is not asked about below 6 Gniewu", () => {
  const fight = fightOf(berserk, { health: 1, rage: 4 });
  fight.begin();
  fight.startTurn();
  fight.endTurn();
  expect(fight.pools().rage).toBe(5);
  expect(fight.ask()).toBeUndefined();
});

it("does not heal or ask for an inactive stance on a current sheet", () => {
  const fight = fightOf(
    { ...berserk, activeStanceId: undefined },
    { health: 1, rage: 6 },
  );
  fight.begin();
  fight.startTurn();
  fight.endTurn();
  expect(fight.pools().health).toBe(1);
  expect(fight.ask()).toBeUndefined();
});

it("offers only owned holds and uses the effective turn cooldown", async () => {
  const { ENERGY_HOLDS, parseAction, holdTurns } = await import(
    "@wrpg/campaign"
  );
  const { HANDBOOK_ENTRIES } = await import("@wrpg/handbook");
  const { reminderOptions } = await import("./TurnReminders");
  const { deriveCharacter } = await import("@/domain/engine/characterDerived");
  for (const [abilityId] of ENERGY_HOLDS) {
    const entry = HANDBOOK_ENTRIES.find((e) => e.id === abilityId);
    if (entry?.kind !== "ability") throw Error(abilityId);
    expect([entry.text, entry.fields?.Koszt].join(" "), abilityId).toMatch(
      /regenerac/i,
    );
    expect(
      parseAction({
        type: "setTurnTimer",
        participantId: "a",
        timer: { kind: "hold", abilityId, turns: holdTurns(abilityId) },
      }),
    ).toBeTruthy();
  }
  const abilities = [
    "ability:powietrze:furia_burzy",
    "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
  ];
  const options = reminderOptions(
    deriveCharacter(characterOf({ class: "szaman", level: 10, abilities })),
  );
  expect(options).toContainEqual({
    abilityId: abilities[0],
    kind: "hold",
    turns: 3,
  });
  expect(options).toContainEqual({
    abilityId: abilities[1],
    kind: "cooldown",
    turns: 4,
  });
  expect(options.some((t) => t.abilityId === "ability:cien:siec_mysli")).toBe(
    false,
  );
});

it("uses the same turn limits, reminder expiry and hold rules at a one-person table", () => {
  const character = withResourceValues(
    characterOf({ class: "szaman", level: 5 }),
    { energy: 0 },
  );
  let game = soloStep(soloTable, character, { type: "startCombat" });
  const participantId = game.state.combat?.activeId;
  if (!participantId) throw Error("no solo participant");
  const abilityId = "ability:powietrze:furia_burzy";
  for (const kind of ["hold", "cooldown"] as const)
    game = soloStep(game.state, game.character, {
      type: "setTurnTimer",
      participantId,
      timer: { kind, abilityId, turns: 3 },
    });
  const before = game.character.resources.energy?.current;
  for (let round = 1; round <= 3; round++) {
    const end = { type: "endTurn" as const, round, activeId: participantId };
    game = soloStep(game.state, game.character, end);
    expect(soloStep(game.state, game.character, end)).toEqual(game);
    expect(game.character.resources.energy?.current).toBe(before);
  }
  expect(game.state.participants[0]?.renewal?.ready).toEqual([abilityId]);
  game = soloStep(game.state, game.character, {
    type: "endTurn",
    round: 4,
    activeId: participantId,
  });
  expect(game.character.resources.energy?.current).toBe((before ?? 0) + 1);
  expect(
    soloStep(game.state, game.character, { type: "endCombat" }).state
      .participants[0]?.renewal?.timers,
  ).toBeUndefined();
});
