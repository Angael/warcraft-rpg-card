/**
 * Why: the sheet's armor, speed, Odwaga, Szarża's damage and maximum load for any character, not only the open one: the sheet reads them through
 * the character store, the campaign screens for every member.
 * Use in: characterStore (getTotalArmor, getSpeed), the stat tiles and src/campaign.
 * Keep out: the formulas (lib/calculations) and grants (domain/engine).
 */
import {
  gearLoad,
  isOnCharacter,
  wornArmorValue,
} from "@/domain/character/gear";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { calculateAlchemyStockWeight } from "@/lib/alchemy/engine";
import {
  calculateChargeDamageBonus,
  calculateCourage,
  calculateEncumbrance,
  calculateSpeed,
  calculateTotalArmor,
} from "@/lib/calculations";
import type { Character } from "@/types/character";
import type { DerivedStat } from "@wrpg/handbook";

export const characterArmor = (character: Character): number => {
  const derived = deriveCharacter(character);
  const equipmentArmor = character.gear.reduce(
    (sum, item) => sum + wornArmorValue(item),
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

/** What the character's abilities add to a number, not rounded yet. */
const grantedTo = (character: Character, stat: DerivedStat): number => {
  const { derivedStats, characteristics } = deriveCharacter(character);
  const { bonus, terms } = derivedStats[stat];
  return terms.reduce(
    (sum, { characteristic, points }) =>
      sum + characteristics[characteristic].total / points,
    bonus.total,
  );
};

const athleticsRank = (character: Character) =>
  deriveCharacter(character).skills["skill:atletyka"]?.rank ?? 0;

export const characterCourage = (character: Character): number => {
  const { derivedStats, characteristics, riding } = deriveCharacter(character);
  return (
    calculateCourage(
      character.experience.level,
      characteristics[derivedStats.courage.useHigherOf?.to ?? "SPT"].total,
      grantedTo(character, "courage"),
    ) + (riding.mounted ? riding.courage : 0)
  );
};

export const characterChargeDamage = (character: Character): number =>
  calculateChargeDamageBonus(
    deriveCharacter(character).characteristics.AGY.total,
    athleticsRank(character),
    grantedTo(character, "chargeDamage"),
  );

/** What the character carries themselves; a mount's bags are not counted. */
export const characterLoad = ({ gear, alchemy }: Character): number =>
  Math.round(
    (gearLoad(gear.filter(isOnCharacter)) +
      calculateAlchemyStockWeight(alchemy)) *
      10,
  ) / 10;

export const characterMaxLoad = (character: Character): number => {
  const { STR, STA } = deriveCharacter(character).characteristics;
  const { size } = character.physicalAttributes;
  return calculateEncumbrance(
    STR.total,
    STA.total,
    size === "Mały" || size === "Duży" ? size : "Średni",
    athleticsRank(character),
    grantedTo(character, "maxLoad"),
  );
};
