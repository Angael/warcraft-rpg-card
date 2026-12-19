// Keeps the explained results equal to the numbers the sheet shows (lib/calculations, engine).
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import zhaara from "@/domain/character/__fixtures__/v1-saves/zhaara.json";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import {
  calculateChargeDamageBonus,
  calculateCourage,
  calculateCriticalHitChance,
  calculateEncumbrance,
  calculateShotRange,
  calculateThrowRange,
  calculateThrownWeaponRange,
} from "@/lib/calculations";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { type Character, createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { statBreakdowns } from "./statBreakdowns";

const expectSameNumbers = (character: Character) => {
  useCharacterStore.setState({ character });
  const store = useCharacterStore.getState();
  const derived = deriveCharacter(store.character);
  const { STR, STA, AGY, PER, SPT } = derived.characteristics;
  const athletics = getSkillRankByKey(derived.skillRanks, "skill:atletyka");
  const { size } = character.physicalAttributes;
  const explained = statBreakdowns(store.character, derived);
  const results = Object.fromEntries(
    Object.entries(explained).map(([key, { result }]) => [key, result]),
  );
  const expected = {
    armor: store.getTotalArmor(),
    speed: store.getSpeed(),
    courage: calculateCourage(character.experience.level, SPT.total),
    parry: store.getSkillChance("skill:parada"),
    dodge: store.getSkillChance("skill:unik"),
    focus: store.getSkillChance("skill:koncentracja"),
    endurance: store.getSkillChance("skill:wytrzymalosc"),
    movement: derived.movement.movement,
    charge: derived.movement.charge,
    run: derived.movement.run,
    shotRange: calculateShotRange(PER.total),
    throwRange: calculateThrowRange(STR.total, athletics),
    thrownWeaponRange: calculateThrownWeaponRange(STR.total),
    chargeDamage: calculateChargeDamageBonus(AGY.total, athletics),
    criticalChance:
      calculateCriticalHitChance(PER.total) + derived.criticalChanceBonus.total,
    load: calculateEncumbrance(
      STR.total,
      STA.total,
      size === "Mały" || size === "Duży" ? size : "Średni",
      athletics,
    ),
  };
  expect(results).toMatchObject(
    Object.fromEntries(
      Object.entries(expected).map(([key, value]) => [key, String(value)]),
    ),
  );
  return results;
};

describe("statBreakdowns", () => {
  it.each([
    ["dalinar", dalinar],
    ["sali", sali],
    ["zhaara", zhaara],
  ])("adds up to the sheet's numbers: %s", async (_name, save) => {
    const character = await parseStoredCharacterAsync(save);
    if (!character) throw new Error("Fixture did not parse");
    expectSameNumbers(character);
  });

  it("counts the bonuses high skill ranks give to other stats", () => {
    const character = createDefaultCharacter();
    character.experience.level = 20;
    character.characteristics.AGY.base = 33;
    for (const [key, rank] of [
      ["skill:atletyka", 5],
      ["skill:wytrzymalosc", 3],
      ["skill:spostrzegawczosc", 3],
    ] as const)
      character.skills[key] = {
        rank,
        boughtLevels: Array.from({ length: rank }, (_, index) => index + 1),
      };
    expect(
      getSkillRankByKey(
        deriveCharacter(character).skillRanks,
        "skill:atletyka",
      ),
    ).toBe(5);
    expectSameNumbers(character);
  });

  it("computes improvised damage for the character", () => {
    const character = createDefaultCharacter();
    character.characteristics.STR.base = 45;
    const results = expectSameNumbers(character);
    expect(results.fistDamage).toBe("3");
    expect(results.improvisedOneHanded).toBe("1d6 + 1");
    expect(results.improvisedTwoHanded).toBe("1d10 + 2");
  });
});

it("includes active weapon effects in speed and critical chance breakdowns", () => {
  const character = createDefaultCharacter();
  const before = expectSameNumbers(structuredClone(character));
  const notes = "+10 do szansy na trafienie krytyczne\n+2 do „Szybkości”";
  character.weapons = [
    {
      name: "Relikt",
      notes,
      type: "melee",
      weight: 1,
      count: 1,
      damage: "",
      hitModifier: 0,
      enabledBonuses: [0, notes.indexOf("+2")],
    },
  ];
  const after = expectSameNumbers(character);
  expect(Number(after.criticalChance)).toBe(Number(before.criticalChance) + 10);
  expect(Number(after.speed)).toBe(Number(before.speed) + 2);
});
