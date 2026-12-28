import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
/** The pact discount applies to SP only, and the card must keep the original price as its source. */
import { deriveCharacter } from "./characterDerived";

it("discounts a pact without making cheap ones free or changing other costs", () => {
  const c = createDefaultCharacter();
  c.classId = "class:czarnoksieznik";
  c.pathId = "classPath:czarnoksieznik:prawnik_z_piekla_rodem";
  c.experience.level = 21;
  c.pathOptionIds = [
    "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:21:periculum_es_emptoris",
  ];
  const ids = [
    "umowa_zmiana_wygladu",
    "umowa_pomniejsza_zmiana_wygladu",
    "umowa_obietnica_mniejszej_ochrony_2",
    "umowa_niesmiertelnosc",
  ].map((id) => `ability:ksiega_paktow:${id}`);
  c.abilities.abilities = ids.map((abilityId) => ({ abilityId, bought: true }));
  const [changed, cheap, other, mixed] = ids.map(
    (id) => deriveCharacter(c).abilities[id]!,
  );
  expect(changed!.mechanics?.cost).toEqual([
    { resource: "patronFavor", amount: 2 },
  ]);
  expect(changed!.baseMechanics?.cost).toEqual([
    { resource: "patronFavor", amount: 3 },
  ]);
  expect(cheap!.mechanics?.cost).toEqual([
    { resource: "patronFavor", amount: 1 },
  ]);
  expect(other!.mechanics?.cost).toEqual([
    { resource: "energy", amount: 2 },
    { resource: "health", amount: 1 },
  ]);
  expect(mixed!.mechanics?.cost).toBeUndefined();
});
