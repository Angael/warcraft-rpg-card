import type { ClassAbilityDefinition } from "@/data/abilities/classes/classAbilityBook";
import type { PathAbilityDefinition } from "@/data/abilities/paths";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";
import type { SkillGrant } from "@/types/grants";
import type {
  UnifiedResourceMaxBonuses,
  UnifiedSelectableStatGrant,
} from "@/types/grants/unified";

// Why: these types intentionally store IDs and selections only; labels/prompts
// are derived at runtime to avoid stale duplicated persisted data.

export interface PathDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: UnifiedSelectableStatGrant[];
  skills?: SkillGrant[];
  abilities?: Array<ClassAbilityDefinition | PathAbilityDefinition>;
  abilitySchoolUnlocks?: AbilitySchoolId[];
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
}

export interface PathDecisionParameter {
  parameterId: string;
  label: string;
  kind: "characteristic";
}

export interface PathDecisionOption {
  optionId: string;
  title: string;
  grants?: PathDecisionOptionGrant;
  parameters?: PathDecisionParameter[];
  manualOnly?: boolean;
}

export interface PendingPathDecision {
  decisionId: string;
  pathId: string;
  classId: string;
  level: number;
  chooseCount: number;
  options: PathDecisionOption[];
}

export interface PathDecisionRecord {
  decisionId: string;
  pathId: string;
  classId: string;
  level: number;
  selectedOptions: Array<{
    optionId: string;
    manualOnly: boolean;
    selectedParameters: Record<string, string>;
  }>;
  appliedEffects: {
    statBonuses: Partial<Record<Characteristic, number>>;
    skillChanges: Array<{
      skillKey: string;
      previousRank: number;
      nextRank: number;
    }>;
    resourceMaxBonuses: Partial<{
      health: number;
      energy: number;
      stamina: number;
      preparationPoints: number;
      destinyPoints: number;
    }>;
    grantedAbilities: Array<{
      abilityId?: string;
      name: string;
    }>;
    unlockedAbilitySchools: AbilitySchoolId[];
  };
  notes: string[];
}

export interface ClassCreationChoices {
  chosenStat: string;
  chosenAbility: string;
  advancedSkillPackage: string;
  freePUBasic: number;
}
