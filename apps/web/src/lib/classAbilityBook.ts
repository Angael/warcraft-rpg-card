/**
 * Why: build the runtime class ability book from source school catalogs.
 * Use in: UI, decision logic, and tests that need resolved class abilities.
 * Keep out: source school data and one-off UI formatting.
 */
import { CLASS_ABILITY_BOOK } from "@/data/abilities/classes/classAbilityBook";
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import type {
  AbilitySchoolDefinition,
  ClassAbilityDefinition,
} from "@/data/abilities/classes/types";
import {
  type AbilitySchoolId,
  isAbilitySchoolId,
  isClassId,
} from "@/types/enums";

export interface ClassAbilityBookEntry extends ClassAbilityDefinition {
  schoolId: AbilitySchoolId;
  school: string;
}

export const getClassSchoolIds = (
  classId: string,
): readonly AbilitySchoolId[] => {
  if (!isClassId(classId)) return [];
  return CLASS_ABILITY_BOOK[classId];
};

const flattenSchoolAbilities = (
  school: AbilitySchoolDefinition,
): ClassAbilityBookEntry[] =>
  Object.values(school.abilities).map((ability) => ({
    ...ability,
    schoolId: school.id,
    school: school.name,
  }));

const dedupeAbilities = (
  entries: readonly ClassAbilityBookEntry[],
): ClassAbilityBookEntry[] => {
  const seen = new Set<string>();
  const deduped: ClassAbilityBookEntry[] = [];
  for (const entry of entries) {
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    deduped.push(entry);
  }
  return deduped;
};

export const getClassAbilityBook = (
  classId: string,
  extraSchoolIds: readonly AbilitySchoolId[] = [],
  /** Books the character lost (engine `lostSchools`); removed even from the class's own. */
  lostSchoolIds: readonly AbilitySchoolId[] = [],
): readonly ClassAbilityBookEntry[] => {
  const validExtraSchoolIds = extraSchoolIds.filter((schoolId) =>
    isAbilitySchoolId(schoolId),
  );
  const schoolIds = new Set<AbilitySchoolId>([
    ...getClassSchoolIds(classId),
    ...validExtraSchoolIds,
  ]);

  for (const schoolId of lostSchoolIds) schoolIds.delete(schoolId);

  const entries: ClassAbilityBookEntry[] = [];
  for (const schoolId of schoolIds) {
    const school = ABILITY_SCHOOLS_BY_ID[schoolId];
    if (!school) continue;
    entries.push(...flattenSchoolAbilities(school));
  }

  return dedupeAbilities(entries);
};
