/** Verifies the handbook and sheet data supplied to the shared combat rules. */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { actionFacts, combatContext } from "./combatContext";

const STANCE = "ability:orez:stan_bitewny";

it.each([
  [STANCE, "abilitySchool:orez", ["stan"]],
  ["ability:orez:heroiczny_cios", "abilitySchool:orez", ["uderzenie"]],
  ["ability:ogien:pocisk_ognia", "abilitySchool:ogien", ["pocisk"]],
])("reads the type and school from %s", (key, schoolId, types) => {
  expect(actionFacts({ key })).toEqual({
    kind: "ability",
    abilityId: key,
    schoolId,
    types,
  });
});

it.each([
  ["action:atak", "basicAttack"],
  ["action:strzal", "basicShot"],
  ["action:bieg", "other"],
])("supplies the basic action id for %s", (key, kind) => {
  expect(actionFacts({ key })).toEqual({ kind, actionId: key });
});

it("uses the sheet's ownership, current values, derived maxima and payment pools", () => {
  const character = createDefaultCharacter();
  character.abilities.abilities.push({ abilityId: STANCE, bought: true });
  character.resources.energy.current = 4;
  character.resources.other = { name: "Moc Runiczna", current: 2, max: 8 };
  const derived = deriveCharacter(character);
  const ctx = combatContext(character, derived, { inFight: true });
  expect(ctx.owned).toContain(STANCE);
  expect(ctx.defs(STANCE)?.effect?.kind).toBe("stance");
  expect(ctx.values).toMatchObject({ energy: 4, other: 2 });
  expect(ctx.max("energy")).toBe(derived.resources.energy.max);
  expect(ctx.max("other")).toBe(8);
  expect(ctx.poolOf("rage")).toBe("energy");
  expect(ctx.poolOf("runicPower")).toBe("other");
  expect(ctx.poolOf("preparation")).toBe("preparationPoints");
  expect(ctx.poolOf("triumph")).toBeNull();
});
