import type { ClassAbilityDefinition } from "@/data/abilities/classes/classAbilityBook";
import type { ClassTalentAbilityDefinition } from "@/data/abilities/classes/talents";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";
import type {
  UnifiedAbilitySchoolCircleUnlockGrant,
  UnifiedAlchemyFreeRecipeSlotGrant,
  UnifiedPointsBonuses,
  UnifiedResourceMaxBonuses,
  UnifiedSkillChanceGrant,
  UnifiedSkillRankInput,
} from "@/types/grants/unified";

// Why: keep persisted talent progression minimal and source-driven; UI strings
// are derived live so save files remain stable as content evolves.

export type TalentTier = 5 | 10 | 15 | 20 | 25;

export interface TalentDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  armorBonus?: number;
  skillRanks?: UnifiedSkillRankInput[];
  skillChanceBonuses?: UnifiedSkillChanceGrant[];
  abilities?: Array<ClassAbilityDefinition | ClassTalentAbilityDefinition>;
  abilitySchoolUnlocks?: AbilitySchoolId[];
  abilitySchoolCircleUnlocks?: UnifiedAbilitySchoolCircleUnlockGrant[];
  alchemyFreeRecipeSlots?: UnifiedAlchemyFreeRecipeSlotGrant[];
  pointsBonuses?: UnifiedPointsBonuses;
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
  tier: TalentTier;
  chooseCount: 1;
  options: TalentDecisionOption[];
}

export interface TalentDecisionRecord {
  decisionId: string;
  classId: string;
  tier: TalentTier;
  selectedOption: {
    optionId: string;
  };
  notes: string[];
}
