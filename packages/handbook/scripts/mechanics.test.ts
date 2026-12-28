import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deriveMechanics,
  effectiveMechanics,
  parseCastTime,
  parseCost,
  parsePeriod,
  parseRange,
  textCooldown,
} from "../src/mechanics.ts";

test("cost", () => {
  assert.deepEqual(parseCost("brak"), []);
  assert.deepEqual(parseCost("4 Energii, 1 Punkt Przygotowania"), [
    { resource: "energy", amount: 4 },
    { resource: "preparation", amount: 1 },
  ]);
  assert.deepEqual(parseCost("4 [[punkty Życia|keyword:zycie]]"), [
    { resource: "health", amount: 4 },
  ]);
  assert.equal(parseCost("3 Energii co turę przywoływania"), undefined);
});

test("range and cast time", () => {
  assert.deepEqual(parseRange("5+1/10 PER"), {
    base: 5,
    scale: { characteristic: "PER", add: 1, per: 10 },
  });
  assert.deepEqual(parseRange("2,5 j."), { base: 2.5 });
  assert.equal(parseRange("dotyk"), undefined);
  assert.deepEqual(parseCastTime("0,5 tury"), { turns: 0.5 });
  assert.deepEqual(parseCastTime("darmowe"), { free: true });
});

test("cooldown only from one use-limit sentence", () => {
  assert.deepEqual(
    deriveMechanics({ text: "Coś. Można użyć raz na 4 tury." })?.cooldown,
    { every: 4, unit: "turn" },
  );
  assert.equal(
    deriveMechanics({ text: "Orzeźwienia można teraz użyć raz na 3 tury." }),
    undefined,
  );
  assert.deepEqual(
    deriveMechanics({ fields: { Odnowienie: "godzinę" }, text: "" })?.cooldown,
    { every: 1, unit: "hour" },
  );
});

test("conditional or second frequency clause → no cooldown", () => {
  // Nieuchronna Śmierć: once per 4 turns, once per turn above 75 Szaleństwa.
  const text =
    "Efekt może wystąpić raz na 4 tury. Jeśli posiadasz więcej niż 75 Szaleństwa, efektu można użyć raz na turę.";
  assert.equal(deriveMechanics({ text }), undefined);
  assert.equal(
    deriveMechanics({
      text: "Można użyć raz na 4 tury. Można użyć raz na turę.",
    }),
    undefined,
  );
});

test("per-target limit is not a global cooldown", () => {
  assert.equal(
    deriveMechanics({ text: "Coś. Można użyć raz na turę na cel." }),
    undefined,
  );
  assert.equal(
    deriveMechanics({ text: "Uśpienie. Można użyć raz na 5 tur na celu." }),
    undefined,
  );
});

test("limit on another ability is not this entry's cooldown", () => {
  const text =
    "Słońce – „Słoneczny Blask” oraz „Gniew” są w tej turze akcjami darmowymi, których można użyć raz na turę.";
  assert.equal(deriveMechanics({ text }), undefined);
  assert.deepEqual(
    deriveMechanics({ text: "Coś. Zdolności można użyć raz na 3 tury." })
      ?.cooldown,
    { every: 3, unit: "turn" },
  );
});

test("STA scales range; curated mechanics win per key", () => {
  assert.equal(parseRange("5+1/10 STA")?.scale?.characteristic, "STA");
  assert.deepEqual(
    effectiveMechanics({
      mechanics: {
        castTime: { turns: 1 },
        cooldown: { every: 4, unit: "turn" },
      },
      mechanicsCurated: { cooldown: { every: 1, unit: "turn" } },
    }),
    { castTime: { turns: 1 }, cooldown: { every: 1, unit: "turn" } },
  );
});

test("curated null removes a wrong generated key", () => {
  // Długim marszem Życie jest: the 4-turn limit belongs to the Wyrocznia role's action, not the ability.
  assert.deepEqual(
    effectiveMechanics({
      mechanics: {
        castTime: { turns: 1 },
        cooldown: { every: 4, unit: "turn" },
      },
      mechanicsCurated: { cooldown: null },
    }),
    { castTime: { turns: 1 } },
  );
  assert.equal(
    effectiveMechanics({
      mechanics: { cooldown: { every: 4, unit: "turn" } },
      mechanicsCurated: { cooldown: null },
    }),
    undefined,
  );
});

test("a use limit reads the same with maksymalnie / nie częściej niż / 1 raz and a raz na field", () => {
  for (const text of [
    "Można użyć maksymalnie raz na 3 tury.",
    "Leczy cel. Zdolności można użyć nie częściej niż raz na 3 tury.",
    "Można użyć 1 raz na 3 tury.",
  ])
    assert.deepEqual(textCooldown(text), { every: 3, unit: "turn" });
  assert.deepEqual(parsePeriod("raz na 3 tury"), { every: 3, unit: "turn" });
  assert.equal(parsePeriod("raz na 2 tury, 3 razy na dzień"), undefined);
});

test("mixed resources and charges stay distinct from alternatives and unpriced costs", () => {
  assert.deepEqual(parseCost("4 Energii i 4 Gniewu"), [
    { resource: "energy", amount: 4 },
    { resource: "rage", amount: 4 },
  ]);
  assert.deepEqual(parseCost("2 KM, 4 Energii"), [
    { resource: "cosmicPower", amount: 2 },
    { resource: "energy", amount: 4 },
  ]);
  assert.deepEqual(parseCost("3 ładunki „Napięcia”"), [
    { resource: "voltage", amount: 3 },
  ]);
  assert.equal(parseCost("3 Energii / Gniewu"), undefined);
  assert.equal(
    parseCost("2 SP, 2 maksymalnego Życia istoty (po 24 godzinach)"),
    undefined,
  );
});

test("every explicit choice keeps both ways and never absorbs upkeep", async () => {
  const { costChoices } = await import("../src/costChoices.ts");
  const { HANDBOOK_ENTRIES } = await import("../src/catalog.ts");
  const choices = HANDBOOK_ENTRIES.flatMap((e) =>
    e.kind === "ability" && e.fields?.Koszt && costChoices(e.fields.Koszt)
      ? [e.id]
      : [],
  );
  assert.deepEqual(
    choices.sort(),
    [
      "krasnoludy_klan_czarnorytnych:ognista_krew",
      "furia:wielocios",
      "zabojstwo:dobijajacy_strzal",
      "walka:miedzy_oczy",
      "walka:pchniecie",
      "walka:smialy_atak",
      "dyscyplina:slowo_mocy_nagana",
      "ksiega_magii_chaosu:ciecia_chaosu",
      "ksiega_harpunnika:poskromienie_wroga",
      "ksiega_pojedynkow:cios_w_gardlo",
    ]
      .map((id) => `ability:${id}`)
      .sort(),
  );
  assert.equal(
    costChoices("4 Energii (aktywacja) / 3 Energii (podtrzymywanie)"),
    undefined,
  );
  assert.equal(
    costChoices(
      "2 Energii (broń dwuręczna) / 3 Energii (broń jednoręczna), 1 kryształ",
    ),
    undefined,
  );
});
