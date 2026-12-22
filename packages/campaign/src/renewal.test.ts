/** What each moment of a fight and of a rest gives back, with the handbook's rules on top of the pools' own. */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Elapsed,
  MAX_TIME_MINUTES,
  type RenewalFacts,
  answerStep,
  fightEndValues,
  fightStartStep,
  openQuestions,
  parseTimePassed,
  renewalFacts,
  timePassedValues,
  turnEndStep,
  turnStartStep,
} from "./renewal.ts";
import { type ResourceLimits, isRagePool } from "./resources.ts";
import type { Participant } from "./state.ts";

const limits = { health: 20, energy: 15, stamina: 100, preparationPoints: 4 };
const resting = {
  resources: { health: -2, energy: 3, stamina: 25, preparationPoints: 1 },
};
const raging = {
  resources: { ...resting.resources, energyName: "Punkty GNIEWU" },
};

const facts = (
  character: unknown,
  max: ResourceLimits | null = limits,
  ids: string[] = [],
) => renewalFacts(character, max, ids) as RenewalFacts;
const fightEnd = (character: unknown) => fightEndValues(facts(character));
const rest = (
  character: unknown,
  max: ResourceLimits | null,
  elapsed: Elapsed,
) => timePassedValues(facts(character, max), elapsed);

/** A character with this much, owning these entries. */
const pool = (
  resources: Record<string, unknown>,
  ids: string[] = [],
  max: Partial<ResourceLimits> = {},
) =>
  facts(
    { resources: { health: 20, energy: 3, stamina: 9, ...resources } },
    { ...limits, ...max },
    ids,
  );
type Subject = Pick<Participant, "renewal">;
const startValues = (subject: Subject, f: RenewalFacts) =>
  turnStartStep(subject, f, 1).values;
/** Half an hour of rest, resources that fill by themselves left out. */
const halfHour = (f: RenewalFacts) => {
  const { stamina: _stamina, ...values } = timePassedValues(f, {
    minutes: 30,
    newDay: false,
  });
  return values;
};
const endValues = (subject: Subject, f: RenewalFacts) =>
  turnEndStep(subject, f).values;

const TEMPERAMENT_MAX = { secondPool: 6 };

test("both pools of a character renew by their own rules", () => {
  const warrior = pool({ energyName: "Gniew", secondPool: 2 }, [], {
    secondPool: 6,
  });
  assert.deepEqual(startValues({}, warrior), { energy: 4, secondPool: 3 });
  assert.deepEqual(fightEndValues(warrior), { energy: 0 });
  assert.deepEqual(halfHour(warrior), { energy: 0, secondPool: 6 });

  // „Temperament” has no point at the turn's start; „Gniew” and „Zasoby Mórz” do.
  const rogue = { energyName: "Energia", secondPool: 2 };
  assert.deepEqual(startValues({}, pool(rogue, [], TEMPERAMENT_MAX)), {
    energy: 4,
  });
  for (const id of [
    "ability:furia:gniew",
    "ability:ksiega_harpunnika:zasoby_morz",
  ])
    assert.deepEqual(startValues({}, pool(rogue, [id], TEMPERAMENT_MAX)), {
      energy: 4,
      secondPool: 3,
    });
  assert.deepEqual(fightEndValues(pool(rogue)), { secondPool: 0 });
});

test("the extra resource keeps its own rules beside both pools", () => {
  const knight = pool(
    {
      energyName: "Gniew",
      secondPool: 1,
      other: { name: "Triumf", current: 1 },
    },
    ["ability:orez:triumf"],
    { secondPool: 6, other: 3 },
  );
  assert.deepEqual(knight.pools, {
    rage: "energy",
    energy: "secondPool",
    triumph: "other",
  });
  assert.deepEqual(halfHour(knight), { energy: 0, secondPool: 6, other: 2 });
});

test("a point of the main pool goes to one pool, a point of Energia to Energia", () => {
  const warrior = (ids: string[]) =>
    pool({ health: 5, energyName: "Gniew", secondPool: 1 }, ids, {
      secondPool: 6,
    });
  assert.deepEqual(
    startValues(
      {},
      warrior(["ability:plemiona_trolli_trolle_drakkari:upor_polnocy"]),
    ),
    { energy: 5, secondPool: 2 },
  );
  assert.deepEqual(
    startValues(
      { renewal: { answers: { "ability:pandareni:wielki_apetyt": true } } },
      warrior(["ability:pandareni:wielki_apetyt"]),
    ),
    { energy: 4, secondPool: 3 },
  );
});

const FORM = "ability:cien:forma_cienia";
const HEART = "ability:mistrzostwo_cieni:mroczne_serce";
const ALONE = "talent:czarnoksieznik:5:potega_samotnosci";
const APPETITE = "ability:pandareni:wielki_apetyt";
const GODDESS =
  "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini";
const STUBBORN = "ability:plemiona_trolli_trolle_drakkari:upor_polnocy";
const GNIEW = "ability:furia:gniew";

test("starting a turn gives one energy or rage without reducing an above-cap value", () => {
  const start = (character: unknown, max: ResourceLimits | null) =>
    startValues({}, facts(character, max));
  assert.deepEqual(start(resting, limits), { energy: 4 });
  assert.deepEqual(start(resting, { ...limits, energy: 3 }), {});
  assert.deepEqual(start(resting, { ...limits, energy: 2 }), {});
  assert.deepEqual(start(raging, limits), { energy: 4 });
  assert.deepEqual(start(resting, null), { energy: 4 });
});

test("a turn is counted once per round and remembers what it gave", () => {
  const first = turnStartStep({}, pool({}), 2);
  assert.deepEqual(first.values, { energy: 4 });
  assert.deepEqual(first.renewal, { round: 2, gained: { energy: 1 } });
  assert.deepEqual(turnStartStep(first, pool({ energy: 4 }), 2).values, {});
  assert.deepEqual(turnStartStep(first, pool({ energy: 4 }), 3).values, {
    energy: 5,
  });
  // A full pool gained nothing, so there is nothing to tell.
  assert.equal(
    turnStartStep({}, pool({ energy: 15 }), 1).renewal.gained,
    undefined,
  );
  assert.equal(turnEndStep(first, pool({})).renewal.gained, undefined);
});

test("a fight opens with the handbook's rage once, before the first turn's own point", () => {
  const ids = [
    "talent:wojownik:15:zapas_gniewu",
    "pathOption:wojownik:gladiator:11:opt_2",
  ];
  const rage = (energy: number) => pool({ energy, energyName: "Gniew" }, ids);
  const opened = fightStartStep({}, rage(0));
  assert.deepEqual(opened.values, { energy: 4 });
  assert.deepEqual(fightStartStep(opened, rage(4)).values, {});
  assert.deepEqual(turnStartStep(opened, rage(4), 1).values, { energy: 5 });
});

test("runic power opens at half, or full with the path's rule, and grows at the end of a turn", () => {
  const runic = (current: number, ids: string[] = []) =>
    pool({ other: { name: "Moc Runiczna", current } }, ids, { other: 7 });
  assert.deepEqual(fightStartStep({}, runic(6)).values, { other: 3 });
  assert.deepEqual(
    fightStartStep(
      {},
      runic(0, ["pathOption:paladyn:rycerz_smierci:22:ostateczna_moc"]),
    ).values,
    { other: 7 },
  );
  assert.deepEqual(startValues({}, runic(3)), { energy: 4 });
  assert.deepEqual(endValues({}, runic(3)), { other: 4 });
});

test("a second pool renews like the main one, but bought-in rage only with its ability", () => {
  const second = (name: string, ids: string[] = []) =>
    pool({ energyName: "Energia", other: { name, current: 1 } }, ids, {
      other: 6,
    });
  assert.deepEqual(startValues({}, second("Gniew", [GNIEW])), {
    energy: 4,
    other: 2,
  });
  assert.deepEqual(startValues({}, second("Gniew")), { energy: 4 });
  assert.deepEqual(fightEndValues(second("Gniew")), { other: 0 });
  const knight = pool(
    { energyName: "Gniew", other: { name: "Energia", current: 1 } },
    [],
    { other: 6 },
  );
  assert.deepEqual(startValues({}, knight), { energy: 4, other: 2 });
  // Resources the player only named alike are left alone.
  assert.deepEqual(startValues({}, second("Kryształ energii")), { energy: 4 });
});

test("the Drakkari gain one more only at a third of their health", () => {
  const troll = (health: number) => pool({ health }, [STUBBORN]);
  assert.deepEqual(startValues({}, troll(7)), { energy: 4 });
  assert.deepEqual(startValues({}, troll(6)), { energy: 5 });
  const eighteen = pool({ health: 6 }, [STUBBORN], { health: 18 });
  assert.deepEqual(startValues({}, eighteen), { energy: 5 });
});

test("an unanswered question owes its turns, and a yes pays them once", () => {
  const panda = pool({}, [APPETITE]);
  const first = turnStartStep({}, panda, 1);
  assert.deepEqual(first.values, { energy: 4 });
  const second = turnStartStep(first, panda, 2);
  assert.deepEqual(second.renewal.owed, { [APPETITE]: 2 });

  const yes = answerStep(second, panda, APPETITE, true);
  assert.deepEqual(yes.values, { energy: 5 });
  assert.equal(yes.renewal.owed, undefined);
  assert.deepEqual(answerStep(yes, panda, APPETITE, true).values, {});
  // Two of the four turns are used up.
  assert.deepEqual(turnStartStep(yes, panda, 3).values, { energy: 5 });
  assert.equal(yes.renewal.used?.[APPETITE], 2);

  const no = answerStep(second, panda, APPETITE, false);
  assert.deepEqual(no.values, {});
  assert.deepEqual(turnStartStep(no, panda, 3).values, { energy: 4 });
});

test("the day's answer shapes every later turn and is not asked again", () => {
  const hunter = pool({}, [GODDESS]);
  assert.deepEqual(
    openQuestions({}, hunter).map(({ id }) => id),
    [GODDESS],
  );
  const { values, renewal } = answerStep({}, hunter, GODDESS, true);
  assert.deepEqual(values, {});
  assert.deepEqual(renewal, { answers: { [GODDESS]: true } });
  assert.deepEqual(openQuestions({ renewal }, hunter), []);
  assert.deepEqual(startValues({ renewal }, hunter), { energy: 5 });
});

test("a turn's question comes with every turn, pays its answer once and joins what the turn gave", () => {
  const rogue = pool({}, [HEART]);
  assert.deepEqual(openQuestions({}, rogue), []);
  const first = turnStartStep({}, rogue, 1);
  assert.deepEqual(first.values, { energy: 4 });
  assert.deepEqual(
    openQuestions(first, rogue).map(({ id }) => id),
    [HEART],
  );
  const renewed = pool({ energy: 4 }, [HEART]);
  const yes = answerStep(first, renewed, HEART, true);
  assert.deepEqual(yes.values, { energy: 5 });
  assert.deepEqual(yes.renewal, { round: 1, gained: { energy: 2 } });
  assert.deepEqual(answerStep(yes, renewed, HEART, true).values, {});
  assert.deepEqual(answerStep(first, renewed, HEART, false).values, {});
  assert.deepEqual(turnStartStep(yes, renewed, 2).renewal.owed, { [HEART]: 1 });
});

test("a turn's question is left out when the certain point fills the pool", () => {
  const rogue = pool({ energy: 14 }, [HEART]);
  assert.equal(turnStartStep({}, rogue, 1).renewal.owed, undefined);
});

test("Forma Cienia holds the natural point until the player says they are not in it", () => {
  const priest = pool({}, [FORM]);
  const start = turnStartStep({}, priest, 1);
  assert.deepEqual(start.values, {});
  assert.deepEqual(answerStep(start, priest, FORM, true).values, {});
  assert.deepEqual(answerStep(start, priest, FORM, false).values, {
    energy: 4,
  });
  // A second pool is not held, and Gniew that replaced Energia is.
  const both = pool({ other: { name: "Gniew", current: 0 } }, [FORM, GNIEW], {
    other: 6,
  });
  assert.deepEqual(startValues({}, both), { other: 1 });
  assert.deepEqual(startValues({}, pool({ energyName: "Gniew" }, [FORM])), {});
});

test("once an answer fills the pool, the turn's other question is dropped", () => {
  const priest = pool({ energy: 14 }, [FORM, HEART]);
  const start = turnStartStep({}, priest, 1);
  assert.deepEqual(start.renewal.owed, { [FORM]: 1, [HEART]: 1 });
  const paid = answerStep(start, priest, FORM, false);
  assert.deepEqual(paid.values, { energy: 15 });
  assert.equal(paid.renewal.owed, undefined);
});

test("a question of the turn's end waits after the turn has passed on", () => {
  const warlock = pool({}, [ALONE]);
  const start = turnStartStep({}, warlock, 1);
  assert.equal(start.renewal.owed, undefined);
  const end = turnEndStep(start, warlock);
  assert.deepEqual(end.renewal.owed, { [ALONE]: 1 });
  // "No Demon" is the answer that gives.
  assert.deepEqual(answerStep(end, warlock, ALONE, false), {
    values: { energy: 4 },
    renewal: { round: 1 },
  });
  assert.deepEqual(answerStep(end, warlock, ALONE, true).values, {});
});

test("short rests add up to the health and triumph of a long one", () => {
  const warrior = pool(
    { health: 5, energyName: "Gniew", other: { name: "Triumf", current: 0 } },
    ["ability:orez:triumf"],
    { other: 9 },
  );
  const minutes = (count: number, clock: number) =>
    timePassedValues(warrior, { minutes: count, newDay: false }, clock);
  assert.equal(minutes(20, 0).other, undefined);
  assert.equal(minutes(20, 20).other, 1);
  assert.equal(minutes(60, 6 * 60).health, undefined);
  assert.equal(minutes(60, 7 * 60).health, 6);
});

test("a new session alone brings back destiny", () => {
  const spent = pool({ destinyPoints: 0 }, [], { destinyPoints: 3 });
  const elapsed = { minutes: 0, newDay: false, newSession: true };
  assert.deepEqual(parseTimePassed(elapsed), elapsed);
  assert.deepEqual(timePassedValues(spent, elapsed), { destinyPoints: 3 });
});

test("ending a fight clears positive rage and leaves normal energy alone", () => {
  assert.equal(isRagePool(raging), true);
  assert.equal(isRagePool(resting), false);
  assert.deepEqual(fightEnd(raging), { energy: 0 });
  assert.deepEqual(fightEnd(resting), {});
  assert.deepEqual(
    fightEnd({ resources: { ...raging.resources, energy: 0 } }),
    {},
  );
});

test("rest restores energy and stamina within caps, and health in eight-hour steps", () => {
  assert.deepEqual(rest(resting, limits, { minutes: 1, newDay: false }), {
    energy: 13,
    stamina: 26,
  });
  assert.deepEqual(rest(resting, limits, { minutes: 60, newDay: false }), {
    energy: 15,
    stamina: 85,
  });
  assert.deepEqual(
    rest(resting, { ...limits, stamina: 80 }, { minutes: 60, newDay: false }),
    { energy: 15, stamina: 80 },
  );
  assert.deepEqual(rest(resting, limits, { minutes: 480, newDay: false }), {
    energy: 15,
    stamina: 100,
    health: -1,
  });
});

test("rest resets rage and a new day refills preparation without reducing other values", () => {
  const day = { minutes: 60, newDay: true };
  assert.deepEqual(rest(raging, limits, day), {
    energy: 0,
    stamina: 85,
    preparationPoints: 4,
  });
  assert.deepEqual(rest(raging, null, day), { energy: 0 });
  assert.deepEqual(rest(resting, null, day), {});
  assert.deepEqual(
    rest(
      {
        resources: {
          health: 20,
          energy: 16,
          stamina: 101,
          preparationPoints: 5,
        },
      },
      limits,
      { minutes: 480, newDay: true },
    ),
    {},
  );
});

test("parses elapsed minutes and defaults to the same day", () => {
  assert.deepEqual(parseTimePassed({ minutes: 1 }), {
    minutes: 1,
    newDay: false,
  });
  assert.deepEqual(
    parseTimePassed({ minutes: MAX_TIME_MINUTES, newDay: true }),
    { minutes: MAX_TIME_MINUTES, newDay: true },
  );
  for (const body of [
    {},
    null,
    { minutes: 0 },
    { minutes: 1.5 },
    { minutes: MAX_TIME_MINUTES + 1 },
    { minutes: "1" },
    { minutes: 1, newDay: null },
    { minutes: 1, newDay: "false" },
  ])
    assert.equal(parseTimePassed(body), null, JSON.stringify(body));
});
