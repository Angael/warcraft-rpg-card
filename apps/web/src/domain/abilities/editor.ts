/**
 * Why: the ability editor's data rules. Catalog abilities are stored as their
 * id only (no overrides, the rules and the engine give the text); a player's
 * or GM's change goes into the ability's note. Only a custom ability (no
 * `abilityId`) has an editable name, description, type and cost.
 * Use in: AbilityEditorModal, EmptyAbilitiesState, the ability card's note.
 * Keep out: store access and UI.
 */
import { resolveAbility } from "@/domain/abilities/handbookAbilities";
import type { Ability } from "@/types/schemas";

/** The editable fields of a custom ability. */
export interface AbilityDraft {
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
}

export const createEmptyAbilityDraft = (): AbilityDraft => ({
  name: "",
  description: "",
  isPassive: false,
  puCost: 0,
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

/** A custom ability can be edited; a catalog one only gets a note. */
export const isCustomAbility = (ability: Ability): boolean =>
  !ability.abilityId;

export const toAbilityDraft = (ability: Ability): AbilityDraft => {
  const resolved = resolveAbility(ability);
  return {
    name: resolved.name,
    description: resolved.description,
    isPassive: resolved.isPassive,
    puCost: resolved.puCost,
  };
};

/** A catalog ability the player adds from a book: bought, id only. */
export const catalogAbility = (abilityId: string): Ability => ({
  abilityId,
  bought: true,
  grantedBySourceIds: [],
});

/** The stored form of a custom ability; keeps the existing entry's note and ownership. */
export const toStoredCustomAbility = (
  draft: AbilityDraft,
  existingAbility?: Ability,
): Ability => ({
  name: draft.name.trim() || undefined,
  description: draft.description.trim() || undefined,
  isPassive: draft.isPassive,
  puCost: Math.max(0, draft.puCost),
  bought: existingAbility?.bought ?? true,
  grantedBySourceIds: existingAbility?.grantedBySourceIds ?? [],
  ...(existingAbility?.helperNote
    ? { helperNote: existingAbility.helperNote }
    : {}),
});

/** The ability with its note set; an empty note removes it. */
export const withAbilityNote = (ability: Ability, note: string): Ability => {
  const { helperNote: _old, ...rest } = ability;
  const trimmed = note.trim();
  return trimmed ? { ...rest, helperNote: trimmed } : rest;
};
