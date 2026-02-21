import {
  getClassTalentDecisionForTier,
  getClassTalentDefinitions,
} from "@/data/talents";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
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

const hasDecisionInHistory = (
  history: TalentDecisionRecord[],
  decisionId: string,
): boolean => history.some((entry) => entry.decisionId === decisionId);

const hasPendingDecision = (
  pending: PendingTalentDecision[],
  decisionId: string,
): boolean => pending.some((entry) => entry.decisionId === decisionId);

const createEmptyUnifiedEffects = (): UnifiedGrantEffects => ({
  statBonuses: {},
  skillRanks: [],
  skillChanceBonuses: [],
  abilities: [],
  abilitySchoolUnlocks: [],
  abilitySchoolCircleUnlocks: [],
  resourceMaxBonuses: {},
  armorBonus: 0,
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
  target: UnifiedGrantEffects["resourceMaxBonuses"],
  key: "health" | "energy" | "stamina",
  amount: number,
) => {
  if (!target) return;
  target[key] = (target[key] ?? 0) + amount;
};

const applyResolvedGrants = (
  character: Character,
  decisionId: string,
  option: TalentDecisionOption,
): {
  character: Character;
  effects: UnifiedGrantEffects;
} => {
  const grants = option.grants;
  if (!grants) {
    return { character, effects: createEmptyUnifiedEffects() };
  }

  const effects = createEmptyUnifiedEffects();

  if (grants.statBonuses && Object.keys(grants.statBonuses).length > 0) {
    const statBonuses: Partial<Record<Characteristic, number>> = {};
    for (const [key, value] of Object.entries(grants.statBonuses)) {
      const characteristic = key as Characteristic;
      if (!isCharacteristic(characteristic)) continue;
      addStatBonus(statBonuses, characteristic, value ?? 0);
    }
    effects.statBonuses = statBonuses;
  }

  if (grants.resourceMaxBonuses) {
    const bonuses = grants.resourceMaxBonuses;
    if (bonuses.health) {
      addResourceBonus(effects.resourceMaxBonuses, "health", bonuses.health);
    }
    if (bonuses.energy) {
      addResourceBonus(effects.resourceMaxBonuses, "energy", bonuses.energy);
    }
    if (bonuses.stamina) {
      addResourceBonus(effects.resourceMaxBonuses, "stamina", bonuses.stamina);
    }
  }

  if (grants.armorBonus) {
    effects.armorBonus = (effects.armorBonus ?? 0) + grants.armorBonus;
  }

  if (grants.skillRanks && grants.skillRanks.length > 0) {
    for (const grant of grants.skillRanks) {
      const ref = getSkillReferenceByName(grant.name);
      if (!ref) continue;
      const normalizedRank = clampSkillRank(ref, grant.rank);
      const previousRank = character.skills[ref.key]?.rank ?? 0;
      if (normalizedRank > previousRank) {
        effects.skillRanks?.push({
          skillKey: ref.key,
          previousRank,
          rank: normalizedRank,
        });
      }
    }
  }

  if (grants.skillChanceBonuses && grants.skillChanceBonuses.length > 0) {
    for (const entry of grants.skillChanceBonuses) {
      if (!entry.skillKey.trim()) continue;
      if (!entry.amount) continue;
      effects.skillChanceBonuses?.push({
        skillKey: entry.skillKey,
        amount: entry.amount,
      });
    }
  }

  if (grants.abilities && grants.abilities.length > 0) {
    for (const grant of grants.abilities) {
      const resolved = resolveAbilityGrant(grant);
      effects.abilities?.push({ abilityId: resolved.abilityId });
    }
  }

  if (grants.abilitySchoolUnlocks && grants.abilitySchoolUnlocks.length > 0) {
    for (const schoolId of grants.abilitySchoolUnlocks) {
      if (!isAbilitySchoolId(schoolId)) continue;
      effects.abilitySchoolUnlocks?.push(schoolId);
    }
  }

  if (
    grants.abilitySchoolCircleUnlocks &&
    grants.abilitySchoolCircleUnlocks.length > 0
  ) {
    for (const entry of grants.abilitySchoolCircleUnlocks) {
      if (!isAbilitySchoolId(entry.schoolId)) continue;
      const circle = Math.max(0, Math.floor(entry.circle));
      if (circle <= 0) continue;
      effects.abilitySchoolCircleUnlocks?.push({
        schoolId: entry.schoolId,
        circle,
      });
    }
  }

  if (grants.pointsBonuses) {
    const points = grants.pointsBonuses;

    if (points.triumfBaseline) {
      effects.pointsBonuses = {
        ...(effects.pointsBonuses ?? {}),
        triumfBaseline:
          (effects.pointsBonuses?.triumfBaseline ?? 0) + points.triumfBaseline,
      };
    }
    if (points.freeBasicPu) {
      effects.pointsBonuses = {
        ...(effects.pointsBonuses ?? {}),
        freeBasicPu:
          (effects.pointsBonuses?.freeBasicPu ?? 0) + points.freeBasicPu,
      };
    }
    if (points.preparationPoints) {
      effects.pointsBonuses = {
        ...(effects.pointsBonuses ?? {}),
        preparationPoints:
          (effects.pointsBonuses?.preparationPoints ?? 0) +
          points.preparationPoints,
      };
    }
  }

  return {
    character: applyUnifiedGrantEffectsToCharacter(
      character,
      effects,
      decisionId,
    ),
    effects,
  };
};

const maxSourceValue = (
  sourceMap: Record<string, number> | undefined,
): number =>
  Object.values(sourceMap ?? {}).reduce(
    (max, value) => (value > max ? value : max),
    0,
  );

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

  const { character: after, effects } = applyResolvedGrants(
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
    notes: selectedOption.manualOnly ? [selectedOption.title] : [],
  };
  const grantLedger = applyGrantBundle(after.grantLedger, {
    sourceId: decision.decisionId,
    effects,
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
  const previousLedger = next.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, record.decisionId);
  const characteristics = { ...next.characteristics };
  const resources = { ...next.resources };
  const skills = { ...next.skills };
  const skillChanceBonusesByKey = { ...next.skillChanceBonusesByKey };
  const talentPointBonuses = { ...next.talentPointBonuses };

  for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
    const characteristic = key as Characteristic;
    if (!isCharacteristic(characteristic)) continue;
    const sourceAmount = sourceMap?.[record.decisionId] ?? 0;
    if (!sourceAmount) continue;
    characteristics[characteristic] = {
      ...characteristics[characteristic],
      bonus: characteristics[characteristic].bonus - sourceAmount,
    };
  }

  const healthSourceBonus =
    previousLedger.resourceMaxBonuses.health?.[record.decisionId] ?? 0;
  const energySourceBonus =
    previousLedger.resourceMaxBonuses.energy?.[record.decisionId] ?? 0;
  const staminaSourceBonus =
    previousLedger.resourceMaxBonuses.stamina?.[record.decisionId] ?? 0;
  const prepResourceSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[record.decisionId] ??
    0;

  if (healthSourceBonus) resources.maxHealthBonus -= healthSourceBonus;
  if (energySourceBonus) resources.maxEnergyBonus -= energySourceBonus;
  if (staminaSourceBonus) resources.maxStaminaBonus -= staminaSourceBonus;

  const freeBasicPuSourceBonus =
    previousLedger.pointsBonuses.freeBasicPu?.[record.decisionId] ?? 0;
  const triumfSourceBonus =
    previousLedger.pointsBonuses.triumfBaseline?.[record.decisionId] ?? 0;
  const prepPointsSourceBonus =
    previousLedger.pointsBonuses.preparationPoints?.[record.decisionId] ?? 0;

  if (prepPointsSourceBonus || prepResourceSourceBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints -
        prepPointsSourceBonus -
        prepResourceSourceBonus,
    );
  }
  if (freeBasicPuSourceBonus) {
    talentPointBonuses.freeBasicPu -= freeBasicPuSourceBonus;
  }
  if (triumfSourceBonus) {
    talentPointBonuses.triumfBaseline -= triumfSourceBonus;
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillRankGrantsByKey,
  )) {
    if (!(record.decisionId in (sourceMap ?? {}))) continue;
    const oldMaxRank = maxSourceValue(sourceMap);
    const nextMaxRank = maxSourceValue(
      rolledBackLedger.skillRankGrantsByKey[skillKey],
    );
    const currentRank = skills[skillKey]?.rank ?? 0;
    if (currentRank !== oldMaxRank) continue;

    const previousRank =
      previousLedger.skillPreviousRanksBySource[record.decisionId]?.[skillKey];
    if (typeof previousRank === "number") {
      if (previousRank <= 0) {
        delete skills[skillKey];
        continue;
      }
      skills[skillKey] = { rank: previousRank };
      continue;
    }

    if (nextMaxRank <= 0) {
      delete skills[skillKey];
      continue;
    }
    skills[skillKey] = { rank: nextMaxRank };
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillChanceBonusesByKey,
  )) {
    const sourceAmount = sourceMap?.[record.decisionId] ?? 0;
    if (!sourceAmount) continue;
    const current = skillChanceBonusesByKey[skillKey] ?? 0;
    const nextValue = current - sourceAmount;
    if (nextValue === 0) delete skillChanceBonusesByKey[skillKey];
    else skillChanceBonusesByKey[skillKey] = nextValue;
  }

  const rolledBackAbilityOwnership = rolledBackLedger.abilityOwnershipById;
  const persistedAbilities = [...next.abilities.abilities];
  const keptAbilities = persistedAbilities.filter((ability) => {
    if (!ability.abilityId) return true;
    if (ability.bought) return true;
    return Boolean(rolledBackAbilityOwnership[ability.abilityId]);
  });
  for (const [abilityId, ownership] of Object.entries(
    rolledBackAbilityOwnership,
  )) {
    const existingIndex = keptAbilities.findIndex(
      (entry) => entry.abilityId === abilityId,
    );
    if (existingIndex >= 0) {
      keptAbilities[existingIndex] = {
        ...keptAbilities[existingIndex],
        bought: keptAbilities[existingIndex].bought ?? ownership.bought,
        grantedBySourceIds: ownership.grantedBySourceIds,
      };
      continue;
    }
    keptAbilities.push({
      abilityId,
      bought: ownership.bought,
      grantedBySourceIds: ownership.grantedBySourceIds,
    });
  }
  const abilities = {
    ...next.abilities,
    abilities: keptAbilities,
    unlockedClassAbilitySchools: Object.entries(
      rolledBackLedger.abilitySchoolUnlocksBySchool,
    )
      .filter(([, sourceIds]) => (sourceIds ?? []).length > 0)
      .map(([schoolId]) => schoolId)
      .filter(isAbilitySchoolId),
    unlockedClassAbilityCircles: Object.fromEntries(
      Object.entries(
        rolledBackLedger.abilitySchoolCircleUnlocksBySchool,
      ).flatMap(([schoolId, sourceMap]) => {
        const circle = Object.values(sourceMap ?? {}).reduce(
          (max, value) => Math.max(max, value),
          0,
        );
        return circle > 0 ? [[schoolId, circle]] : [];
      }),
    ),
  };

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
        (previousLedger.armorBonuses[record.decisionId] ?? 0),
    },
    abilities,
    grantLedger: rolledBackLedger,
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
