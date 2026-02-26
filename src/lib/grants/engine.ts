import {
  type AbilitySchoolId,
  CHARACTERISTICS,
  type Characteristic,
} from "@/types/enums";
import type {
  GrantLedger,
  UnifiedAlchemyRecipeCircle,
  UnifiedGrantBundle,
  UnifiedGrantEffects,
} from "@/types/grants/unified";

// Why this file exists:
// Grants come from many systems (race, origin, class, path, talents) and can
// overlap. A source-keyed ledger is the only way to guarantee correct rollback
// and deterministic recomputation without deleting unrelated overlapping grants.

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
const ALCHEMY_RECIPE_CIRCLES: UnifiedAlchemyRecipeCircle[] = [0, 1, 2, 3];

const applyEffects = (
  ledger: GrantLedger,
  sourceId: string,
  effects: UnifiedGrantEffects,
): GrantLedger => {
  // Why: this keeps per-source contribution slices, which is the only reliable
  // way to rollback one source without recomputing from historical snapshots.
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

  for (const entry of effects.skillRanks ?? []) {
    if (!entry.skillKey || !Number.isFinite(entry.rank) || entry.rank <= 0) {
      continue;
    }
    next = {
      ...next,
      skillRankGrantsByKey: {
        ...next.skillRankGrantsByKey,
        [entry.skillKey]: {
          ...(next.skillRankGrantsByKey[entry.skillKey] ?? {}),
          [sourceId]: Math.floor(entry.rank),
        },
      },
      skillPreviousRanksBySource:
        typeof entry.previousRank === "number" &&
        Number.isFinite(entry.previousRank)
          ? {
              ...next.skillPreviousRanksBySource,
              [sourceId]: {
                ...(next.skillPreviousRanksBySource[sourceId] ?? {}),
                [entry.skillKey]:
                  next.skillPreviousRanksBySource[sourceId]?.[entry.skillKey] ??
                  Math.floor(entry.previousRank),
              },
            }
          : next.skillPreviousRanksBySource,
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

  for (const slot of effects.alchemyFreeRecipeSlots ?? []) {
    const circle = Math.floor(slot.circle);
    const count = Math.floor(slot.count);
    if (
      !ALCHEMY_RECIPE_CIRCLES.includes(circle as UnifiedAlchemyRecipeCircle)
    ) {
      continue;
    }
    if (!Number.isFinite(count) || count <= 0) continue;
    next = {
      ...next,
      alchemyFreeRecipeSlotsByCircle: {
        ...next.alchemyFreeRecipeSlotsByCircle,
        [circle]: addSourceValue(
          next.alchemyFreeRecipeSlotsByCircle[
            circle as UnifiedAlchemyRecipeCircle
          ],
          sourceId,
          count,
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
  // Why: a single entrypoint keeps source application semantics identical
  // across creation, path decisions, talents, and future grant systems.
  return applyEffects(ledger, bundle.sourceId, bundle.effects);
};

export const rollbackSource = (
  ledger: GrantLedger,
  sourceId: string,
): GrantLedger => {
  // Why: rollback is source-centric, not feature-centric. This guarantees we
  // never delete effects that are still granted by different sources.
  const next: GrantLedger = {
    ...ledger,
    statBonuses: {},
    skillRankGrantsByKey: {},
    skillPreviousRanksBySource: {},
    skillChanceBonusesByKey: {},
    resourceMaxBonuses: {},
    pointsBonuses: {},
    abilityOwnershipById: {},
    abilitySchoolUnlocksBySchool: {},
    abilitySchoolCircleUnlocksBySchool: {},
    alchemyFreeRecipeSlotsByCircle: {},
    armorBonuses: removeSourceValue(ledger.armorBonuses, sourceId) ?? {},
  };

  for (const [stat, map] of Object.entries(ledger.statBonuses)) {
    const stripped = removeSourceValue(map, sourceId);
    if (stripped && CHARACTERISTICS.includes(stat as Characteristic)) {
      next.statBonuses[stat as Characteristic] = stripped;
    }
  }
  for (const [skillKey, map] of Object.entries(ledger.skillRankGrantsByKey)) {
    const stripped = removeSourceValue(map, sourceId);
    if (stripped) next.skillRankGrantsByKey[skillKey] = stripped;
  }
  for (const [ownerSourceId, skillMap] of Object.entries(
    ledger.skillPreviousRanksBySource,
  )) {
    if (ownerSourceId === sourceId) continue;
    next.skillPreviousRanksBySource[ownerSourceId] = skillMap;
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
  for (const [circleKey, sourceMap] of Object.entries(
    ledger.alchemyFreeRecipeSlotsByCircle,
  )) {
    const circle = Number(circleKey);
    if (
      !ALCHEMY_RECIPE_CIRCLES.includes(circle as UnifiedAlchemyRecipeCircle)
    ) {
      continue;
    }
    const stripped = removeSourceValue(sourceMap, sourceId);
    if (stripped) {
      next.alchemyFreeRecipeSlotsByCircle[
        circle as UnifiedAlchemyRecipeCircle
      ] = stripped;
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
  skillRanksByKey: Record<string, number>;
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
  // Why: we recompute effective values from base + source ledger so final state
  // is deterministic and independent from historical apply order.
  const statBonuses = { ...base.statBonuses };
  for (const stat of CHARACTERISTICS) {
    statBonuses[stat] =
      (base.statBonuses[stat] ?? 0) + sumValues(ledger.statBonuses[stat]);
  }

  const skillRanksByKey = { ...base.skillRanksByKey };
  for (const [skillKey, sourceMap] of Object.entries(
    ledger.skillRankGrantsByKey,
  )) {
    const grantedRank = maxValues(sourceMap);
    skillRanksByKey[skillKey] = Math.max(
      base.skillRanksByKey[skillKey] ?? 0,
      grantedRank,
    );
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
    skillRanksByKey,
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
