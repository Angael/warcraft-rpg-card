import { setAlchemyRecipeKnown } from "@/domain/character/mutations/alchemy";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { recipeLearningWarning } from "./access";
import { calculateAlchemyRecipePuSpending } from "./freeRecipes";

const CIRCLE_3_RECIPE = "recipe:wieksza_mikstura_leczenia";
const OTHER_CIRCLE_3_RECIPE = "recipe:wieksza_mikstura_energii";
const NO_BOOK = "Brak dostępu do Księgi Tajemnic Alchemicznych.";
const NO_CIRCLE_3 = "Brak dostępu do Kręgu III Księgi Tajemnic Alchemicznych.";

const poisoner = () => ({
  ...createDefaultCharacter(),
  classId: "class:lotr",
  pathId: "classPath:lotr:truciciel",
  experience: { ...createDefaultCharacter().experience, level: 13 },
});

const pick = (optionId: string) => ({
  ...poisoner(),
  pathOptionIds: [`pathOption:lotr:truciciel:13:${optionId}`],
});

describe("alchemy recipe learning warnings", () => {
  it("warns about Circle III before the unlock and still allows learning", () => {
    const base = poisoner();
    expect(recipeLearningWarning(base, CIRCLE_3_RECIPE)).toBe(NO_CIRCLE_3);
    const learned = setAlchemyRecipeKnown(base, CIRCLE_3_RECIPE, true);
    expect(learned.alchemy.knownRecipeIds).toContain(CIRCLE_3_RECIPE);
    expect(recipeLearningWarning(learned, CIRCLE_3_RECIPE)).toBeUndefined();
  });

  it("still warns about Circle III with Lepsze Trucizny", () => {
    expect(
      recipeLearningWarning(pick("lepsze_trucizny"), CIRCLE_3_RECIPE),
    ).toBe(NO_CIRCLE_3);
  });

  it("Prawdziwy Alchemik removes the warning and grants 3 restricted alchemy PU", () => {
    const updated = pick("prawdziwy_alchemik");
    expect(recipeLearningWarning(updated, CIRCLE_3_RECIPE)).toBeUndefined();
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
    expect(recipeLearningWarning(rolledBack, OTHER_CIRCLE_3_RECIPE)).toBe(
      NO_CIRCLE_3,
    );
  });

  it("warns for a character of any class without book access, except at Circle 0", () => {
    const rogue = { ...createDefaultCharacter(), classId: "class:lotr" };
    expect(recipeLearningWarning(rogue, CIRCLE_3_RECIPE)).toBe(NO_BOOK);
    expect(
      recipeLearningWarning(rogue, "recipe:mikstura_prawdziwego_spokoju"),
    ).toBeUndefined();
  });

  it("uses a different path's granted circle cap", () => {
    const character = createDefaultCharacter();
    character.classId = "class:majster";
    character.pathId = "classPath:majster:goblinska_inzynieria";
    character.experience.level = 5;
    character.pathOptionIds = [
      "pathOption:majster:goblinska_inzynieria:5:goblinska_alchemia",
    ];
    expect(
      recipeLearningWarning(character, "recipe:mniejsza_mikstura_energii"),
    ).toBeUndefined();
    expect(recipeLearningWarning(character, "recipe:mikstura_energii")).toBe(
      "Brak dostępu do Kręgu II Księgi Tajemnic Alchemicznych.",
    );
  });

  it("waives the warning while a free slot of the right circle remains", () => {
    const character = poisoner();
    character.experience.level = 16;
    character.pathOptionIds = [
      "pathOption:lotr:truciciel:16:1_wybrana_mikstura_trzeciego_poziomu_nawet",
    ];
    expect(recipeLearningWarning(character, CIRCLE_3_RECIPE)).toBeUndefined();
    const learned = setAlchemyRecipeKnown(character, CIRCLE_3_RECIPE, true);
    expect(recipeLearningWarning(learned, OTHER_CIRCLE_3_RECIPE)).toBe(
      NO_CIRCLE_3,
    );
  });
});
