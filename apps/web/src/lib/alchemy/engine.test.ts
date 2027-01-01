import { characterLoad } from "@/domain/character/combatSummary";
import { createGear } from "@/domain/character/gear";
import { createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { validateBrewIngredients } from "./engine";

const stock = (alchemyId: string, count: number, carriedBy?: string) =>
  createGear({ name: "", alchemyId, count, carriedBy });

it("says what is missing for a brew; a mount's bags do not count", () => {
  const gear = [
    stock("ingredient:korzen_ziemny", 1),
    stock("ingredient:korzen_ziemny", 9, "horse"),
  ];
  expect(
    validateBrewIngredients(gear, "recipe:mniejsza_mikstura_energii", 1),
  ).toEqual({
    ok: false,
    missing: [
      { ingredientId: "ingredient:korzen_ziemny", required: 2, available: 1 },
    ],
  });
});

it("accepts a potion as an ingredient", () => {
  const gear = [
    stock("recipe:mniejsza_mikstura_energii", 1),
    stock("ingredient:krolewski_mago_kwiat", 1),
  ];
  expect(validateBrewIngredients(gear, "recipe:mikstura_energii", 1)).toEqual({
    ok: true,
    missing: [],
  });
});

it("weighs potions 0.25 j. and plants 0.05 j.", () => {
  const gear = [
    stock("ingredient:korzen_ziemny", 10),
    stock("recipe:mikstura_prawdziwego_spokoju", 2),
  ];
  expect(characterLoad({ ...createDefaultCharacter(), gear })).toBe(1);
});
