import { ALCHEMY_INGREDIENTS, ALCHEMY_RECIPES } from "@/data/alchemy";
import { createDefaultCharacterAlchemyState } from "@/types/alchemy";
import { describe, expect, it } from "vitest";
import { calculateAlchemyStockWeight, validateBrewIngredients } from "./engine";

describe("alchemy engine", () => {
  it("validates missing ingredients for brew", () => {
    const alchemy = createDefaultCharacterAlchemyState();
    alchemy.ingredientStockById["ingredient:korzen_ziemny"] = 1;

    const result = validateBrewIngredients(
      alchemy,
      "recipe:1:mniejsza_mikstura_energii",
      1,
    );

    expect(result.ok).toBe(false);
    expect(result.missing).toEqual([
      {
        ingredientId: "ingredient:korzen_ziemny",
        required: 2,
        available: 1,
      },
    ]);
  });

  it("accepts recipe ingredient inputs from brewed potion stock", () => {
    const alchemy = createDefaultCharacterAlchemyState();
    alchemy.brewedPotionStockByRecipeId["recipe:1:mniejsza_mikstura_energii"] =
      1;
    alchemy.ingredientStockById["ingredient:krolewski_mago_kwiat"] = 1;

    const result = validateBrewIngredients(
      alchemy,
      "recipe:2:mikstura_energii",
      1,
    );

    expect(result.ok).toBe(true);
    expect(result.missing).toHaveLength(0);
  });

  it("weighs structured stock: potions 0.25 j., plants 0.05 j.", () => {
    const state = createDefaultCharacterAlchemyState();
    state.ingredientStockById[Object.values(ALCHEMY_INGREDIENTS)[0].id] = 10;
    state.brewedPotionStockByRecipeId[Object.values(ALCHEMY_RECIPES)[0].id] = 3;
    expect(calculateAlchemyStockWeight(state)).toBe(1.25);
  });
});
