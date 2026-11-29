import { setAlchemyRecipeKnown } from "@/domain/character/mutations/alchemy";
import {
  applyPathDecisionSelection,
  buildPathDecisionId,
  getPathDecisionForLevel,
  rollbackPathDecisionRecord,
} from "@/lib/classPathDecisions";
import { createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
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

const level13Def = getPathDecisionForLevel(
  CLASS_ID.lotr,
  CLASS_PATH_ID.lotr_truciciel,
  13,
);
const level13: PendingPathDecision = {
  decisionId: buildPathDecisionId(CLASS_PATH_ID.lotr_truciciel, 13),
  classId: CLASS_ID.lotr,
  pathId: CLASS_PATH_ID.lotr_truciciel,
  level: 13,
  chooseCount: 1,
  options: level13Def?.options ?? [],
};

describe("Truciciel level 13 — Prawdziwy Alchemik", () => {
  it("blocks Circle III recipes before the unlock", () => {
    const base = poisoner();
    expect(canLearnAlchemyRecipe(base, CIRCLE_3_RECIPE)).toBe(false);
    expect(
      setAlchemyRecipeKnown(base, CIRCLE_3_RECIPE, true).alchemy.knownRecipeIds,
    ).not.toContain(CIRCLE_3_RECIPE);
  });

  it("does not unlock Circle III via Lepsze Trucizny", () => {
    const updated = applyPathDecisionSelection(poisoner(), level13, [
      "truciciel-lepsze-trucizny",
    ]);
    expect(canLearnAlchemyRecipe(updated, CIRCLE_3_RECIPE)).toBe(false);
  });

  it("unlocks Circle III and 3 restricted alchemy PU, rolled back cleanly", () => {
    const updated = applyPathDecisionSelection(poisoner(), level13, [
      "truciciel-prawdziwy-alchemik",
    ]);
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

    const record = learned.pathDecisionHistory.find(
      (entry) => entry.decisionId === level13.decisionId,
    );
    expect(record).toBeDefined();
    if (!record) return;
    const rolledBack = rollbackPathDecisionRecord(learned, record);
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
