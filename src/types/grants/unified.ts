import type { AbilitySchoolId, Characteristic } from "@/types/enums";

export type GrantSourceKind =
  | "race"
  | "origin"
  | "class"
  | "ability"
  | "skill"
  | "quest"
  | "alchemy_quest"
  | "path_decision"
  | "talent_decision";

export interface GrantSourceRef {
  kind: GrantSourceKind;
  id: string;
}

export interface UnifiedAbilityGrant {
  abilityId: string;
}

export interface UnifiedSkillRankGrant {
  skillKey: string;
  rank: number;
  previousRank?: number;
}

export interface UnifiedSkillRankInput {
  skillKey: string;
  rank: number;
}

export interface UnifiedSkillChanceGrant {
  skillKey: string;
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

export interface UnifiedGrantAbilityInput {
  id: string;
}

export interface UnifiedPointsBonuses {
  triumfBaseline?: number;
  preparationPoints?: number;
  freeBasicPu?: number;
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

export interface UnifiedGrantInput<AbilityInput = UnifiedGrantAbilityInput> {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: UnifiedSelectableStatGrant[];
  skillRanks?: UnifiedSkillRankInput[];
  skillChanceBonuses?: UnifiedSkillChanceGrant[];
  abilities?: AbilityInput[];
  abilitySchoolUnlocks?: AbilitySchoolId[];
  abilitySchoolCircleUnlocks?: UnifiedAbilitySchoolCircleUnlockGrant[];
  alchemyFreeRecipeSlots?: UnifiedAlchemyFreeRecipeSlotGrant[];
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  pointsBonuses?: UnifiedPointsBonuses;
}

export interface UnifiedGrantBundle {
  sourceId: string;
  source?: GrantSourceRef;
  effects: UnifiedGrantEffects;
}

export type SourceNumericLedger<T extends string> = Partial<
  Record<T, Record<string, number>>
>;

export interface AbilityOwnershipLedgerEntry {
  bought: boolean;
  grantedBySourceIds: string[];
}

export interface GrantLedger {
  // Why: keep all stat changes keyed by source so rollback can remove only one
  // contributor without touching overlapping grants from other sources.
  statBonuses: SourceNumericLedger<Characteristic>;
  // Why: skill rank grants are "max wins", so each source must keep its offered
  // rank to recompute correctly after rollback.
  skillRankGrantsByKey: Record<string, Record<string, number>>;
  // Why: skill rank grants can upgrade existing non-grant rank; rollback needs
  // to restore exact previous rank for that source when it is removed.
  skillPreviousRanksBySource: Record<string, Record<string, number>>;
  // Why: skill chance is additive and must support overlap-safe rollback.
  skillChanceBonusesByKey: Record<string, Record<string, number>>;
  // Why: resource caps and point pools can be affected by many grants at once.
  resourceMaxBonuses: SourceNumericLedger<
    "health" | "energy" | "stamina" | "preparationPoints" | "destinyPoints"
  >;
  armorBonuses: Record<string, number>;
  pointsBonuses: SourceNumericLedger<
    "triumfBaseline" | "preparationPoints" | "freeBasicPu"
  >;
  // Why: abilities can be both bought and granted by multiple sources; this
  // tracks ownership to preserve/refund correctly on source changes.
  abilityOwnershipById: Record<string, AbilityOwnershipLedgerEntry>;
  // Why: school unlocks/circles overlap between sources; keeping source sets
  // makes rollback deterministic.
  abilitySchoolUnlocksBySchool: Partial<Record<AbilitySchoolId, string[]>>;
  abilitySchoolCircleUnlocksBySchool: Partial<
    Record<AbilitySchoolId, Record<string, number>>
  >;
  alchemyFreeRecipeSlotsByCircle: Partial<
    Record<UnifiedAlchemyRecipeCircle, Record<string, number>>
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
