import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { createGear } from "./gear";
import {
  addAbility,
  addAlchemyHerbalismPrepSpent,
  addGear,
  addPermanentBonus,
  brewAlchemyRecipe,
  removeAbility,
  removeGear,
  resourceMaxBonus,
  setAlchemyBrewedPotionStock,
  setAlchemyHerbalismPrepSpentTotal,
  setAlchemyIngredientStock,
  setAlchemyRecipeKnown,
  setResourceMaxBonus,
  setSkillRank,
  updateAbility,
  updateAlchemyPreparationPoints,
  updateDestinyPoints,
  updateEnergyResourceName,
  updateGear,
  updateOtherResource,
  updatePreparationPoints,
  updateTrackedResource,
} from "./mutations";

describe("character mutations", () => {
  it("clamps tracked resource updates", () => {
    const character = createDefaultCharacter();
    const next = updateTrackedResource(character, "health", {
      current: 999,
      max: 12,
    });

    expect(next.resources.health.max).toBe(12);
    expect(next.resources.health.current).toBe(12);
  });

  it("clamps preparation and destiny points to the engine max", () => {
    const character = createDefaultCharacter();
    // Preparation: 1 + CHA/20 (the stored max is v1's and not read).
    character.characteristics.CHA.base = 40;
    character.resources.maxPreparationPoints = 9;
    // Destiny: base 3 plus a manual modifier of +1 (no grants).
    character.modifiers = [
      {
        id: "manual:resourceMax:destinyPoints",
        target: { kind: "resourceMax", resource: "destinyPoints" },
        amount: 1,
        source: "manual",
        label: "Ręczna zmiana",
        temporary: false,
        freeFromGm: false,
      },
    ];

    const prep = updatePreparationPoints(character, 10);
    const destiny = updateDestinyPoints(character, 10);

    expect(prep.resources.preparationPoints).toBe(3);
    expect(destiny.resources.destinyPoints).toBe(4);
  });

  it("resets energy current when renamed to gniew", () => {
    const character = createDefaultCharacter();
    character.resources.energy.current = 7;

    const next = updateEnergyResourceName(character, "Gniew");

    expect(next.resources.energyName).toBe("Gniew");
    expect(next.resources.energy.current).toBe(0);
  });

  it("does not allow lowering granted skill ranks", () => {
    const character = createDefaultCharacter();
    // An explicit custom grant (kept v1 grant) of Parada 2.
    character.customSkillRanks = { "skill:parada": 2 };

    const next = setSkillRank(character, "skill:parada", 0);

    expect(next.skills["skill:parada"].rank).toBe(2);
  });

  it("does not allow raising skill ranks above the level cap", () => {
    const character = createDefaultCharacter();
    character.experience.level = 1;

    const next = setSkillRank(character, "skill:parada", 3);

    expect(next.skills["skill:parada"].rank).toBe(2);
  });

  it("keeps zero-pu alchemy recipes always known", () => {
    const character = createDefaultLoadedCharacter();

    const next = setAlchemyRecipeKnown(
      character,
      "recipe:mikstura_prawdziwego_spokoju",
      false,
    );

    expect(next.alchemy.knownRecipeIds).toContain(
      "recipe:mikstura_prawdziwego_spokoju",
    );
  });

  it("adds, updates, and removes abilities and permanent bonuses", () => {
    const character = createDefaultCharacter();
    const withAbility = addAbility(character, { name: "Test", puCost: 1 });
    const updatedAbility = updateAbility(withAbility, 0, {
      name: "Changed",
      puCost: 2,
    });
    const withoutAbility = removeAbility(updatedAbility, 0);
    const withBonus = addPermanentBonus(character, {
      name: "Blessing",
      description: "desc",
      effect: "effect",
    });

    expect(withAbility.abilities.abilities).toHaveLength(1);
    expect(updatedAbility.abilities.abilities[0]?.name).toBe("Changed");
    expect(withoutAbility.abilities.abilities).toHaveLength(0);
    expect(withBonus.abilities.permanentBonuses).toHaveLength(1);
  });

  it("adds, changes, removes and restores gear", () => {
    const sword = createGear({ id: "sword", name: "Miecz" });
    const rope = createGear({ id: "rope", name: "Lina" });
    const both = addGear(addGear(createDefaultCharacter(), sword), rope);
    const sharper = updateGear(both, "sword", { damage: "1d10" });
    const without = removeGear(sharper, "sword");

    expect(sharper.gear[0]).toMatchObject({ type: "melee", damage: "1d10" });
    expect(without.gear.map((item) => item.id)).toEqual(["rope"]);
    expect(addGear(without, sword, 0).gear.map((item) => item.id)).toEqual([
      "sword",
      "rope",
    ]);
  });

  it("updates resource-adjacent fields", () => {
    const character = createDefaultCharacter();

    const withOther = updateOtherResource(character, {
      name: "Mana",
      current: 3,
      max: 9,
    });

    expect(withOther.resources.other.name).toBe("Mana");
    expect(withOther.resources.other.max).toBe(9);
  });

  it("syncs alchemy stock and brewing into inventory items", () => {
    const character = createDefaultCharacter();
    const withIngredient = setAlchemyIngredientStock(
      character,
      "ingredient:krolewski_mago_kwiat",
      3,
    );
    const withPotion = setAlchemyBrewedPotionStock(
      withIngredient,
      "recipe:mniejsza_mikstura_energii",
      2,
    );
    const brewed = brewAlchemyRecipe(withPotion, "recipe:mikstura_energii", 1);

    expect(
      withIngredient.alchemy.ingredientStockById[
        "ingredient:krolewski_mago_kwiat"
      ],
    ).toBe(3);
    expect(
      withPotion.alchemy.brewedPotionStockByRecipeId[
        "recipe:mniejsza_mikstura_energii"
      ],
    ).toBe(2);
    expect(
      brewed.alchemy.brewedPotionStockByRecipeId["recipe:mikstura_energii"],
    ).toBe(1);
    expect(
      brewed.equipment.items.some((item) =>
        item.name.includes("Mikstura: Mikstura Energii"),
      ),
    ).toBe(true);
  });

  it("updates alchemy prep tracking totals and respects derived limits", () => {
    const character = createDefaultCharacter();

    const withSpent = addAlchemyHerbalismPrepSpent(character, 2.9);
    const withTotal = setAlchemyHerbalismPrepSpentTotal(withSpent, 7.4);
    const withPrepPoints = updateAlchemyPreparationPoints(withTotal, 5.8);

    expect(withSpent.alchemy.herbalismPrepSpentTotal).toBe(2);
    expect(withTotal.alchemy.herbalismPrepSpentTotal).toBe(7);
    expect(withPrepPoints.alchemy.alchemyPreparationPoints).toBe(0);
  });

  it("keeps one GM bonus per maximum and replaces older hand edits only on change", () => {
    const character = {
      ...createDefaultCharacter(),
      modifiers: [
        {
          id: "v1:hand-edit:health",
          target: { kind: "resourceMax" as const, resource: "health" as const },
          amount: 2,
          source: "v1:hand-edit",
          label: "Ręczna zmiana",
          temporary: false,
          freeFromGm: false,
        },
      ],
    };

    expect(setResourceMaxBonus(character, "health", 2)).toBe(character);

    const raised = setResourceMaxBonus(character, "health", 5);
    expect(raised.modifiers).toEqual([
      expect.objectContaining({ amount: 5, source: "gm", freeFromGm: true }),
    ]);
    expect(resourceMaxBonus(raised, "health")).toBe(5);
    expect(resourceMaxBonus(raised, "stamina")).toBe(0);
    expect(setResourceMaxBonus(raised, "health", 0).modifiers).toEqual([]);
  });
});
