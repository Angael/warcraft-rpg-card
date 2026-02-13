import type { Size } from "@/types/enums";
import { SIZE_HEALTH_MODIFIERS } from "@/types/enums";
import type { CharacteristicValue, Characteristics } from "@/types/schemas";

/**
 * Calculate total value of a characteristic
 */
export const calculateCharacteristicTotal = (
  char: CharacteristicValue,
): number => {
  return (
    char.base + char.bonus + char.development + char.equipment + char.temporary
  );
};

/**
 * Calculate maximum health (Zdrowie)
 * Formula: 1/5 STA + (Level * STA) / 20 + size_modifier
 */
export const calculateMaxHealth = (
  sta: number,
  level: number,
  size: Size,
): number => {
  const baseSta = Math.floor(sta / 5);
  const levelSta = Math.floor((level * sta) / 20);
  const sizeModifier = SIZE_HEALTH_MODIFIERS[size];

  return baseSta + levelSta + sizeModifier;
};

/**
 * Calculate maximum energy (Energia)
 * Formula: 1/5 SPT + (Level * SPT) / 50 + 4
 */
export const calculateMaxEnergy = (spt: number, level: number): number => {
  const baseSpt = Math.floor(spt / 5);
  const levelSpt = Math.floor((level * spt) / 50);

  return baseSpt + levelSpt + 4;
};

/**
 * Calculate maximum stamina (Wytrzymałość)
 * Formula: Based on STA (simplified for now)
 */
export const calculateMaxStamina = (sta: number): number => {
  return Math.floor(sta / 2);
};

/**
 * Calculate base movement range
 * Formula: Based on AGY
 */
export const calculateMovement = (agy: number): number => {
  // Base movement: 6 squares + AGY modifier
  const agyModifier = Math.floor((agy - 10) / 2);
  return Math.max(1, 6 + agyModifier);
};

/**
 * Calculate charge distance (Szarża)
 * Formula: Movement * 2
 */
export const calculateCharge = (movement: number): number => {
  return movement * 2;
};

/**
 * Calculate running distance (Bieg)
 * Formula: Movement * 3
 */
export const calculateRun = (movement: number): number => {
  return movement * 3;
};

/**
 * Calculate skill chance (Szansa na sukces)
 * Formula: Characteristic + Skill Rank + Bonus
 */
export const calculateSkillChance = (
  characteristicValue: number,
  skillRank: number,
  bonus: number,
): number => {
  return characteristicValue + skillRank + bonus;
};

/**
 * Calculate total armor (Pancerz)
 * Formula: Base armor + armor bonus + shield + other modifiers
 */
export const calculateTotalArmor = (
  baseArmor: number,
  armorBonus: number,
  shieldBonus: number,
  otherModifiers: number = 0,
): number => {
  return baseArmor + armorBonus + shieldBonus + otherModifiers;
};

/**
 * Calculate initiative modifier
 * Formula: Based on AGY and other bonuses
 */
export const calculateInitiative = (agy: number, bonus: number = 0): number => {
  const agyModifier = Math.floor((agy - 10) / 2);
  return agyModifier + bonus;
};

/**
 * Calculate encumbrance (Obciążenie)
 * Formula: Sum of all equipment weight
 */
export const calculateEncumbrance = (weights: number[]): number => {
  return weights.reduce((sum, weight) => sum + weight, 0);
};

/**
 * Calculate attribute modifier (standard d20 style)
 * Used for various checks
 */
export const calculateAttributeModifier = (value: number): number => {
  return Math.floor((value - 10) / 2);
};

/**
 * Calculate experience coefficient (Współczynnik doświadczenia)
 * Formula: 100 + 1/5 INT %
 * Returns a percentage multiplier (e.g. 104 means 104%)
 */
export const calculateExperienceCoefficient = (int: number): number => {
  return 100 + Math.floor(int / 5);
};

/**
 * Apply experience coefficient to raw session XP
 */
export const applyExperienceCoefficient = (
  rawXP: number,
  int: number,
): number => {
  const coefficient = calculateExperienceCoefficient(int);
  return Math.floor((rawXP * coefficient) / 100);
};

/**
 * Calculate how many levels gained and leftover XP from adding XP
 * Returns { newLevel, remainingXP }
 */
export const calculateLevelUps = (
  currentLevel: number,
  currentXP: number,
  addedXP: number,
): { newLevel: number; remainingXP: number } => {
  let level = currentLevel;
  let xp = currentXP + addedXP;

  while (level < 25) {
    const costForNext = calculateXPCostForLevel(level + 1);
    if (xp >= costForNext) {
      xp -= costForNext;
      level++;
    } else {
      break;
    }
  }

  return { newLevel: level, remainingXP: xp };
};

/**
 * Calculate XP cost to advance TO a given level
 * Formula from rulebook: 25 + (level × 25)
 */
export const calculateXPCostForLevel = (level: number): number => {
  if (level <= 1) return 0;
  return 25 + level * 25;
};

/**
 * Calculate XP needed for next level advancement
 */
export const calculateXPForNextLevel = (currentLevel: number): number => {
  return calculateXPCostForLevel(currentLevel + 1);
};

/**
 * Calculate total PU (Punkty Umiejętności) at a given level
 * Base 5 PU at level 1, +2 per level after, +2 bonus at level 10
 */
export const calculateTotalPU = (level: number): number => {
  const basePU = 5 + 2 * (level - 1);
  const bonusPU = level >= 10 ? 2 : 0;
  return basePU + bonusPU;
};

/**
 * Calculate total basic PU (PU Podstawowe) earned at a given level
 * Each level gives 1 basic PU usable only on basic skills
 */
export const calculateTotalBasicPU = (level: number): number => {
  if (level <= 1) return 0;
  return level - 1;
};

/**
 * Calculate total characteristic value from Characteristics object
 */
export const getCharacteristicTotal = (
  characteristics: Characteristics,
  charKey: keyof Characteristics,
): number => {
  return calculateCharacteristicTotal(characteristics[charKey]);
};
