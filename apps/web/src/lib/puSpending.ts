/**
 * Why: compute PU spending summaries and detailed allocation breakdowns; the basic pool is level PU plus handbook `freeBasicPu` grants (the class "+N PU na wybrane umiejętności podstawowe" included) plus duplicate refunds.
 * Use in: skill point and progression summary UI.
 * Keep out: component rendering and store mutation logic.
 */
import { bookSchoolIds } from "@/domain/abilities/bookAccess";
import {
  type HandbookAbility,
  handbookAbility,
  purchasePrice,
} from "@/domain/abilities/handbookAbilities";
import { extraPuTotal } from "@/domain/character/extraPu";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { DerivedCharacter } from "@/domain/engine/derive";
import {
  type AbilityPuItem,
  abilityPuPoolMatches,
  assignAbilityPuPools,
} from "@/lib/abilityPuPools";
import {
  type AlchemyRecipePuEntry,
  calculateAlchemyRecipePuSpending,
} from "@/lib/alchemy/freeRecipes";
import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { ruleNumber, tableRows } from "@/lib/handbookRules";
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";

// Why: keep PU spending derived from canonical character state so refunds from
// grant ownership changes are automatic and cannot drift from manual input.
export const CHARACTERISTIC_UPGRADE_COSTS: readonly number[] = tableRows(
  "table:koszt_rozwoju_cech",
).map(([, cost]) => ruleNumber(cost));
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
      restrictedCost: number;
      granted: boolean;
      bought: boolean;
    }>;
    alchemyRecipes: AlchemyRecipePuEntry[];
  };
}

const handbookPuItem = (
  ability: HandbookAbility | undefined,
  key: string,
  cost: number,
): AbilityPuItem => ({
  key,
  abilityId: ability?.id,
  schoolId: ability?.schoolId,
  circle: ability?.circle,
  active: ability !== undefined && !ability.isPassive,
  cost,
});

const isBookRefunded = (
  ability: HandbookAbility | undefined,
  derived: DerivedCharacter,
) =>
  ability?.schoolId !== undefined &&
  Object.hasOwn(derived.refundedSchools, ability.schoolId);

const totalCovered = (spentByPool: readonly number[]) =>
  spentByPool.reduce((total, spent) => total + spent, 0);

const abilitySpending = (character: Character, derived: DerivedCharacter) => {
  const lines = (character.abilities?.abilities ?? []).map((ability, index) => {
    const catalog = handbookAbility(ability.abilityId);
    const owned = ability.abilityId
      ? derived.abilities[ability.abilityId]
      : undefined;
    // Keep legacy-held abilities free as in v1. A purchase can take effect again
    // when the grant covering it or the refund for its book goes away.
    const granted = owned?.legacy
      ? !ability.bought
      : (owned?.grantedBy.length ?? 0) > 0;
    const bought = Boolean(ability.bought);
    const paidCost =
      granted || (bought && isBookRefunded(catalog, derived))
        ? 0
        : Math.max(
            0,
            catalog ? purchasePrice(catalog, derived) : (ability.puCost ?? 0),
          );

    return {
      abilityKey: ability.abilityId ?? `custom:${index}`,
      abilityId: ability.abilityId,
      name: catalog?.name ?? ability.name ?? "",
      granted,
      bought,
      paidCost,
      item: handbookPuItem(catalog, String(index), paidCost),
    };
  });

  const pools = derived.abilityPointPools.map((pool) => {
    if (!pool.availableBooksOnly) return pool;
    const schoolIds = bookSchoolIds({ classId: derived.classId, derived })
      .map((book) => book.schoolId)
      .filter((id) => !pool.schoolIds || pool.schoolIds.includes(id));
    return { ...pool, schoolIds };
  });
  const legacyAmount = derived.points.abilityPu.total;
  if (legacyAmount > 0)
    pools.push({ sourceId: "abilityPu", amount: legacyAmount });

  const items = lines.map(({ item }) => item).filter(({ cost }) => cost > 0);
  return {
    lines,
    items,
    pools,
    allocation: assignAbilityPuPools(items, pools),
  };
};

/** Inspect each dedicated ability pool, including the combined legacy pool. */
export const calculateAbilityPuPools = (
  character: Character,
  derived: DerivedCharacter = deriveCharacter(character),
) => {
  const { pools, allocation } = abilitySpending(character, derived);
  return pools.map(({ amount, ...pool }, index) => {
    const total = Math.max(0, amount);
    const spent = allocation.spentByPool[index];
    return { ...pool, total, spent, remaining: total - spent };
  });
};

/** Prepare marginal general PU prices for a character's buy book. */
export const generalPuCostOf = (
  character: Character,
  derived: DerivedCharacter,
) => {
  const { items, pools, allocation } = abilitySpending(character, derived);
  const coveredBefore = totalCovered(allocation.spentByPool);
  const totalCapacity = pools.reduce(
    (total, pool) => total + Math.max(0, pool.amount),
    0,
  );
  const extraCoverage = new Map<string, number>();

  return (ability: HandbookAbility): number => {
    if (
      Object.hasOwn(derived.abilities, ability.id) ||
      isBookRefunded(ability, derived)
    )
      return 0;
    const price = purchasePrice(ability, derived);
    if (price === 0 || totalCapacity <= coveredBefore) return price;

    const item = handbookPuItem(
      ability,
      "offer",
      totalCapacity - coveredBefore,
    );
    const eligible = pools.map((pool) => abilityPuPoolMatches(pool, item));
    if (!eligible.some(Boolean)) return price;

    // Offers eligible for the same pools share the same marginal coverage
    // limit, even if they have different costs.
    const key = eligible.map(Number).join("");
    let coverage = extraCoverage.get(key);
    if (coverage === undefined) {
      const after = assignAbilityPuPools([...items, item], pools);
      coverage = totalCovered(after.spentByPool) - coveredBefore;
      extraCoverage.set(key, coverage);
    }
    return Math.max(0, price - coverage);
  };
};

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
  const { lines, allocation } = abilitySpending(character, derived);
  const abilityDetails = lines.map(({ item, ...line }) => ({
    ...line,
    restrictedCost: allocation.coveredByItem.get(item.key) ?? 0,
  }));
  const abilities = abilityDetails.reduce(
    (total, line) => total + line.paidCost,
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
  const fromPool = (spent: number, pool: number) =>
    Math.max(0, spent - Math.max(0, pool));
  const totalSpentPU =
    characteristics +
    fromPool(battleSkills, derivedPoints.battleSkillPu.total) +
    fromPool(advancedSkills, derivedPoints.advancedSkillPu.total) +
    (abilities - totalCovered(allocation.spentByPool)) +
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
    grantedGeneralPU +
    extraPuTotal(character);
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
