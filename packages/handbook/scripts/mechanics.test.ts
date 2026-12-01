import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deriveMechanics,
  parseCastTime,
  parseCost,
  parseRange,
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
