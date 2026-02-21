import type { AbilitySchoolId, Characteristic } from "@/types/enums";

export type GrantSourceKind =
  | "race"
  | "origin"
  | "class"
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
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  pointsBonuses?: UnifiedPointsBonuses;
}

export interface UnifiedGrantBundle {
  sourceId: string;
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
  statBonuses: SourceNumericLedger<Characteristic>;
  skillChanceBonusesByKey: Record<string, Record<string, number>>;
  resourceMaxBonuses: SourceNumericLedger<
    "health" | "energy" | "stamina" | "preparationPoints" | "destinyPoints"
  >;
  armorBonuses: Record<string, number>;
  pointsBonuses: SourceNumericLedger<
    "triumfBaseline" | "preparationPoints" | "freeBasicPu"
  >;
  abilityOwnershipById: Record<string, AbilityOwnershipLedgerEntry>;
  abilitySchoolUnlocksBySchool: Partial<Record<AbilitySchoolId, string[]>>;
  abilitySchoolCircleUnlocksBySchool: Partial<
    Record<AbilitySchoolId, Record<string, number>>
  >;
}
