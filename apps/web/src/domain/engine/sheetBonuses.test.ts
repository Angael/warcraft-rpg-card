/** Bonuses to characteristics, armour, Odwaga, Szarża and load that handbook entries give the sheet's numbers. */
import {
  characterArmor,
  characterChargeDamage,
  characterCourage,
  characterMaxLoad,
} from "@/domain/character/combatSummary";
import { createGear } from "@/domain/character/gear";
import { type Character, createDefaultCharacter } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import type { ArmorSlot, GearItem } from "@/types/schemas";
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
    const piece = (slot: ArmorSlot, armorValue: number) =>
      createGear({ name: slot, type: "armor", slot, armorValue });
    // The sheet rounds armour down, so half a point shows with another half worn.
    const bare = warrior(5, {}, [], TALENT);
    const wearing = (...gear: GearItem[]) => ({ ...bare, gear });
    expect(characterArmor(wearing(piece("Tułów", 0.5)))).toBe(1);
    const worn = wearing(piece("Tułów", 0.5), piece("Głowa", 1));
    expect(characterArmor(worn)).toBe(1);
    expect(totals(worn)).toEqual(totals(bare));
    // A helmet carried in the backpack is not worn.
    const stowed = { ...piece("Głowa", 1), stowed: true };
    expect(characterArmor(wearing(piece("Tułów", 0.5), stowed))).toBe(1);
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

it.each([
  ["class:lowca", "talent:lowca:5:i_po_strachu", 15],
  [
    "class:czarnoksieznik",
    "talent:czarnoksieznik:25:demoniczne_wywyzszenie",
    30,
  ],
] as const)(
  "applies the same courage grant to %s",
  (classId, talent, amount) => {
    const base = createDefaultCharacter();
    const hero = {
      ...base,
      classId,
      isCreated: true,
      experience: { ...base.experience, level: 25 },
    };
    expect(characterCourage({ ...hero, talentIds: [talent] })).toBe(
      characterCourage(hero) + amount,
    );
  },
);

it("attributes the runic maximum bonus to the ability separately from the base", () => {
  const sourceId = "ability:czarna_ksiega_smierci:runy_smierci";
  const hero = warrior(20, {}, [
    "ability:czarna_ksiega_smierci:moc_runiczna",
    sourceId,
  ]);
  expect(deriveCharacter(hero).resources.runicPower).toMatchObject({
    formula: "6",
    max: 10,
    bonus: { parts: [{ sourceId, amount: 4 }] },
  });
});
