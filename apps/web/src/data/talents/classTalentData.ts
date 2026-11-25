import { DRUID_TALENT_DECISIONS } from "@/data/talents/druid";
import { LOTR_TALENT_DECISIONS } from "@/data/talents/lotr";
import type { ClassTalentDefinitions } from "@/data/talents/types";
import { WOJOWNIK_TALENT_DECISIONS } from "@/data/talents/wojownik";
import { CLASS_ID } from "@/types/enums";

export const CLASS_TALENT_DEFINITIONS: ClassTalentDefinitions = {
  [CLASS_ID.wojownik]: WOJOWNIK_TALENT_DECISIONS,
  [CLASS_ID.lotr]: LOTR_TALENT_DECISIONS,
  [CLASS_ID.druid]: DRUID_TALENT_DECISIONS,
};
