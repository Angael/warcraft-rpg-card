/**
 * Why: gathered plants and brewed potions are ordinary items of the inventory, linked to the handbook by
 * `GearItem.alchemyId`. Their name, picture, weight and text always come from here, never from the save.
 * Use in: createGear, the inventory row and the alchemy stock (domain/character/alchemyStock.ts).
 * Keep out: how many the character has.
 */
import type { GearType } from "@/types/schemas";
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "./handbookAlchemy";

export interface AlchemyItem {
  kind: "ingredient" | "potion";
  name: string;
  type: GearType;
  weight: number;
  imageSrc: string;
  text: string;
}

/** Of any gathered plant (handbook: 0,05 j.). */
export const INGREDIENT_WEIGHT = 0.05;

export function alchemyItem(id: string): AlchemyItem | undefined {
  const recipe = ALCHEMY_RECIPES_BY_ID[id];
  if (recipe)
    return {
      kind: "potion",
      name: recipe.name,
      type: "potion",
      weight: recipe.weight,
      imageSrc: recipe.imageSrc,
      text: recipe.effect,
    };
  const ingredient = ALCHEMY_INGREDIENTS_BY_ID[id];
  return (
    ingredient && {
      kind: "ingredient",
      name: ingredient.name,
      type: "other",
      weight: INGREDIENT_WEIGHT,
      imageSrc: ingredient.imageSrc,
      text: ingredient.sourceExcerpt,
    }
  );
}
