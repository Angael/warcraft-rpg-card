/**
 * Why: resolve runtime class-starting lookups from source starting data.
 * Use in: creation flow, skill-point UI, and tests that need validated class starters.
 * Keep out: raw class starting tables and unrelated progression logic.
 */
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import {
  CLASS_STARTING_DATA,
  type ClassStarterAbilities,
  type ClassStartingData,
} from "@/data/starting/classStartingData";
import { type ClassId, isClassId } from "@/domain/character/v1IdentityIds";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import type { ClassAbilityBookEntry } from "@/lib/classAbilityBook";
import { type AbilitySchoolId, isAbilitySchoolId } from "@/types/enums";

const CLASS_STARTING_DATA_BY_ID: Record<ClassId, ClassStartingData> =
  Object.fromEntries(Object.entries(CLASS_STARTING_DATA)) as Record<
    ClassId,
    ClassStartingData
  >;

export const getClassStartingData = (
  classId: string,
): ClassStartingData | null => {
  if (!isClassId(classId)) return null;
  return CLASS_STARTING_DATA_BY_ID[classId];
};

const lookupAbilityById = (abilityId: string): ClassAbilityBookEntry | null => {
  const entry = ABILITY_REGISTRY_BY_ID[abilityId];
  if (!entry) return null;
  const parts = abilityId.split(":");
  const schoolId =
    parts[0] === "school" && isAbilitySchoolId(parts[1]) ? parts[1] : null;
  if (!schoolId) return null;
  const school = ABILITY_SCHOOLS_BY_ID[schoolId as AbilitySchoolId];
  return {
    id: entry.id,
    name: entry.name,
    description: entry.description,
    isPassive: entry.isPassive,
    puCost: entry.puCost,
    krag: null,
    schoolId,
    school: school.name,
  };
};

export const getClassStarterAbilities = (
  classId: string,
): ClassStarterAbilities => {
  if (!isClassId(classId)) return { alwaysGranted: [], choiceGroup: [] };
  const data = CLASS_STARTING_DATA[classId];
  const ids = data.startingAbilities;
  if (!ids) return { alwaysGranted: [], choiceGroup: [] };

  const alwaysGranted = ids.alwaysGranted
    .map(lookupAbilityById)
    .filter((entry): entry is ClassAbilityBookEntry => entry !== null);
  const choiceGroup = ids.choiceGroup
    .map(lookupAbilityById)
    .filter((entry): entry is ClassAbilityBookEntry => entry !== null);

  return { alwaysGranted, choiceGroup };
};
