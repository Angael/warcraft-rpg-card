/** Plants and potions of a v20 save become items. The rows are those of the real characters this was released for. */
import { characterLoad } from "@/domain/character/combatSummary";
import { createGear } from "@/domain/character/gear";
import { GEAR_CATALOG } from "@/domain/character/gearCatalog";
import { createDefaultCharacter } from "@/types/character";
import type { GearItem } from "@/types/schemas";
import { expect, it } from "vitest";
import type { AlchemyWithStock } from "../legacyInventory";
import { parseStoredCharacterAsync, toPersistedCharacter } from "../persist";
import {
  SAVE_V20_VERSION,
  type SaveV20,
  characterFromSave,
  toSave,
} from "../saveV2";
import { migrateV20ToV21 } from "./v20ToV21";

const v20 = (
  gear: GearItem[],
  stock: Partial<AlchemyWithStock> = {},
): SaveV20 => {
  const save = toSave(createDefaultCharacter());
  return {
    ...save,
    schemaVersion: SAVE_V20_VERSION,
    gear,
    alchemy: {
      ...save.alchemy,
      ingredientStockById: {},
      brewedPotionStockByRecipeId: {},
      ...stock,
    },
    equipment: {
      ...save.equipment,
      items: [
        { name: "Mikstura: X", quantity: 1, weight: 1, description: "Auto" },
      ],
    },
  };
};

it("moves Zhaara's whole stock to the inventory once, with the same load", async () => {
  const ingredientStockById = {
    "ingredient:dziki_zelazno_kwiat": 7,
    "ingredient:sine_ziele": 1,
    "ingredient:krolewski_mago_kwiat": 1,
    "ingredient:sloneczna_trawa": 3,
    "ingredient:rog_wrzosca": 5,
    "ingredient:korzen_zyciodajny": 9,
    "ingredient:platki_marzen": 3,
    "ingredient:korzen_ziemny": 3,
    "ingredient:krew_krolow": 2,
  };
  const brewedPotionStockByRecipeId = {
    "recipe:srodek_usypiajacy": 3,
    "recipe:mikstura_magicznego_oczyszczenia_t": 1,
    "recipe:mikstura_energii": 5,
    "recipe:prosta_trucizna": 1,
    "recipe:mikstura_eksplozji_t": 2,
    "recipe:mikstura_leczaca": 2,
  };
  const rest = ["Pokrzywa na herbatę", "3/6 zatrutych", "Amantyt"].map(
    (name, i) => createGear({ id: `note-${i}`, name, type: "other" }),
  );
  const save = v20(rest, {
    ingredientStockById,
    brewedPotionStockByRecipeId,
    herbalismPrepSpentTotal: 16,
  });
  const before = structuredClone(save);
  const character = await parseStoredCharacterAsync({ character: save });
  if (!character) throw new Error("save did not parse");
  expect(save).toEqual(before);
  expect(character.gear.slice(0, 3)).toEqual(rest);
  expect(
    Object.fromEntries(
      character.gear.slice(3).map((item) => [item.alchemyId, item.count]),
    ),
  ).toEqual({ ...ingredientStockById, ...brewedPotionStockByRecipeId });
  // 34 plants and 14 potions.
  expect(characterLoad(character)).toBe(5.2);
  expect(character.alchemy.herbalismPrepSpentTotal).toBe(16);

  const stored = toPersistedCharacter(character).character;
  expect(stored.alchemy).not.toHaveProperty("ingredientStockById");
  expect(stored.equipment).not.toHaveProperty("items");
  // Loading the old save again gives the same rows, and the new one is stable.
  expect(toSave(characterFromSave(migrateV20ToV21(save)))).toEqual(stored);
  expect(toSave(characterFromSave(stored))).toEqual(stored);
});

it("links items written by hand and keeps what the player wrote about them", () => {
  const healing = GEAR_CATALOG.find(({ name }) => name === "Mikstura Lecząca");
  const copied = healing?.notes ?? "";
  const potion = (id: string, name: string, notes: string, count = 1) =>
    createGear({ id, name, notes, count });
  const { gear } = migrateV20ToV21(
    v20(
      [
        potion("sali", "Mikstura energii", "1d6+3", 4),
        potion("dalinar", "Mikstura pustynnego żaru", "(od olivera) wybucha"),
        potion("lotus", "czarny lotos", ""),
        potion("added", "Mikstura Lecząca", `od Sali\n${copied}`),
        { ...potion("bag", "Mikstura Lecząca", copied), carriedBy: "horse" },
        potion("own", "Większa mikstura leczenia", "1d8 + 4"),
        potion("vague", "Potiony leczenia", "1d8+4"),
        { ...potion("bonus", "Silna Trucizna", "+2 STR"), enabledBonuses: [0] },
      ],
      { ingredientStockById: { "ingredient:czarny_lotos": 2, "x:y": 3 } },
    ),
  );
  expect(
    gear.map(({ id, alchemyId, count, notes, carriedBy }) =>
      [id, alchemyId, count, notes, carriedBy].filter((v) => v !== undefined),
    ),
  ).toEqual([
    ["sali", "recipe:mikstura_energii", 4, "1d6+3"],
    ["dalinar", "recipe:mikstura_pustynnego_zaru_t", 1, "(od olivera) wybucha"],
    ["lotus", "ingredient:czarny_lotos", 3, ""],
    ["added", "recipe:mikstura_leczaca", 1, "od Sali"],
    ["bag", "recipe:mikstura_leczaca", 1, "", "horse"],
    ["own", "recipe:wieksza_mikstura_leczenia", 1, "1d8 + 4"],
    ["vague", 1, "1d8+4"],
    ["bonus", 1, "+2 STR"],
  ]);
});
