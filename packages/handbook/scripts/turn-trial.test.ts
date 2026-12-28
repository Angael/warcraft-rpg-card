/** Real entries and physical-roll decisions, including corrections after a turn boundary. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { HANDBOOK_ENTRIES } from "../src/catalog.ts";
import {
  type Choice,
  type Decision,
  type Setup,
  price,
  relevantOutcomes,
  replay,
} from "../src/turnTrial.ts";

const entries = new Map(HANDBOOK_ENTRIES.map((e) => [e.id, e]));
function entry(id: string) {
  const e = entries.get(`ability:${id}`);
  assert.ok(e?.kind === "ability", id);
  return e;
}
const setup: Setup = {
  initial: {
    energy: 16,
    health: 20,
    rage: 7,
    voltage: 2,
    runicPower: 7,
    comboPoints: 5,
  },
  maxima: { energy: 18, rage: 10, voltage: 3 },
  owned: new Set(entries.keys()),
};
function cast(
  id: string,
  outcome: "success" | "fail" | "crit" | "hit" = "success",
  choice: Choice = {},
): Extract<Decision, { kind: "cast" }> {
  const attempt = price(entry(id), choice);
  assert.ok(attempt, id);
  return { kind: "cast", attempt, outcome };
}
const next = { kind: "nextTurn" } as const;
const end = { kind: "endFight" } as const;
const loa = "sethrakowie:dzieci_loa_blyskawic";
const damage = "swiatlo:oczyszczenie";

test("the selected price is atomic and unknown costs never fall back to zero", () => {
  const id = "zabojstwo:dobijajacy_strzal";
  assert.equal(price(entry(id)), undefined);
  assert.equal(price(entry(id), { variant: "energy" }), undefined);
  assert.equal(price(entry("ksiega_paktow:umowa_niesmiertelnosc")), undefined);
  const a = cast(id, "fail", { variant: "oneHanded" });
  const result = replay(setup, [a]);
  assert.equal(result.pools.energy, 13);
  assert.equal(result.pools.comboPoints, 1);
  assert.equal(result.spent, 3);
  assert.throws(() => replay(setup, [a, a]), /Insufficient comboPoints/);
  assert.equal(setup.initial.energy, 16);
  assert.equal(
    replay(setup, [cast("furia:wielocios", "fail", { variant: "twoHanded" })])
      .pools.rage,
    2,
  );
});
test("target count, mixed pools and scaled life respect the source", () => {
  const mind = entry("ksiega_dominacji:psychiczny_atak");
  assert.equal(price(mind, { INT: 39, targets: 4 }), undefined);
  assert.equal(price(mind, { INT: 39, targets: 2.5 }), undefined);
  assert.deepEqual(price(mind, { INT: 39, targets: 3 })?.cost, [
    { resource: "energy", amount: 6 },
  ]);
  const summon = cast("czarna_ksiega_smierci:ozywienie_zwlok", "fail", {
    SPT: 20,
    targets: 3,
  });
  const martyr = cast("swiatlo:swiatlo_meczennikow", "fail", { SPT: 20 });
  assert.match(
    entry("swiatlo:swiatlo_meczennikow").fields?.Koszt ?? "",
    /^2\+1\/20 SPT Życia$/,
  );
  const { pools } = replay(setup, [summon, martyr]);
  assert.equal(pools.energy, 13);
  assert.equal(pools.runicPower, 1);
  assert.equal(pools.health, 19);
});
test("only net expenditure gives a charge, and undo also reverses later charge consumption", () => {
  const success = cast(damage);
  const failure = cast(damage, "fail");
  assert.equal(replay(setup, [failure, next]).pools.voltage, 2);
  assert.equal(replay(setup, [success, next]).pools.voltage, 3);
  const history = [success, next, cast(loa)];
  assert.equal(replay(setup, history).pools.voltage, 0);
  assert.equal(replay(setup, history.slice(0, -1)).pools.voltage, 3);
  assert.throws(
    () => replay(setup, [failure, next, cast(loa)]),
    /Insufficient voltage/,
  );
  assert.equal(replay(setup, [success, next, end]).pools.voltage, 0);
  assert.equal(replay(setup, [failure]).pools.energy, 15);
  assert.equal(
    replay({ ...setup, owned: new Set([success.attempt.id]) }, [success, next])
      .pools.voltage,
    2,
  );
});
test("a missed roll, actual damage, a critical and a qualifying nearby death differ", () => {
  const basic = { kind: "basicMelee", dealtDamage: true } as const;
  const crit = {
    ...cast("ksiega_pojedynkow:w_slaby_punkt", "crit"),
    dealtDamage: true,
  };
  const hit = { ...crit, outcome: "hit" } as const;
  const enemy = {
    kind: "enemyDown",
    turnsSinceDamage: 2,
    distance: 5,
  } as const;
  const received = { kind: "damageTaken", amount: 2, berserker: true } as const;
  assert.equal(replay(setup, [{ ...basic, dealtDamage: false }]).pools.rage, 7);
  assert.equal(replay(setup, [basic]).pools.rage, 8);
  assert.equal(replay(setup, [hit]).pools.rage, 5);
  assert.equal(replay(setup, [crit]).pools.rage, 6);
  assert.equal(replay(setup, [crit, { ...enemy, distance: 6 }]).pools.rage, 6);
  assert.equal(replay(setup, [crit, enemy, received]).pools.rage, 9);
  assert.equal(replay(setup, [basic, enemy, received]).pools.rage, 10);
  assert.equal(replay(setup, [basic, enemy]).pools.health, 20);
  assert.equal(
    replay(setup, [{ ...received, berserker: false }]).pools.rage,
    7,
  );
});
test("retries after failure follow the limit, including a free action", () => {
  const free = cast("przetrwanie:pokrojenie", "fail");
  assert.deepEqual(relevantOutcomes(free.attempt), []);
  assert.doesNotThrow(() => replay(setup, [free, free]));
  const once = cast("furia:gniewne_uderzenia", "fail");
  assert.throws(() => replay(setup, [once, once]), /Unavailable/);
  assert.doesNotThrow(() => replay(setup, [once, next, once]));
  for (const id of ["woda:totem_przeplywu_many", "woda:uzdrowienie_przodkow"]) {
    const failed = cast(id, "fail");
    const success = cast(id);
    assert.throws(
      () => replay(setup, [failed, next, next, next, next, success]),
      /Unavailable/,
    );
    assert.doesNotThrow(() =>
      replay(setup, [failed, next, next, next, next, next, success]),
    );
    assert.throws(
      () => replay(setup, [success, next, next, next, next, next, success]),
      /Unavailable/,
    );
  }
});
test("time corrections, effects and their source disappear together on undo", () => {
  const rhythm = cast("ksiega_pojedynkow:rytm_walki");
  const first = cast("furia:wielocios", "success", { variant: "oneHanded" });
  assert.equal(
    entry("ksiega_pojedynkow:rytm_walki").fields?.["Czas trwania"],
    "3 tury",
  );
  const h: Decision[] = [first, { kind: "correctTime", spent: 1 }, rhythm];
  assert.equal(replay(setup, h).elapsed, 1);
  assert.equal(replay(setup, h.slice(0, 1)).elapsed, 0.5);
  assert.equal(
    replay(setup, [...h, next, next]).effects.get(rhythm.attempt.id),
    1,
  );
  assert.equal(replay(setup, [...h, next, next, next]).effects.size, 0);
  assert.equal(replay(setup, [...h, end]).effects.size, 0);
  assert.equal(
    replay(setup, [first, { ...rhythm, outcome: "fail" }]).effects.size,
    0,
  );
});

test("the review lists every source once, including transformations and unread costs", async () => {
  const { auditTurns } = await import("./turn-audit.ts");
  const rows = auditTurns();
  const expected = HANDBOOK_ENTRIES.filter((e) =>
    ["ability", "talent", "pathOption"].includes(e.kind),
  );
  assert.deepEqual(
    rows.map((r) => r.id).sort(),
    expected.map((e) => e.id).sort(),
  );
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  assert.ok(rows.some((r) => r.tags.includes("form") && !r.priced));
  assert.ok(
    rows.some((r) => r.status === "review" && r.raw.includes("maksymalnego")),
  );
  assert.ok(rows.some((r) => r.status === "choice" && !r.priced));
});
