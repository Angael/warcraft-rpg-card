/**
 * Why: the one skills calculation for #35 (skills slice). Given the grants
 * derive() collected, the PU-bought rank levels and the modifiers, it returns
 * per skill the rank, chances, a per-source breakdown, the PU price of the next
 * level and the PU refund for bought levels that no longer count: covered by
 * a grant, or stranded above a gap (e.g. the grant under them was removed).
 * Stranded levels stay stored and count again once the gap is filled.
 * Rank increases ("+1 level") are free levels that fill the lowest levels
 * neither granted nor bought, so they never refund a purchase.
 * Use in: derive() (and through it shadow mode). The sheet, battle view and PU
 * spending read it through ./fromV1.ts (deriveFromV1 / useDerivedCharacter).
 * Keep out: collecting grants (derive.ts), reading v1 saves (inputs.ts), UI.
 */
import { calculateSkillChance } from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  type SkillReference,
  getMaxRankForLevel,
  getSkillBonusForRank,
} from "@/lib/skillReferenceData";
import type { Characteristic } from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
import type { EngineModifier } from "./inputs";

export interface SkillContribution {
  sourceId: string;
  amount: number;
}

export interface SkillBreakdown {
  total: number;
  parts: SkillContribution[];
}

export interface DerivedSkill {
  /** Highest rank any grant gives. */
  grantedRank: number;
  grantedBy: SkillContribution[];
  /** Rank increase grants (free levels per source). */
  grantedIncreases: SkillContribution[];
  /** Levels filled by rank increases (free, above the grants). */
  freeLevels: number[];
  /** Bought levels that count (above the grants, without a gap below). */
  boughtLevels: number[];
  /** Rank from grants, free levels and purchases only (what PU pricing uses). */
  baseRank: number;
  /** Rank modifiers (permanent and temporary). */
  rankModifiers: SkillBreakdown;
  /** Final rank, capped at the skill's maximum. */
  rank: number;
  chanceBonus: SkillBreakdown;
  /** Rank bonus + chance bonus, as the sheet shows it. */
  bonus: number;
  /** One chance per characteristic the skill tests. */
  chances: number[];
  /** Highest rank PU can buy at the character's level. */
  purchaseCap: number;
  /** PU price of the next level, null at the maximum or the purchase cap. */
  nextLevelCost: number | null;
  /** PU paid for the bought levels that still count. */
  puSpent: number;
  /** Bought levels that don't count, with the PU they give back. */
  refunds: Array<{ level: number; pu: number; reason: "covered" | "stranded" }>;
}

export interface SkillsInputs {
  grants: Record<SkillKey, SkillContribution[]>;
  /** Free levels per source ("+1 level"), on top of grants and purchases. */
  increases: Record<SkillKey, SkillContribution[]>;
  chanceGrants: Record<SkillKey, SkillBreakdown>;
  boughtLevels: Record<SkillKey, number[]>;
  modifiers: EngineModifier[];
  /** Character level; sets how high PU can buy. */
  level: number;
  characteristicTotal: (stat: Characteristic) => number;
}

export const BATTLE_SKILL_RANK_COSTS = [1, 2, 3] as const;
export const BASIC_SKILL_RANK_COSTS = [1, 1, 1, 1, 1] as const;
export const ADVANCED_SKILL_RANK_COSTS = [2, 2, 2] as const;

export const SKILL_RANK_COSTS: Record<SkillCategory, readonly number[]> = {
  battle: BATTLE_SKILL_RANK_COSTS,
  basic: BASIC_SKILL_RANK_COSTS,
  advanced: ADVANCED_SKILL_RANK_COSTS,
};

/** PU price of reaching `level` (1-based); 0 when the level does not exist. */
export const skillLevelCost = (category: SkillCategory, level: number) =>
  SKILL_RANK_COSTS[category][level - 1] ?? 0;

const maxRank = (reference: SkillReference) => reference.bonusByRank.length - 1;

const modifierPart = (modifier: EngineModifier): SkillContribution => ({
  sourceId: `modifier:${modifier.id}`,
  amount: modifier.amount,
});

const deriveSkill = (
  reference: SkillReference,
  inputs: SkillsInputs,
): DerivedSkill => {
  const grantedBy = inputs.grants[reference.key] ?? [];
  const grantedRank = grantedBy.reduce(
    (max, part) => Math.max(max, part.amount),
    0,
  );
  const bought = [...new Set(inputs.boughtLevels[reference.key] ?? [])].sort(
    (a, b) => a - b,
  );
  const grantedIncreases = inputs.increases[reference.key] ?? [];
  let free = grantedIncreases.reduce((total, part) => total + part.amount, 0);
  // Rank = highest level reached without a gap: grants cover 1..grantedRank,
  // each bought level covers itself, and each free level fills the lowest
  // level that is still missing.
  const covered = new Set(bought);
  const freeLevels: number[] = [];
  let baseRank = Math.min(grantedRank, maxRank(reference));
  while (baseRank < maxRank(reference)) {
    const next = baseRank + 1;
    if (!covered.has(next)) {
      if (free <= 0) break;
      free -= 1;
      freeLevels.push(next);
    }
    baseRank = next;
  }
  const boughtLevels = bought.filter(
    (level) => level > grantedRank && level <= baseRank,
  );
  // Levels that don't count are refunded, so no PU is silently wasted.
  const refunds = bought
    .filter((level) => level <= grantedRank || level > baseRank)
    .map((level) => ({
      level,
      pu: skillLevelCost(reference.category, level),
      reason:
        level <= grantedRank ? ("covered" as const) : ("stranded" as const),
    }));
  const purchaseCap = Math.min(
    maxRank(reference),
    getMaxRankForLevel(reference.category, inputs.level),
  );

  const rankModifiers: SkillBreakdown = { total: 0, parts: [] };
  const chanceBonus: SkillBreakdown = {
    total: inputs.chanceGrants[reference.key]?.total ?? 0,
    parts: [...(inputs.chanceGrants[reference.key]?.parts ?? [])],
  };
  for (const modifier of inputs.modifiers) {
    const { target } = modifier;
    if (target.kind !== "skill" || target.skillKey !== reference.key) continue;
    const breakdown = target.aspect === "rank" ? rankModifiers : chanceBonus;
    breakdown.parts.push(modifierPart(modifier));
    breakdown.total += modifier.amount;
  }

  const rank = Math.max(
    0,
    Math.min(maxRank(reference), baseRank + rankModifiers.total),
  );
  const bonus = getSkillBonusForRank(reference, rank) + chanceBonus.total;
  return {
    grantedRank,
    grantedBy,
    grantedIncreases,
    freeLevels,
    boughtLevels,
    baseRank,
    rankModifiers,
    rank,
    chanceBonus,
    bonus,
    chances: reference.characteristics.map((stat) =>
      calculateSkillChance(
        inputs.characteristicTotal(stat),
        reference.category === "battle",
        bonus,
      ),
    ),
    purchaseCap,
    nextLevelCost:
      baseRank < purchaseCap
        ? skillLevelCost(reference.category, baseRank + 1)
        : null,
    puSpent: boughtLevels.reduce(
      (total, level) => total + skillLevelCost(reference.category, level),
      0,
    ),
    refunds,
  };
};

export const deriveSkills = (
  inputs: SkillsInputs,
): Record<SkillKey, DerivedSkill> =>
  Object.fromEntries(
    SKILL_REFERENCES.map((reference) => [
      reference.key,
      deriveSkill(reference, inputs),
    ]),
  );
