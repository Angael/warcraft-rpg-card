import type { ClassAbilityDefinition } from "@/data/abilities/classes/classAbilityBook";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";
import type { SkillGrant } from "@/types/grants";

export interface PathDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: Array<{
    parameterId: string;
    amount: number;
  }>;
  skills?: SkillGrant[];
  abilities?: Array<{
    name?: string;
    description?: string;
    isPassive?: boolean;
    ability?: ClassAbilityDefinition;
  }>;
  abilitySchoolUnlocks?: AbilitySchoolId[];
  resourceMaxBonuses?: Partial<{
    health: number;
    energy: number;
    stamina: number;
    preparationPoints: number;
    destinyPoints: number;
  }>;
}

export interface PathDecisionParameter {
  parameterId: string;
  label: string;
  kind: "characteristic";
}

export interface PathDecisionOption {
  optionId: string;
  title: string;
  description: string;
  grants?: PathDecisionOptionGrant;
  parameters?: PathDecisionParameter[];
  manualOnly?: boolean;
}

export interface PendingPathDecision {
  decisionId: string;
  pathId: string;
  classId: string;
  className: string;
  pathName: string;
  level: number;
  prompt: string;
  chooseCount: number;
  options: PathDecisionOption[];
}

export interface PathDecisionRecord {
  decisionId: string;
  pathId: string;
  classId: string;
  className: string;
  pathName: string;
  level: number;
  prompt: string;
  selectedOptions: Array<{
    optionId: string;
    title: string;
    description: string;
    manualOnly: boolean;
    selectedParameters: Record<string, string>;
  }>;
  selectedOptionIds: string[];
  selectedOptionTitles: string[];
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
      pathBadge: string;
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
