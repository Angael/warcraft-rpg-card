import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import type { Ability } from "@/types/schemas";

export interface AbilityCatalogEntry {
  id: string;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
}

export interface ResolvedAbility {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  hasHelperNote: boolean;
  helperNote: string;
  pathBadge: string;
}

const CLASS_ABILITY_BY_ID: Record<string, AbilityCatalogEntry> = {};

for (const school of Object.values(ABILITY_SCHOOLS_BY_ID)) {
  for (const ability of Object.values(school.abilities)) {
    CLASS_ABILITY_BY_ID[ability.id] = {
      id: ability.id,
      name: ability.name,
      description: ability.description,
      isPassive: ability.isPassive,
      puCost: ability.puCost,
    };
  }
}

export const getAbilityCatalogEntryById = (
  abilityId: string | undefined,
): AbilityCatalogEntry | null => {
  if (!abilityId) return null;
  return CLASS_ABILITY_BY_ID[abilityId] ?? null;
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
    pathBadge: ability.pathBadge ?? "",
  };
};
