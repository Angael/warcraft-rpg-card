/**
 * Why: the ability editor's data rules. Catalog abilities are stored as their
 * id only (no overrides, the rules and the engine give the text); a player's
 * or GM's change goes into the ability's note. Only a custom ability (no
 * `abilityId`) has an editable name, description, type and cost.
 * Use in: AbilityEditorModal, the ability card's note.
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

export const toAbilityDraft = (ability: Ability): AbilityDraft => {
  const resolved = resolveAbility(ability);
  return {
    name: resolved.name,
    description: resolved.description,
    isPassive: resolved.isPassive,
    puCost: resolved.puCost,
  };
};

/** A catalog ability the player adds from a book: bought, with the level its "Awanse" count from. */
export const catalogAbility = (
  abilityId: string,
  takenAtLevel: number,
): Ability => ({
  abilityId,
  bought: true,
  takenAtLevel,
  grantedBySourceIds: [],
});

/** The stored form of a custom ability; keeps the existing entry's note, star and ownership. */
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
  ...(existingAbility?.favorite ? { favorite: true } : {}),
});

/** The ability with its note set; an empty note removes it. */
export const withAbilityNote = (ability: Ability, note: string): Ability => {
  const { helperNote: _old, ...rest } = ability;
  const trimmed = note.trim();
  return trimmed ? { ...rest, helperNote: trimmed } : rest;
};
