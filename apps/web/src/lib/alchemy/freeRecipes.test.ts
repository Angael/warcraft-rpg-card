import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import { createDefaultCharacter } from "@/types/character";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import {
  calculateAlchemyRecipePuSpending,
  getAlchemyFreeRecipeSlots,
} from "./freeRecipes";

// Free slots come from the engine (#35): Truciciel level 1 "Podstawy Alchemii"
// states "2 wybrane mikstury 1-wszego Kręgu".
const poisonerWithBasics = () =>
  applyPathDecisionSelection(
    {
      ...createDefaultCharacter(),
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
    },
    {
      decisionId: buildPathDecisionId(CLASS_PATH_ID.lotr_truciciel, 1),
      classId: CLASS_ID.lotr,
      pathId: CLASS_PATH_ID.lotr_truciciel,
      level: 1,
      chooseCount: 1,
      options:
        getPathDecisionForLevel(CLASS_ID.lotr, CLASS_PATH_ID.lotr_truciciel, 1)
          ?.options ?? [],
    },
    ["truciciel-podstawy"],
  );

describe("alchemy free recipes", () => {
  it("reads free slots from the engine, not the grant ledger", () => {
    expect(getAlchemyFreeRecipeSlots(poisonerWithBasics())[1]).toBe(2);
    const handEdited = createDefaultCharacter();
    handEdited.grantLedger.alchemyFreeRecipeSlotsByCircle = {
      1: { "path:lotr:truciciel:1": 2 },
    };
    expect(getAlchemyFreeRecipeSlots(handEdited)[1]).toBe(0);
  });

  it("applies free slots automatically to known recipes in a circle", () => {
    const base = poisonerWithBasics();
    const character = {
      ...base,
      alchemy: {
        ...base.alchemy,
        knownRecipeIds: [
          "recipe:1:mniejsza_mikstura_energii",
          "recipe:1:mniejsza_mikstura_leczaca",
          "recipe:1:mikstura_mgly",
        ],
      },
    };
    const spending = calculateAlchemyRecipePuSpending(character);
    expect(spending.totalSpentPU).toBe(0.5);
    expect(spending.entries.filter((entry) => entry.isFree)).toHaveLength(2);
  });
});
