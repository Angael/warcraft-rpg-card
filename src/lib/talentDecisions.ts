import {
  getClassTalentDecisionForTier,
  getClassTalentDefinitions,
} from "@/data/talents";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import type {
  PendingTalentDecision,
  TalentDecisionOption,
  TalentDecisionOptionGrant,
  TalentDecisionRecord,
  TalentTier,
} from "@/types/talentProgression";

const TALENT_TIERS: readonly TalentTier[] = [5, 10, 15, 20, 25];

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const buildDecisionId = (classId: string, tier: TalentTier) =>
  `${classId}::talent::${tier}`;
export const buildTalentDecisionId = buildDecisionId;

const withAddedGrantSource = (
  current: string[] | undefined,
  sourceId: string,
): string[] => {
  const existing = Array.isArray(current) ? current : [];
  if (existing.includes(sourceId)) return existing;
  return [...existing, sourceId];
};

const hasDecisionInHistory = (
  history: TalentDecisionRecord[],
  decisionId: string,
): boolean => history.some((entry) => entry.decisionId === decisionId);

const hasPendingDecision = (
  pending: PendingTalentDecision[],
  decisionId: string,
): boolean => pending.some((entry) => entry.decisionId === decisionId);

const createEmptyAppliedEffects =
  (): TalentDecisionRecord["appliedEffects"] => ({
    statBonuses: {},
    resourceMaxBonuses: {},
    armorBonus: 0,
    skillChanges: [],
    skillChanceBonuses: [],
    grantedAbilities: [],
    unlockedAbilitySchools: [],
    unlockedAbilitySchoolCircles: [],
    pointsBonuses: {},
  });

const resolveAbilityGrant = (
  grant: NonNullable<TalentDecisionOptionGrant["abilities"]>[number],
) => ({
  abilityId: grant.id,
  name: grant.name,
});

const addStatBonus = (
  target: Partial<Record<Characteristic, number>>,
  characteristic: Characteristic,
  amount: number,
) => {
  target[characteristic] = (target[characteristic] ?? 0) + amount;
};

const addResourceBonus = (
  target: TalentDecisionRecord["appliedEffects"]["resourceMaxBonuses"],
  key: keyof TalentDecisionRecord["appliedEffects"]["resourceMaxBonuses"],
  amount: number,
) => {
  target[key] = (target[key] ?? 0) + amount;
};

const applyResolvedGrants = (
  character: Character,
  decisionId: string,
  option: TalentDecisionOption,
): {
  character: Character;
  appliedEffects: TalentDecisionRecord["appliedEffects"];
} => {
  const grants = option.grants;
  if (!grants) {
    return { character, appliedEffects: createEmptyAppliedEffects() };
  }

  let next = { ...character };
  const appliedEffects = createEmptyAppliedEffects();

  if (grants.statBonuses && Object.keys(grants.statBonuses).length > 0) {
    const characteristics = { ...next.characteristics };
    for (const [key, value] of Object.entries(grants.statBonuses)) {
      const characteristic = key as Characteristic;
      if (!isCharacteristic(characteristic)) continue;
      const amount = value ?? 0;
      characteristics[characteristic] = {
        ...characteristics[characteristic],
        bonus: characteristics[characteristic].bonus + amount,
      };
      addStatBonus(appliedEffects.statBonuses, characteristic, amount);
    }
    next = { ...next, characteristics };
  }

  if (grants.resourceMaxBonuses) {
    const resources = { ...next.resources };
    const bonuses = grants.resourceMaxBonuses;
    if (bonuses.health) {
      resources.maxHealthBonus += bonuses.health;
      resources.health = {
        ...resources.health,
        current: Math.max(0, resources.health.current + bonuses.health),
      };
      addResourceBonus(
        appliedEffects.resourceMaxBonuses,
        "health",
        bonuses.health,
      );
    }
    if (bonuses.energy) {
      resources.maxEnergyBonus += bonuses.energy;
      resources.energy = {
        ...resources.energy,
        current: Math.max(0, resources.energy.current + bonuses.energy),
      };
      addResourceBonus(
        appliedEffects.resourceMaxBonuses,
        "energy",
        bonuses.energy,
      );
    }
    if (bonuses.stamina) {
      resources.maxStaminaBonus += bonuses.stamina;
      resources.stamina = {
        ...resources.stamina,
        current: Math.max(0, resources.stamina.current + bonuses.stamina),
      };
      addResourceBonus(
        appliedEffects.resourceMaxBonuses,
        "stamina",
        bonuses.stamina,
      );
    }
    next = { ...next, resources };
  }

  if (grants.armorBonus) {
    const armorBonus = grants.armorBonus;
    next = {
      ...next,
      combatStats: {
        ...next.combatStats,
        armorBonusFromTalents:
          next.combatStats.armorBonusFromTalents + armorBonus,
      },
    };
    appliedEffects.armorBonus += armorBonus;
  }

  if (grants.skillRanks && grants.skillRanks.length > 0) {
    const skills = { ...next.skills };
    for (const grant of grants.skillRanks) {
      const ref = getSkillReferenceByName(grant.name);
      if (!ref) continue;
      const normalizedRank = clampSkillRank(ref, grant.rank);
      const previousRank = skills[ref.key]?.rank ?? 0;
      if (normalizedRank > previousRank) {
        skills[ref.key] = { rank: normalizedRank };
        appliedEffects.skillChanges.push({
          skillKey: ref.key,
          previousRank,
          nextRank: normalizedRank,
        });
      }
    }
    next = { ...next, skills };
  }

  if (grants.skillChanceBonuses && grants.skillChanceBonuses.length > 0) {
    const skillChanceBonusesByKey = { ...next.skillChanceBonusesByKey };
    for (const entry of grants.skillChanceBonuses) {
      if (!entry.skillKey.trim()) continue;
      if (!entry.amount) continue;
      skillChanceBonusesByKey[entry.skillKey] =
        (skillChanceBonusesByKey[entry.skillKey] ?? 0) + entry.amount;
      appliedEffects.skillChanceBonuses.push({
        skillKey: entry.skillKey,
        amount: entry.amount,
      });
    }
    next = { ...next, skillChanceBonusesByKey };
  }

  if (grants.abilities && grants.abilities.length > 0) {
    const abilities = [...next.abilities.abilities];
    for (const grant of grants.abilities) {
      const resolved = resolveAbilityGrant(grant);
      const existingIndex = abilities.findIndex(
        (entry) => entry.abilityId === resolved.abilityId,
      );
      if (existingIndex >= 0) {
        const existing = abilities[existingIndex];
        abilities[existingIndex] = {
          ...existing,
          grantedBySourceIds: withAddedGrantSource(
            existing.grantedBySourceIds,
            decisionId,
          ),
        };
      } else {
        abilities.push({
          abilityId: resolved.abilityId,
          bought: false,
          grantedBySourceIds: [decisionId],
        });
      }
      appliedEffects.grantedAbilities.push({
        abilityId: resolved.abilityId,
        name: resolved.name,
      });
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        abilities,
      },
    };
  }

  if (grants.abilitySchoolUnlocks && grants.abilitySchoolUnlocks.length > 0) {
    const schoolSet = new Set(next.abilities.unlockedClassAbilitySchools ?? []);
    for (const schoolId of grants.abilitySchoolUnlocks) {
      if (!isAbilitySchoolId(schoolId)) continue;
      if (schoolSet.has(schoolId)) continue;
      schoolSet.add(schoolId);
      appliedEffects.unlockedAbilitySchools.push(schoolId);
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        unlockedClassAbilitySchools: Array.from(schoolSet),
      },
    };
  }

  if (
    grants.abilitySchoolCircleUnlocks &&
    grants.abilitySchoolCircleUnlocks.length > 0
  ) {
    const circles = { ...next.abilities.unlockedClassAbilityCircles };
    for (const entry of grants.abilitySchoolCircleUnlocks) {
      if (!isAbilitySchoolId(entry.schoolId)) continue;
      const circle = Math.max(0, Math.floor(entry.circle));
      if (circle <= 0) continue;
      const previousCircle = circles[entry.schoolId] ?? 0;
      if (circle <= previousCircle) continue;
      circles[entry.schoolId] = circle;
      appliedEffects.unlockedAbilitySchoolCircles.push({
        schoolId: entry.schoolId,
        circle,
        previousCircle,
      });
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        unlockedClassAbilityCircles: circles,
      },
    };
  }

  if (grants.pointsBonuses) {
    const points = grants.pointsBonuses;
    const talentPointBonuses = { ...next.talentPointBonuses };
    const resources = { ...next.resources };

    if (points.triumfBaseline) {
      talentPointBonuses.triumfBaseline += points.triumfBaseline;
      appliedEffects.pointsBonuses.triumfBaseline =
        (appliedEffects.pointsBonuses.triumfBaseline ?? 0) +
        points.triumfBaseline;
    }
    if (points.freeBasicPu) {
      talentPointBonuses.freeBasicPu += points.freeBasicPu;
      appliedEffects.pointsBonuses.freeBasicPu =
        (appliedEffects.pointsBonuses.freeBasicPu ?? 0) + points.freeBasicPu;
    }
    if (points.preparationPoints) {
      resources.preparationPoints = Math.max(
        0,
        resources.preparationPoints + points.preparationPoints,
      );
      appliedEffects.pointsBonuses.preparationPoints =
        (appliedEffects.pointsBonuses.preparationPoints ?? 0) +
        points.preparationPoints;
    }

    next = { ...next, talentPointBonuses, resources };
  }

  return { character: next, appliedEffects };
};

const toUnifiedEffects = (
  appliedEffects: TalentDecisionRecord["appliedEffects"],
): UnifiedGrantEffects => ({
  // Why: keep ledger and legacy state mutations aligned during transition,
  // so we can later switch rollback/apply to ledger-only without regressions.
  statBonuses: appliedEffects.statBonuses,
  skillRanks: appliedEffects.skillChanges.map((entry) => ({
    skillKey: entry.skillKey,
    rank: entry.nextRank,
  })),
  skillChanceBonuses: appliedEffects.skillChanceBonuses,
  abilities: appliedEffects.grantedAbilities
    .map((entry) => entry.abilityId)
    .filter((abilityId): abilityId is string => Boolean(abilityId))
    .map((abilityId) => ({ abilityId })),
  abilitySchoolUnlocks: appliedEffects.unlockedAbilitySchools,
  abilitySchoolCircleUnlocks: appliedEffects.unlockedAbilitySchoolCircles.map(
    (entry) => ({
      schoolId: entry.schoolId,
      circle: entry.circle,
    }),
  ),
  resourceMaxBonuses: appliedEffects.resourceMaxBonuses,
  armorBonus: appliedEffects.armorBonus,
  pointsBonuses: appliedEffects.pointsBonuses,
});

export const getTalentDecisionForTier = (classId: string, tier: TalentTier) =>
  getClassTalentDecisionForTier(classId, tier);

export const buildPendingTalentDecisions = (
  character: Character,
  fromLevelExclusive: number,
  toLevelInclusive: number,
): PendingTalentDecision[] => {
  if (fromLevelExclusive >= toLevelInclusive) return [];
  const definitions = getClassTalentDefinitions(character.classId);
  if (definitions.length === 0) return [];

  const pending: PendingTalentDecision[] = [];
  for (const tier of TALENT_TIERS) {
    if (tier <= fromLevelExclusive || tier > toLevelInclusive) continue;
    const decisionDef = getTalentDecisionForTier(character.classId, tier);
    if (!decisionDef) continue;
    const decisionId = buildDecisionId(character.classId, tier);
    if (hasDecisionInHistory(character.talentDecisionHistory, decisionId))
      continue;
    if (hasPendingDecision(character.pendingTalentDecisions, decisionId))
      continue;
    pending.push({
      decisionId,
      classId: character.classId,
      tier,
      chooseCount: 1,
      options: decisionDef.options,
    });
  }

  return pending;
};

export const getMissingTalentDecisionsUpToLevel = (
  character: Character,
): PendingTalentDecision[] =>
  buildPendingTalentDecisions(
    { ...character, pendingTalentDecisions: [] },
    0,
    character.experience.level,
  );

export const applyTalentDecisionSelection = (
  character: Character,
  decision: PendingTalentDecision,
  selectedOptionId: string,
): Character => {
  const selectedOption = decision.options.find(
    (option) => option.optionId === selectedOptionId,
  );
  if (!selectedOption) return character;

  const { character: after, appliedEffects } = applyResolvedGrants(
    character,
    decision.decisionId,
    selectedOption,
  );

  const record: TalentDecisionRecord = {
    decisionId: decision.decisionId,
    classId: decision.classId,
    tier: decision.tier,
    selectedOption: {
      optionId: selectedOption.optionId,
    },
    appliedEffects,
    notes: selectedOption.manualOnly ? [selectedOption.title] : [],
  };
  const grantLedger = applyGrantBundle(after.grantLedger, {
    sourceId: decision.decisionId,
    effects: toUnifiedEffects(appliedEffects),
  });

  return {
    ...after,
    grantLedger,
    talentDecisionHistory: [...after.talentDecisionHistory, record],
    pendingTalentDecisions: after.pendingTalentDecisions.filter(
      (entry) => entry.decisionId !== decision.decisionId,
    ),
  };
};

export const rollbackTalentDecisionRecord = (
  character: Character,
  record: TalentDecisionRecord,
): Character => {
  let next = { ...character };
  const characteristics = { ...next.characteristics };
  const resources = { ...next.resources };
  const skills = { ...next.skills };
  const skillChanceBonusesByKey = { ...next.skillChanceBonusesByKey };
  const talentPointBonuses = { ...next.talentPointBonuses };

  for (const [key, value] of Object.entries(
    record.appliedEffects.statBonuses,
  )) {
    const characteristic = key as Characteristic;
    if (!isCharacteristic(characteristic)) continue;
    characteristics[characteristic] = {
      ...characteristics[characteristic],
      bonus: characteristics[characteristic].bonus - (value ?? 0),
    };
  }

  const resourceBonuses = record.appliedEffects.resourceMaxBonuses;
  if (resourceBonuses.health)
    resources.maxHealthBonus -= resourceBonuses.health;
  if (resourceBonuses.energy)
    resources.maxEnergyBonus -= resourceBonuses.energy;
  if (resourceBonuses.stamina)
    resources.maxStaminaBonus -= resourceBonuses.stamina;

  const pointsBonuses = record.appliedEffects.pointsBonuses ?? {};
  if (pointsBonuses.preparationPoints) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - pointsBonuses.preparationPoints,
    );
  }
  if (pointsBonuses.freeBasicPu) {
    talentPointBonuses.freeBasicPu -= pointsBonuses.freeBasicPu;
  }
  if (pointsBonuses.triumfBaseline) {
    talentPointBonuses.triumfBaseline -= pointsBonuses.triumfBaseline;
  }

  for (const change of record.appliedEffects.skillChanges) {
    if (change.previousRank <= 0) {
      delete skills[change.skillKey];
    } else {
      skills[change.skillKey] = { rank: change.previousRank };
    }
  }

  for (const entry of record.appliedEffects.skillChanceBonuses) {
    const current = skillChanceBonusesByKey[entry.skillKey] ?? 0;
    const nextValue = current - entry.amount;
    if (nextValue === 0) delete skillChanceBonusesByKey[entry.skillKey];
    else skillChanceBonusesByKey[entry.skillKey] = nextValue;
  }

  const grantedAbilityIdSet = new Set(
    (record.appliedEffects.grantedAbilities ?? [])
      .map((entry) => entry.abilityId)
      .filter((id): id is string => Boolean(id)),
  );
  const abilities = {
    ...next.abilities,
    abilities: next.abilities.abilities.flatMap((ability) => {
      if (!ability.abilityId) return [ability];
      if (!grantedAbilityIdSet.has(ability.abilityId)) return [ability];

      const nextSources = (ability.grantedBySourceIds ?? []).filter(
        (sourceId) => sourceId !== record.decisionId,
      );

      if (nextSources.length === 0 && !ability.bought) {
        return [];
      }

      return [{ ...ability, grantedBySourceIds: nextSources }];
    }),
    unlockedClassAbilitySchools: (
      next.abilities.unlockedClassAbilitySchools ?? []
    ).filter((schoolId) => {
      if (
        !(record.appliedEffects.unlockedAbilitySchools ?? []).includes(schoolId)
      )
        return true;
      return next.talentDecisionHistory.some(
        (entry) =>
          entry.decisionId !== record.decisionId &&
          (entry.appliedEffects.unlockedAbilitySchools ?? []).includes(
            schoolId,
          ),
      );
    }),
    unlockedClassAbilityCircles: {
      ...next.abilities.unlockedClassAbilityCircles,
    },
  };

  for (const entry of record.appliedEffects.unlockedAbilitySchoolCircles ??
    []) {
    const remainingMax = next.talentDecisionHistory
      .filter((decision) => decision.decisionId !== record.decisionId)
      .flatMap(
        (decision) => decision.appliedEffects.unlockedAbilitySchoolCircles,
      )
      .filter((circleEntry) => circleEntry.schoolId === entry.schoolId)
      .reduce((max, circleEntry) => Math.max(max, circleEntry.circle), 0);

    const target = Math.max(entry.previousCircle ?? 0, remainingMax);
    if (target <= 0) {
      delete abilities.unlockedClassAbilityCircles[entry.schoolId];
    } else {
      abilities.unlockedClassAbilityCircles[entry.schoolId] = target;
    }
  }

  next = {
    ...next,
    characteristics,
    resources,
    skills,
    skillChanceBonusesByKey,
    talentPointBonuses,
    combatStats: {
      ...next.combatStats,
      armorBonusFromTalents:
        next.combatStats.armorBonusFromTalents -
        (record.appliedEffects.armorBonus ?? 0),
    },
    abilities,
    grantLedger: rollbackSource(next.grantLedger, record.decisionId),
    talentDecisionHistory: next.talentDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };

  return next;
};

export const replaceTalentDecisionRecord = (
  character: Character,
  decision: PendingTalentDecision,
  existingRecord: TalentDecisionRecord,
  selectedOptionId: string,
): Character => {
  const rolledBack = rollbackTalentDecisionRecord(character, existingRecord);
  return applyTalentDecisionSelection(rolledBack, decision, selectedOptionId);
};

export const pruneTalentDecisionsAboveLevel = (
  character: Character,
  maxLevel: number,
): Character => {
  const toRollback = character.talentDecisionHistory
    .filter((entry) => entry.tier > maxLevel)
    .sort((a, b) => b.tier - a.tier);

  let next = { ...character };
  for (const record of toRollback) {
    next = rollbackTalentDecisionRecord(next, record);
  }

  return {
    ...next,
    pendingTalentDecisions: next.pendingTalentDecisions.filter(
      (entry) => entry.tier <= maxLevel,
    ),
  };
};
