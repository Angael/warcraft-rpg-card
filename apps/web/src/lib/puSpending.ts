/**
 * Why: compute PU spending summaries and detailed allocation breakdowns.
 * Use in: skill point and progression summary UI.
 * Keep out: component rendering and store mutation logic.
 */
import { resolveAbility } from "@/lib/abilityCatalog";
import {
  type AlchemyRecipePuEntry,
  calculateAlchemyRecipePuSpending,
} from "@/lib/alchemy/freeRecipes";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { getClassStartingData } from "@/lib/classStartingData";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import { calculateStartingDuplicateRefundPU } from "@/lib/startingDuplicateRefunds";
import type { Character } from "@/types/character";

// Why: keep PU spending derived from canonical character state so refunds from
// grant ownership changes are automatic and cannot drift from manual input.
export const CHARACTERISTIC_UPGRADE_COSTS = [1, 2, 3, 4] as const;
export const BATTLE_SKILL_RANK_COSTS = [1, 2, 3] as const;
export const BASIC_SKILL_RANK_COSTS = [1, 1, 1, 1, 1] as const;
export const ADVANCED_SKILL_RANK_COSTS = [2, 2, 2] as const;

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
    alchemyRecipes: number;
  };
  details: {
    characteristics: Array<{
      characteristicKey: string;
      development: number;
      paidCost: number;
    }>;
    skills: Array<{
      skillKey: string;
      category: "battle" | "basic" | "advanced";
      rank: number;
      grantedRank: number;
      paidCost: number;
    }>;
    abilities: Array<{
      abilityKey: string;
      abilityId: string | undefined;
      name: string;
      paidCost: number;
      granted: boolean;
      bought: boolean;
    }>;
    alchemyRecipes: AlchemyRecipePuEntry[];
  };
}

const getMaxGrantedSkillRank = (
  character: Character,
  skillKey: string,
): number => {
  const grantsBySource = character.grantLedger.skillRankGrantsByKey[skillKey];
  return Object.values(grantsBySource ?? {}).reduce(
    (max, value) => Math.max(max, Math.max(0, Math.floor(value))),
    0,
  );
};

export const calculateComputedPUSpending = (
  character: Character,
): ComputedPUSpending => {
  const characteristicDetails: ComputedPUSpending["details"]["characteristics"] =
    Object.entries(character.characteristics).map(
      ([characteristicKey, stat]) => {
        const development = Math.max(0, Math.floor(stat.development));
        return {
          characteristicKey,
          development,
          paidCost: getCharacteristicDevelopmentCost(development),
        };
      },
    );

  const characteristics = characteristicDetails.reduce(
    (total, entry) => total + entry.paidCost,
    0,
  );

  let battleSkills = 0;
  let basicSkills = 0;
  let advancedSkills = 0;
  const skillDetails: ComputedPUSpending["details"]["skills"] = [];

  for (const [skillKey, progress] of Object.entries(character.skills)) {
    const reference = getSkillReferenceByKey(skillKey);
    if (!reference) continue;

    const rank = Math.max(0, Math.floor(progress?.rank ?? 0));
    const grantedRank = Math.min(
      rank,
      getMaxGrantedSkillRank(character, skillKey),
    );
    const category = reference.category;

    if (category === "battle") {
      const paidCost = Math.max(
        0,
        sumCostsUpToRank(rank, BATTLE_SKILL_RANK_COSTS) -
          sumCostsUpToRank(grantedRank, BATTLE_SKILL_RANK_COSTS),
      );
      battleSkills += paidCost;
      skillDetails.push({
        skillKey,
        category,
        rank,
        grantedRank,
        paidCost,
      });
      continue;
    }

    if (category === "basic") {
      const paidCost = Math.max(
        0,
        sumCostsUpToRank(rank, BASIC_SKILL_RANK_COSTS) -
          sumCostsUpToRank(grantedRank, BASIC_SKILL_RANK_COSTS),
      );
      basicSkills += paidCost;
      skillDetails.push({
        skillKey,
        category,
        rank,
        grantedRank,
        paidCost,
      });
      continue;
    }

    const paidCost = Math.max(
      0,
      sumCostsUpToRank(rank, ADVANCED_SKILL_RANK_COSTS) -
        sumCostsUpToRank(grantedRank, ADVANCED_SKILL_RANK_COSTS),
    );
    advancedSkills += paidCost;
    skillDetails.push({
      skillKey,
      category,
      rank,
      grantedRank,
      paidCost,
    });
  }

  const abilityDetails: ComputedPUSpending["details"]["abilities"] = [];
  const abilities = (character.abilities?.abilities ?? []).reduce(
    (total, ability, index) => {
      const resolved = resolveAbility(ability);
      const paidCost = resolved.puCost;
      abilityDetails.push({
        abilityKey: ability.abilityId ?? `custom:${index}`,
        abilityId: ability.abilityId,
        name: resolved.name,
        paidCost,
        granted: (ability.grantedBySourceIds ?? []).length > 0,
        bought: Boolean(ability.bought),
      });
      return total + paidCost;
    },
    0,
  );

  const classFreeBasicPU =
    getClassStartingData(character.classId)?.freePUBasic ?? 0;
  const totalBasicPU = calculateTotalBasicPU(
    character.experience.level,
    classFreeBasicPU +
      (character.talentPointBonuses.freeBasicPu ?? 0) +
      calculateStartingDuplicateRefundPU(character).basic,
  );
  const alchemyRecipeSpending = calculateAlchemyRecipePuSpending(character);
  // Why: basic-skill upgrades have a dedicated pool; general PU should only
  // pay for the part that exceeds currently available basic PU.
  const spentBasicPU = Math.min(basicSkills, totalBasicPU);
  const overflowBasicToPU = Math.max(0, basicSkills - totalBasicPU);
  const totalSpentPU =
    characteristics +
    battleSkills +
    advancedSkills +
    abilities +
    alchemyRecipeSpending.totalSpentPU +
    overflowBasicToPU;

  return {
    totalSpentPU,
    spentBasicPU,
    breakdown: {
      characteristics,
      battleSkills,
      basicSkills,
      advancedSkills,
      abilities,
      alchemyRecipes: alchemyRecipeSpending.totalSpentPU,
    },
    details: {
      characteristics: characteristicDetails
        .filter((entry) => entry.development > 0 || entry.paidCost > 0)
        .sort((a, b) =>
          a.characteristicKey.localeCompare(b.characteristicKey, "pl-PL"),
        ),
      skills: skillDetails
        .filter((entry) => entry.rank > 0 || entry.paidCost > 0)
        .sort((a, b) => a.skillKey.localeCompare(b.skillKey)),
      abilities: abilityDetails
        .filter((entry) => entry.paidCost > 0 || entry.bought || entry.granted)
        .sort((a, b) => a.name.localeCompare(b.name, "pl-PL")),
      alchemyRecipes: alchemyRecipeSpending.entries,
    },
  };
};

export interface PuPool {
  total: number;
  spent: number;
  remaining: number;
}

/** General + basic PU pools (total, spent, remaining) for the character's current level. */
export const calculatePuPools = (
  character: Character,
): { general: PuPool; basic: PuPool } => {
  const spending = calculateComputedPUSpending(character);
  // Why: duplicate starting skills (race vs class) refund PU — basic into the
  // basic pool, battle/advanced into general PU (handbook creation step 3).
  const duplicateRefund = calculateStartingDuplicateRefundPU(character);
  const grantedGeneralPU = Object.values(
    character.grantLedger.pointsBonuses.generalPu ?? {},
  ).reduce((sum, amount) => sum + amount, 0);
  const generalTotal =
    calculateTotalPU(character.experience.level) +
    duplicateRefund.general +
    grantedGeneralPU;
  const basicTotal = calculateTotalBasicPU(
    character.experience.level,
    (getClassStartingData(character.classId)?.freePUBasic ?? 0) +
      (character.talentPointBonuses.freeBasicPu ?? 0) +
      duplicateRefund.basic,
  );
  return {
    general: {
      total: generalTotal,
      spent: spending.totalSpentPU,
      remaining: generalTotal - spending.totalSpentPU,
    },
    basic: {
      total: basicTotal,
      spent: spending.spentBasicPU,
      remaining: basicTotal - spending.spentBasicPU,
    },
  };
};
