/**
 * Why: own class path decision lookup, application, and rollback rules.
 * Use in: class tab, creation flow, and path progression logic.
 * Keep out: raw path source data and component-local modal state.
 */
import {
  CLASS_PATH_DEFINITIONS,
  type ClassPathDecisionDefinition,
} from "@/data/paths/classPathData";
import { refreshIfV2 } from "@/domain/save/saveV2";
import { getClassPathDefinition as getClassPathDefinitionByIds } from "@/lib/classPathData";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import {
  buildUnifiedEffectsFromOptionGrants,
  mergeUnifiedGrantEffects,
} from "@/lib/grants/effectsBuilder";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import type { Character } from "@/types/character";
import type {
  PathDecisionOption,
  PathDecisionOptionGrant,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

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

export const buildPathDecisionSourceId = (
  classId: string,
  pathId: string,
  level: number,
) => `${classId}_${pathId}_${level}`;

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

// Why: ownership is checked before this decision's own source is applied, so
// a talent picked earlier yields the fallback instead of a duplicate grant.
const resolveConditionalGrants = (
  character: Character,
  grants: PathDecisionOptionGrant | undefined,
): PathDecisionOptionGrant | undefined => {
  if (!grants?.abilityOrDuplicatePu) return grants;
  const { abilityOrDuplicatePu, ...rest } = grants;
  const owned = character.abilities.abilities.some(
    (entry) => entry.abilityId === abilityOrDuplicatePu.ability.id,
  );
  if (owned) {
    return {
      ...rest,
      pointsBonuses: {
        ...rest.pointsBonuses,
        generalPu:
          (rest.pointsBonuses?.generalPu ?? 0) + abilityOrDuplicatePu.generalPu,
      },
    };
  }
  return {
    ...rest,
    abilities: [...(rest.abilities ?? []), abilityOrDuplicatePu.ability],
  };
};

const applyResolvedGrants = (
  character: Character,
  grantedById: string,
  option: PathDecisionOption,
  selectedParameters: Record<string, string>,
  isStartingDecision: boolean,
): {
  character: Character;
  effects: UnifiedGrantEffects;
} => {
  const grants = resolveConditionalGrants(character, option.grants);
  if (!grants) {
    return {
      character,
      effects: {},
    };
  }

  const effects = buildUnifiedEffectsFromOptionGrants(
    character,
    grants,
    selectedParameters,
    isStartingDecision,
  );

  return {
    character: applyUnifiedGrantEffectsToCharacter(
      character,
      effects,
      grantedById,
    ),
    effects,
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

const applyPathDecisionSelectionRaw = (
  character: Character,
  decision: PendingPathDecision,
  selectedOptionIds: string[],
  selectedParametersByOption: Record<string, Record<string, string>> = {},
): Character => {
  const selected = decision.options.filter((option) =>
    selectedOptionIds.includes(option.optionId),
  );
  let next = { ...character };
  let aggregateEffects: UnifiedGrantEffects = {};

  for (const option of selected) {
    const selectedParameters =
      selectedParametersByOption[option.optionId] ?? {};
    const grantedById = buildPathDecisionSourceId(
      decision.classId,
      decision.pathId,
      decision.level,
    );
    const { character: after, effects } = applyResolvedGrants(
      next,
      grantedById,
      option,
      selectedParameters,
      decision.level === 1,
    );
    next = after;
    aggregateEffects = mergeUnifiedGrantEffects(aggregateEffects, effects);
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
  const sourceId = buildPathDecisionSourceId(
    decision.classId,
    decision.pathId,
    decision.level,
  );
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

const rollbackPathDecisionRecordRaw = (
  character: Character,
  record: PathDecisionRecord,
): Character => {
  let next = { ...character };
  const sourceId = buildPathDecisionSourceId(
    record.classId,
    record.pathId,
    record.level,
  );
  const previousLedger = next.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  // Derived values (bonuses, maxima, ranks, abilities, books) follow the
  // history from derive(); only the one-off current points are taken back.
  const resources = { ...next.resources };
  const prepSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[sourceId] ?? 0;
  const destinySourceBonus =
    previousLedger.resourceMaxBonuses.destinyPoints?.[sourceId] ?? 0;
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

  next = {
    ...next,
    resources,
    grantLedger: rolledBackLedger,
    pathDecisionHistory: next.pathDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };

  return next;
};

const prunePathDecisionsAboveLevelRaw = (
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

const replacePathDecisionRecordRaw = (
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

// #35: every decision change refreshes the derived caches of a v2 character
// (a v1 character on the v1 load path is left to the migrator).
export const applyPathDecisionSelection = (
  ...args: Parameters<typeof applyPathDecisionSelectionRaw>
): Character => refreshIfV2(applyPathDecisionSelectionRaw(...args));
export const rollbackPathDecisionRecord = (
  ...args: Parameters<typeof rollbackPathDecisionRecordRaw>
): Character => refreshIfV2(rollbackPathDecisionRecordRaw(...args));
export const prunePathDecisionsAboveLevel = (
  ...args: Parameters<typeof prunePathDecisionsAboveLevelRaw>
): Character => refreshIfV2(prunePathDecisionsAboveLevelRaw(...args));
export const replacePathDecisionRecord = (
  ...args: Parameters<typeof replacePathDecisionRecordRaw>
): Character => refreshIfV2(replacePathDecisionRecordRaw(...args));
