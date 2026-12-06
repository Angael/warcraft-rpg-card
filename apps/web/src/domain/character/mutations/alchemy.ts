/** Updates the live character's alchemy collection, inventory, and preparation pool. */
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/domain/alchemy/handbookAlchemy";
import { withAlwaysKnownAlchemyRecipeIds } from "@/domain/character/alchemyRecipes";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import { canLearnAlchemyRecipe } from "@/lib/alchemy/access";
import { calculateAlchemyPreparationPoints } from "@/lib/calculations";
import type { Character } from "@/types/character";
import type { Item } from "@/types/schemas";
import { produce } from "immer";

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
  const existingIndex = items.findIndex(
    (entry) => entry.description === description,
  );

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

export const setAlchemyRecipeKnown = (
  character: Character,
  recipeId: string,
  known: boolean,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;
  if (!known && recipe.puCost === 0) return character;
  if (
    known &&
    !character.alchemy.knownRecipeIds.includes(recipeId) &&
    !canLearnAlchemyRecipe(character, recipeId)
  ) {
    return character;
  }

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

export const setAlchemyIngredientStock = (
  character: Character,
  ingredientId: string,
  quantity: number,
): Character => {
  const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
  if (!ingredient) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  return produce(character, (draft) => {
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
};

export const setAlchemyBrewedPotionStock = (
  character: Character,
  recipeId: string,
  quantity: number,
): Character => {
  const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
  if (!recipe) return character;

  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  return produce(character, (draft) => {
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
      recipe.weight,
    );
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
  return produce(character, (draft) => {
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
          sourceRecipe.weight,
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
      recipe.weight,
    );
  });
};

export const addAlchemyHerbalismPrepSpent = (
  character: Character,
  amount: number,
): Character =>
  produce(character, (draft) => {
    draft.alchemy.herbalismPrepSpentTotal += Math.max(0, Math.floor(amount));
  });

export const setAlchemyHerbalismPrepSpentTotal = (
  character: Character,
  amount: number,
): Character =>
  produce(character, (draft) => {
    draft.alchemy.herbalismPrepSpentTotal = Math.max(0, Math.floor(amount));
  });

export const updateAlchemyPreparationPoints = (
  character: Character,
  points: number,
): Character => {
  const max = calculateAlchemyPreparationPoints(
    deriveCharacter(character).characteristics.INT.total,
    grantedPathOptionIds(character),
  );
  return produce(character, (draft) => {
    draft.alchemy.alchemyPreparationPoints = Math.min(
      Math.max(0, max),
      Math.max(0, Math.floor(points || 0)),
    );
  });
};
