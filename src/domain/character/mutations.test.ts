import { createDefaultCharacter } from "@/types/character";
import { createEmptyGrantLedger } from "@/types/grants/unified";
import { describe, expect, it } from "vitest";
import {
  addAbility,
  addPermanentBonus,
  removeAbility,
  setAlchemyRecipeKnown,
  setSkillRank,
  updateAbility,
  updateDestinyPoints,
  updateEnergyResourceName,
  updatePreparationPoints,
  updateTrackedResource,
} from "./mutations";
import { parseStoredCharacter } from "./persistence";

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

  it("clamps preparation and destiny points to max", () => {
    const character = createDefaultCharacter();
    character.resources.maxPreparationPoints = 2;
    character.resources.maxDestinyPoints = 4;

    const prep = updatePreparationPoints(character, 10);
    const destiny = updateDestinyPoints(character, 10);

    expect(prep.resources.preparationPoints).toBe(2);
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
    character.grantLedger = createEmptyGrantLedger();
    character.grantLedger.skillRankGrantsByKey.parada = { source: 2 };

    const next = setSkillRank(character, "parada", 0);

    expect(next.skills.parada.rank).toBe(2);
  });

  it("keeps zero-pu alchemy recipes always known", () => {
    const character = parseStoredCharacter(createDefaultCharacter());
    expect(character).not.toBeNull();

    const next = setAlchemyRecipeKnown(
      character!,
      "recipe:0:mikstura_prawdziwego_spokoju",
      false,
    );

    expect(next.alchemy.knownRecipeIds).toContain(
      "recipe:0:mikstura_prawdziwego_spokoju",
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
});
