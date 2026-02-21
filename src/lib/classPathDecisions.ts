import {
  CLASS_PATH_DEFINITIONS,
  type ClassPathDecisionDefinition,
  getClassPathDefinition as getClassPathDefinitionByIds,
} from "@/data/paths/classPathData";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type {
  PathDecisionOption,
  PathDecisionOptionGrant,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import {
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type { UnifiedResourceMaxBonuses } from "@/types/grants/unified";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const PATH_DECISION_BY_PATH_AND_LEVEL = Object.values(
  CLASS_PATH_DEFINITIONS,
).reduce<Record<string, ClassPathDecisionDefinition>>((acc, definition) => {
  if (!definition) return acc;
  for (const decision of definition.decisions) {
    acc[`${definition.pathId}::${decision.level}`] = decision;
  }
  return acc;
}, {});

export const getClassPathDefinition = (classId: string, pathId: string) =>
  getClassPathDefinitionByIds(classId, pathId);

export const getPathDecisionForLevel = (
  classId: string,
  pathId: string,
  level: number,
) => {
  const pathDefinition = getClassPathDefinitionByIds(classId, pathId);
  if (!pathDefinition) return null;
  return (
    PATH_DECISION_BY_PATH_AND_LEVEL[`${pathDefinition.pathId}::${level}`] ??
    null
  );
};

const buildDecisionId = (pathId: string, level: number) =>
  `${pathId}::${level}`;
export const buildPathDecisionId = buildDecisionId;

const hasDecisionInHistory = (
  history: PathDecisionRecord[],
  decisionId: string,
): boolean => history.some((entry) => entry.decisionId === decisionId);

const hasPendingDecision = (
  pending: PendingPathDecision[],
  decisionId: string,
) => pending.some((entry) => entry.decisionId === decisionId);

const hasDecisionForLevel = (
  records: PathDecisionRecord[],
  pathId: string,
  level: number,
): boolean =>
  records.some((entry) => entry.pathId === pathId && entry.level === level);

const hasPendingDecisionForLevel = (
  pending: PendingPathDecision[],
  pathId: string,
  level: number,
): boolean =>
  pending.some((entry) => entry.pathId === pathId && entry.level === level);

const createEmptyUnifiedEffects = (): UnifiedGrantEffects => ({
  statBonuses: {},
  skillRanks: [],
  abilities: [],
  abilitySchoolUnlocks: [],
  resourceMaxBonuses: {},
});

const addStatBonus = (
  target: Partial<Record<Characteristic, number>>,
  characteristic: Characteristic,
  amount: number,
) => {
  target[characteristic] = (target[characteristic] ?? 0) + amount;
};

const addResourceBonus = (
  target: UnifiedResourceMaxBonuses,
  key: keyof UnifiedResourceMaxBonuses,
  amount: number,
) => {
  target[key] = (target[key] ?? 0) + amount;
};

const resolveAbilityGrant = (
  grant: NonNullable<PathDecisionOptionGrant["abilities"]>[number],
): {
  abilityId: string;
} => ({
  abilityId: grant.id,
});

const resolveStatBonuses = (
  grants: PathDecisionOptionGrant,
  selectedParameters: Record<string, string>,
): Partial<Record<Characteristic, number>> => {
  const result: Partial<Record<Characteristic, number>> = {
    ...(grants.statBonuses ?? {}),
  };
  for (const selectable of grants.selectedCharacteristicBonuses ?? []) {
    const chosen = selectedParameters[selectable.parameterId];
    if (!chosen || !isCharacteristic(chosen)) continue;
    addStatBonus(result, chosen, selectable.amount);
  }
  return result;
};

const applyResolvedGrants = (
  character: Character,
  grantedById: string,
  option: PathDecisionOption,
  selectedParameters: Record<string, string>,
): {
  character: Character;
  effects: UnifiedGrantEffects;
} => {
  const grants = option.grants;
  if (!grants) {
    return {
      character,
      effects: createEmptyUnifiedEffects(),
    };
  }

  const effects = createEmptyUnifiedEffects();

  const resolvedStatBonuses = resolveStatBonuses(grants, selectedParameters);
  if (Object.keys(resolvedStatBonuses).length > 0) {
    effects.statBonuses = resolvedStatBonuses;
  }

  if (grants.skills && grants.skills.length > 0) {
    for (const grant of grants.skills) {
      const ref = getSkillReferenceByName(grant.name);
      if (!ref) continue;
      const normalizedRank = clampSkillRank(ref, grant.rank);
      const existingRank = character.skills[ref.key]?.rank ?? 0;
      if (normalizedRank > existingRank) {
        effects.skillRanks?.push({
          skillKey: ref.key,
          previousRank: existingRank,
          rank: normalizedRank,
        });
      }
    }
  }

  if (grants.abilities && grants.abilities.length > 0) {
    for (const grant of grants.abilities) {
      const resolvedAbility = resolveAbilityGrant(grant);
      effects.abilities?.push({ abilityId: resolvedAbility.abilityId });
    }
  }

  if (grants.abilitySchoolUnlocks && grants.abilitySchoolUnlocks.length > 0) {
    effects.abilitySchoolUnlocks?.push(
      ...grants.abilitySchoolUnlocks.filter(isAbilitySchoolId),
    );
  }

  if (grants.resourceMaxBonuses) {
    const bonuses = grants.resourceMaxBonuses;
    if (bonuses.health) {
      addResourceBonus(
        effects.resourceMaxBonuses ?? {},
        "health",
        bonuses.health,
      );
    }
    if (bonuses.energy) {
      addResourceBonus(
        effects.resourceMaxBonuses ?? {},
        "energy",
        bonuses.energy,
      );
    }
    if (bonuses.stamina) {
      addResourceBonus(
        effects.resourceMaxBonuses ?? {},
        "stamina",
        bonuses.stamina,
      );
    }
    if (bonuses.preparationPoints) {
      addResourceBonus(
        effects.resourceMaxBonuses ?? {},
        "preparationPoints",
        bonuses.preparationPoints,
      );
    }
    if (bonuses.destinyPoints) {
      addResourceBonus(
        effects.resourceMaxBonuses ?? {},
        "destinyPoints",
        bonuses.destinyPoints,
      );
    }
  }

  return {
    character: applyUnifiedGrantEffectsToCharacter(
      character,
      effects,
      grantedById,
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

const mergeUnifiedEffects = (
  target: UnifiedGrantEffects,
  source: UnifiedGrantEffects,
): UnifiedGrantEffects => {
  for (const [key, value] of Object.entries(source.statBonuses ?? {})) {
    addStatBonus(target.statBonuses ?? {}, key as Characteristic, value ?? 0);
  }
  for (const [key, value] of Object.entries(source.resourceMaxBonuses ?? {})) {
    addResourceBonus(
      target.resourceMaxBonuses ?? {},
      key as keyof UnifiedResourceMaxBonuses,
      value ?? 0,
    );
  }
  target.skillRanks?.push(...(source.skillRanks ?? []));
  target.abilities?.push(...(source.abilities ?? []));
  target.abilitySchoolUnlocks?.push(...(source.abilitySchoolUnlocks ?? []));
  return target;
};

export const buildPendingPathDecisions = (
  character: Character,
  fromLevelExclusive: number,
  toLevelInclusive: number,
): PendingPathDecision[] => {
  if (fromLevelExclusive >= toLevelInclusive) return [];
  if (!character.pathId.trim()) return [];

  const pending: PendingPathDecision[] = [];
  const pathDefinition = getClassPathDefinitionByIds(
    character.classId,
    character.pathId,
  );
  if (!pathDefinition) return [];
  const pathId = pathDefinition.pathId;
  for (
    let level = fromLevelExclusive + 1;
    level <= toLevelInclusive;
    level += 1
  ) {
    const decisionDef = getPathDecisionForLevel(
      character.classId,
      pathId,
      level,
    );
    if (!decisionDef) continue;
    const decisionId = buildDecisionId(pathId, level);
    if (
      hasDecisionInHistory(character.pathDecisionHistory, decisionId) ||
      hasDecisionForLevel(character.pathDecisionHistory, pathId, level)
    )
      continue;
    if (
      hasPendingDecision(character.pendingPathDecisions, decisionId) ||
      hasPendingDecisionForLevel(character.pendingPathDecisions, pathId, level)
    )
      continue;

    pending.push({
      decisionId,
      pathId,
      classId: character.classId,
      level,
      chooseCount: decisionDef.chooseCount,
      options: decisionDef.options,
    });
  }

  return pending;
};

export const getMissingPathDecisionsUpToLevel = (
  character: Character,
): PendingPathDecision[] => {
  if (!character.pathId.trim()) return [];
  return buildPendingPathDecisions(
    {
      ...character,
      pendingPathDecisions: [],
    },
    0,
    character.experience.level,
  );
};

export const applyPathDecisionSelection = (
  character: Character,
  decision: PendingPathDecision,
  selectedOptionIds: string[],
  selectedParametersByOption: Record<string, Record<string, string>> = {},
): Character => {
  const selected = decision.options.filter((option) =>
    selectedOptionIds.includes(option.optionId),
  );
  let next = { ...character };
  let aggregateEffects = createEmptyUnifiedEffects();

  for (const option of selected) {
    const selectedParameters =
      selectedParametersByOption[option.optionId] ?? {};
    const grantedById = `${decision.classId}_${decision.pathId}_${decision.level}`;
    const { character: after, effects } = applyResolvedGrants(
      next,
      grantedById,
      option,
      selectedParameters,
    );
    next = after;
    aggregateEffects = mergeUnifiedEffects(aggregateEffects, effects);
  }

  const notes = selected
    .filter((option) => option.manualOnly)
    .map((option) => option.title);

  const record: PathDecisionRecord = {
    decisionId: decision.decisionId,
    pathId: decision.pathId,
    classId: decision.classId,
    level: decision.level,
    selectedOptions: selected.map((option) => ({
      optionId: option.optionId,
      manualOnly: Boolean(option.manualOnly),
      selectedParameters: selectedParametersByOption[option.optionId] ?? {},
    })),
    notes,
  };
  const sourceId = `${decision.classId}_${decision.pathId}_${decision.level}`;
  const grantLedger = applyGrantBundle(next.grantLedger, {
    sourceId,
    effects: aggregateEffects,
  });

  return {
    ...next,
    grantLedger,
    pathDecisionHistory: [...next.pathDecisionHistory, record],
    pendingPathDecisions: next.pendingPathDecisions.filter(
      (entry) => entry.decisionId !== decision.decisionId,
    ),
  };
};

export const rollbackPathDecisionRecord = (
  character: Character,
  record: PathDecisionRecord,
): Character => {
  let next = { ...character };
  const sourceId = `${record.classId}_${record.pathId}_${record.level}`;
  const previousLedger = next.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  const characteristics = { ...next.characteristics };
  const skills = { ...next.skills };
  const resources = { ...next.resources };

  for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
    const characteristic = key as Characteristic;
    if (!isCharacteristic(characteristic)) continue;
    const sourceAmount = sourceMap?.[sourceId] ?? 0;
    if (!sourceAmount) continue;
    characteristics[characteristic] = {
      ...characteristics[characteristic],
      bonus: characteristics[characteristic].bonus - sourceAmount,
    };
  }

  const healthSourceBonus =
    previousLedger.resourceMaxBonuses.health?.[sourceId] ?? 0;
  const energySourceBonus =
    previousLedger.resourceMaxBonuses.energy?.[sourceId] ?? 0;
  const staminaSourceBonus =
    previousLedger.resourceMaxBonuses.stamina?.[sourceId] ?? 0;
  const prepSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[sourceId] ?? 0;
  const destinySourceBonus =
    previousLedger.resourceMaxBonuses.destinyPoints?.[sourceId] ?? 0;

  if (healthSourceBonus) resources.maxHealthBonus -= healthSourceBonus;
  if (energySourceBonus) resources.maxEnergyBonus -= energySourceBonus;
  if (staminaSourceBonus) resources.maxStaminaBonus -= staminaSourceBonus;
  if (prepSourceBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - prepSourceBonus,
    );
  }
  if (destinySourceBonus) {
    resources.destinyPoints = Math.max(
      0,
      resources.destinyPoints - destinySourceBonus,
    );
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

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillRankGrantsByKey,
  )) {
    if (!(sourceId in (sourceMap ?? {}))) continue;
    const oldMaxRank = maxSourceValue(sourceMap);
    const nextMaxRank = maxSourceValue(
      rolledBackLedger.skillRankGrantsByKey[skillKey],
    );
    const currentRank = skills[skillKey]?.rank ?? 0;
    if (currentRank !== oldMaxRank) continue;

    const previousRank =
      previousLedger.skillPreviousRanksBySource[sourceId]?.[skillKey];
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

  next = {
    ...next,
    characteristics,
    skills,
    resources,
    abilities,
    grantLedger: rolledBackLedger,
    pathDecisionHistory: next.pathDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };

  return next;
};

export const prunePathDecisionsAboveLevel = (
  character: Character,
  maxLevel: number,
): Character => {
  const toRollback = character.pathDecisionHistory
    .filter((entry) => entry.level > maxLevel)
    .sort((a, b) => b.level - a.level);

  let next = { ...character };
  for (const record of toRollback) {
    next = rollbackPathDecisionRecord(next, record);
  }

  return {
    ...next,
    pendingPathDecisions: next.pendingPathDecisions.filter(
      (entry) => entry.level <= maxLevel,
    ),
  };
};

export const replacePathDecisionRecord = (
  character: Character,
  decision: PendingPathDecision,
  existingRecord: PathDecisionRecord,
  selectedOptionIds: string[],
  selectedParametersByOption: Record<string, Record<string, string>> = {},
): Character => {
  const rolledBack = rollbackPathDecisionRecord(character, existingRecord);
  return applyPathDecisionSelection(
    rolledBack,
    decision,
    selectedOptionIds,
    selectedParametersByOption,
  );
};
