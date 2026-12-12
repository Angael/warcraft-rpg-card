/**
 * Why: the sheet's armor, speed and other derived numbers with grant bonuses (courage, magic
 * resistance, insanity threshold, carry capacity, jumps, XP rate) for any character, not only the open one: the sheet reads them through
 * the character store, the campaign screens for every member.
 * Use in: characterStore (getTotalArmor, getSpeed) and src/campaign.
 * Keep out: the formulas (lib/calculations) and grants (domain/engine).
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  calculateCourage,
  calculateEncumbrance,
  calculateHighJump,
  calculateLongJump,
  calculateSpeed,
  calculateTotalArmor,
  roundDown,
} from "@/lib/calculations";
import type { Character } from "@/types/character";
import type { GrantDerivedStat } from "@wrpg/handbook";

export const characterArmor = (character: Character): number => {
  const derived = deriveCharacter(character);
  const equipmentArmor = character.equipment.armor.reduce(
    (sum, piece) => sum + (piece.armorValue || 0),
    0,
  );
  // The engine's armor bonus holds grants, the typed-in bonus and hand edits.
  return calculateTotalArmor(
    equipmentArmor,
    derived.armorBonus.total,
    0,
    derived.skills["skill:wytrzymalosc"]?.rank ?? 0,
  );
};

export const characterSpeed = (character: Character): number => {
  const derived = deriveCharacter(character);
  return (
    calculateSpeed(
      derived.characteristics.AGY.total,
      derived.skills["skill:spostrzegawczosc"]?.rank ?? 0,
    ) + derived.speed.total
  );
};

/** A derived stat's grant bonus for this character (formula amounts included, unrounded). */
const grantBonus = (character: Character, stat: GrantDerivedStat): number =>
  deriveCharacter(character).derivedStats[stat].total;

/** Odwaga: 20 + poziom + 1/2 SPT, plus grants. */
export const characterCourage = (character: Character): number => {
  const derived = deriveCharacter(character);
  return roundDown(
    calculateCourage(
      character.experience.level,
      derived.characteristics.SPT.total,
    ) + grantBonus(character, "courage"),
  );
};

/** Odporność na Magię: the saved value (armour, hand edits) plus grants. */
export const characterMagicResistance = (character: Character): number =>
  roundDown(
    (character.combatStats.resistance ?? 0) +
      grantBonus(character, "magicResistance"),
  );

/** Próg Obłędu: 100 (p. 495) plus grants. */
export const BASE_INSANITY_THRESHOLD = 100;
export const characterInsanityThreshold = (character: Character): number =>
  roundDown(
    BASE_INSANITY_THRESHOLD + grantBonus(character, "insanityThreshold"),
  );

/** Maximum Obciążenie (j.): the handbook formula with Atletyka, plus grants. */
export const characterCarryCapacity = (character: Character): number => {
  const derived = deriveCharacter(character);
  const { size } = character.physicalAttributes;
  return roundDown(
    calculateEncumbrance(
      derived.characteristics.STR.total,
      derived.characteristics.STA.total,
      size === "Mały" || size === "Duży" ? size : "Średni",
      derived.skills["skill:atletyka"]?.rank ?? 0,
    ) + grantBonus(character, "carryCapacity"),
  );
};

/** Jump ranges (j.) with a run-up, plus grants. */
export const characterJumps = (
  character: Character,
): { long: number; high: number } => {
  const str = deriveCharacter(character).characteristics.STR.total;
  return {
    long: roundDown(calculateLongJump(str) + grantBonus(character, "longJump")),
    high: roundDown(calculateHighJump(str) + grantBonus(character, "highJump")),
  };
};

/** Współczynnik Doświadczenia bonus from grants, in percent points. */
export const experienceRateBonus = (character: Character): number =>
  grantBonus(character, "experienceRate");
