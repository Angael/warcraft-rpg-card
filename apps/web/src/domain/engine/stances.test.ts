/** A stance is an explicit choice, independent of owning its base or improved ability. */
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { deriveCharacter, deriveLasting } from "./characterDerived";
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

it.each([false, true])(
  "Kat raises the granted stance even when bought = %s",
  (bought) => {
    const c = createDefaultCharacter();
    c.classId = "class:lowca";
    c.pathId = "classPath:lowca:lowca_glow";
    c.experience.level = 16;
    c.pathOptionIds = ["pathOption:lowca:lowca_glow:16:kat"];
    c.abilities.abilities = [{ abilityId: strike, bought: true }];
    if (bought) c.abilities.abilities.push({ abilityId: battle, bought: true });
    const base = deriveCharacter(c);
    const active = characterFromSave(toSave({ ...c, activeStanceId: battle }));
    expect(active.activeStanceId).toBe(battle);
    const d = deriveCharacter(active);
    for (const stat of ["meleeHit", "throwHit", "blockChance"] as const)
      expect(d.derivedStats[stat].bonus.total).toBe(
        base.derivedStats[stat].bonus.total + 6,
      );
    expect(d.improvisedHit.total).toBe(base.improvisedHit.total + 6);
    expect(d.derivedStats.throwHit.bonus.parts).toContainEqual({
      sourceId: "pathLevel:lowca:lowca_glow:16",
      amount: 6,
    });
    expect(d.derivedStats.shotHit.bonus.total).toBe(
      base.derivedStats.shotHit.bonus.total,
    );
    expect(d.abilities[strike]?.chanceBonus.total).toBe(6);
    for (const skill of [
      "skill:unik",
      "skill:parada",
      "skill:koncentracja",
      "skill:wytrzymalosc",
    ] as const)
      expect(d.skills[skill]?.chanceBonus.total).toBe(
        (base.skills[skill]?.chanceBonus.total ?? 0) + 6,
      );
    const without = deriveCharacter({ ...active, pathOptionIds: [] });
    expect(without.derivedStats.throwHit.bonus.total).toBe(0);
    expect(without.derivedStats.meleeHit.bonus.total).toBe(bought ? 5 : 0);
    expect(without.improvisedHit.total).toBe(bought ? 5 : 0);
  },
);

it("an improvement alone cannot activate the lost base stance", () => {
  const c = warrior(guard);
  const without = {
    ...c,
    abilities: {
      ...c.abilities,
      abilities: c.abilities.abilities.filter((a) => a.abilityId !== guard),
    },
  };
  expect(deriveCharacter(without).armorBonus.total).toBe(
    deriveCharacter(warrior()).armorBonus.total,
  );
  expect(characterFromSave(toSave(without)).activeStanceId).toBeUndefined();
});

it("marks only the chances a stance changes, not those from a talent", () => {
  const c = warrior(battle);
  c.experience.level = 10;
  c.talentIds = ["talent:wojownik:10:specjalizacja_orez"];
  const isMarked = (character: typeof c) =>
    buildAbilityItems(
      character.abilities.abilities,
      deriveCharacter(character),
      deriveLasting(character),
    ).find((item) => item.ability.abilityId === strike)?.derived?.chanceChanged;
  const calm = { ...c, activeStanceId: undefined };
  expect(deriveCharacter(calm).abilities[strike]?.chanceBonus.total).toBe(5);
  expect(isMarked(calm)).toBe(false);
  expect(isMarked(c)).toBe(true);
});
