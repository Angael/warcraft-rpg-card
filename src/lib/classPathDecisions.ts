import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import {
  clampSkillRank,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type {
  PathDecisionOption,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import type { Characteristic } from "@/types/enums";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

export const getClassPathDefinition = (className: string, pathName: string) => {
  const classNeedle = normalize(className);
  const pathNeedle = normalize(pathName);
  return (
    CLASS_PATH_DEFINITIONS.find(
      (entry) =>
        normalize(entry.className) === classNeedle &&
        normalize(entry.pathName) === pathNeedle,
    ) ?? null
  );
};

export const getPathDecisionForLevel = (
  className: string,
  pathName: string,
  level: number,
) => {
  const path = getClassPathDefinition(className, pathName);
  if (!path) return null;
  return path.decisions.find((entry) => entry.level === level) ?? null;
};

const buildDecisionId = (className: string, pathName: string, level: number) =>
  `${normalize(className)}::${normalize(pathName)}::${level}`;

const hasDecisionInHistory = (
  history: PathDecisionRecord[],
  decisionId: string,
): boolean => history.some((entry) => entry.decisionId === decisionId);

const hasPendingDecision = (
  pending: PendingPathDecision[],
  decisionId: string,
) => pending.some((entry) => entry.decisionId === decisionId);

export const buildPendingPathDecisions = (
  character: Character,
  fromLevelExclusive: number,
  toLevelInclusive: number,
): PendingPathDecision[] => {
  if (fromLevelExclusive >= toLevelInclusive) return [];
  if (!character.path.trim()) return [];

  const pending: PendingPathDecision[] = [];
  for (
    let level = fromLevelExclusive + 1;
    level <= toLevelInclusive;
    level += 1
  ) {
    const decisionDef = getPathDecisionForLevel(
      character.class,
      character.path,
      level,
    );
    if (!decisionDef) continue;
    const decisionId = buildDecisionId(character.class, character.path, level);
    if (hasDecisionInHistory(character.pathDecisionHistory, decisionId))
      continue;
    if (hasPendingDecision(character.pendingPathDecisions, decisionId))
      continue;

    pending.push({
      decisionId,
      className: character.class,
      pathName: character.path,
      level,
      prompt: decisionDef.prompt,
      chooseCount: decisionDef.chooseCount,
      options: decisionDef.options,
    });
  }

  return pending;
};

const applyOptionGrants = (
  character: Character,
  pathName: string,
  option: PathDecisionOption,
): Character => {
  const grants = option.grants;
  if (!grants) return character;
  let next = { ...character };

  if (grants.statBonuses && Object.keys(grants.statBonuses).length > 0) {
    const characteristics = { ...next.characteristics };
    for (const [key, value] of Object.entries(grants.statBonuses)) {
      const characteristic = key as Characteristic;
      if (!characteristics[characteristic]) continue;
      characteristics[characteristic] = {
        ...characteristics[characteristic],
        bonus: characteristics[characteristic].bonus + (value ?? 0),
      };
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
      }
    }
    next = { ...next, skills };
  }

  if (grants.abilities && grants.abilities.length > 0) {
    const abilities = [...next.abilities.abilities];
    for (const grant of grants.abilities) {
      const needle = normalize(grant.name);
      const existingIndex = abilities.findIndex(
        (entry) => normalize(entry.name) === needle,
      );
      if (existingIndex >= 0) {
        const existing = abilities[existingIndex];
        abilities[existingIndex] = {
          ...existing,
          pathBadge: existing.pathBadge || pathName,
        };
      } else {
        abilities.push({
          name: grant.name,
          description: grant.description,
          isPassive: grant.isPassive,
          puCost: 0,
          hasHelperNote: false,
          helperNote: "",
          pathBadge: pathName,
        });
      }
    }
    next = {
      ...next,
      abilities: {
        ...next.abilities,
        abilities,
      },
    };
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
    }
    if (bonuses.energy) {
      resources.maxEnergyBonus += bonuses.energy;
      resources.energy = {
        ...resources.energy,
        current: Math.max(0, resources.energy.current + bonuses.energy),
      };
    }
    if (bonuses.stamina) {
      resources.maxStaminaBonus += bonuses.stamina;
      resources.stamina = {
        ...resources.stamina,
        current: Math.max(0, resources.stamina.current + bonuses.stamina),
      };
    }
    if (bonuses.preparationPoints) {
      resources.preparationPoints = Math.max(
        0,
        resources.preparationPoints + bonuses.preparationPoints,
      );
    }
    if (bonuses.destinyPoints) {
      resources.destinyPoints = Math.max(
        0,
        resources.destinyPoints + bonuses.destinyPoints,
      );
    }
    next = { ...next, resources };
  }

  return next;
};

export const applyPathDecisionSelection = (
  character: Character,
  decision: PendingPathDecision,
  selectedOptionIds: string[],
): Character => {
  const selected = decision.options.filter((option) =>
    selectedOptionIds.includes(option.optionId),
  );
  let next = { ...character };
  for (const option of selected) {
    next = applyOptionGrants(next, decision.pathName, option);
  }

  const notes = selected
    .filter((option) => option.manualOnly)
    .map((option) => `${option.title}: ${option.description}`);

  const record: PathDecisionRecord = {
    decisionId: decision.decisionId,
    className: decision.className,
    pathName: decision.pathName,
    level: decision.level,
    prompt: decision.prompt,
    selectedOptions: selected.map((option) => ({
      optionId: option.optionId,
      title: option.title,
      description: option.description,
      manualOnly: Boolean(option.manualOnly),
    })),
    selectedOptionIds: selected.map((option) => option.optionId),
    selectedOptionTitles: selected.map((option) => option.title),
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
