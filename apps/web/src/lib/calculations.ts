/**
 * Why: centralize deterministic gameplay stat calculations.
 * Use in: store derivations, stat panels, and validation logic.
 * Keep out: persistence concerns and UI state.
 */
import { type ClassId, SIZE_HEALTH_MODIFIERS, type Size } from "@/types/enums";
import type { Weapon } from "@/types/schemas";
import type { CharacteristicValue, Characteristics } from "@/types/schemas";

/**
 * Rounding rule: every derived stat is rounded down to a whole number, once, after adding everything
 * up. The handbook has no general rule, but it rounds down wherever it says anything (pp. 10, 255…)
 * and marks the few exceptions ("zaokrąglane w górę"). Kept fractional: item weights and XP.
 * The epsilon absorbs float noise (a sum of fractions that should be exactly whole).
 */
export const roundDown = (value: number): number => Math.floor(value + 1e-9);
const floor1 = (value: number): number => Math.floor(value * 10) / 10;
// Handbook path options (Truciciel).
const ZESTAW_MALEGO_ALCHEMIKA =
  "pathOption:lotr:truciciel:4:zestaw_malego_alchemika";
const PRZYGOTOWANY_TRUCICIEL =
  "pathOption:lotr:truciciel:21:przygotowany_truciciel";

export const CLASS_BUM_FORMULA_BY_CLASS_ID: Record<ClassId, string> = {
  "class:wojownik": "1/2 x (SPT + CHA)",
  "class:paladyn": "1/2 x (SPT + CHA)",
  "class:lowca": "1/2 x (SPT + STA)",
  "class:lotr": "1/2 x (SPT + INT)",
  "class:kaplan": "1/2 x (SPT + CHA)",
  "class:mnich": "1/2 x (SPT + STA)",
  "class:druid": "1/2 x (SPT + STA)",
  "class:szaman": "1/2 x (SPT + INT)",
  "class:czarnoksieznik": "1/2 x (SPT + INT)",
  "class:mag": "1/2 x (SPT + INT)",
  "class:majster": "1/2 x (SPT + INT)",
};

export const calculateClassBUM = (
  classId: ClassId,
  spt: number,
  cha: number,
  sta: number,
  int: number,
): number => {
  if (
    classId === "class:wojownik" ||
    classId === "class:paladyn" ||
    classId === "class:kaplan"
  ) {
    return roundDown((spt + cha) / 2);
  }

  if (
    classId === "class:lowca" ||
    classId === "class:mnich" ||
    classId === "class:druid"
  ) {
    return roundDown((spt + sta) / 2);
  }

  return roundDown((spt + int) / 2);
};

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
  const baseSta = sta / 5;
  const levelSta = (level * sta) / 20;
  const sizeModifier = SIZE_HEALTH_MODIFIERS[size];

  return Math.floor(baseSta + levelSta + sizeModifier);
};

/**
 * Calculate maximum energy (Energia)
 * Formula: 1/5 SPT + (Level * SPT) / 50 + 4
 */
export const calculateMaxEnergy = (spt: number, level: number): number => {
  const baseSpt = spt / 5;
  const levelSpt = (level * spt) / 50;

  return Math.floor(baseSpt + levelSpt + 4);
};

/**
 * Derived-stat bonuses from the Atletyka skill (PDF p. 182). Ranks add up, like the
 * "+ szansy na sukces" lines of the same table, so rank 5 totals +3 load: rank 4 gives +1 load / +1 throw range, rank 5 adds +2 load,
 * +1 Kondycja and changes the charge damage bonus to 1/10 AGY.
 */
export const getAthleticsBonuses = (rank: number) => ({
  maxLoad: (rank >= 4 ? 1 : 0) + (rank >= 5 ? 2 : 0),
  throwRange: rank >= 4 ? 1 : 0,
  maxStamina: rank >= 5 ? 1 : 0,
  chargeDamageDivisor: rank >= 5 ? 10 : 20,
});

/**
 * Calculate maximum stamina (Kondycja)
 * Formula: 2 + 1/5 STA (+1 at Atletyka rank 5)
 */
export const calculateMaxStamina = (sta: number, athleticsRank = 0): number => {
  return (
    Math.floor(2 + sta / 5) + getAthleticsBonuses(athleticsRank).maxStamina
  );
};

/**
 * Charge damage bonus: 1/20 AGY, or 1/10 AGY at Atletyka rank 5.
 */
export const calculateChargeDamageBonus = (
  agy: number,
  athleticsRank = 0,
): number => {
  return roundDown(
    agy / getAthleticsBonuses(athleticsRank).chargeDamageDivisor,
  );
};

/**
 * Calculate speed (Szybkość)
 * Formula: 1/5 AGY, plus 3 at Spostrzegawczość rank 3 (PDF p. 189)
 */
export const calculateSpeed = (agy: number, awarenessRank = 0): number => {
  return roundDown(agy / 5 + (awarenessRank >= 3 ? 3 : 0));
};

/**
 * Calculate movement range (Ruch)
 * Formula: 1 + 1/10 AGY
 */
export const calculateMovement = (agy: number): number => {
  return roundDown(1 + agy / 10);
};

/**
 * Calculate charge distance (Szarża)
 * Formula: 3 + 1/10 AGY
 */
export const calculateCharge = (agy: number): number => {
  return roundDown(3 + agy / 10);
};

/**
 * Calculate running distance (Bieg)
 * Formula: 4 + 1/5 AGY
 */
export const calculateRun = (agy: number): number => {
  return roundDown(4 + agy / 5);
};

/**
 * Calculate skill chance (Szansa na sukces)
 * Formula:
 * - Umiejętności bitewne: 1/2 Cechy + 10 + modyfikator (PDF p.15)
 * - Umiejętności podstawowe: 1/2 Cechy + 15 + modyfikator
 */
export const calculateSkillChance = (
  characteristicValue: number,
  isBattleSkill: boolean,
  skillModifier: number,
): number => {
  if (isBattleSkill) {
    return roundDown(characteristicValue / 2 + 10 + skillModifier);
  }
  return roundDown(characteristicValue / 2 + 15 + skillModifier);
};

/**
 * Calculate displayed armor value (Pancerz)
 * Includes +1 at Wytrzymałość rank 3 (PDF p. 190). Displayed value is rounded down.
 */
export const calculateTotalArmor = (
  equipmentArmor: number,
  armorBonus: number,
  armorBonusFromTalents: number,
  enduranceRank = 0,
): number => {
  return Math.floor(
    equipmentArmor +
      armorBonus +
      armorBonusFromTalents +
      (enduranceRank >= 3 ? 1 : 0),
  );
};

/**
 * Calculate critical hit chance (Trafienie Krytyczne)
 * Formula: 10 + 1/5 PER
 */
export const calculateCriticalHitChance = (per: number): number => {
  return roundDown(10 + per / 5);
};

/**
 * Critical damage multiplier (Obrażenia krytyczne)
 * Formula: *1.5
 */
export const getCriticalDamageMultiplier = (): number => {
  return 1.5;
};

/**
 * Calculate shot range (Zasięg strzału)
 * Formula: 6 + 1/10 PER
 */
export const calculateShotRange = (per: number): number => {
  return roundDown(6 + per / 10);
};

/**
 * Calculate throw range (Zasięg rzutu)
 * Formula: 5 + 1/20 STR (+1 at Atletyka rank 4+)
 */
export const calculateThrowRange = (str: number, athleticsRank = 0): number => {
  return roundDown(
    5 + str / 20 + getAthleticsBonuses(athleticsRank).throwRange,
  );
};

/**
 * Calculate thrown weapon shot range (Strzał podstawowy bronią miotaną)
 * Formula: 5 + 1/15 STR
 */
export const calculateThrownWeaponRange = (str: number): number => {
  return roundDown(5 + str / 15);
};

export interface WeaponHitCalculation {
  totalChance: number;
  totalChanceLabel: string;
  equationShorthand: string;
  breakdownLabel: string;
  /** Label → signed value lines for the hit-chance tooltip. */
  breakdownParts: Array<{ label: string; value: string }>;
  isStandard: boolean;
}

const signedHit = (value: number) => (value >= 0 ? `+${value}` : String(value));

const hitParts = (
  characteristic: string,
  characteristicValue: number,
  skillName: string,
  skillRank: number,
  hitModifier: number,
) => [
  { label: `Cecha ${characteristic}`, value: String(characteristicValue) },
  {
    label: `${skillName} (ranga ${skillRank})`,
    value: signedHit(skillRank * 10),
  },
  ...(hitModifier !== 0
    ? [{ label: "Modyfikator", value: signedHit(hitModifier) }]
    : []),
];

/**
 * Calculate weapon hit chance and textual equation/breakdown.
 * Single source of truth for all weapon hit displays.
 */
export const calculateWeaponHitCalculation = (
  weaponType: Weapon["type"],
  ws: number,
  bs: number,
  mbbRank: number,
  mbsRank: number,
  hitModifier: number,
): WeaponHitCalculation => {
  const modifierLabel =
    hitModifier === 0
      ? ""
      : hitModifier > 0
        ? ` + ${hitModifier}`
        : ` - ${Math.abs(hitModifier)}`;

  if (weaponType === "melee") {
    const totalChance = Math.floor(ws + mbbRank * 10 + hitModifier);
    return {
      totalChance,
      totalChanceLabel: `${totalChance}%`,
      equationShorthand: "WS + MBB + MOD",
      breakdownLabel: `WS(${ws}) + MBB(${mbbRank * 10})${modifierLabel}`,
      breakdownParts: hitParts(
        "WS",
        ws,
        "Mistrzostwo Broni Białej",
        mbbRank,
        hitModifier,
      ),
      isStandard: true,
    };
  }

  if (weaponType === "ranged") {
    const totalChance = Math.floor(bs + mbsRank * 10 + hitModifier);
    return {
      totalChance,
      totalChanceLabel: `${totalChance}%`,
      equationShorthand: "BS + MBS + MOD",
      breakdownLabel: `BS(${bs}) + MBS(${mbsRank * 10})${modifierLabel}`,
      breakdownParts: hitParts(
        "BS",
        bs,
        "Mistrzostwo Broni Strzeleckiej",
        mbsRank,
        hitModifier,
      ),
      isStandard: true,
    };
  }

  if (weaponType === "thrown") {
    const totalChance = Math.floor(bs + mbbRank * 10 + hitModifier);
    return {
      totalChance,
      totalChanceLabel: `${totalChance}%`,
      equationShorthand: "BS + MBB + MOD",
      breakdownLabel: `BS(${bs}) + MBB(${mbbRank * 10})${modifierLabel}`,
      breakdownParts: hitParts(
        "BS",
        bs,
        "Mistrzostwo Broni Białej",
        mbbRank,
        hitModifier,
      ),
      isStandard: true,
    };
  }

  return {
    totalChance: 0,
    totalChanceLabel: "0%",
    equationShorthand: "—",
    breakdownLabel: "Brak standardowego równania dla tego typu broni.",
    breakdownParts: [],
    isStandard: false,
  };
};

/**
 * Calculate encumbrance capacity (Obciążenie)
 * Formula: 1/5 STR + 1/10 STA + size bonus (+ Atletyka rank 4/5 bonus)
 */
export const calculateEncumbrance = (
  str: number,
  sta: number,
  size: Size,
  athleticsRank = 0,
): number => {
  const sizeBonus = size === "Mały" ? 1 : size === "Średni" ? 3 : 5;
  return roundDown(
    str / 5 + sta / 10 + sizeBonus + getAthleticsBonuses(athleticsRank).maxLoad,
  );
};

/**
 * Parse item weights from freeform inventory notes.
 * Matches formats like: 2j, 1.5j, 0,4j
 */
export const sumInventoryWeightsFromNotes = (notes: string): number => {
  const regex = /(\d+(?:[.,]\d+)?)\s*j\b/gi;
  let total = 0;
  for (const match of notes.matchAll(regex)) {
    const raw = match[1]?.replace(",", ".");
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      total += parsed;
    }
  }
  return floor1(total);
};

/**
 * Calculate total Umiejętności Magiczne (UM)
 * Formula: BUM + SM_rank * 10 + equipment_bonus
 */
export const calculateUM = (
  baseBUM: number,
  smRank: number,
  bumBonusFromEquipment: number,
): number => {
  return roundDown(
    baseBUM + smRank * 10 + Math.max(0, bumBonusFromEquipment || 0),
  );
};

/**
 * Calculate attribute modifier (standard d20 style)
 * Used for various checks
 */
export const calculateAttributeModifier = (value: number): number => {
  return roundDown((value - 10) / 2);
};

/**
 * Calculate experience coefficient (Współczynnik doświadczenia)
 * Formula: 100 + 1/5 INT %
 * Returns a percentage multiplier (e.g. 104 means 104%)
 */
export const calculateExperienceCoefficient = (int: number): number => {
  return floor1(100 + int / 5);
};

/**
 * Calculate courage (Odwaga)
 * Formula: 20 + Poziom + 1/2 SPT
 */
export const calculateCourage = (level: number, spt: number): number => {
  return roundDown(20 + level + spt / 2);
};

/**
 * Calculate preparation points (Punkty Przygotowania)
 * Formula: 1 + 1/20 CHA
 */
export const calculatePreparationPoints = (cha: number): number => {
  return Math.floor(1 + cha / 20);
};

/**
 * Calculate Truciciel alchemy-only preparation pool.
 * Formula:
 * - "Zestaw Małego Alchemika": 1 + 1/20 INT
 * - "Przygotowany Truciciel": doubles that pool
 */
export const calculateAlchemyPreparationPoints = (
  intValue: number,
  /** Path options the character has (domain/engine/progression.ts › progressionState). */
  grantedPathOptionIds: readonly string[] = [],
): number => {
  if (!grantedPathOptionIds.includes(ZESTAW_MALEGO_ALCHEMIKA)) return 0;
  const hasPrzygotowanyTruciciel = grantedPathOptionIds.includes(
    PRZYGOTOWANY_TRUCICIEL,
  );
  const pool = Math.floor(1 + intValue / 20);
  return hasPrzygotowanyTruciciel ? pool * 2 : pool;
};

/**
 * Apply experience coefficient to raw session XP
 */
export const applyExperienceCoefficient = (
  rawXP: number,
  int: number,
): number => {
  const coefficient = calculateExperienceCoefficient(int);
  return floor1((rawXP * coefficient) / 100);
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
export const calculateTotalBasicPU = (
  level: number,
  bonusFromClass: number = 0,
): number => {
  const base = level <= 1 ? 0 : level - 1;
  return base + Math.max(0, Math.floor(bonusFromClass));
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
