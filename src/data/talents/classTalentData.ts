import { DRUID_TALENT_DECISIONS } from "@/data/talents/druid";
import { LOTR_TALENT_DECISIONS } from "@/data/talents/lotr";
import type { ClassTalentDefinitions } from "@/data/talents/types";
import { WOJOWNIK_TALENT_DECISIONS } from "@/data/talents/wojownik";
import { CLASS_ID } from "@/types/enums";
import type { TalentTier } from "@/types/talentProgression";

export const CLASS_TALENT_DEFINITIONS: ClassTalentDefinitions = {
  [CLASS_ID.wojownik]: WOJOWNIK_TALENT_DECISIONS,
  [CLASS_ID.lotr]: LOTR_TALENT_DECISIONS,
  [CLASS_ID.druid]: DRUID_TALENT_DECISIONS,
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
