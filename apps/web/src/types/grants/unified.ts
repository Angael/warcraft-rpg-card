import type { AbilitySchoolId, Characteristic } from "@/types/enums";

export type GrantSourceId = string;
export type AbilityId = string;
export type SkillKey = string;
export type SourceValueMap = Record<GrantSourceId, number>;
export type SkillSourceValueLedger = Record<SkillKey, SourceValueMap>;
export type SourceSkillValueLedger = Record<
  GrantSourceId,
  Record<SkillKey, number>
>;

export type GrantSourceKind =
  | "race"
  | "origin"
  | "class"
  | "path_decision"
  | "talent_decision";

export interface GrantSourceRef {
  kind: GrantSourceKind;
  id: GrantSourceId;
}

export interface UnifiedAbilityGrant {
  abilityId: AbilityId;
}

export interface UnifiedSkillRankGrant {
  skillKey: SkillKey;
  rank: number;
  previousRank?: number;
}

export interface UnifiedSkillRankInput {
  skillKey: SkillKey;
  rank: number;
}

export interface UnifiedSkillChanceGrant {
  skillKey: SkillKey;
  amount: number;
}

export interface UnifiedSelectableStatGrant {
  parameterId: string;
  amount: number;
}

export interface UnifiedAbilitySchoolCircleUnlockGrant {
  schoolId: AbilitySchoolId;
  circle: number;
}

export type UnifiedAlchemyRecipeCircle = 0 | 1 | 2 | 3;

export interface UnifiedAlchemyFreeRecipeSlotGrant {
  circle: UnifiedAlchemyRecipeCircle;
  count: number;
}

export interface UnifiedPointsBonuses {
  triumfBaseline?: number;
  preparationPoints?: number;
  freeBasicPu?: number;
  generalPu?: number;
  // PU usable only for Alchemy book (prawa_mikstur) recipes.
  alchemyRecipePu?: number;
}

export interface UnifiedResourceMaxBonuses {
  health?: number;
  energy?: number;
  stamina?: number;
  preparationPoints?: number;
  destinyPoints?: number;
}

export interface UnifiedGrantEffects {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: UnifiedSelectableStatGrant[];
  skillRanks?: UnifiedSkillRankGrant[];
  skillChanceBonuses?: UnifiedSkillChanceGrant[];
  abilities?: UnifiedAbilityGrant[];
  abilitySchoolUnlocks?: AbilitySchoolId[];
  abilitySchoolCircleUnlocks?: UnifiedAbilitySchoolCircleUnlockGrant[];
  alchemyFreeRecipeSlots?: UnifiedAlchemyFreeRecipeSlotGrant[];
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  pointsBonuses?: UnifiedPointsBonuses;
}

export interface UnifiedGrantBundle {
  sourceId: GrantSourceId;
  effects: UnifiedGrantEffects;
}

export type SourceNumericLedger<T extends string> = Partial<
  Record<T, SourceValueMap>
>;

export interface AbilityOwnershipLedgerEntry {
  bought: boolean;
  grantedBySourceIds: GrantSourceId[];
}

export interface GrantLedger {
  // Why: keep all stat changes keyed by source so rollback can remove only one
  // contributor without touching overlapping grants from other sources.
  statBonuses: SourceNumericLedger<Characteristic>;
  // Why: skill rank grants are "max wins", so each source must keep its offered
  // rank to recompute correctly after rollback.
  skillRankGrantsByKey: SkillSourceValueLedger;
  // Why: skill rank grants can upgrade existing non-grant rank; rollback needs
  // to restore exact previous rank for that source when it is removed.
  skillPreviousRanksBySource: SourceSkillValueLedger;
  // Why: skill chance is additive and must support overlap-safe rollback.
  skillChanceBonusesByKey: SkillSourceValueLedger;
  // Why: resource caps and point pools can be affected by many grants at once.
  resourceMaxBonuses: SourceNumericLedger<
    "health" | "energy" | "stamina" | "preparationPoints" | "destinyPoints"
  >;
  armorBonuses: SourceValueMap;
  pointsBonuses: SourceNumericLedger<
    | "triumfBaseline"
    | "preparationPoints"
    | "freeBasicPu"
    | "generalPu"
    | "alchemyRecipePu"
  >;
  // Why: abilities can be both bought and granted by multiple sources; this
  // tracks ownership to preserve/refund correctly on source changes.
  abilityOwnershipById: Record<AbilityId, AbilityOwnershipLedgerEntry>;
  // Why: school unlocks/circles overlap between sources; keeping source sets
  // makes rollback deterministic.
  abilitySchoolUnlocksBySchool: Partial<
    Record<AbilitySchoolId, GrantSourceId[]>
  >;
  abilitySchoolCircleUnlocksBySchool: Partial<
    Record<AbilitySchoolId, SourceValueMap>
  >;
  alchemyFreeRecipeSlotsByCircle: Partial<
    Record<UnifiedAlchemyRecipeCircle, SourceValueMap>
  >;
}

export const createEmptyGrantLedger = (): GrantLedger => ({
  statBonuses: {},
  skillRankGrantsByKey: {},
  skillPreviousRanksBySource: {},
  skillChanceBonusesByKey: {},
  resourceMaxBonuses: {},
  armorBonuses: {},
  pointsBonuses: {},
  abilityOwnershipById: {},
  abilitySchoolUnlocksBySchool: {},
  abilitySchoolCircleUnlocksBySchool: {},
  alchemyFreeRecipeSlotsByCircle: {},
});
