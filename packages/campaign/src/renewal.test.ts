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
  parseTimePassed,
  renewalFacts,
  timePassedValues,
  turnEndStep,
  turnLines,
  turnStartStep,
} from "./renewal.ts";
import { RENEWAL_RULES } from "./renewalRules.ts";
import { type ResourceLimits, isRagePool } from "./resources.ts";
import type { Participant, RenewalState } from "./state.ts";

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
) => timePassedValues({}, facts(character, max), elapsed);

/** A character with this much, and the renewal it has switched on. */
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
const marked = (...ids: string[]): RenewalState => ({
  on: ids.map((id) => {
    const times = RENEWAL_RULES.find((rule) => rule.id === id)?.times;
    return { id, ...(times ? { left: times } : {}) };
  }),
});
type Subject = Pick<Participant, "renewal" | "turnRenewal">;
const startValues = (subject: Subject, f: RenewalFacts) =>
  turnStartStep(subject, f, 1).values;
const endValues = (subject: Subject, f: RenewalFacts) =>
  turnEndStep(subject, f).values;

const WEB = "ability:cien:siec_mysli";
const PORTAL = "ability:ksiega_mocy_tajemnych:portal";
const FORM = "ability:cien:forma_cienia";
const VOID = "ability:cien:forma_cienia#pustka";
const ADRENALINE = "ability:walka:naplyw_adrenaliny";
const FRENZY = "pathOption:wojownik:berserker:23:niepohamowany_szal";
const APPETITE = "ability:pandareni:wielki_apetyt";
const CAKE = "recipe:gotowanie_pyszny_czekoladowy_tort";
const STUBBORN = "ability:plemiona_trolli_trolle_drakkari:upor_polnocy";
const GNIEW = "ability:furia:gniew";
const AMPLIFIER =
  "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4";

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

test("blocks stop the natural point, the whole turn start, or every gain", () => {
  const plus = ADRENALINE;
  assert.deepEqual(startValues({ renewal: marked(WEB) }, pool({})), {});
  assert.deepEqual(startValues({ renewal: marked(WEB, plus) }, pool({})), {
    energy: 5,
  });
  assert.deepEqual(startValues({ renewal: marked(FORM, plus) }, pool({})), {});
  const totem = "ability:woda:totem_przeplywu_many";
  assert.deepEqual(endValues({ renewal: marked(FORM, totem) }, pool({})), {
    energy: 4,
  });
  assert.deepEqual(endValues({ renewal: marked(PORTAL, totem) }, pool({})), {});
  // A block of Energia does not touch a second pool of Gniew, and stops Gniew that replaced Energia.
  const both = pool({ other: { name: "Gniew", current: 0 } }, [GNIEW], {
    other: 6,
  });
  assert.deepEqual(startValues({ renewal: marked(WEB) }, both), { other: 1 });
  const warrior = pool({ energyName: "Gniew" });
  assert.deepEqual(startValues({ renewal: marked(WEB) }, warrior), {});
});

test("an upkeep takes points down to zero, and the void form then takes health", () => {
  const aura = marked("ability:ksiega_magii_chaosu:aura_plomieni");
  assert.deepEqual(startValues({ renewal: aura }, pool({})), {});
  assert.deepEqual(
    startValues(
      { renewal: marked("ability:powietrze:burza_z_piorunami") },
      pool({ energy: 1 }),
    ),
    { energy: 0 },
  );
  assert.deepEqual(startValues({ renewal: marked(VOID) }, pool({})), {
    energy: 2,
  });
  assert.deepEqual(
    startValues({ renewal: marked(VOID) }, pool({ energy: 0 })),
    { health: 19 },
  );
});

test("doublings come last and touch only their own source", () => {
  const rage = pool({ energyName: "Gniew", health: 1 }, [STUBBORN]);
  assert.deepEqual(startValues({ renewal: marked(FRENZY) }, rage), {
    energy: 7,
  });
  assert.deepEqual(
    startValues({ renewal: marked(AMPLIFIER, ADRENALINE) }, pool({})),
    { energy: 8 },
  );
  assert.deepEqual(
    startValues({ renewal: marked(`${AMPLIFIER}#ladunki`) }, pool({})),
    { energy: 5 },
  );
});

test("a timed effect works its number of turns and goes out by itself", () => {
  let subject: Subject = { renewal: marked(ADRENALINE) };
  const seen: (number | undefined)[] = [];
  for (let round = 1; round <= 4; round++) {
    const step = turnStartStep(subject, pool({}), round);
    seen.push(step.values.energy);
    subject = turnEndStep(step, pool({}));
  }
  assert.deepEqual(seen, [6, 6, 6, 4]);
  assert.equal(subject.renewal?.on, undefined);
});

test("bonuses for the first turns wait for a pool that is not full", () => {
  let subject: Subject = { renewal: marked(CAKE) };
  const seen: (number | undefined)[] = [];
  for (const [index, energy] of [15, 3, 3, 3, 3].entries()) {
    const step = turnStartStep(subject, pool({ energy }), index + 1);
    seen.push(step.values.energy);
    subject = step;
  }
  assert.deepEqual(seen, [undefined, 5, 5, 5, 4]);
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

test("a number typed by hand replaces the main pool's turn start and nothing else", () => {
  const subject = { turnRenewal: 2, renewal: marked(WEB, ADRENALINE) };
  assert.deepEqual(turnLines("start", subject, pool({})), [
    { id: "manual", field: "energy", amount: 2 },
  ]);
  assert.deepEqual(startValues({ turnRenewal: 0 }, pool({})), {});
});

test("a rest respects effects that stop or multiply it", () => {
  const hour = { minutes: 60, newDay: true };
  const tired = pool({ stamina: 9, preparationPoints: 0 });
  const after = (id: string) =>
    timePassedValues({ renewal: marked(id) }, tired, hour);
  assert.deepEqual(after("ability:woda:banka"), {
    stamina: 69,
    preparationPoints: 4,
  });
  assert.deepEqual(
    after("ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz"),
    {
      energy: 15,
    },
  );
  assert.equal(
    after("pathOption:kaplan:kaplan_uczty:1:blogoslawiony_posilek").stamina,
    100,
  );
});

test("short rests add up to the health and triumph of a long one", () => {
  const warrior = pool(
    { health: 5, energyName: "Gniew", other: { name: "Triumf", current: 0 } },
    ["ability:orez:triumf"],
    { other: 9 },
  );
  const minutes = (count: number, clock: number) =>
    timePassedValues({}, warrior, { minutes: count, newDay: false }, clock);
  assert.equal(minutes(20, 0).other, undefined);
  assert.equal(minutes(20, 20).other, 1);
  assert.equal(minutes(60, 6 * 60).health, undefined);
  assert.equal(minutes(60, 7 * 60).health, 6);
});

test("a new session alone brings back destiny", () => {
  const spent = pool({ destinyPoints: 0 }, [], { destinyPoints: 3 });
  const elapsed = { minutes: 0, newDay: false, newSession: true };
  assert.deepEqual(parseTimePassed(elapsed), elapsed);
  assert.deepEqual(timePassedValues({}, spent, elapsed), { destinyPoints: 3 });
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
