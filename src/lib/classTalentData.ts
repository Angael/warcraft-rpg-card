/**
 * Why: resolve class talent definitions from source talent catalogs.
 * Use in: talent UI and decision logic that needs class/tier lookups.
 * Keep out: raw talent source data and unrelated progression rules.
 */
import { CLASS_TALENT_DEFINITIONS } from "@/data/talents/classTalentData";
import type { TalentTier } from "@/types/talentProgression";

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
