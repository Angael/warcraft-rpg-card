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
import { produce } from "immer";

type TrackedResourceKey = "health" | "energy" | "stamina";
type AlchemyInventoryItemKind = "ingredient" | "potion";

const buildAlchemyInventoryItemName = (
  kind: AlchemyInventoryItemKind,
  label: string,
): string =>
  kind === "ingredient" ? `Składnik: ${label}` : `Mikstura: ${label}`;

const syncInventoryQuantityForAlchemyItem = (
  items: Item[],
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

  return produce(items, (draft) => {
    if (normalizedQuantity <= 0) {
      if (existingIndex >= 0) draft.splice(existingIndex, 1);
      return;
    }

    const nextItem: Item = {
      name: targetName,
      quantity: normalizedQuantity,
      weight,
      description,
    };
    if (existingIndex < 0) {
      draft.push(nextItem);
      return;
    }
    draft[existingIndex] = nextItem;
  });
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

  return produce(character, (draft) => {
    Object.assign(draft.resources[resource], normalizedUpdates);
  });
};

export const updatePreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxPreparationPoints,
  );

  return produce(character, (draft) => {
    draft.resources.preparationPoints = Math.min(normalizedPoints, maxPoints);
  });
};

export const updateDestinyPoints = (
  character: Character,
  points: number,
): Character => {
  const normalizedPoints = normalizeResourceValue(points);
  const maxPoints = normalizeNonNegativeValue(
    character.resources.maxDestinyPoints,
  );

  return produce(character, (draft) => {
    draft.resources.destinyPoints = Math.min(normalizedPoints, maxPoints);
  });
};

export const updateEnergyResourceName = (
  character: Character,
  name: string,
): Character => {
  const trimmedName = name.trim();
  const nextName = trimmedName.length > 0 ? trimmedName : "Energia";
  const shouldResetCurrentToZero =
    nextName.toLocaleLowerCase("pl-PL") === "gniew";

  return produce(character, (draft) => {
    draft.resources.energyName = nextName;
    if (shouldResetCurrentToZero) {
      draft.resources.energy.current = 0;
    }
  });
};

export const updateOtherResource = (
  character: Character,
  updates: Partial<{ name: string; current: number; max: number }>,
): Character =>
  produce(character, (draft) => {
    Object.assign(draft.resources.other, updates);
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

  return produce(character, (draft) => {
    draft.skills[key] = { rank: normalizedRank };
  });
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

  return produce(character, (draft) => {
    draft.alchemy.knownRecipeIds = knownRecipeIds;
  });
};

export const addWeapon = (character: Character, weapon: Weapon): Character =>
  produce(character, (draft) => {
    draft.weapons.push(weapon);
  });

export const updateWeapon = (
  character: Character,
  index: number,
  weapon: Weapon,
): Character =>
  produce(character, (draft) => {
    draft.weapons[index] = weapon;
  });

export const removeWeapon = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.weapons.splice(index, 1);
  });

export const addArmor = (character: Character, armor: ArmorPiece): Character =>
  produce(character, (draft) => {
    draft.equipment.armor.push(armor);
  });

export const updateArmor = (
  character: Character,
  index: number,
  armor: ArmorPiece,
): Character =>
  produce(character, (draft) => {
    draft.equipment.armor[index] = armor;
  });

export const removeArmor = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.equipment.armor.splice(index, 1);
  });

export const addItem = (character: Character, item: Item): Character =>
  produce(character, (draft) => {
    draft.equipment.items.push(item);
  });

export const updateItem = (
  character: Character,
  index: number,
  item: Item,
): Character =>
  produce(character, (draft) => {
    draft.equipment.items[index] = item;
  });

export const removeItem = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.equipment.items.splice(index, 1);
  });

export const updateCurrency = (
  character: Character,
  currency: Partial<{ gold: number; silver: number; copper: number }>,
): Character =>
  produce(character, (draft) => {
    Object.assign(draft.equipment.currency, currency);
  });

export const updateInventoryNotes = (
  character: Character,
  notes: string,
): Character =>
  produce(character, (draft) => {
    draft.equipment.inventoryNotes = notes;
  });

export const setAlchemyIngredientStock = (
  character: Character,
  ingredientId: string,
  quantity: number,
): Character => {
  const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
  if (!ingredient) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const nextCharacter = produce(character, (draft) => {
    if (normalizedQuantity <= 0) {
      delete draft.alchemy.ingredientStockById[ingredientId];
    } else {
      draft.alchemy.ingredientStockById[ingredientId] = normalizedQuantity;
    }

    draft.equipment.items = syncInventoryQuantityForAlchemyItem(
      draft.equipment.items,
      "ingredient",
      ingredient.id,
      ingredient.name,
      normalizedQuantity,
      0.05,
    );
  });

  return applyDerivedFields(nextCharacter);
};

export const setAlchemyBrewedPotionStock = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const nextCharacter = produce(character, (draft) => {
    if (normalizedQuantity <= 0) {
      delete draft.alchemy.brewedPotionStockByRecipeId[recipeId];
    } else {
      draft.alchemy.brewedPotionStockByRecipeId[recipeId] = normalizedQuantity;
    }

    draft.equipment.items = syncInventoryQuantityForAlchemyItem(
      draft.equipment.items,
      "potion",
      recipe.id,
      recipe.name,
      normalizedQuantity,
      recipe.weight ?? 0.25,
    );
  });

  return applyDerivedFields(nextCharacter);
};

export const brewAlchemyRecipe = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const normalizedQuantity = Math.max(1, Math.floor(quantity));
  const nextCharacter = produce(character, (draft) => {
    for (const entry of recipe.ingredients) {
      const sourceRecipe = ALCHEMY_RECIPES_BY_ID[entry.ingredientId];
      if (sourceRecipe) {
        const previousPotion =
          draft.alchemy.brewedPotionStockByRecipeId[entry.ingredientId] ?? 0;
        const nextPotion = Math.max(
          0,
          previousPotion - entry.amount * normalizedQuantity,
        );
        if (nextPotion <= 0) {
          delete draft.alchemy.brewedPotionStockByRecipeId[entry.ingredientId];
        } else {
          draft.alchemy.brewedPotionStockByRecipeId[entry.ingredientId] =
            nextPotion;
        }

        draft.equipment.items = syncInventoryQuantityForAlchemyItem(
          draft.equipment.items,
          "potion",
          sourceRecipe.id,
          sourceRecipe.name,
          nextPotion,
          sourceRecipe.weight ?? 0.25,
        );
        continue;
      }

      const previousIngredient =
        draft.alchemy.ingredientStockById[entry.ingredientId] ?? 0;
      const nextIngredient = Math.max(
        0,
        previousIngredient - entry.amount * normalizedQuantity,
      );
      if (nextIngredient <= 0) {
        delete draft.alchemy.ingredientStockById[entry.ingredientId];
      } else {
        draft.alchemy.ingredientStockById[entry.ingredientId] = nextIngredient;
      }

      const ingredient = ALCHEMY_INGREDIENTS_BY_ID[entry.ingredientId];
      if (!ingredient) continue;
      draft.equipment.items = syncInventoryQuantityForAlchemyItem(
        draft.equipment.items,
        "ingredient",
        ingredient.id,
        ingredient.name,
        nextIngredient,
        0.05,
      );
    }

    draft.alchemy.brewedPotionStockByRecipeId[recipe.id] =
      (draft.alchemy.brewedPotionStockByRecipeId[recipe.id] ?? 0) +
      normalizedQuantity;
    draft.equipment.items = syncInventoryQuantityForAlchemyItem(
      draft.equipment.items,
      "potion",
      recipe.id,
      recipe.name,
      draft.alchemy.brewedPotionStockByRecipeId[recipe.id],
      recipe.weight ?? 0.25,
    );
  });

  return applyDerivedFields(nextCharacter);
};

export const addAlchemyHerbalismPrepSpent = (
  character: Character,
  amount: number,
): Character =>
  applyDerivedFields(
    produce(character, (draft) => {
      draft.alchemy.herbalismPrepSpentTotal += Math.max(0, Math.floor(amount));
    }),
  );

export const setAlchemyHerbalismPrepSpentTotal = (
  character: Character,
  amount: number,
): Character =>
  applyDerivedFields(
    produce(character, (draft) => {
      draft.alchemy.herbalismPrepSpentTotal = Math.max(0, Math.floor(amount));
    }),
  );

export const updateAlchemyPreparationPoints = (
  character: Character,
  points: number,
): Character =>
  applyDerivedFields(
    produce(character, (draft) => {
      draft.alchemy.alchemyPreparationPoints = Math.max(
        0,
        Math.floor(points || 0),
      );
    }),
  );

export const addAbility = (character: Character, ability: Ability): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities.push(ability);
  });

export const updateAbility = (
  character: Character,
  index: number,
  ability: Ability,
): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities[index] = ability;
  });

export const removeAbility = (character: Character, index: number): Character =>
  produce(character, (draft) => {
    draft.abilities.abilities.splice(index, 1);
  });

export const addPermanentBonus = (
  character: Character,
  bonus: PermanentBonus,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses.push(bonus);
  });

export const updatePermanentBonus = (
  character: Character,
  index: number,
  bonus: PermanentBonus,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses[index] = bonus;
  });

export const removePermanentBonus = (
  character: Character,
  index: number,
): Character =>
  produce(character, (draft) => {
    draft.abilities.permanentBonuses.splice(index, 1);
  });

export const updateBumBonusFromEquipment = (
  character: Character,
  value: number,
): Character =>
  produce(character, (draft) => {
    draft.abilities.bumBonusFromEquipment = normalizeResourceValue(value);
  });
