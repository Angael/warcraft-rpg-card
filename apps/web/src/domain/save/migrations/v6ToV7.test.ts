/** Covers alchemy references in v6 saves and in the shared load path. */
import { withLegacyInventory } from "@/test/legacySave";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import {
  SAVE_V6_VERSION,
  SAVE_V7_VERSION,
  type SaveV6,
  toSave,
} from "../saveV2";
import { migrateV6ToV7 } from "./v6ToV7";

const now = "2026-12-06T00:00:00.000Z";
const v6: SaveV6 = {
  ...withLegacyInventory(toSave(createDefaultCharacter())),
  schemaVersion: SAVE_V6_VERSION,
};
const OLD_RECIPE = "recipe:1:mikstura_eksplozji";
const RECIPE = "recipe:mikstura_eksplozji_t";
const OLD_INGREDIENT = "ingredient:dziki_zelaznokwiat";
const INGREDIENT = "ingredient:dziki_zelazno_kwiat";
const QUEST_PREFIX = "ability:ksiega_tajemnic_alchemicznych:";

describe("v6 → v7 alchemy migration", () => {
  it("maps recipes, stock, all four quests and the mirrored inventory without mutating v6", async () => {
    const input: SaveV6 = {
      ...v6,
      alchemy: {
        ...v6.alchemy,
        knownRecipeIds: [OLD_RECIPE, RECIPE, "recipe:mikstura_mgly_t"],
        completedQuestIds: ["adept", "ekspert", "mistrz", "legenda"].map(
          (tier) => `alchemy:quest:zielarz_${tier}`,
        ),
        ingredientStockById: {
          [OLD_INGREDIENT]: 3,
          "ingredient:sine_ziele": 1,
        },
        brewedPotionStockByRecipeId: { [OLD_RECIPE]: 2 },
      },
      equipment: {
        ...v6.equipment,
        items: [
          {
            name: "Mikstura: Mikstura Eksplozji",
            quantity: 2,
            weight: 0.25,
            description: `Auto-sync alchemii (${OLD_RECIPE})`,
          },
          {
            name: "Składnik: Dziki Żelaznokwiat",
            quantity: 3,
            weight: 0.05,
            description: `Auto-sync alchemii (${OLD_INGREDIENT})`,
          },
        ],
      },
    };
    const original = structuredClone(input);
    const { save, report } = migrateV6ToV7(input, now);
    expect(save.schemaVersion).toBe(SAVE_V7_VERSION);
    expect(save.alchemy).toMatchObject({
      knownRecipeIds: [RECIPE, "recipe:mikstura_mgly_t"],
      completedQuestIds: ["adept", "ekspert", "mistrz", "legenda"].map(
        (tier) => `${QUEST_PREFIX}zielarz_${tier}`,
      ),
      ingredientStockById: { [INGREDIENT]: 3, "ingredient:sine_ziele": 1 },
      brewedPotionStockByRecipeId: { [RECIPE]: 2 },
    });
    expect(save.equipment.items).toEqual([
      {
        ...original.equipment.items[0],
        name: "Mikstura: Mikstura Eksplozji (T)",
        description: `Auto-sync alchemii (${RECIPE})`,
      },
      {
        ...original.equipment.items[1],
        name: "Składnik: Dziki Żelazno-kwiat",
        description: `Auto-sync alchemii (${INGREDIENT})`,
      },
    ]);
    expect(report).toEqual([]);
    expect(input).toEqual(original);
    const character = await parseStoredCharacterAsync(
      { character: input },
      { now },
    );
    expect(character?.alchemy).toMatchObject({
      brewedPotionStockByRecipeId: { [RECIPE]: 2 },
    });
    expect(character?.equipment.items).toEqual(save.equipment.items);
  });

  it("preserves and reports an unknown ID once across multiple fields", () => {
    const id = "recipe:1:unknown";
    const alchemy = {
      ...v6.alchemy,
      knownRecipeIds: [id],
      brewedPotionStockByRecipeId: { [id]: 2 },
    };
    const { save, report } = migrateV6ToV7({ ...v6, alchemy }, now);
    expect(save.alchemy).toEqual(alchemy);
    expect(report).toEqual([
      {
        kind: "unmappedAlchemyId",
        id,
        oldValue: id,
        newValue: id,
        action: "flagged",
      },
    ]);
    expect(save.migration).toEqual({
      from: 6,
      at: now,
      report,
      v1Backup: null,
    });
  });

  it("returns an already-v7 save untouched", () => {
    const { save } = migrateV6ToV7(v6, now);
    const repeated = migrateV6ToV7(save, now);
    expect(repeated.save).toBe(save);
    expect(repeated.report).toEqual([]);
  });
});
