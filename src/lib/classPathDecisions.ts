import { getClassPathNameById } from "@/data/classPaths";
import { CLASS_NAME } from "@/data/classes";
import {
  CLASS_PATH_DEFINITIONS,
  type ClassPathDecisionDefinition,
  getClassPathDefinition as getClassPathDefinitionByIds,
} from "@/data/paths/classPathData";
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
  isClassId,
} from "@/types/enums";

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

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

const createEmptyAppliedEffects = (): PathDecisionRecord["appliedEffects"] => ({
  statBonuses: {},
  skillChanges: [],
  resourceMaxBonuses: {},
  grantedAbilities: [],
  unlockedAbilitySchools: [],
});

const addStatBonus = (
  target: Partial<Record<Characteristic, number>>,
  characteristic: Characteristic,
  amount: number,
) => {
  target[characteristic] = (target[characteristic] ?? 0) + amount;
};

const addResourceBonus = (
  target: PathDecisionRecord["appliedEffects"]["resourceMaxBonuses"],
  key: keyof PathDecisionRecord["appliedEffects"]["resourceMaxBonuses"],
  amount: number,
) => {
  target[key] = (target[key] ?? 0) + amount;
};

const resolveAbilityGrant = (
  grant: NonNullable<PathDecisionOptionGrant["abilities"]>[number],
): {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
} | null => {
  if (grant.ability) {
    return {
      abilityId: grant.ability.id,
      name: grant.ability.name,
      description: grant.ability.description,
      isPassive: grant.ability.isPassive,
    };
  }

  if (
    typeof grant.name === "string" &&
    typeof grant.description === "string" &&
    typeof grant.isPassive === "boolean"
  ) {
    return {
      abilityId: undefined,
      name: grant.name,
      description: grant.description,
      isPassive: grant.isPassive,
    };
  }

  return null;
};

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
  pathName: string,
  option: PathDecisionOption,
  selectedParameters: Record<string, string>,
): {
  character: Character;
  appliedEffects: PathDecisionRecord["appliedEffects"];
} => {
  const grants = option.grants;
  if (!grants) {
    return {
      character,
      appliedEffects: createEmptyAppliedEffects(),
    };
  }

  let next = { ...character };
  const appliedEffects = createEmptyAppliedEffects();

  const resolvedStatBonuses = resolveStatBonuses(grants, selectedParameters);
  if (Object.keys(resolvedStatBonuses).length > 0) {
    const characteristics = { ...next.characteristics };
    for (const [key, value] of Object.entries(resolvedStatBonuses)) {
      const characteristic = key as Characteristic;
      const bonus = value ?? 0;
      if (!characteristics[characteristic]) continue;
      characteristics[characteristic] = {
        ...characteristics[characteristic],
        bonus: characteristics[characteristic].bonus + bonus,
      };
      addStatBonus(appliedEffects.statBonuses, characteristic, bonus);
    }
    next = { ...next, characteristics };
  }

  if (grants.skills && grants.skills.length > 0) {
    const skills = { ...next.skills };
    for (const grant of grants.skills) {
      const ref = getSkillReferenceByName(grant.name);
      if (!ref) continue;
      const normalizedRank = clampSkillRank(ref, grant.rank);
      const existingRank = skills[ref.key]?.rank ?? 0;
      if (normalizedRank > existingRank) {
        skills[ref.key] = { rank: normalizedRank };
        appliedEffects.skillChanges.push({
          skillKey: ref.key,
          previousRank: existingRank,
          nextRank: normalizedRank,
        });
      }
    }
    next = { ...next, skills };
  }

  if (grants.abilities && grants.abilities.length > 0) {
    const abilities = [...next.abilities.abilities];
    for (const grant of grants.abilities) {
      const resolvedAbility = resolveAbilityGrant(grant);
      if (!resolvedAbility) continue;

      const existingIndexById =
        resolvedAbility.abilityId !== undefined
          ? abilities.findIndex(
              (entry) => entry.abilityId === resolvedAbility.abilityId,
            )
          : -1;
      const existingIndexByName = abilities.findIndex(
        (entry) =>
          normalize(entry.name ?? "") === normalize(resolvedAbility.name),
      );
      const existingIndex =
        existingIndexById >= 0 ? existingIndexById : existingIndexByName;
      if (existingIndex >= 0) {
        const existing = abilities[existingIndex];
        abilities[existingIndex] = {
          ...existing,
          pathBadge: existing.pathBadge || pathName,
        };
      } else {
        abilities.push({
          abilityId: resolvedAbility.abilityId,
          name: resolvedAbility.abilityId ? undefined : resolvedAbility.name,
          description: resolvedAbility.abilityId
            ? undefined
            : resolvedAbility.description,
          isPassive: resolvedAbility.abilityId
            ? undefined
            : resolvedAbility.isPassive,
          puCost: 0,
          hasHelperNote: undefined,
          helperNote: undefined,
          pathBadge: pathName,
        });
      }
      appliedEffects.grantedAbilities.push({
        abilityId: resolvedAbility.abilityId,
        name: resolvedAbility.name,
        pathBadge: pathName,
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
    const decisionSchoolIds = Array.from(
      new Set(grants.abilitySchoolUnlocks.filter(isAbilitySchoolId)),
    );
    appliedEffects.unlockedAbilitySchools.push(...decisionSchoolIds);

    const existing = new Set(next.abilities.unlockedClassAbilitySchools ?? []);
    let hasNewUnlock = false;
    for (const schoolId of decisionSchoolIds) {
      if (existing.has(schoolId)) continue;
      existing.add(schoolId);
      hasNewUnlock = true;
    }
    if (hasNewUnlock) {
      next = {
        ...next,
        abilities: {
          ...next.abilities,
          unlockedClassAbilitySchools: Array.from(existing),
        },
      };
    }
  }

  if (grants.resourceMaxBonuses) {
    const bonuses = grants.resourceMaxBonuses;
    const resources = { ...next.resources };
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
    if (bonuses.preparationPoints) {
      resources.preparationPoints = Math.max(
        0,
        resources.preparationPoints + bonuses.preparationPoints,
      );
      addResourceBonus(
        appliedEffects.resourceMaxBonuses,
        "preparationPoints",
        bonuses.preparationPoints,
      );
    }
    if (bonuses.destinyPoints) {
      resources.destinyPoints = Math.max(
        0,
        resources.destinyPoints + bonuses.destinyPoints,
      );
      addResourceBonus(
        appliedEffects.resourceMaxBonuses,
        "destinyPoints",
        bonuses.destinyPoints,
      );
    }
    next = { ...next, resources };
  }

  return { character: next, appliedEffects };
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
  const className = isClassId(character.classId)
    ? CLASS_NAME[character.classId]
    : character.classId;
  const pathName = getClassPathNameById(pathId) ?? pathId;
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
      className,
      pathName,
      level,
      prompt: decisionDef.prompt,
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
  const aggregateAppliedEffects = createEmptyAppliedEffects();

  for (const option of selected) {
    const selectedParameters =
      selectedParametersByOption[option.optionId] ?? {};
    const { character: after, appliedEffects } = applyResolvedGrants(
      next,
      decision.pathName,
      option,
      selectedParameters,
    );
    next = after;

    for (const [key, value] of Object.entries(appliedEffects.statBonuses)) {
      addStatBonus(
        aggregateAppliedEffects.statBonuses,
        key as Characteristic,
        value ?? 0,
      );
    }
    for (const [key, value] of Object.entries(
      appliedEffects.resourceMaxBonuses,
    )) {
      addResourceBonus(
        aggregateAppliedEffects.resourceMaxBonuses,
        key as keyof PathDecisionRecord["appliedEffects"]["resourceMaxBonuses"],
        value ?? 0,
      );
    }
    aggregateAppliedEffects.grantedAbilities.push(
      ...appliedEffects.grantedAbilities,
    );
    aggregateAppliedEffects.skillChanges.push(...appliedEffects.skillChanges);
    aggregateAppliedEffects.unlockedAbilitySchools.push(
      ...appliedEffects.unlockedAbilitySchools,
    );
  }

  const notes = selected
    .filter((option) => option.manualOnly)
    .map((option) => `${option.title}: ${option.description}`);

  const record: PathDecisionRecord = {
    decisionId: decision.decisionId,
    pathId: decision.pathId,
    classId: decision.classId,
    className: decision.className,
    pathName: decision.pathName,
    level: decision.level,
    prompt: decision.prompt,
    selectedOptions: selected.map((option) => ({
      optionId: option.optionId,
      title: option.title,
      description: option.description,
      manualOnly: Boolean(option.manualOnly),
      selectedParameters: selectedParametersByOption[option.optionId] ?? {},
    })),
    selectedOptionIds: selected.map((option) => option.optionId),
    selectedOptionTitles: selected.map((option) => option.title),
    appliedEffects: aggregateAppliedEffects,
    notes,
  };

  return {
    ...next,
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
  const characteristics = { ...next.characteristics };
  const skills = { ...next.skills };
  const resources = { ...next.resources };

  for (const [key, value] of Object.entries(
    record.appliedEffects.statBonuses ?? {},
  )) {
    const characteristic = key as Characteristic;
    const bonus = value ?? 0;
    if (!characteristics[characteristic]) continue;
    characteristics[characteristic] = {
      ...characteristics[characteristic],
      bonus: characteristics[characteristic].bonus - bonus,
    };
  }

  const resourceBonuses = record.appliedEffects.resourceMaxBonuses ?? {};
  if (resourceBonuses.health)
    resources.maxHealthBonus -= resourceBonuses.health;
  if (resourceBonuses.energy)
    resources.maxEnergyBonus -= resourceBonuses.energy;
  if (resourceBonuses.stamina)
    resources.maxStaminaBonus -= resourceBonuses.stamina;
  if (resourceBonuses.preparationPoints) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - resourceBonuses.preparationPoints,
    );
  }
  if (resourceBonuses.destinyPoints) {
    resources.destinyPoints = Math.max(
      0,
      resources.destinyPoints - resourceBonuses.destinyPoints,
    );
  }

  const grantedAbilitySet = new Set(
    (record.appliedEffects.grantedAbilities ?? []).map((entry) =>
      entry.abilityId
        ? `id:${entry.abilityId}::${normalize(entry.pathBadge)}`
        : `name:${normalize(entry.name)}::${normalize(entry.pathBadge)}`,
    ),
  );
  const abilities = {
    ...next.abilities,
    unlockedClassAbilitySchools: (
      next.abilities.unlockedClassAbilitySchools ?? []
    ).filter(
      (schoolId) =>
        !(record.appliedEffects.unlockedAbilitySchools ?? []).includes(
          schoolId,
        ) ||
        next.pathDecisionHistory.some(
          (entry) =>
            entry.decisionId !== record.decisionId &&
            (entry.appliedEffects.unlockedAbilitySchools ?? []).includes(
              schoolId,
            ),
        ),
    ),
    abilities: next.abilities.abilities.filter((ability) => {
      const key = ability.abilityId
        ? `id:${ability.abilityId}::${normalize(ability.pathBadge ?? "")}`
        : `name:${normalize(ability.name ?? "")}::${normalize(ability.pathBadge ?? "")}`;
      return !grantedAbilitySet.has(key);
    }),
  };

  for (const change of record.appliedEffects.skillChanges ?? []) {
    if (change.previousRank <= 0) {
      delete skills[change.skillKey];
      continue;
    }
    skills[change.skillKey] = { rank: change.previousRank };
  }

  next = {
    ...next,
    characteristics,
    skills,
    resources,
    abilities,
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
