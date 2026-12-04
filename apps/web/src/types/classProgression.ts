import type { ClassAbilityDefinition } from "@/data/abilities/classes/classAbilityBook";
import type { PathAbilityDefinition } from "@/data/abilities/paths";
import type { AbilitySchoolId, Characteristic } from "@/types/enums";
import type {
  UnifiedAbilitySchoolCircleUnlockGrant,
  UnifiedAlchemyFreeRecipeSlotGrant,
  UnifiedPointsBonuses,
  UnifiedResourceMaxBonuses,
  UnifiedSelectableStatGrant,
  UnifiedSkillRankInput,
} from "@/types/grants/unified";

// Why: these types intentionally store IDs and selections only; labels/prompts
// are derived at runtime to avoid stale duplicated persisted data.

export interface PathDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  selectedCharacteristicBonuses?: UnifiedSelectableStatGrant[];
  skillRanks?: UnifiedSkillRankInput[];
  abilities?: Array<ClassAbilityDefinition | PathAbilityDefinition>;
  abilitySchoolUnlocks?: AbilitySchoolId[];
  abilitySchoolCircleUnlocks?: UnifiedAbilitySchoolCircleUnlockGrant[];
  alchemyFreeRecipeSlots?: UnifiedAlchemyFreeRecipeSlotGrant[];
  resourceMaxBonuses?: UnifiedResourceMaxBonuses;
  pointsBonuses?: UnifiedPointsBonuses;
  abilityOrDuplicatePu?: {
    ability: ClassAbilityDefinition | PathAbilityDefinition;
    generalPu: number;
  };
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
  notes: string[];
}

/** Race ability picks made at creation (or later on the sheet), by id. */
export interface RaceCreationChoices {
  /** Zandalari "Kraina Bogów" Loa (see domain/character/zandalariLoa.ts). */
  zandalariLoa?: import("@/domain/character/zandalariLoaIds").ZandalariLoaId;
}

export interface ClassCreationChoices {
  chosenStat: string;
  chosenAbility: string;
  advancedSkillPackage: string;
  freePUBasic: number;
}
