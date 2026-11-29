/**
 * Why: own grant ledger writes, merges, and rollbacks across all grant sources.
 * Use in: path, talent, quest, and other progression systems that grant effects.
 * Keep out: component state and presentation concerns.
 */
import {
  type AbilitySchoolId,
  CHARACTERISTICS,
  type Characteristic,
} from "@/types/enums";
import type {
  GrantLedger,
  GrantSourceId,
  SkillKey,
  SourceValueMap,
  UnifiedAlchemyRecipeCircle,
  UnifiedGrantBundle,
  UnifiedGrantEffects,
} from "@/types/grants/unified";
import { produce } from "immer";

// Why this file exists:
// Grants come from many systems (race, origin, class, path, talents) and can
// overlap. A source-keyed ledger is the only way to guarantee correct rollback
// and deterministic recomputation without deleting unrelated overlapping grants.

const addSourceValue = (
  sourceMap: SourceValueMap | undefined,
  sourceId: GrantSourceId,
  amount: number,
): SourceValueMap => ({
  ...(sourceMap ?? {}),
  [sourceId]: (sourceMap?.[sourceId] ?? 0) + amount,
});

const removeSourceValue = (
  sourceMap: SourceValueMap | undefined,
  sourceId: GrantSourceId,
): SourceValueMap | undefined => {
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
type ResourceMaxBonusKey = (typeof RESOURCE_MAX_BONUS_KEYS)[number];
const POINTS_BONUS_KEYS = [
  "triumfBaseline",
  "preparationPoints",
  "freeBasicPu",
  "generalPu",
  "alchemyRecipePu",
] as const;
type PointsBonusKey = (typeof POINTS_BONUS_KEYS)[number];
const ALCHEMY_RECIPE_CIRCLES: UnifiedAlchemyRecipeCircle[] = [0, 1, 2, 3];

const applyEffects = (
  ledger: GrantLedger,
  sourceId: GrantSourceId,
  effects: UnifiedGrantEffects,
): GrantLedger =>
  produce(ledger, (draft) => {
    // Why: this keeps per-source contribution slices, which is the only reliable
    // way to rollback one source without recomputing from historical snapshots.
    for (const [stat, amount] of Object.entries(effects.statBonuses ?? {})) {
      if (
        typeof amount !== "number" ||
        !Number.isFinite(amount) ||
        amount === 0 ||
        !CHARACTERISTICS.includes(stat as Characteristic)
      ) {
        continue;
      }
      const statKey = stat as Characteristic;
      draft.statBonuses[statKey] = addSourceValue(
        draft.statBonuses[statKey],
        sourceId,
        amount,
      );
    }

    for (const entry of effects.skillChanceBonuses ?? []) {
      if (
        !entry.skillKey ||
        !Number.isFinite(entry.amount) ||
        entry.amount === 0
      ) {
        continue;
      }
      draft.skillChanceBonusesByKey[entry.skillKey] = addSourceValue(
        draft.skillChanceBonusesByKey[entry.skillKey],
        sourceId,
        entry.amount,
      );
    }

    for (const entry of effects.skillRanks ?? []) {
      if (!entry.skillKey || !Number.isFinite(entry.rank) || entry.rank <= 0) {
        continue;
      }
      draft.skillRankGrantsByKey[entry.skillKey] = {
        ...(draft.skillRankGrantsByKey[entry.skillKey] ?? {}),
        [sourceId]: Math.floor(entry.rank),
      };

      if (
        typeof entry.previousRank === "number" &&
        Number.isFinite(entry.previousRank)
      ) {
        draft.skillPreviousRanksBySource[sourceId] = {
          ...(draft.skillPreviousRanksBySource[sourceId] ?? {}),
          [entry.skillKey]:
            draft.skillPreviousRanksBySource[sourceId]?.[entry.skillKey] ??
            Math.floor(entry.previousRank),
        };
      }
    }

    for (const key of RESOURCE_MAX_BONUS_KEYS) {
      const amount = effects.resourceMaxBonuses?.[key];
      if (
        typeof amount !== "number" ||
        !Number.isFinite(amount) ||
        amount === 0
      ) {
        continue;
      }
      draft.resourceMaxBonuses[key] = addSourceValue(
        draft.resourceMaxBonuses[key],
        sourceId,
        amount,
      );
    }

    if (
      typeof effects.armorBonus === "number" &&
      Number.isFinite(effects.armorBonus) &&
      effects.armorBonus !== 0
    ) {
      draft.armorBonuses = addSourceValue(
        draft.armorBonuses,
        sourceId,
        effects.armorBonus,
      );
    }

    for (const key of POINTS_BONUS_KEYS) {
      const amount = effects.pointsBonuses?.[key];
      if (
        typeof amount !== "number" ||
        !Number.isFinite(amount) ||
        amount === 0
      ) {
        continue;
      }
      draft.pointsBonuses[key] = addSourceValue(
        draft.pointsBonuses[key],
        sourceId,
        amount,
      );
    }

    for (const ability of effects.abilities ?? []) {
      if (!ability.abilityId) continue;
      const existing = draft.abilityOwnershipById[ability.abilityId];
      draft.abilityOwnershipById[ability.abilityId] = {
        bought: existing?.bought ?? false,
        grantedBySourceIds: dedupe([
          ...(existing?.grantedBySourceIds ?? []),
          sourceId,
        ]),
      };
    }

    for (const schoolId of effects.abilitySchoolUnlocks ?? []) {
      if (!schoolId) continue;
      draft.abilitySchoolUnlocksBySchool[schoolId] = dedupe([
        ...(draft.abilitySchoolUnlocksBySchool[schoolId] ?? []),
        sourceId,
      ]);
    }

    for (const unlock of effects.abilitySchoolCircleUnlocks ?? []) {
      if (!unlock.schoolId || !Number.isFinite(unlock.circle)) continue;
      draft.abilitySchoolCircleUnlocksBySchool[unlock.schoolId] =
        addSourceValue(
          draft.abilitySchoolCircleUnlocksBySchool[unlock.schoolId],
          sourceId,
          unlock.circle,
        );
    }

    for (const slot of effects.alchemyFreeRecipeSlots ?? []) {
      const circle = Math.floor(slot.circle);
      const count = Math.floor(slot.count);
      if (
        !ALCHEMY_RECIPE_CIRCLES.includes(
          circle as UnifiedAlchemyRecipeCircle,
        ) ||
        !Number.isFinite(count) ||
        count <= 0
      ) {
        continue;
      }
      draft.alchemyFreeRecipeSlotsByCircle[
        circle as UnifiedAlchemyRecipeCircle
      ] = addSourceValue(
        draft.alchemyFreeRecipeSlotsByCircle[
          circle as UnifiedAlchemyRecipeCircle
        ],
        sourceId,
        count,
      );
    }
  });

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
  sourceId: GrantSourceId,
): GrantLedger =>
  produce(ledger, (draft) => {
    // Why: rollback is source-centric, not feature-centric. This guarantees we
    // never delete effects that are still granted by different sources.
    draft.statBonuses = {} as GrantLedger["statBonuses"];
    draft.skillRankGrantsByKey = {};
    draft.skillPreviousRanksBySource = {};
    draft.skillChanceBonusesByKey = {};
    draft.resourceMaxBonuses = {} as GrantLedger["resourceMaxBonuses"];
    draft.pointsBonuses = {} as GrantLedger["pointsBonuses"];
    draft.abilityOwnershipById = {};
    draft.abilitySchoolUnlocksBySchool =
      {} as GrantLedger["abilitySchoolUnlocksBySchool"];
    draft.abilitySchoolCircleUnlocksBySchool =
      {} as GrantLedger["abilitySchoolCircleUnlocksBySchool"];
    draft.alchemyFreeRecipeSlotsByCircle =
      {} as GrantLedger["alchemyFreeRecipeSlotsByCircle"];
    draft.armorBonuses = removeSourceValue(ledger.armorBonuses, sourceId) ?? {};

    for (const [stat, map] of Object.entries(ledger.statBonuses)) {
      const stripped = removeSourceValue(map, sourceId);
      if (stripped && CHARACTERISTICS.includes(stat as Characteristic)) {
        draft.statBonuses[stat as Characteristic] = stripped;
      }
    }
    for (const [skillKey, map] of Object.entries(ledger.skillRankGrantsByKey)) {
      const stripped = removeSourceValue(map, sourceId);
      if (stripped) draft.skillRankGrantsByKey[skillKey] = stripped;
    }
    for (const [ownerSourceId, skillMap] of Object.entries(
      ledger.skillPreviousRanksBySource,
    )) {
      if (ownerSourceId === sourceId) continue;
      draft.skillPreviousRanksBySource[ownerSourceId] = skillMap;
    }
    for (const [skillKey, map] of Object.entries(
      ledger.skillChanceBonusesByKey,
    )) {
      const stripped = removeSourceValue(map, sourceId);
      if (stripped) draft.skillChanceBonusesByKey[skillKey] = stripped;
    }
    for (const [resourceKey, map] of Object.entries(
      ledger.resourceMaxBonuses,
    )) {
      const stripped = removeSourceValue(map, sourceId);
      if (
        stripped &&
        RESOURCE_MAX_BONUS_KEYS.includes(
          resourceKey as (typeof RESOURCE_MAX_BONUS_KEYS)[number],
        )
      ) {
        draft.resourceMaxBonuses[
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
        draft.pointsBonuses[pointsKey as (typeof POINTS_BONUS_KEYS)[number]] =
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
      draft.abilityOwnershipById[abilityId] = {
        ...ownership,
        grantedBySourceIds,
      };
    }
    for (const [schoolId, sources] of Object.entries(
      ledger.abilitySchoolUnlocksBySchool,
    )) {
      const remaining = sources.filter((entry) => entry !== sourceId);
      if (remaining.length > 0) {
        draft.abilitySchoolUnlocksBySchool[schoolId as AbilitySchoolId] =
          remaining;
      }
    }
    for (const [schoolId, sourceMap] of Object.entries(
      ledger.abilitySchoolCircleUnlocksBySchool,
    )) {
      const stripped = removeSourceValue(sourceMap, sourceId);
      if (stripped) {
        draft.abilitySchoolCircleUnlocksBySchool[schoolId as AbilitySchoolId] =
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
        draft.alchemyFreeRecipeSlotsByCircle[
          circle as UnifiedAlchemyRecipeCircle
        ] = stripped;
      }
    }
  });

const sumValues = (sourceMap: SourceValueMap | undefined): number =>
  Object.values(sourceMap ?? {}).reduce((total, amount) => total + amount, 0);

const maxValues = (sourceMap: SourceValueMap | undefined): number =>
  Object.values(sourceMap ?? {}).reduce(
    (max, amount) => (amount > max ? amount : max),
    0,
  );

export interface EffectiveGrantState {
  statBonuses: Partial<Record<Characteristic, number>>;
  skillRanksByKey: Record<SkillKey, number>;
  skillChanceBonusesByKey: Record<SkillKey, number>;
  resourceMaxBonuses: Partial<Record<ResourceMaxBonusKey, number>>;
  armorBonus: number;
  pointsBonuses: Partial<Record<PointsBonusKey, number>>;
  abilityOwnershipById: GrantLedger["abilityOwnershipById"];
  unlockedAbilitySchools: AbilitySchoolId[];
  unlockedAbilitySchoolCircles: Partial<Record<AbilitySchoolId, number>>;
}

export const recomputeFromBaseAndLedger = (
  base: EffectiveGrantState,
  ledger: GrantLedger,
): EffectiveGrantState =>
  produce(base, (draft) => {
    // Why: we recompute effective values from base + source ledger so final state
    // is deterministic and independent from historical apply order.
    for (const stat of CHARACTERISTICS) {
      draft.statBonuses[stat] =
        (base.statBonuses[stat] ?? 0) + sumValues(ledger.statBonuses[stat]);
    }

    for (const [skillKey, sourceMap] of Object.entries(
      ledger.skillRankGrantsByKey,
    )) {
      const grantedRank = maxValues(sourceMap);
      draft.skillRanksByKey[skillKey] = Math.max(
        base.skillRanksByKey[skillKey] ?? 0,
        grantedRank,
      );
    }

    for (const [skillKey, sourceMap] of Object.entries(
      ledger.skillChanceBonusesByKey,
    )) {
      draft.skillChanceBonusesByKey[skillKey] =
        (base.skillChanceBonusesByKey[skillKey] ?? 0) + sumValues(sourceMap);
    }

    for (const [resourceKey, sourceMap] of Object.entries(
      ledger.resourceMaxBonuses,
    )) {
      const key = resourceKey as ResourceMaxBonusKey;
      draft.resourceMaxBonuses[key] =
        (base.resourceMaxBonuses[key] ?? 0) + sumValues(sourceMap);
    }

    for (const [pointsKey, sourceMap] of Object.entries(ledger.pointsBonuses)) {
      const key = pointsKey as PointsBonusKey;
      draft.pointsBonuses[key] =
        (base.pointsBonuses[key] ?? 0) + sumValues(sourceMap);
    }

    draft.unlockedAbilitySchools = dedupe([
      ...base.unlockedAbilitySchools,
      ...Object.entries(ledger.abilitySchoolUnlocksBySchool)
        .filter(([, sourceIds]) => (sourceIds ?? []).length > 0)
        .map(([schoolId]) => schoolId as AbilitySchoolId),
    ]);

    for (const [schoolId, sourceMap] of Object.entries(
      ledger.abilitySchoolCircleUnlocksBySchool,
    )) {
      const key = schoolId as AbilitySchoolId;
      draft.unlockedAbilitySchoolCircles[key] = Math.max(
        base.unlockedAbilitySchoolCircles[key] ?? 0,
        maxValues(sourceMap),
      );
    }

    draft.armorBonus = (base.armorBonus ?? 0) + sumValues(ledger.armorBonuses);
    Object.assign(draft.abilityOwnershipById, ledger.abilityOwnershipById);
  });
