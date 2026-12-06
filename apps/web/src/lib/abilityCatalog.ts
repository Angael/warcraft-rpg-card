/**
 * Why: build and resolve the global ability registry used by persisted abilities.
 * Use in: ability rendering, editing, and any logic that needs ability metadata by ID.
 * Keep out: UI state, store writes, and source ability definitions.
 */
import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { ALL_CLASS_TALENT_ABILITIES } from "@/data/abilities/classes/talents";
import { ALL_PATH_ABILITIES } from "@/data/abilities/paths";
import { CLASS_PATH_NAME } from "@/data/paths/classPathCatalog";
import { RACE_NAME } from "@/data/races";
import { RACE_ABILITY_BOOK_BY_ID } from "@/lib/raceAbilityBook";
import type { ClassPathId } from "@/types/enums";
import type { Ability } from "@/types/schemas";

export type SourceCategory =
  | "race"
  | "origin"
  | "path"
  | "school"
  | "talent"
  | "custom";

export interface AbilityCatalogEntry {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  /** Purchase requirements (school abilities): for the buy UI, never the owned card. */
  requirements?: readonly string[];
}

export interface ResolvedAbility {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  helperNote: string;
  source: string;
  sourceCategory: SourceCategory;
}

export const ABILITY_REGISTRY_BY_ID: Record<string, AbilityCatalogEntry> = {};

const registerAbility = (
  id: string,
  entry: Omit<AbilityCatalogEntry, "id">,
): void => {
  if (ABILITY_REGISTRY_BY_ID[id]) {
    throw new Error(`Duplicate ability id in registry: ${id}`);
  }
  ABILITY_REGISTRY_BY_ID[id] = { id, ...entry };
};

// School abilities
for (const school of Object.values(ABILITY_SCHOOLS_BY_ID)) {
  for (const ability of Object.values(school.abilities)) {
    registerAbility(ability.id, {
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: ability.puCost,
      ...(ability.requirements ? { requirements: ability.requirements } : {}),
    });
  }
}

// Race and origin abilities
for (const raceBook of Object.values(RACE_ABILITY_BOOK_BY_ID)) {
  for (const ability of raceBook.baseAbilities) {
    if (!ability.id) continue;
    registerAbility(ability.id, {
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: 0,
    });
  }

  for (const origin of raceBook.origins) {
    for (const ability of origin.abilities) {
      if (!ability.id) continue;
      registerAbility(ability.id, {
        name: ability.name,
        description: ability.description,
        isPassive: ability.isPassive,
        puCost: 0,
      });
    }
  }
}

// Path abilities
for (const collection of ALL_PATH_ABILITIES) {
  for (const ability of Object.values(collection)) {
    registerAbility(ability.id, {
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: ability.puCost,
    });
  }
}

// Class talent abilities
for (const collection of ALL_CLASS_TALENT_ABILITIES) {
  for (const ability of Object.values(collection)) {
    registerAbility(ability.id, {
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: ability.puCost,
    });
  }
}

export const getAbilityCatalogEntryById = (
  abilityId: string | undefined,
): AbilityCatalogEntry | null => {
  if (!abilityId) return null;
  return ABILITY_REGISTRY_BY_ID[abilityId] ?? null;
};

/**
 * Derive source category and label from ability ID prefix.
 * ID patterns:
 *   race:RACE_ID:*          → category "race", label from RACE_NAME
 *   origin:RACE_ID:ORIGIN:* → category "origin", label from race ability book
 *   path:CLASS_ID:PATH:*    → category "path", label from CLASS_PATH_NAME
 *   school:SCHOOL_ID:*      → category "school", label from ABILITY_SCHOOLS_BY_ID
 *   class:talent:CLASS_ID:* → category "talent", label from class id
 */
export const deriveAbilitySource = (
  abilityId: string,
): { category: SourceCategory; label: string } => {
  const parts = abilityId.split(":");

  if (parts[0] === "race" && parts.length >= 3) {
    const raceId = parts[1];
    const label = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? raceId;
    return { category: "race", label };
  }

  if (parts[0] === "origin" && parts.length >= 4) {
    const raceId = parts[1];
    const originSlug = parts[2];
    const raceBook = RACE_ABILITY_BOOK_BY_ID[raceId];
    if (raceBook) {
      const origin = raceBook.origins.find(
        (o) => o.originId === `${raceId}__${originSlug}`,
      );
      if (origin) {
        return { category: "origin", label: origin.originName };
      }
    }
    return { category: "origin", label: originSlug };
  }

  if (parts[0] === "path" && parts.length >= 4) {
    const classId = parts[1];
    const pathSlug = parts[2];
    const classPathId = `${classId}_${pathSlug}` as ClassPathId;
    const label = CLASS_PATH_NAME[classPathId] ?? pathSlug;
    return { category: "path", label };
  }

  if (parts[0] === "school" && parts.length >= 3) {
    const schoolId = parts[1];
    const school =
      ABILITY_SCHOOLS_BY_ID[schoolId as keyof typeof ABILITY_SCHOOLS_BY_ID];
    const label = school?.name ?? schoolId;
    return { category: "school", label };
  }

  if (
    parts[0] === "class" &&
    parts.length >= 4 &&
    parts[1] === "talent" &&
    parts[2].trim().length > 0
  ) {
    return { category: "talent", label: parts[2] };
  }

  return { category: "custom", label: "" };
};

const normalizeNonNegative = (value: number | undefined): number => {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value * 2) / 2);
};

export const resolveAbility = (ability: Ability): ResolvedAbility => {
  const catalogEntry = getAbilityCatalogEntryById(ability.abilityId);
  const derived = ability.abilityId
    ? deriveAbilitySource(ability.abilityId)
    : null;
  const grantedBySources = Array.isArray(ability.grantedBySourceIds)
    ? ability.grantedBySourceIds.filter(
        (sourceId) =>
          typeof sourceId === "string" && sourceId.trim().length > 0,
      )
    : [];
  const isGranted = grantedBySources.length > 0;

  return {
    abilityId: ability.abilityId,
    name: ability.name ?? catalogEntry?.name ?? "",
    description: ability.description ?? catalogEntry?.description ?? "",
    isPassive: ability.isPassive ?? catalogEntry?.isPassive ?? false,
    puCost: isGranted
      ? 0
      : normalizeNonNegative(ability.puCost ?? catalogEntry?.puCost ?? 0),
    helperNote: ability.helperNote ?? "",
    source: derived?.label ?? "",
    sourceCategory: derived?.category ?? "custom",
  };
};
