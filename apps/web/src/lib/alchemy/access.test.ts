import { setAlchemyRecipeKnown } from "@/domain/character/mutations/alchemy";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { canLearnAlchemyRecipe } from "./access";
import { calculateAlchemyRecipePuSpending } from "./freeRecipes";

const CIRCLE_3_RECIPE = "recipe:3:wieksza_mikstura_leczenia";

const poisoner = () => ({
  ...createDefaultCharacter(),
  classId: CLASS_ID.lotr,
  pathId: CLASS_PATH_ID.lotr_truciciel,
  experience: { ...createDefaultCharacter().experience, level: 13 },
});

const pick = (optionId: string) => ({
  ...poisoner(),
  pathOptionIds: [`pathOption:lotr:truciciel:13:${optionId}`],
});

describe("Truciciel level 13 — Prawdziwy Alchemik", () => {
  it("blocks Circle III recipes before the unlock", () => {
    const base = poisoner();
    expect(canLearnAlchemyRecipe(base, CIRCLE_3_RECIPE)).toBe(false);
    expect(
      setAlchemyRecipeKnown(base, CIRCLE_3_RECIPE, true).alchemy.knownRecipeIds,
    ).not.toContain(CIRCLE_3_RECIPE);
  });

  it("does not unlock Circle III via Lepsze Trucizny", () => {
    const updated = pick("lepsze_trucizny");
    expect(canLearnAlchemyRecipe(updated, CIRCLE_3_RECIPE)).toBe(false);
  });

  it("unlocks Circle III and 3 restricted alchemy PU, rolled back cleanly", () => {
    const updated = pick("prawdziwy_alchemik");
    expect(canLearnAlchemyRecipe(updated, CIRCLE_3_RECIPE)).toBe(true);
    const learned = setAlchemyRecipeKnown(updated, CIRCLE_3_RECIPE, true);
    expect(learned.alchemy.knownRecipeIds).toContain(CIRCLE_3_RECIPE);

    const spending = calculateAlchemyRecipePuSpending(learned);
    const paid = spending.entries.reduce(
      (sum, entry) => sum + entry.paidCost + entry.restrictedCost,
      0,
    );
    expect(spending.restrictedPU.total).toBe(3);
    expect(spending.restrictedPU.spent).toBe(Math.min(3, paid));
    expect(spending.totalSpentPU).toBe(Math.max(0, paid - 3));

    const rolledBack = { ...learned, pathOptionIds: [] };
    expect(
      calculateAlchemyRecipePuSpending(rolledBack).restrictedPU.total,
    ).toBe(0);
    expect(
      canLearnAlchemyRecipe(rolledBack, "recipe:3:wieksza_mikstura_energii"),
    ).toBe(false);
  });

  it("preserves access for other paths with manual progression", () => {
    const rogue = { ...createDefaultCharacter(), classId: CLASS_ID.lotr };
    expect(canLearnAlchemyRecipe(rogue, CIRCLE_3_RECIPE)).toBe(true);
  });
});
