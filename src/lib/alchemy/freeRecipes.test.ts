import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import {
  calculateAlchemyRecipePuSpending,
  getAlchemyFreeRecipeSlots,
} from "./freeRecipes";

describe("alchemy free recipes", () => {
  it("reads free slots from grant ledger", () => {
    const character = createDefaultCharacter();
    character.grantLedger.alchemyFreeRecipeSlotsByCircle = {
      1: { "path:lotr:truciciel:1": 2 },
    };

    const slots = getAlchemyFreeRecipeSlots(character);
    expect(slots[1]).toBe(2);
  });

  it("applies free slots automatically to known recipes in a circle", () => {
    const character = createDefaultCharacter();
    character.grantLedger.alchemyFreeRecipeSlotsByCircle = {
      1: { "path:lotr:truciciel:1": 2 },
    };
    character.alchemy.knownRecipeIds = [
      "recipe:1:mniejsza_mikstura_energii",
      "recipe:1:mniejsza_mikstura_leczaca",
      "recipe:1:mikstura_mgly",
    ];
    const spending = calculateAlchemyRecipePuSpending(character);
    expect(spending.totalSpentPU).toBe(0.5);
    expect(spending.entries.filter((entry) => entry.isFree)).toHaveLength(2);
  });
});
