/** Bonuses to characteristics, armour, Odwaga, Szarża and load that abilities of a warrior give the sheet's numbers. */
import {
  characterArmor,
  characterChargeDamage,
  characterCourage,
  characterMaxLoad,
} from "@/domain/character/combatSummary";
import { type Character, createDefaultCharacter } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";

/** What the class (WS, STR) and the race (STA) of the tested character add by themselves. */
const OWN: Partial<Record<(typeof CHARACTERISTICS)[number], number>> = {
  WS: 2,
  STR: 2,
  STA: 2,
};

/** A human warrior whose characteristics come to `wanted` (20 when left out). */
const warrior = (
  level: number,
  wanted: Partial<Record<(typeof CHARACTERISTICS)[number], number>>,
  bought: string[] = [],
  talentIds: string[] = [],
): Character => {
  const base = createDefaultCharacter();
  const characteristics = { ...base.characteristics };
  for (const stat of CHARACTERISTICS)
    characteristics[stat] = {
      ...characteristics[stat],
      base: (wanted[stat] ?? 20) - (OWN[stat] ?? 0),
    };
  return {
    ...base,
    classId: "class:wojownik",
    experience: { ...base.experience, level },
    characteristics,
    talentIds,
    abilities: {
      ...base.abilities,
      abilities: bought.map((abilityId) => ({ abilityId, bought: true })),
    },
    isCreated: true,
  };
};
const totals = (character: Character) =>
  CHARACTERISTICS.map(
    (stat) => deriveCharacter(character).characteristics[stat].total,
  );

describe("Bohaterski Wizerunek", () => {
  const TALENT = ["talent:wojownik:5:bohaterski_wizerunek"];

  it.each([
    [5, 3],
    [9, 3],
    [25, 7],
  ])("at level %i adds %i to every characteristic", (level, bonus) => {
    const before = totals(warrior(level, {}));
    expect(totals(warrior(level, {}, [], TALENT))).toEqual(
      before.map((total) => total + bonus),
    );
  });

  it("adds armour only with nothing worn on the head; characteristics stay", () => {
    const piece = (slot: string, armorValue: number) => ({
      name: slot,
      slot,
      armorValue,
      weight: 1,
      notes: "",
    });
    // The sheet rounds armour down, so half a point shows with another half worn.
    const bare = warrior(5, {}, [], TALENT);
    const wearing = (...armor: ReturnType<typeof piece>[]) => ({
      ...bare,
      equipment: { ...bare.equipment, armor },
    });
    expect(characterArmor(wearing(piece("Tułów", 0.5)))).toBe(1);
    const worn = wearing(piece("Tułów", 0.5), piece("Głowa", 1));
    expect(characterArmor(worn)).toBe(1);
    expect(totals(worn)).toEqual(totals(bare));
  });
});

it("Prawdziwa Szarża adds 1 and Pancerna Szarża 1/20 STA to the damage of a charge", () => {
  const stats = { AGY: 30, STA: 40 };
  const plain = characterChargeDamage(warrior(10, stats));
  const real = "ability:orez:prawdziwa_szarza";
  const armoured = "ability:protekcja:pancerna_szarza";
  expect(characterChargeDamage(warrior(10, stats, [real]))).toBe(plain + 1);
  expect(characterChargeDamage(warrior(10, stats, [armoured]))).toBe(plain + 2);
  expect(characterChargeDamage(warrior(10, stats, [real, armoured]))).toBe(
    plain + 3,
  );
});

it("Wiara w mięśnie puts STA in place of SPT when it is higher, and adds 5", () => {
  const faith = ["ability:protekcja:wiara_w_miesnie"];
  const plain = (stats: { SPT: number; STA: number }) =>
    characterCourage(warrior(25, stats));
  const muscles = characterCourage(warrior(25, { SPT: 21, STA: 34 }, faith));
  expect(muscles).toBe(plain({ SPT: 34, STA: 34 }) + 5);
  // The player "may" swap them, so a higher Duch stays.
  expect(characterCourage(warrior(25, { SPT: 34, STA: 21 }, faith))).toBe(
    plain({ SPT: 34, STA: 21 }) + 5,
  );
});

it("Kulturystyka adds 4 to the maximum load from 40 STR", () => {
  const body = ["ability:furia:kulturystyka"];
  const gain = (STR: number) =>
    characterMaxLoad(warrior(10, { STR }, body)) -
    characterMaxLoad(warrior(10, { STR }));
  expect(gain(39)).toBe(0);
  expect(gain(40)).toBe(4);
});
