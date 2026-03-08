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
  school: string;
}

const normalizeLabel = (value: unknown): string => {
  if (typeof value !== "string") return "";
  return value.trim().toLocaleLowerCase("pl-PL");
};

const getClassSchoolIds = (classId: string): readonly AbilitySchoolId[] => {
  if (!isClassId(classId)) return [];
  return CLASS_ABILITY_BOOK[classId];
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
