import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { ALL_PATH_ABILITIES } from "@/data/abilities/paths";
import { RACE_ABILITY_BOOK_BY_ID } from "@/data/abilities/races/raceAbilityBook";
import { RACE_NAME } from "@/data/races";
import type { Ability } from "@/types/schemas";

export type SourceCategory = "race" | "origin" | "path" | "school" | "custom";

export interface AbilityCatalogEntry {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  sourceLabel: string;
  sourceCategory: SourceCategory;
}

export interface ResolvedAbility {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  hasHelperNote: boolean;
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
      sourceLabel: school.name,
      sourceCategory: "school",
    });
  }
}

// Race and origin abilities
for (const [raceId, raceBook] of Object.entries(RACE_ABILITY_BOOK_BY_ID)) {
  const raceName = RACE_NAME[raceId as keyof typeof RACE_NAME] ?? raceId;
  for (const ability of raceBook.baseAbilities) {
    if (!ability.id) continue;
    registerAbility(ability.id, {
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: 0,
      sourceLabel: raceName,
      sourceCategory: "race",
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
        sourceLabel: origin.originName,
        sourceCategory: "origin",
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
      sourceLabel: "Ścieżka",
      sourceCategory: "path",
    });
  }
}

export const getAbilityCatalogEntryById = (
  abilityId: string | undefined,
): AbilityCatalogEntry | null => {
  if (!abilityId) return null;
  return ABILITY_REGISTRY_BY_ID[abilityId] ?? null;
};

const normalizeNonNegative = (value: number | undefined): number => {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
};

export const resolveAbility = (ability: Ability): ResolvedAbility => {
  const catalogEntry = getAbilityCatalogEntryById(ability.abilityId);

  return {
    abilityId: ability.abilityId,
    name: ability.name ?? catalogEntry?.name ?? "",
    description: ability.description ?? catalogEntry?.description ?? "",
    isPassive: ability.isPassive ?? catalogEntry?.isPassive ?? false,
    puCost: normalizeNonNegative(ability.puCost ?? catalogEntry?.puCost ?? 0),
    hasHelperNote: ability.hasHelperNote ?? false,
    helperNote: ability.helperNote ?? "",
    source: ability.source ?? catalogEntry?.sourceLabel ?? "",
    sourceCategory: catalogEntry?.sourceCategory ?? "custom",
  };
};
