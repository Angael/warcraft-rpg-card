import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/data/alchemy";
import {
  applyDerivedFields,
  getMinGrantedSkillRank,
  normalizeHealthCurrentValue,
  normalizeNonNegativeValue,
  normalizeResourceValue,
  withAlwaysKnownAlchemyRecipeIds,
} from "@/domain/character/persistence";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type {
  Ability,
  ArmorPiece,
  Item,
  PermanentBonus,
  Resource,
  Weapon,
} from "@/types/schemas";

type TrackedResourceKey = "health" | "energy" | "stamina";
type AlchemyInventoryItemKind = "ingredient" | "potion";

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

const buildAlchemyInventoryItemName = (
  kind: AlchemyInventoryItemKind,
  label: string,
): string =>
  kind === "ingredient" ? `Składnik: ${label}` : `Mikstura: ${label}`;

const syncInventoryQuantityForAlchemyItem = (
  items: readonly Item[],
  kind: AlchemyInventoryItemKind,
  itemId: string,
  label: string,
  quantity: number,
  weight: number,
): Item[] => {
  const targetName = buildAlchemyInventoryItemName(kind, label);
  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const description = `Auto-sync alchemii (${itemId})`;
  const existingIndex = items.findIndex((entry) => entry.name === targetName);

  if (normalizedQuantity <= 0) {
    if (existingIndex < 0) return [...items];
    return removeAtIndex(items, existingIndex);
  }

  const nextItem: Item = {
    name: targetName,
    quantity: normalizedQuantity,
    weight,
    description,
  };
  if (existingIndex < 0) return [...items, nextItem];
  return replaceAtIndex(items, existingIndex, nextItem);
};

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

export const updateOtherResource = (
  character: Character,
  updates: Partial<{ name: string; current: number; max: number }>,
): Character => ({
  ...character,
  resources: {
    ...character.resources,
    other: { ...character.resources.other, ...updates },
  },
});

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

export const addWeapon = (character: Character, weapon: Weapon): Character => ({
  ...character,
  weapons: [...character.weapons, weapon],
});

export const updateWeapon = (
  character: Character,
  index: number,
  weapon: Weapon,
): Character => ({
  ...character,
  weapons: replaceAtIndex(character.weapons, index, weapon),
});

export const removeWeapon = (
  character: Character,
  index: number,
): Character => ({
  ...character,
  weapons: removeAtIndex(character.weapons, index),
});

export const addArmor = (
  character: Character,
  armor: ArmorPiece,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    armor: [...character.equipment.armor, armor],
  },
});

export const updateArmor = (
  character: Character,
  index: number,
  armor: ArmorPiece,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    armor: replaceAtIndex(character.equipment.armor, index, armor),
  },
});

export const removeArmor = (
  character: Character,
  index: number,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    armor: removeAtIndex(character.equipment.armor, index),
  },
});

export const addItem = (character: Character, item: Item): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    items: [...character.equipment.items, item],
  },
});

export const updateItem = (
  character: Character,
  index: number,
  item: Item,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    items: replaceAtIndex(character.equipment.items, index, item),
  },
});

export const removeItem = (character: Character, index: number): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    items: removeAtIndex(character.equipment.items, index),
  },
});

export const updateCurrency = (
  character: Character,
  currency: Partial<{ gold: number; silver: number; copper: number }>,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    currency: { ...character.equipment.currency, ...currency },
  },
});

export const updateInventoryNotes = (
  character: Character,
  notes: string,
): Character => ({
  ...character,
  equipment: {
    ...character.equipment,
    inventoryNotes: notes,
  },
});

export const setAlchemyIngredientStock = (
  character: Character,
  ingredientId: string,
  quantity: number,
): Character => {
  const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
  if (!ingredient) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const ingredientStockById = {
    ...character.alchemy.ingredientStockById,
    [ingredientId]: normalizedQuantity,
  };
  if (normalizedQuantity <= 0) {
    delete ingredientStockById[ingredientId];
  }

  return applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      ingredientStockById,
    },
    equipment: {
      ...character.equipment,
      items: syncInventoryQuantityForAlchemyItem(
        character.equipment.items,
        "ingredient",
        ingredient.id,
        ingredient.name,
        normalizedQuantity,
        0.05,
      ),
    },
  });
};

export const setAlchemyBrewedPotionStock = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const brewedPotionStockByRecipeId = {
    ...character.alchemy.brewedPotionStockByRecipeId,
    [recipeId]: normalizedQuantity,
  };
  if (normalizedQuantity <= 0) {
    delete brewedPotionStockByRecipeId[recipeId];
  }

  return applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      brewedPotionStockByRecipeId,
    },
    equipment: {
      ...character.equipment,
      items: syncInventoryQuantityForAlchemyItem(
        character.equipment.items,
        "potion",
        recipe.id,
        recipe.name,
        normalizedQuantity,
        recipe.weight ?? 0.25,
      ),
    },
  });
};

export const brewAlchemyRecipe = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const normalizedQuantity = Math.max(1, Math.floor(quantity));
  const ingredientStockById = { ...character.alchemy.ingredientStockById };
  const brewedPotionStockByRecipeId = {
    ...character.alchemy.brewedPotionStockByRecipeId,
  };
  let items = [...character.equipment.items];

  for (const entry of recipe.ingredients) {
    const sourceRecipe = ALCHEMY_RECIPES_BY_ID[entry.ingredientId];
    if (sourceRecipe) {
      const previousPotion =
        brewedPotionStockByRecipeId[entry.ingredientId] ?? 0;
      const nextPotion = Math.max(
        0,
        previousPotion - entry.amount * normalizedQuantity,
      );
      if (nextPotion <= 0)
        delete brewedPotionStockByRecipeId[entry.ingredientId];
      else brewedPotionStockByRecipeId[entry.ingredientId] = nextPotion;

      items = syncInventoryQuantityForAlchemyItem(
        items,
        "potion",
        sourceRecipe.id,
        sourceRecipe.name,
        nextPotion,
        sourceRecipe.weight ?? 0.25,
      );
      continue;
    }

    const previousIngredient = ingredientStockById[entry.ingredientId] ?? 0;
    const nextIngredient = Math.max(
      0,
      previousIngredient - entry.amount * normalizedQuantity,
    );
    if (nextIngredient <= 0) delete ingredientStockById[entry.ingredientId];
    else ingredientStockById[entry.ingredientId] = nextIngredient;

    const ingredient = ALCHEMY_INGREDIENTS_BY_ID[entry.ingredientId];
    if (!ingredient) continue;
    items = syncInventoryQuantityForAlchemyItem(
      items,
      "ingredient",
      ingredient.id,
      ingredient.name,
      nextIngredient,
      0.05,
    );
  }

  brewedPotionStockByRecipeId[recipe.id] =
    (brewedPotionStockByRecipeId[recipe.id] ?? 0) + normalizedQuantity;
  items = syncInventoryQuantityForAlchemyItem(
    items,
    "potion",
    recipe.id,
    recipe.name,
    brewedPotionStockByRecipeId[recipe.id],
    recipe.weight ?? 0.25,
  );

  return applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      brewedPotionStockByRecipeId,
      ingredientStockById,
    },
    equipment: {
      ...character.equipment,
      items,
    },
  });
};

export const addAlchemyHerbalismPrepSpent = (
  character: Character,
  amount: number,
): Character =>
  applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      herbalismPrepSpentTotal:
        character.alchemy.herbalismPrepSpentTotal +
        Math.max(0, Math.floor(amount)),
    },
  });

export const setAlchemyHerbalismPrepSpentTotal = (
  character: Character,
  amount: number,
): Character =>
  applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      herbalismPrepSpentTotal: Math.max(0, Math.floor(amount)),
    },
  });

export const updateAlchemyPreparationPoints = (
  character: Character,
  points: number,
): Character =>
  applyDerivedFields({
    ...character,
    alchemy: {
      ...character.alchemy,
      alchemyPreparationPoints: Math.max(0, Math.floor(points || 0)),
    },
  });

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

export const updateBumBonusFromEquipment = (
  character: Character,
  value: number,
): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    bumBonusFromEquipment: normalizeResourceValue(value),
  },
});
