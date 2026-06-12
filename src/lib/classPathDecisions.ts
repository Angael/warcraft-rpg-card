/**
 * Why: own class path decision lookup, application, and rollback rules.
 * Use in: class tab, creation flow, and path progression logic.
 * Keep out: raw path source data and component-local modal state.
 */
import {
  CLASS_PATH_DEFINITIONS,
  type ClassPathDecisionDefinition,
} from "@/data/paths/classPathData";
import { getClassPathDefinition as getClassPathDefinitionByIds } from "@/lib/classPathData";
import {
  applyUnifiedGrantBundleToCharacter,
  rollbackUnifiedGrantSourceFromCharacter,
} from "@/lib/grants/applyUnifiedEffects";
import { buildUnifiedEffectsFromOptionGrants } from "@/lib/grants/effectsBuilder";
import type { Character } from "@/types/character";
import type {
  PathDecisionOption,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";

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

const applyResolvedGrants = (
  character: Character,
  grantedById: string,
  option: PathDecisionOption,
  selectedParameters: Record<string, string>,
): {
  character: Character;
} => {
  const grants = option.grants;
  if (!grants) {
    return {
      character,
    };
  }

  const effects = buildUnifiedEffectsFromOptionGrants(
    character,
    grants,
    selectedParameters,
  );

  return {
    character: applyUnifiedGrantBundleToCharacter(character, {
      sourceId: grantedById,
      effects,
    }),
  };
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

  for (const option of selected) {
    const selectedParameters =
      selectedParametersByOption[option.optionId] ?? {};
    const grantedById = `${decision.classId}_${decision.pathId}_${decision.level}`;
    const { character: after } = applyResolvedGrants(
      next,
      grantedById,
      option,
      selectedParameters,
    );
    next = after;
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
  const sourceId = `${record.classId}_${record.pathId}_${record.level}`;
  const next = rollbackUnifiedGrantSourceFromCharacter(character, sourceId);

  return {
    ...next,
    pathDecisionHistory: next.pathDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };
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
