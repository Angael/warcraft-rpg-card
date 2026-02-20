import type { ClassAbilityDefinition } from "@/data/abilities/classes/classAbilityBook";
import type { ClassTalentAbilityDefinition } from "@/data/abilities/classes/talents";
import type { SkillGrant } from "@/data/starting/classStartingData";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";

export type TalentTier = 5 | 10 | 15 | 20 | 25;

export interface TalentDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  resourceMaxBonuses?: Partial<{
    health: number;
    energy: number;
    stamina: number;
  }>;
  armorBonus?: number;
  skillRanks?: SkillGrant[];
  skillChanceBonuses?: Array<{
    skillKey: string;
    amount: number;
  }>;
  abilities?: Array<ClassAbilityDefinition | ClassTalentAbilityDefinition>;
  abilitySchoolUnlocks?: AbilitySchoolId[];
  abilitySchoolCircleUnlocks?: Array<{
    schoolId: AbilitySchoolId;
    circle: number;
  }>;
  pointsBonuses?: Partial<{
    triumfBaseline: number;
    preparationPoints: number;
    freeBasicPu: number;
  }>;
}

export interface TalentDecisionOption {
  optionId: string;
  title: string;
  description: string;
  isPassive: boolean;
  grants?: TalentDecisionOptionGrant;
  manualOnly?: boolean;
}

export interface TalentDecisionDefinition {
  tier: TalentTier;
  chooseCount: 1;
  prompt: string;
  options: TalentDecisionOption[];
}

export interface PendingTalentDecision {
  decisionId: string;
  classId: string;
  className: string;
  tier: TalentTier;
  prompt: string;
  chooseCount: 1;
  options: TalentDecisionOption[];
}

export interface TalentDecisionRecord {
  decisionId: string;
  classId: string;
  className: string;
  tier: TalentTier;
  prompt: string;
  selectedOption: {
    optionId: string;
    title: string;
    manualOnly: boolean;
  };
  appliedEffects: {
    statBonuses: Partial<Record<Characteristic, number>>;
    resourceMaxBonuses: Partial<{
      health: number;
      energy: number;
      stamina: number;
    }>;
    armorBonus: number;
    skillChanges: Array<{
      skillKey: string;
      previousRank: number;
      nextRank: number;
    }>;
    skillChanceBonuses: Array<{
      skillKey: string;
      amount: number;
    }>;
    grantedAbilities: Array<{
      abilityId?: string;
      name: string;
    }>;
    unlockedAbilitySchools: AbilitySchoolId[];
    unlockedAbilitySchoolCircles: Array<{
      schoolId: AbilitySchoolId;
      circle: number;
      previousCircle?: number;
    }>;
    pointsBonuses: Partial<{
      triumfBaseline: number;
      preparationPoints: number;
      freeBasicPu: number;
    }>;
  };
  notes: string[];
}
