/**
 * Why: the one skills calculation for #35 (skills slice). Given the grants
 * derive() collected, the PU-bought rank levels and the modifiers, it returns
 * per skill the rank, chances, a per-source breakdown, the PU price of the next
 * level and the PU refund for bought levels a grant now covers.
 * Use in: derive() (and through it shadow mode); the sheet, battle view and PU
 * spending switch to it in skills slice 2/2.
 * Keep out: collecting grants (derive.ts), reading v1 saves (inputs.ts), UI.
 */
import { calculateSkillChance } from "@/lib/calculations";
import {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/lib/puSpending";
import {
  SKILL_REFERENCES,
  type SkillCategory,
  type SkillReference,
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
  /** Bought levels that still count (not covered by a grant). */
  boughtLevels: number[];
  /** Rank from grants and purchases only (what PU pricing uses). */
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
  /** PU price of the next level, null at the maximum. */
  nextLevelCost: number | null;
  /** PU paid for the bought levels that still count. */
  puSpent: number;
  /** Bought levels a grant now covers, with the PU they give back. */
  refunds: Array<{ level: number; pu: number }>;
}

export interface SkillsInputs {
  grants: Record<SkillKey, SkillContribution[]>;
  chanceGrants: Record<SkillKey, SkillBreakdown>;
  boughtLevels: Record<SkillKey, number[]>;
  modifiers: EngineModifier[];
  characteristicTotal: (stat: Characteristic) => number;
}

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
  const refunds = bought
    .filter((level) => level <= grantedRank)
    .map((level) => ({
      level,
      pu: skillLevelCost(reference.category, level),
    }));
  const boughtLevels = bought.filter((level) => level > grantedRank);

  // Rank = highest level reached without a gap: grants cover 1..grantedRank,
  // each bought level covers itself.
  const covered = new Set(boughtLevels);
  let baseRank = Math.min(grantedRank, maxRank(reference));
  while (baseRank < maxRank(reference) && covered.has(baseRank + 1)) {
    baseRank += 1;
  }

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
    nextLevelCost:
      baseRank < maxRank(reference)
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
