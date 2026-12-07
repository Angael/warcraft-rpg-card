/**
 * Why: the one skills calculation for #35 (skills slice). Given the grants
 * derive() collected, the PU-bought rank levels and the modifiers, it returns
 * per skill the rank, chances, a per-source breakdown, the PU price of the next
 * level and the PU refund for bought levels that no longer count: covered by
 * a grant, or stranded above a gap (e.g. the grant under them was removed).
 * Stranded levels stay stored and count again once the gap is filled.
 * Rank increases ("+1 level") are free levels that fill the lowest levels
 * neither granted nor bought, so they never refund a purchase.
 * Use in: derive(). The sheet, battle view and PU
 * spending read it through ./characterDerived.ts (deriveCharacter / useDerivedCharacter).
 * Keep out: collecting grants (derive.ts), reading v1 saves (inputs.ts), UI.
 */
import { calculateSkillChance } from "@/lib/calculations";
import {
  SKILL_RANK_PURCHASES,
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

/** A granted rank: levels `firstRank` (default 1) to `amount` come from this source. */
export interface SkillRankContribution extends SkillContribution {
  firstRank?: number;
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
  /** Base rank without any purchase (grants and free levels): the lowest the sheet can set. */
  freeRank: number;
  /** Rank modifiers (permanent and temporary). */
  rankModifiers: SkillBreakdown;
  /** Final rank, capped at the skill's maximum. */
  rank: number;
  chanceBonus: SkillBreakdown;
  /** Rank bonus + chance bonus, as the sheet shows it. */
  bonus: number;
  /** One chance per characteristic the skill tests. */
  chances: number[];
  /** Highest level PU can buy at the character's level. */
  purchaseCap: number;
  /**
   * Highest base rank buying can reach at the character's level: the purchase
   * cap, plus free levels that sit on top of it.
   */
  rankCap: number;
  /**
   * PU price of the next level to buy (the lowest level neither granted nor
   * bought, so free levels stay on top), null when buying adds nothing or
   * that level is above the purchase cap.
   */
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

const rankCosts = (category: SkillCategory): readonly number[] =>
  SKILL_RANK_PURCHASES[category].map(({ cost }) => cost);

export const BATTLE_SKILL_RANK_COSTS = rankCosts("battle");
export const BASIC_SKILL_RANK_COSTS = rankCosts("basic");
export const ADVANCED_SKILL_RANK_COSTS = rankCosts("advanced");

export const SKILL_RANK_COSTS: Record<SkillCategory, readonly number[]> = {
  battle: BATTLE_SKILL_RANK_COSTS,
  basic: BASIC_SKILL_RANK_COSTS,
  advanced: ADVANCED_SKILL_RANK_COSTS,
};

/** PU price of reaching `level` (1-based); 0 when the level does not exist. */
export const skillLevelCost = (category: SkillCategory, level: number) =>
  SKILL_RANK_COSTS[category][level - 1] ?? 0;

/** Highest rank the skill has. */
export const maxRank = (reference: SkillReference) =>
  reference.bonusByRank.length - 1;

const modifierPart = (modifier: EngineModifier): SkillContribution => ({
  sourceId: `modifier:${modifier.id}`,
  amount: modifier.amount,
});

export interface SkillLevels {
  /** Rank from grants, free levels and purchases. */
  baseRank: number;
  freeLevels: number[];
  /** Bought levels that count (above the grants, without a gap below). */
  boughtLevels: number[];
}

/**
 * Where the levels of one skill come from. Rank = highest level reached
 * without a gap: grants cover 1..grantedRank, each bought level covers itself,
 * and each free level fills the lowest level that is still missing. Exported
 * for the sheet's purchase write (which levels to add or remove).
 */
export const placeSkillLevels = (
  grantedRank: number,
  freeCount: number,
  boughtLevels: readonly number[],
  skillMaxRank: number,
): SkillLevels => {
  const covered = new Set(boughtLevels);
  const freeLevels: number[] = [];
  let free = freeCount;
  let baseRank = Math.min(grantedRank, skillMaxRank);
  while (baseRank < skillMaxRank) {
    const next = baseRank + 1;
    if (!covered.has(next)) {
      if (free <= 0) break;
      free -= 1;
      freeLevels.push(next);
    }
    baseRank = next;
  }
  return {
    baseRank,
    freeLevels,
    boughtLevels: [...covered]
      .filter((level) => level > grantedRank && level <= baseRank)
      .sort((a, b) => a - b),
  };
};

/** Lowest level above the grants that is not bought (undefined at the maximum). */
export const nextLevelToBuy = (
  grantedRank: number,
  bought: ReadonlySet<number>,
  skillMaxRank: number,
): number | undefined => {
  for (let level = grantedRank + 1; level <= skillMaxRank; level += 1) {
    if (!bought.has(level)) return level;
  }
  return undefined;
};

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

const deriveSkill = (
  reference: SkillReference,
  inputs: SkillsInputs,
): DerivedSkill => {
  const grantedBy = inputs.grants[reference.id] ?? [];
  const grantedRank = grantedBy.reduce(
    (max, part) => Math.max(max, part.amount),
    0,
  );
  const bought = [...new Set(inputs.boughtLevels[reference.id] ?? [])].sort(
    (a, b) => a - b,
  );
  const grantedIncreases = inputs.increases[reference.id] ?? [];
  const { baseRank, freeLevels, boughtLevels } = placeSkillLevels(
    grantedRank,
    grantedIncreases.reduce((total, part) => total + part.amount, 0),
    bought,
    maxRank(reference),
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
  const freeCount = grantedIncreases.reduce(
    (total, part) => total + part.amount,
    0,
  );
  const nextLevel = nextLevelToBuy(
    grantedRank,
    new Set(bought),
    maxRank(reference),
  );
  const rankCap = Math.max(
    baseRank,
    placeSkillLevels(
      grantedRank,
      freeCount,
      [...bought, ...range(grantedRank + 1, purchaseCap)],
      maxRank(reference),
    ).baseRank,
  );

  const rankModifiers: SkillBreakdown = { total: 0, parts: [] };
  const chanceBonus: SkillBreakdown = {
    total: inputs.chanceGrants[reference.id]?.total ?? 0,
    parts: [...(inputs.chanceGrants[reference.id]?.parts ?? [])],
  };
  for (const modifier of inputs.modifiers) {
    const { target } = modifier;
    if (target.kind !== "skill" || target.skillKey !== reference.id) continue;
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
    freeRank: placeSkillLevels(grantedRank, freeCount, [], maxRank(reference))
      .baseRank,
    purchaseCap,
    rankCap,
    nextLevelCost:
      baseRank < maxRank(reference) &&
      nextLevel !== undefined &&
      nextLevel <= purchaseCap
        ? skillLevelCost(reference.category, nextLevel)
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
      reference.id,
      deriveSkill(reference, inputs),
    ]),
  );

/**
 * The bought levels to store so the skill's base rank becomes `targetRank`
 * (#35 decision 2: purchases are specific levels). Raising buys the lowest
 * levels neither granted nor bought (free levels stay on top of them);
 * lowering sells the highest bought levels that count. Levels that don't count
 * (covered, stranded) stay stored, so they count again if their grant goes
 * away or the gap is filled. The rank can't go below what grants and free
 * levels give, nor above `rankCap`. Returns the new levels and their rank.
 */
export const levelsForRank = (
  skill: DerivedSkill,
  skillMaxRank: number,
  targetRank: number,
): { boughtLevels: number[]; baseRank: number } => {
  const stored = new Set([
    ...skill.boughtLevels,
    ...skill.refunds.map((refund) => refund.level),
  ]);
  const freeCount = skill.grantedIncreases.reduce(
    (total, part) => total + part.amount,
    0,
  );
  const place = () =>
    placeSkillLevels(skill.grantedRank, freeCount, [...stored], skillMaxRank);
  const target = Math.min(skill.rankCap, Math.max(0, Math.floor(targetRank)));
  let placed = place();
  while (placed.baseRank < target) {
    const level = nextLevelToBuy(skill.grantedRank, stored, skillMaxRank);
    if (level === undefined || level > skill.purchaseCap) break;
    stored.add(level);
    placed = place();
  }
  while (placed.baseRank > target && placed.boughtLevels.length > 0) {
    stored.delete(
      placed.boughtLevels[placed.boughtLevels.length - 1] as number,
    );
    placed = place();
  }
  return {
    boughtLevels: [...stored].sort((a, b) => a - b),
    baseRank: placed.baseRank,
  };
};
