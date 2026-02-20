import type { TalentDecisionDefinition } from "@/types/talentProgression";
import type { ClassId } from "@/types/enums";

export type ClassTalentDefinitionsByTier = Record<number, TalentDecisionDefinition>;

export type ClassTalentDefinitions = Partial<
  Record<ClassId, readonly TalentDecisionDefinition[]>
>;
