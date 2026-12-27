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
import type { ResourceLimits } from "./resources.ts";
import type { Participant } from "./state.ts";

const limits = { health: 20, energy: 15, stamina: 100, preparationPoints: 4 };
const resting = {
  resources: { health: -2, energy: 3, stamina: 25, preparationPoints: 1 },
};
const raging = {
  resources: { health: -2, rage: 3, stamina: 25, preparationPoints: 1 },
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

const GNIEW = "ability:furia:gniew";
/** A warrior: Gniew and no Energia, unless `resources` or `max` give it. */
const warrior = (
  resources: Record<string, unknown> = {},
  ids: string[] = [],
  max: Partial<ResourceLimits> = {},
) =>
  pool({ energy: undefined, rage: 3, ...resources }, [GNIEW, ...ids], {
    energy: undefined,
    rage: 15,
    ...max,
  });

test("both pools of a character renew by their own rules", () => {
  const knight = warrior({ energy: 2 }, [], { energy: 6 });
  assert.deepEqual(startValues({}, knight), { energy: 3, rage: 4 });
  assert.deepEqual(fightEndValues(knight), { rage: 0 });
  assert.deepEqual(halfHour(knight), { rage: 0, energy: 6 });

  // „Temperament” has no point at the turn's start; „Gniew” and „Zasoby Mórz” do.
  const rogue = (...ids: string[]) => pool({ rage: 2 }, ids, { rage: 6 });
  assert.deepEqual(startValues({}, rogue()), { energy: 4 });
  for (const id of [GNIEW, "ability:ksiega_harpunnika:zasoby_morz"])
    assert.deepEqual(startValues({}, rogue(id)), { energy: 4, rage: 3 });
  assert.deepEqual(fightEndValues(rogue()), { rage: 0 });
});

test("Triumf keeps its own rules beside both pools", () => {
  const knight = warrior({ energy: 1, triumph: 1 }, [], {
    energy: 6,
    triumph: 3,
  });
  assert.deepEqual(halfHour(knight), { rage: 0, energy: 6, triumph: 2 });
});

test("a rule about Energia never touches Gniew, and one about both raises what grows by itself", () => {
  const appetite = { renewal: { answers: { [APPETITE]: true } } };
  assert.deepEqual(startValues(appetite, warrior({}, [APPETITE])), { rage: 4 });
  assert.deepEqual(
    startValues(appetite, warrior({ energy: 1 }, [APPETITE], { energy: 6 })),
    { energy: 3, rage: 4 },
  );
  const hurt = { health: 5 };
  assert.deepEqual(startValues({}, warrior(hurt, [STUBBORN])), { rage: 5 });
  assert.deepEqual(
    startValues({}, warrior({ ...hurt, energy: 1 }, [STUBBORN], { energy: 6 })),
    { energy: 3, rage: 5 },
  );
  // „Temperament” does not grow by itself, so there is nothing to raise.
  assert.deepEqual(
    startValues({}, pool({ ...hurt, rage: 2 }, [STUBBORN], { rage: 6 })),
    { energy: 5 },
  );
});

const FORM = "ability:cien:forma_cienia";
const HEART = "ability:mistrzostwo_cieni:mroczne_serce";
const ALONE = "talent:czarnoksieznik:5:potega_samotnosci";
const APPETITE = "ability:pandareni:wielki_apetyt";
const GODDESS =
  "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini";
const STUBBORN = "ability:plemiona_trolli_trolle_drakkari:upor_polnocy";

test("starting a turn gives one energy without reducing an above-cap value", () => {
  const start = (character: unknown, max: ResourceLimits | null) =>
    startValues({}, facts(character, max));
  assert.deepEqual(start(resting, limits), { energy: 4 });
  assert.deepEqual(start(resting, { ...limits, energy: 3 }), {});
  assert.deepEqual(start(resting, { ...limits, energy: 2 }), {});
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
  const rage = (current: number) => warrior({ rage: current }, ids);
  const opened = fightStartStep({}, rage(0));
  assert.deepEqual(opened.values, { rage: 4 });
  assert.deepEqual(fightStartStep(opened, rage(4)).values, {});
  assert.deepEqual(turnStartStep(opened, rage(4), 1).values, { rage: 5 });
});

test("runic power opens at half, or full with the path's rule, and grows at the end of a turn", () => {
  const runic = (current: number, ids: string[] = []) =>
    pool({ runicPower: current }, ids, { runicPower: 7 });
  assert.deepEqual(fightStartStep({}, runic(6)).values, { runicPower: 3 });
  assert.deepEqual(
    fightStartStep(
      {},
      runic(0, ["pathOption:paladyn:rycerz_smierci:22:ostateczna_moc"]),
    ).values,
    { runicPower: 7 },
  );
  assert.deepEqual(startValues({}, runic(3)), { energy: 4 });
  assert.deepEqual(endValues({}, runic(3)), { runicPower: 4 });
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
  // It holds only Energia ("wstrzymuje regenerację Energii").
  const both = warrior({ energy: 3 }, [FORM], { energy: 6 });
  assert.deepEqual(startValues({}, both), { rage: 4 });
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
  const tired = warrior({ health: 5, triumph: 0 }, [], { triumph: 9 });
  const minutes = (count: number, clock: number) =>
    timePassedValues(tired, { minutes: count, newDay: false }, clock);
  assert.equal(minutes(20, 0).triumph, undefined);
  assert.equal(minutes(20, 20).triumph, 1);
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
  assert.deepEqual(fightEnd(raging), { rage: 0 });
  assert.deepEqual(fightEnd(resting), {});
  assert.deepEqual(
    fightEnd({ resources: { ...raging.resources, rage: 0 } }),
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
    rage: 0,
    stamina: 85,
    preparationPoints: 4,
  });
  assert.deepEqual(rest(raging, null, day), { rage: 0 });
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

test("holds suppress only natural energy, overlap and expire once per own turn", () => {
  const priest = pool({ energy: 1, rage: 1 }, [FORM, "ability:furia:gniew"]);
  const first = turnStartStep(
    {
      renewal: {
        timers: [
          {
            kind: "hold",
            abilityId: "ability:powietrze:furia_burzy",
            turns: 3,
          },
          { kind: "hold", abilityId: "ability:cien:siec_mysli", turns: 1 },
          {
            kind: "cooldown",
            abilityId: "ability:orez:heroiczny_cios",
            turns: 2,
          },
        ],
      },
    },
    priest,
    1,
  );
  assert.deepEqual(first.values, { rage: 2 });
  assert.deepEqual(openQuestions(first, priest), []);
  assert.deepEqual(turnStartStep(first, priest, 1).renewal, first.renewal);
  const second = turnStartStep(first, priest, 2);
  assert.deepEqual(second.renewal.ready, ["ability:orez:heroiczny_cios"]);
  const third = turnStartStep(second, priest, 3);
  assert.equal(third.renewal.ready, undefined);
  assert.equal(third.renewal.timers, undefined);
  assert.deepEqual(openQuestions(third, priest), []);
  assert.equal(
    openQuestions(turnStartStep(third, priest, 4), priest)[0]?.id,
    FORM,
  );
});
test("changing a daily answer neither replays gains nor resets the turn limit", () => {
  const panda = pool({ energy: 1 }, [APPETITE]);
  const paid = answerStep(turnStartStep({}, panda, 1), panda, APPETITE, true);
  const off = answerStep(paid, panda, APPETITE, false);
  assert.deepEqual(off.values, {});
  assert.deepEqual(turnStartStep(off, panda, 2).values, { energy: 2 });
  const on = answerStep(off, panda, APPETITE, true);
  assert.deepEqual(on.values, {});
  assert.deepEqual(on.renewal.used, paid.renewal.used);
  assert.deepEqual(turnStartStep(on, panda, 2).values, { energy: 3 });
});
