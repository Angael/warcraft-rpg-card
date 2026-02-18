import {
  type AbilitySchoolId,
  isAbilitySchoolId,
  isClassId,
} from "@/types/enums";
import { CLASS_ABILITY_SCHOOL_IDS_BY_CLASS } from "./classSchoolMap";
import { ABILITY_SCHOOLS_BY_ID } from "./schools";
import type { AbilitySchoolDefinition, ClassAbilityDefinition } from "./types";

export interface ClassAbilityBookEntry extends ClassAbilityDefinition {
  school: string;
}

const normalizeLabel = (value: unknown): string => {
  if (typeof value !== "string") return "";
  return value.trim().toLocaleLowerCase("pl-PL");
};

const getClassSchoolIds = (classId: string): readonly AbilitySchoolId[] => {
  if (!isClassId(classId)) return [];
  return CLASS_ABILITY_SCHOOL_IDS_BY_CLASS[classId];
};

const flattenSchoolAbilities = (
  school: AbilitySchoolDefinition,
): ClassAbilityBookEntry[] =>
  Object.values(school.abilities).map((ability) => ({
    ...ability,
    school: school.name,
  }));

const dedupeAbilities = (
  entries: readonly ClassAbilityBookEntry[],
): ClassAbilityBookEntry[] => {
  const seen = new Set<string>();
  const deduped: ClassAbilityBookEntry[] = [];
  for (const entry of entries) {
    const key = `${normalizeLabel(entry.school)}::${normalizeLabel(entry.name)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(entry);
  }
  return deduped;
};

/**
 * Map of classes to unlocked school ids.
 * Detailed ability entries are defined in `src/data/abilities/classes/schools/*.ts`.
 */
export const CLASS_ABILITY_BOOK = CLASS_ABILITY_SCHOOL_IDS_BY_CLASS;

export const getClassAbilityBook = (
  classId: string,
  extraSchoolIds: readonly AbilitySchoolId[] = [],
): readonly ClassAbilityBookEntry[] => {
  const validExtraSchoolIds = extraSchoolIds.filter((schoolId) =>
    isAbilitySchoolId(schoolId),
  );
  const schoolIds = new Set<AbilitySchoolId>([
    ...getClassSchoolIds(classId),
    ...validExtraSchoolIds,
  ]);

  const entries: ClassAbilityBookEntry[] = [];
  for (const schoolId of schoolIds) {
    const school = ABILITY_SCHOOLS_BY_ID[schoolId];
    if (!school) continue;
    entries.push(...flattenSchoolAbilities(school));
  }

  return dedupeAbilities(entries);
};

export type { AbilitySchoolDefinition, ClassAbilityDefinition } from "./types";
