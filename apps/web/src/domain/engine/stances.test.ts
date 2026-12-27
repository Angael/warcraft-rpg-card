/** A stance is an explicit choice, independent of owning its base or improved ability. */
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";
const battle = "ability:orez:stan_bitewny";
const guard = "ability:protekcja:stan_obronny";
const strike = "ability:orez:heroiczny_cios";
function warrior(activeStanceId?: string) {
  const c = createDefaultCharacter();
  c.classId = "class:wojownik";
  c.abilities.abilities = [
    battle,
    guard,
    "ability:protekcja:ulepszony_stan_obronny",
    strike,
  ].map((abilityId) => ({ abilityId, bought: true }));
  return characterFromSave(toSave({ ...c, activeStanceId }));
}
it("switches all bonuses together without granting an unowned stance", () => {
  const base = deriveCharacter(warrior());
  const d = deriveCharacter(warrior(battle));
  expect(d.derivedStats.meleeHit.bonus.total).toBe(5);
  expect(d.derivedStats.shotHit.bonus.total).toBe(0);
  expect(d.abilities[strike]?.chanceBonus.total).toBe(5);
  expect(d.abilities[guard]?.chanceBonus.total).toBe(0);
  expect(d.skills["skill:unik"]!.chances[0]).toBe(
    base.skills["skill:unik"]!.chances[0]! + 5,
  );
  const g = deriveCharacter(warrior(guard));
  expect(g.armorBonus.total).toBe(base.armorBonus.total + 1);
  expect(g.derivedStats.reactions.bonus.total).toBe(1);
  expect(g.derivedStats.meleeHit.bonus.total).toBe(0);
  expect(
    warrior("ability:przetrwanie:aspekt_zolwia").activeStanceId,
  ).toBeUndefined();
  expect(warrior(strike).activeStanceId).toBeUndefined();
});
it("checks rage each time instead of storing Berserker damage", () => {
  const id = "ability:furia:stan_berserkera";
  const c = warrior();
  c.abilities.abilities.push(
    { abilityId: id, bought: true },
    { abilityId: "ability:furia:ulepszony_stan_berserkera", bought: true },
  );
  const damage = (current: number, activeStanceId?: string) =>
    deriveCharacter({
      ...c,
      activeStanceId,
      resources: { ...c.resources, rage: { current, max: 10 } },
    }).derivedStats.meleeDamage.bonus.total;
  expect(damage(5, id)).toBe(damage(6));
  expect(damage(6, id)).toBe(damage(6) + 1);
});
