import {
  getAbilityCatalogEntryById,
  resolveAbility,
} from "@/lib/abilityCatalog";
import type { Ability } from "@/types/schemas";

export interface AbilityDraft {
  abilityId: string | undefined;
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
  hasHelperNote: boolean;
  helperNote: string;
}

export const createEmptyAbilityDraft = (): AbilityDraft => ({
  abilityId: undefined,
  name: "",
  description: "",
  isPassive: false,
  puCost: 0,
  hasHelperNote: false,
  helperNote: "",
});

const normalizeAbilityName = (name: string): string =>
  name.trim().toLocaleLowerCase("pl-PL");

const normalizeAbilityLookup = (name: string): string =>
  normalizeAbilityName(name).replace(/[„”"'`]/g, "");

export const getAbilityIdentityKey = (
  abilityId: string | undefined,
  name: string,
): string => {
  if (abilityId?.trim()) return `id:${abilityId}`;
  return `name:${normalizeAbilityLookup(name)}`;
};

export const toAbilityDraft = (ability: Ability): AbilityDraft => {
  const resolved = resolveAbility(ability);
  return {
    abilityId: ability.abilityId,
    name: resolved.name,
    description: resolved.description,
    isPassive: resolved.isPassive,
    puCost: resolved.puCost,
    hasHelperNote: resolved.hasHelperNote,
    helperNote: resolved.helperNote,
  };
};

export const toStoredAbility = (
  draft: AbilityDraft,
  existingAbility?: Ability,
): Ability => {
  const abilityId = draft.abilityId?.trim() ? draft.abilityId : undefined;
  const catalogEntry = getAbilityCatalogEntryById(abilityId);
  const helperNote = draft.helperNote.trim();

  return {
    abilityId,
    name:
      catalogEntry && draft.name === catalogEntry.name
        ? undefined
        : draft.name.trim() || undefined,
    description:
      catalogEntry && draft.description === catalogEntry.description
        ? undefined
        : draft.description.trim() || undefined,
    isPassive:
      catalogEntry && draft.isPassive === catalogEntry.isPassive
        ? undefined
        : draft.isPassive,
    puCost:
      catalogEntry && draft.puCost === catalogEntry.puCost
        ? undefined
        : draft.puCost,
    bought: existingAbility?.bought ?? true,
    grantedBySourceIds: existingAbility?.grantedBySourceIds ?? [],
    hasHelperNote: draft.hasHelperNote ? true : undefined,
    helperNote:
      draft.hasHelperNote && helperNote.length > 0 ? helperNote : undefined,
  };
};

export const isModifiedOrCustomAbility = (ability: Ability): boolean =>
  ability.abilityId === undefined ||
  ability.name !== undefined ||
  ability.description !== undefined ||
  ability.isPassive !== undefined ||
  ability.puCost !== undefined ||
  ability.hasHelperNote !== undefined ||
  ability.helperNote !== undefined;

export const getNonStandardAbilityParts = (ability: Ability): string[] => {
  const parts: string[] = [];
  if (ability.abilityId === undefined) {
    parts.push("własna definicja");
  }
  if (ability.name !== undefined) parts.push("nazwa");
  if (ability.description !== undefined) parts.push("opis");
  if (ability.isPassive !== undefined) parts.push("typ");
  if (ability.puCost !== undefined) parts.push("koszt PU");
  if (ability.hasHelperNote !== undefined || ability.helperNote !== undefined) {
    parts.push("notatka");
  }
  return parts;
};

export const isDraftModifiedFromCatalog = (draft: AbilityDraft): boolean => {
  const catalogEntry = getAbilityCatalogEntryById(draft.abilityId);
  if (!catalogEntry) return false;
  return (
    draft.name !== catalogEntry.name ||
    draft.description !== catalogEntry.description ||
    draft.isPassive !== catalogEntry.isPassive ||
    draft.puCost !== catalogEntry.puCost ||
    draft.hasHelperNote !== false ||
    draft.helperNote !== ""
  );
};
