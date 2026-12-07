/**
 * Why: the sheet's armor and speed for any character, not only the open one: the sheet reads them through
 * the character store, the campaign screens for every member.
 * Use in: characterStore (getTotalArmor, getSpeed) and src/campaign.
 * Keep out: the formulas (lib/calculations) and grants (domain/engine).
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { calculateSpeed, calculateTotalArmor } from "@/lib/calculations";
import type { Character } from "@/types/character";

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
