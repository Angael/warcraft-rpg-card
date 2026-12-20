/**
 * Why: session XP the GM awarded waits in the save (`experience.sessionRawXP`, raw) until the player takes it.
 * This turns it into experience the way the sheet's "Dodaj doświadczenie" does: the INT coefficient, then level-ups.
 * Use in: the XP award screen (XpAward) and the GM's award dialog (preview per character).
 * Keep out: sending the award (the API adds it to the save) and anything visual.
 */
import { experienceRateBonus } from "@/domain/character/combatSummary";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  applyExperienceCoefficient,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import type { Character } from "@/types/character";

export interface XpGain {
  /** Raw XP as the GM gave it. */
  raw: number;
  /** In percent, from INT. */
  coefficient: number;
  /** What the character gets after the coefficient. */
  gained: number;
  fromLevel: number;
  toLevel: number;
  /** XP toward the next level before and after. */
  fromXP: number;
  toXP: number;
  /** Cost of the level after `fromLevel` and after `toLevel` (0 at the top). */
  fromNeeded: number;
  toNeeded: number;
}

/** As the sheet writes XP: at most one decimal, no trailing zeros. */
export const formatXp = (xp: number) => String(Number(xp.toFixed(1)));

export const xpGainOf = (character: Character, raw: number): XpGain => {
  const int = deriveCharacter(character).characteristics.INT.total;
  const { level, currentXP } = character.experience;
  const bonus = experienceRateBonus(character);
  const gained = applyExperienceCoefficient(raw, int, bonus);
  const after = calculateLevelUps(level, currentXP, gained);
  return {
    raw,
    coefficient: calculateExperienceCoefficient(int, bonus),
    gained,
    fromLevel: level,
    toLevel: after.newLevel,
    fromXP: currentXP,
    toXP: after.remainingXP,
    fromNeeded: calculateXPForNextLevel(level),
    toNeeded: calculateXPForNextLevel(after.newLevel),
  };
};

/** The GM's waiting award, or null when there is none. */
export const pendingXpGain = (character: Character): XpGain | null => {
  const raw = character.experience.sessionRawXP;
  return character.isCreated && raw > 0 ? xpGainOf(character, raw) : null;
};

/** The character with its waiting XP taken. */
export const withPendingXpTaken = (character: Character): Character => {
  const gain = pendingXpGain(character);
  if (!gain) return character;
  return {
    ...character,
    experience: {
      ...character.experience,
      level: gain.toLevel,
      currentXP: gain.toXP,
      sessionRawXP: 0,
    },
  };
};
