import { CLASS_ABILITY_SCHOOL_IDS_BY_CLASS } from "./classSchoolMap";
import { ABILITY_SCHOOLS_BY_ID } from "./schools";
import type { AbilitySchoolDefinition, ClassAbilityDefinition } from "./types";

export interface ClassAbilityBookEntry extends ClassAbilityDefinition {
  school: string;
}

const normalizeLabel = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

const getClassSchoolIds = (className: string): readonly string[] => {
  const target = normalizeLabel(className);
  const match = Object.entries(CLASS_ABILITY_SCHOOL_IDS_BY_CLASS).find(
    ([knownClass]) => normalizeLabel(knownClass) === target,
  );
  return match?.[1] ?? [];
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
  className: string,
  extraSchoolIds: readonly string[] = [],
): readonly ClassAbilityBookEntry[] => {
  const schoolIds = new Set<string>([
    ...getClassSchoolIds(className),
    ...extraSchoolIds,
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
