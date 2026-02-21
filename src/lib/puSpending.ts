import { resolveAbility } from "@/lib/abilityCatalog";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";

// Why: keep PU spending derived from canonical character state so refunds from
// grant ownership changes are automatic and cannot drift from manual input.
const CHARACTERISTIC_UPGRADE_COSTS = [1, 2, 3, 4] as const;
const BATTLE_SKILL_RANK_COSTS = [1, 2, 3] as const;
const BASIC_SKILL_RANK_COSTS = [1, 1, 1, 1, 1] as const;
const ADVANCED_SKILL_RANK_COSTS = [2, 2, 2] as const;

const sumCostsUpToRank = (
  rank: number,
  rankCosts: readonly number[],
): number => {
  const normalizedRank = Math.max(0, Math.floor(rank));
  return rankCosts
    .slice(0, normalizedRank)
    .reduce((total, cost) => total + cost, 0);
};

const getCharacteristicDevelopmentCost = (development: number): number => {
  const normalizedDevelopment = Math.max(0, Math.floor(development));
  const upgradeCount = Math.min(4, Math.floor(normalizedDevelopment / 5));
  return CHARACTERISTIC_UPGRADE_COSTS.slice(0, upgradeCount).reduce(
    (total, cost) => total + cost,
    0,
  );
};

export interface ComputedPUSpending {
  totalSpentPU: number;
  spentBasicPU: number;
  breakdown: {
    characteristics: number;
    battleSkills: number;
    basicSkills: number;
    advancedSkills: number;
    abilities: number;
  };
}

export const calculateComputedPUSpending = (
  character: Character,
): ComputedPUSpending => {
  const characteristics = Object.values(character.characteristics).reduce(
    (total, stat) => total + getCharacteristicDevelopmentCost(stat.development),
    0,
  );

  let battleSkills = 0;
  let basicSkills = 0;
  let advancedSkills = 0;

  for (const [skillKey, progress] of Object.entries(character.skills)) {
    const reference = getSkillReferenceByKey(skillKey);
    if (!reference) continue;

    const rank = Math.max(0, Math.floor(progress?.rank ?? 0));

    if (reference.category === "battle") {
      battleSkills += sumCostsUpToRank(rank, BATTLE_SKILL_RANK_COSTS);
      continue;
    }

    if (reference.category === "basic") {
      basicSkills += sumCostsUpToRank(rank, BASIC_SKILL_RANK_COSTS);
      continue;
    }

    advancedSkills += sumCostsUpToRank(rank, ADVANCED_SKILL_RANK_COSTS);
  }

  const abilities = (character.abilities?.abilities ?? []).reduce(
    (total, ability) => total + resolveAbility(ability).puCost,
    0,
  );

  return {
    totalSpentPU:
      characteristics + battleSkills + basicSkills + advancedSkills + abilities,
    spentBasicPU: basicSkills,
    breakdown: {
      characteristics,
      battleSkills,
      basicSkills,
      advancedSkills,
      abilities,
    },
  };
};
