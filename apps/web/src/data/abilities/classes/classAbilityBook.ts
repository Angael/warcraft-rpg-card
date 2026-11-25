import type { AbilitySchoolId } from "@/types/enums";
import { CLASS_ABILITY_SCHOOL_IDS_BY_CLASS } from "./classSchoolMap";
import type { ClassAbilityDefinition } from "./types";

export interface ClassAbilityBookEntry extends ClassAbilityDefinition {
  schoolId: AbilitySchoolId;
  school: string;
}

/**
 * Map of classes to unlocked school ids.
 * Detailed ability entries are defined in `src/data/abilities/classes/schools/*.ts`.
 */
export const CLASS_ABILITY_BOOK = CLASS_ABILITY_SCHOOL_IDS_BY_CLASS;
export type { ClassAbilityDefinition } from "./types";
