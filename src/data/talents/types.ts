import type { ClassId } from "@/types/enums";
import type { TalentDecisionDefinition } from "@/types/talentProgression";

export type ClassTalentDefinitionsByTier = Record<
  number,
  TalentDecisionDefinition
>;

export type ClassTalentDefinitions = Partial<
  Record<ClassId, readonly TalentDecisionDefinition[]>
>;
