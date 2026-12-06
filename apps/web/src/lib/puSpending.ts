/**
 * Why: compute PU spending summaries and detailed allocation breakdowns; the basic pool is level PU plus handbook `freeBasicPu` grants (the class "+N PU na wybrane umiejętności podstawowe" included) plus duplicate refunds.
 * Use in: skill point and progression summary UI.
 * Keep out: component rendering and store mutation logic.
 */
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { DerivedCharacter } from "@/domain/engine/derive";
import {
  type AlchemyRecipePuEntry,
  calculateAlchemyRecipePuSpending,
} from "@/lib/alchemy/freeRecipes";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";

// Why: keep PU spending derived from canonical character state so refunds from
// grant ownership changes are automatic and cannot drift from manual input.
export const CHARACTERISTIC_UPGRADE_COSTS = [1, 2, 3, 4] as const;
// Skill rank prices live with the engine's skills calculation (no import cycle).
export {
  ADVANCED_SKILL_RANK_COSTS,
  BASIC_SKILL_RANK_COSTS,
  BATTLE_SKILL_RANK_COSTS,
} from "@/domain/engine/skills";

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

export const calculateComputedPUSpending = (
  character: Character,
  derived: DerivedCharacter = deriveCharacter(character),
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

  // Skill rank, grants and PU paid come from the engine; levels a grant covers
  // or that are stranded above a gap are refunded (not in paidCost).
  const derivedSkills = derived.skills;
  for (const reference of SKILL_REFERENCES) {
    const skill = derivedSkills[reference.id];
    if (!skill) continue;
    const paidCost = skill.puSpent;
    if (reference.category === "battle") battleSkills += paidCost;
    else if (reference.category === "basic") basicSkills += paidCost;
    else advancedSkills += paidCost;
    skillDetails.push({
      skillKey: reference.id,
      category: reference.category,
      rank: skill.baseRank,
      grantedRank: Math.min(skill.baseRank, skill.grantedRank),
      paidCost,
    });
  }
  const abilityDetails: ComputedPUSpending["details"]["abilities"] = [];
  // Granted = some choice reaches it in the engine (#35), not the v1 stored
  // sources; a legacy-held ability (v1 only) keeps its old free status.
  // A grant covering a bought ability refunds its purchase by removing its
  // cost from spending. The bought flag can then take effect if the grant goes away.
  const engineGranted = new Set<string>();
  const legacyHeld = new Set<string>();
  for (const derivedAbility of Object.values(derived.abilities)) {
    const target = derivedAbility.legacy
      ? legacyHeld
      : derivedAbility.grantedBy.length > 0
        ? engineGranted
        : undefined;
    target?.add(derivedAbility.handbookId);
  }
  const abilities = (character.abilities?.abilities ?? []).reduce(
    (total, ability, index) => {
      const resolved = resolveAbility({
        ...ability,
        grantedBySourceIds: [],
      });
      const id = ability.abilityId ?? "";
      // A legacy-held ability counts as granted (free) as v1 had it, and is
      // labelled legacy in the sheet.
      const granted =
        engineGranted.has(id) || (legacyHeld.has(id) && !ability.bought);
      const paidCost = granted ? 0 : resolved.puCost;
      abilityDetails.push({
        abilityKey: ability.abilityId ?? `custom:${index}`,
        abilityId: ability.abilityId,
        name: resolved.name,
        paidCost,
        granted,
        bought: Boolean(ability.bought),
      });
      return total + paidCost;
    },
    0,
  );

  const { points: derivedPoints, startingDuplicateRefunds: duplicateRefund } =
    derived;
  // The class's "+N PU na wybrane umiejętności podstawowe" is a handbook
  // `freeBasicPu` grant on the class entry, already in derivedPoints.
  const totalBasicPU = calculateTotalBasicPU(
    character.experience.level,
    derivedPoints.freeBasicPu.total + duplicateRefund.basic,
  );
  const alchemyRecipeSpending = calculateAlchemyRecipePuSpending(
    character,
    derived,
  );
  // Why: basic-skill upgrades have a dedicated pool; general PU should only
  // pay for the part that exceeds currently available basic PU.
  const spentBasicPU = Math.min(basicSkills, totalBasicPU);
  const overflowBasicToPU = Math.max(0, basicSkills - totalBasicPU);
  // Restricted PU grants (handbook `points` pools) pay for their own category
  // first; only the rest is paid from general PU, like the basic pool.
  // TODO(rules): Torga's PU is for active abilities only; not enforced.
  const fromPool = (spent: number, pool: number) =>
    Math.max(0, spent - Math.max(0, pool));
  const totalSpentPU =
    characteristics +
    fromPool(battleSkills, derivedPoints.battleSkillPu.total) +
    fromPool(advancedSkills, derivedPoints.advancedSkillPu.total) +
    fromPool(abilities, derivedPoints.abilityPu.total) +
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
  derived: DerivedCharacter = deriveCharacter(character),
): { general: PuPool; basic: PuPool } => {
  const spending = calculateComputedPUSpending(character, derived);
  // Why: duplicate starting skills (race vs class) refund PU — basic into the
  // basic pool, battle/advanced into general PU (handbook creation step 3).
  // Engine values (#35): handbook PU grants, the v1 "ability or PU" option,
  // and legacy floors from the save's ledger.
  const { points: derivedPoints, startingDuplicateRefunds: duplicateRefund } =
    derived;
  const grantedGeneralPU = derivedPoints.generalPu.total;
  const generalTotal =
    calculateTotalPU(character.experience.level) +
    duplicateRefund.general +
    grantedGeneralPU;
  const basicTotal = calculateTotalBasicPU(
    character.experience.level,
    derivedPoints.freeBasicPu.total + duplicateRefund.basic,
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

export interface SkillRefund {
  skillKey: string;
  level: number;
  pu: number;
  reason: "covered" | "stranded";
}

/**
 * Skill PU the engine gives back: bought levels a grant now covers or that are
 * stranded above a gap. Already left out of calculateComputedPUSpending.
 */
export const calculateSkillRefunds = (character: Character): SkillRefund[] =>
  Object.entries(deriveCharacter(character).skills).flatMap(
    ([skillKey, skill]) =>
      skill.refunds.map((refund) => ({ skillKey, ...refund })),
  );
