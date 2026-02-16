import type { Characteristic } from "@/types/enums";
import type { SkillGrant } from "@/types/grants";

export interface PathDecisionOptionGrant {
  statBonuses?: Partial<Record<Characteristic, number>>;
  skills?: SkillGrant[];
  abilities?: Array<{
    name: string;
    description: string;
    isPassive: boolean;
  }>;
  resourceMaxBonuses?: Partial<{
    health: number;
    energy: number;
    stamina: number;
    preparationPoints: number;
    destinyPoints: number;
  }>;
}

export interface PathDecisionOption {
  optionId: string;
  title: string;
  description: string;
  grants?: PathDecisionOptionGrant;
  manualOnly?: boolean;
}

export interface PendingPathDecision {
  decisionId: string;
  className: string;
  pathName: string;
  level: number;
  prompt: string;
  chooseCount: number;
  options: PathDecisionOption[];
}

export interface PathDecisionRecord {
  decisionId: string;
  className: string;
  pathName: string;
  level: number;
  prompt: string;
  selectedOptions: Array<{
    optionId: string;
    title: string;
    description: string;
    manualOnly: boolean;
  }>;
  selectedOptionIds: string[];
  selectedOptionTitles: string[];
  notes: string[];
}

export interface ClassCreationChoices {
  chosenStat: string;
  chosenAbility: string;
  advancedSkillPackage: string;
  freePUBasic: number;
}
