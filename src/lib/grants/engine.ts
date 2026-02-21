import {
  type AbilitySchoolId,
  CHARACTERISTICS,
  type Characteristic,
} from "@/types/enums";
import type {
  GrantLedger,
  UnifiedGrantBundle,
  UnifiedGrantEffects,
} from "@/types/grants/unified";

const addSourceValue = (
  sourceMap: Record<string, number> | undefined,
  sourceId: string,
  amount: number,
): Record<string, number> => ({
  ...(sourceMap ?? {}),
  [sourceId]: (sourceMap?.[sourceId] ?? 0) + amount,
});

const removeSourceValue = (
  sourceMap: Record<string, number> | undefined,
  sourceId: string,
): Record<string, number> | undefined => {
  if (!sourceMap || !(sourceId in sourceMap)) return sourceMap;
  const { [sourceId]: _removed, ...rest } = sourceMap;
  return Object.keys(rest).length > 0 ? rest : undefined;
};

const dedupe = <T extends string>(values: T[]): T[] =>
  Array.from(new Set(values));

const RESOURCE_MAX_BONUS_KEYS = [
  "health",
  "energy",
  "stamina",
  "preparationPoints",
  "destinyPoints",
] as const;
const POINTS_BONUS_KEYS = [
  "triumfBaseline",
  "preparationPoints",
  "freeBasicPu",
] as const;

export const createEmptyGrantLedger = (): GrantLedger => ({
  statBonuses: {},
  skillChanceBonusesByKey: {},
  resourceMaxBonuses: {},
  armorBonuses: {},
  pointsBonuses: {},
  abilityOwnershipById: {},
  abilitySchoolUnlocksBySchool: {},
  abilitySchoolCircleUnlocksBySchool: {},
});

const applyEffects = (
  ledger: GrantLedger,
  sourceId: string,
  effects: UnifiedGrantEffects,
): GrantLedger => {
  let next = { ...ledger };

  for (const [stat, amount] of Object.entries(effects.statBonuses ?? {})) {
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount === 0)
      continue;
    if (!CHARACTERISTICS.includes(stat as Characteristic)) continue;
    const statKey = stat as Characteristic;
    next = {
      ...next,
      statBonuses: {
        ...next.statBonuses,
        [statKey]: addSourceValue(next.statBonuses[statKey], sourceId, amount),
      },
    };
  }

  for (const entry of effects.skillChanceBonuses ?? []) {
    if (
      !entry.skillKey ||
      !Number.isFinite(entry.amount) ||
      entry.amount === 0
    ) {
      continue;
    }
    next = {
      ...next,
      skillChanceBonusesByKey: {
        ...next.skillChanceBonusesByKey,
        [entry.skillKey]: addSourceValue(
          next.skillChanceBonusesByKey[entry.skillKey],
          sourceId,
          entry.amount,
        ),
      },
    };
  }

  for (const key of RESOURCE_MAX_BONUS_KEYS) {
    const amount = effects.resourceMaxBonuses?.[key];
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount === 0)
      continue;
    next = {
      ...next,
      resourceMaxBonuses: {
        ...next.resourceMaxBonuses,
        [key]: addSourceValue(next.resourceMaxBonuses[key], sourceId, amount),
      },
    };
  }

  if (
    typeof effects.armorBonus === "number" &&
    Number.isFinite(effects.armorBonus) &&
    effects.armorBonus !== 0
  ) {
    next = {
      ...next,
      armorBonuses: addSourceValue(
        next.armorBonuses,
        sourceId,
        effects.armorBonus,
      ),
    };
  }

  for (const key of POINTS_BONUS_KEYS) {
    const amount = effects.pointsBonuses?.[key];
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount === 0)
      continue;
    next = {
      ...next,
      pointsBonuses: {
        ...next.pointsBonuses,
        [key]: addSourceValue(next.pointsBonuses[key], sourceId, amount),
      },
    };
  }

  for (const ability of effects.abilities ?? []) {
    if (!ability.abilityId) continue;
    const existing = next.abilityOwnershipById[ability.abilityId];
    next = {
      ...next,
      abilityOwnershipById: {
        ...next.abilityOwnershipById,
        [ability.abilityId]: {
          bought: existing?.bought ?? false,
          grantedBySourceIds: dedupe([
            ...(existing?.grantedBySourceIds ?? []),
            sourceId,
          ]),
        },
      },
    };
  }

  for (const schoolId of effects.abilitySchoolUnlocks ?? []) {
    if (!schoolId) continue;
    next = {
      ...next,
      abilitySchoolUnlocksBySchool: {
        ...next.abilitySchoolUnlocksBySchool,
        [schoolId]: dedupe([
          ...(next.abilitySchoolUnlocksBySchool[schoolId] ?? []),
          sourceId,
        ]),
      },
    };
  }

  for (const unlock of effects.abilitySchoolCircleUnlocks ?? []) {
    if (!unlock.schoolId || !Number.isFinite(unlock.circle)) continue;
    next = {
      ...next,
      abilitySchoolCircleUnlocksBySchool: {
        ...next.abilitySchoolCircleUnlocksBySchool,
        [unlock.schoolId]: addSourceValue(
          next.abilitySchoolCircleUnlocksBySchool[unlock.schoolId],
          sourceId,
          unlock.circle,
        ),
      },
    };
  }

  return next;
};

export const applyGrantBundle = (
  ledger: GrantLedger,
  bundle: UnifiedGrantBundle,
): GrantLedger => {
  return applyEffects(ledger, bundle.sourceId, bundle.effects);
};

export const rollbackSource = (
  ledger: GrantLedger,
  sourceId: string,
): GrantLedger => {
  const next: GrantLedger = {
    ...ledger,
    statBonuses: {},
    skillChanceBonusesByKey: {},
    resourceMaxBonuses: {},
    pointsBonuses: {},
    abilityOwnershipById: {},
    abilitySchoolUnlocksBySchool: {},
    abilitySchoolCircleUnlocksBySchool: {},
    armorBonuses: removeSourceValue(ledger.armorBonuses, sourceId) ?? {},
  };

  for (const [stat, map] of Object.entries(ledger.statBonuses)) {
    const stripped = removeSourceValue(map, sourceId);
    if (stripped && CHARACTERISTICS.includes(stat as Characteristic)) {
      next.statBonuses[stat as Characteristic] = stripped;
    }
  }
  for (const [skillKey, map] of Object.entries(
    ledger.skillChanceBonusesByKey,
  )) {
    const stripped = removeSourceValue(map, sourceId);
    if (stripped) next.skillChanceBonusesByKey[skillKey] = stripped;
  }
  for (const [resourceKey, map] of Object.entries(ledger.resourceMaxBonuses)) {
    const stripped = removeSourceValue(map, sourceId);
    if (
      stripped &&
      RESOURCE_MAX_BONUS_KEYS.includes(
        resourceKey as (typeof RESOURCE_MAX_BONUS_KEYS)[number],
      )
    ) {
      next.resourceMaxBonuses[
        resourceKey as (typeof RESOURCE_MAX_BONUS_KEYS)[number]
      ] = stripped;
    }
  }
  for (const [pointsKey, map] of Object.entries(ledger.pointsBonuses)) {
    const stripped = removeSourceValue(map, sourceId);
    if (
      stripped &&
      POINTS_BONUS_KEYS.includes(
        pointsKey as (typeof POINTS_BONUS_KEYS)[number],
      )
    ) {
      next.pointsBonuses[pointsKey as (typeof POINTS_BONUS_KEYS)[number]] =
        stripped;
    }
  }
  for (const [abilityId, ownership] of Object.entries(
    ledger.abilityOwnershipById,
  )) {
    const grantedBySourceIds = ownership.grantedBySourceIds.filter(
      (entry) => entry !== sourceId,
    );
    if (grantedBySourceIds.length === 0 && !ownership.bought) continue;
    next.abilityOwnershipById[abilityId] = {
      ...ownership,
      grantedBySourceIds,
    };
  }
  for (const [schoolId, sources] of Object.entries(
    ledger.abilitySchoolUnlocksBySchool,
  )) {
    const remaining = sources.filter((entry) => entry !== sourceId);
    if (remaining.length > 0) {
      next.abilitySchoolUnlocksBySchool[schoolId as AbilitySchoolId] =
        remaining;
    }
  }
  for (const [schoolId, sourceMap] of Object.entries(
    ledger.abilitySchoolCircleUnlocksBySchool,
  )) {
    const stripped = removeSourceValue(sourceMap, sourceId);
    if (stripped) {
      next.abilitySchoolCircleUnlocksBySchool[schoolId as AbilitySchoolId] =
        stripped;
    }
  }

  return next;
};

const sumValues = (sourceMap: Record<string, number> | undefined): number =>
  Object.values(sourceMap ?? {}).reduce((total, amount) => total + amount, 0);

const maxValues = (sourceMap: Record<string, number> | undefined): number =>
  Object.values(sourceMap ?? {}).reduce(
    (max, amount) => (amount > max ? amount : max),
    0,
  );

export interface EffectiveGrantState {
  statBonuses: Record<string, number>;
  skillChanceBonusesByKey: Record<string, number>;
  resourceMaxBonuses: Record<string, number>;
  armorBonus: number;
  pointsBonuses: Record<string, number>;
  abilityOwnershipById: GrantLedger["abilityOwnershipById"];
  unlockedAbilitySchools: AbilitySchoolId[];
  unlockedAbilitySchoolCircles: Record<string, number>;
}

export const recomputeFromBaseAndLedger = (
  base: EffectiveGrantState,
  ledger: GrantLedger,
): EffectiveGrantState => {
  const statBonuses = { ...base.statBonuses };
  for (const stat of CHARACTERISTICS) {
    statBonuses[stat] =
      (base.statBonuses[stat] ?? 0) + sumValues(ledger.statBonuses[stat]);
  }

  const skillChanceBonusesByKey = { ...base.skillChanceBonusesByKey };
  for (const [skillKey, sourceMap] of Object.entries(
    ledger.skillChanceBonusesByKey,
  )) {
    skillChanceBonusesByKey[skillKey] =
      (base.skillChanceBonusesByKey[skillKey] ?? 0) + sumValues(sourceMap);
  }

  const resourceMaxBonuses = { ...base.resourceMaxBonuses };
  for (const [resourceKey, sourceMap] of Object.entries(
    ledger.resourceMaxBonuses,
  )) {
    resourceMaxBonuses[resourceKey] =
      (base.resourceMaxBonuses[resourceKey] ?? 0) + sumValues(sourceMap);
  }

  const pointsBonuses = { ...base.pointsBonuses };
  for (const [pointsKey, sourceMap] of Object.entries(ledger.pointsBonuses)) {
    pointsBonuses[pointsKey] =
      (base.pointsBonuses[pointsKey] ?? 0) + sumValues(sourceMap);
  }

  const unlockedAbilitySchools = dedupe([
    ...base.unlockedAbilitySchools,
    ...Object.entries(ledger.abilitySchoolUnlocksBySchool)
      .filter(([, sourceIds]) => (sourceIds ?? []).length > 0)
      .map(([schoolId]) => schoolId as AbilitySchoolId),
  ]);

  const unlockedAbilitySchoolCircles = { ...base.unlockedAbilitySchoolCircles };
  for (const [schoolId, sourceMap] of Object.entries(
    ledger.abilitySchoolCircleUnlocksBySchool,
  )) {
    unlockedAbilitySchoolCircles[schoolId] = Math.max(
      base.unlockedAbilitySchoolCircles[schoolId] ?? 0,
      maxValues(sourceMap),
    );
  }

  return {
    statBonuses,
    skillChanceBonusesByKey,
    resourceMaxBonuses,
    armorBonus: (base.armorBonus ?? 0) + sumValues(ledger.armorBonuses),
    pointsBonuses,
    abilityOwnershipById: {
      ...base.abilityOwnershipById,
      ...ledger.abilityOwnershipById,
    },
    unlockedAbilitySchools,
    unlockedAbilitySchoolCircles,
  };
};
