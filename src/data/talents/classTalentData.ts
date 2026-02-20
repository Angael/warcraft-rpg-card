import type { ClassTalentDefinitions } from "@/data/talents/types";
import { CLASS_ID } from "@/types/enums";
import type { TalentTier } from "@/types/talentProgression";

export const CLASS_TALENT_DEFINITIONS: ClassTalentDefinitions = {
  [CLASS_ID.wojownik]: [],
  [CLASS_ID.lotr]: [],
  [CLASS_ID.druid]: [],
};

export const getClassTalentDefinitions = (classId: string) =>
  CLASS_TALENT_DEFINITIONS[classId as keyof typeof CLASS_TALENT_DEFINITIONS] ??
  [];

export const getClassTalentDecisionForTier = (
  classId: string,
  tier: TalentTier,
) =>
  getClassTalentDefinitions(classId).find(
    (definition) => definition.tier === tier,
  ) ?? null;
