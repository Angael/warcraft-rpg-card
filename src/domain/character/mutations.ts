import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import {
  getMinGrantedSkillRank,
  normalizeHealthCurrentValue,
  normalizeNonNegativeValue,
  normalizeResourceValue,
  withAlwaysKnownAlchemyRecipeIds,
} from "@/domain/character/persistence";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { Ability, PermanentBonus, Resource } from "@/types/schemas";

type TrackedResourceKey = "health" | "energy" | "stamina";

const replaceAtIndex = <T>(
  items: readonly T[],
  index: number,
  next: T,
): T[] => {
  const updated = [...items];
  updated[index] = next;
  return updated;
};

const removeAtIndex = <T>(items: readonly T[], index: number): T[] =>
  items.filter((_, itemIndex) => itemIndex !== index);

export const updateTrackedResource = (
  character: Character,
  resource: TrackedResourceKey,
  updates: Partial<Resource>,
): Character => {
  const normalizedUpdates: Partial<Resource> = { ...updates };
  const currentMax =
    updates.max !== undefined
      ? normalizeResourceValue(updates.max)
      : character.resources[resource].max;

  if (updates.current !== undefined) {
    normalizedUpdates.current =
      resource === "health"
        ? normalizeHealthCurrentValue(updates.current, currentMax)
        : normalizeResourceValue(updates.current);
  }

  if (updates.max !== undefined) {
    normalizedUpdates.max = currentMax;
  }

  return {
    ...character,
    resources: {
      ...character.resources,
      [resource]: {
        ...character.resources[resource],
        ...normalizedUpdates,
      },
    },
  };
};

export const updatePreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxPreparationPoints,
  );

  return {
    ...character,
    resources: {
      ...character.resources,
      preparationPoints: Math.min(normalizedPoints, maxPoints),
    },
  };
};

export const updateDestinyPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxDestinyPoints,
  );

  return {
    ...character,
    resources: {
      ...character.resources,
      destinyPoints: Math.min(normalizedPoints, maxPoints),
    },
  };
};

export const updateEnergyResourceName = (
  character: Character,
  name: string,
): Character => {
  const trimmedName = name.trim();
  const nextName = trimmedName.length > 0 ? trimmedName : "Energia";
  const shouldResetCurrentToZero =
    nextName.toLocaleLowerCase("pl-PL") === "gniew";

  return {
    ...character,
    resources: {
      ...character.resources,
      energyName: nextName,
      energy: {
        ...character.resources.energy,
        current: shouldResetCurrentToZero
          ? 0
          : character.resources.energy.current,
      },
    },
  };
};

export const setSkillRank = (
  character: Character,
  key: string,
  rank: number,
): Character => {
  const reference = getSkillReferenceByKey(key);
  if (!reference) return character;

  const minGrantedRank = getMinGrantedSkillRank(character.grantLedger, key);
  const normalizedRank = Math.max(
    minGrantedRank,
    Math.max(0, Math.floor(Number(rank) || 0)),
  );

  return {
    ...character,
    skills: {
      ...character.skills,
      [key]: { rank: normalizedRank },
    },
  };
};

export const setAlchemyRecipeKnown = (
  character: Character,
  recipeId: string,
  known: boolean,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;
  if (!known && recipe.puCost === 0) return character;

  const previous = character.alchemy.knownRecipeIds;
  const knownRecipeIds = withAlwaysKnownAlchemyRecipeIds(
    known
      ? previous.includes(recipeId)
        ? previous
        : [...previous, recipeId]
      : previous.filter((id) => id !== recipeId),
  );

  return {
    ...character,
    alchemy: {
      ...character.alchemy,
      knownRecipeIds,
    },
  };
};

export const addAbility = (
  character: Character,
  ability: Ability,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: [...character.abilities.abilities, ability],
  },
});

export const updateAbility = (
  character: Character,
  index: number,
  ability: Ability,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: replaceAtIndex(character.abilities.abilities, index, ability),
  },
});

export const removeAbility = (
  character: Character,
  index: number,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: removeAtIndex(character.abilities.abilities, index),
  },
});

export const addPermanentBonus = (
  character: Character,
  bonus: PermanentBonus,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    permanentBonuses: [...character.abilities.permanentBonuses, bonus],
  },
});

export const updatePermanentBonus = (
  character: Character,
  index: number,
  bonus: PermanentBonus,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    permanentBonuses: replaceAtIndex(
      character.abilities.permanentBonuses,
      index,
      bonus,
    ),
  },
});

export const removePermanentBonus = (
  character: Character,
  index: number,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    permanentBonuses: removeAtIndex(
      character.abilities.permanentBonuses,
      index,
    ),
  },
});
