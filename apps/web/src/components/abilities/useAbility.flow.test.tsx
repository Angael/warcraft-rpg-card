// @vitest-environment happy-dom
/**
 * Using an ability outside a campaign: the cost leaves the character's Energy, "Cofnij" in the toast gives it
 * back, and a use with too little Energy still goes through and stops at 0.
 */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { combatBreakdown } from "@/domain/engine/combat";
import { toSave } from "@/domain/save/saveV2";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const NAME = "Pocisk Błyskawic";

const energy = (): number => readSave().character.resources.energy;

const useButton = async (name = NAME) =>
  within(
    (await screen.findByText(name, { selector: "article h4" })).closest(
      "article",
    ) as HTMLElement,
  ).getByRole("button", { name: new RegExp(`^(Użyj|Wejdź): ${name}`) });

it("using an ability pays its Energy and Cofnij gives it back", async () => {
  seedSave(sali);
  const user = await openApp("/battle");
  const button = await useButton();
  const before = sali.resources.energy.current;
  await user.click(button);
  expect(energy()).toBe(before - 1);
  await screen.findByText(`Użyto „${NAME}”`);
  screen.getByText("−1 Energii");
  await user.click(screen.getByRole("button", { name: "Cofnij" }));
  expect(energy()).toBe(before);
  expect(screen.queryByText(`Użyto „${NAME}”`)).toBeNull();
});

it("too little Energy mutes the button but the use still goes through, down to 0", async () => {
  const save = structuredClone(sali);
  save.resources.energy.current = 0;
  seedSave(save);
  const user = await openApp("/abilities");
  const button = await useButton();
  expect(button.getAttribute("data-state")).toBe("muted");
  expect(button.getAttribute("aria-label")).toContain("Brakuje 1 Energii");
  await user.click(button);
  expect(energy()).toBe(0);
  const toast = (await screen.findByText(`Użyto „${NAME}”`))
    .parentElement as HTMLElement;
  within(toast).getByText("Brakuje 1 Energii");
});

const STANCE = "ability:orez:stan_bitewny";
const FIRE = "ability:ogien:pocisk_ognia";
const seedOwnedAbility = (abilityId: string) => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.resources.energyName = "Energia";
  character.resources.energy.current = 5;
  character.abilities.abilities.push({ abilityId, bought: true });
  seedSave({ character: toSave(character) });
};

it("Stan bitewny adds 5 to basic attacks and Cofnij removes the effect", async () => {
  seedOwnedAbility(STANCE);
  const user = await openApp("/abilities");
  const button = await useButton("Stan bitewny");
  const { useCharacterStore } = await import("@/store/characterStore");
  const chance = () =>
    combatBreakdown(
      deriveCharacter(useCharacterStore.getState().character),
      "chance",
      { kind: "basicAttack" },
    ).total;
  expect(chance()).toBe(0);
  await user.click(button);
  expect(readSave().character.battle.active).toEqual([{ entryId: STANCE }]);
  expect(chance()).toBe(5);
  await user.click(screen.getByRole("button", { name: "Cofnij" }));
  expect(readSave().character.battle.active).toEqual([]);
  expect(chance()).toBe(0);

  await user.click(await useButton("Stan bitewny"));
  await openApp("/abilities");
  await screen.findByRole("button", { name: /^Stan bitewny: aktywny/ });
  const { useCharacterStore: reloaded } = await import(
    "@/store/characterStore"
  );
  expect(deriveCharacter(reloaded.getState().character).combat.active).toEqual([
    STANCE,
  ]);
});

it("Cofnij restores 3 Energy and Nieudane refunds 2 for Pocisk Ognia", async () => {
  seedOwnedAbility(FIRE);
  const user = await openApp("/abilities");
  await user.click(await useButton("Pocisk Ognia"));
  expect(energy()).toBe(2);
  await user.click(screen.getByRole("button", { name: "Cofnij" }));
  expect(energy()).toBe(5);

  await user.click(await useButton("Pocisk Ognia"));
  await user.click(screen.getByRole("button", { name: "Nieudane" }));
  expect(energy()).toBe(4);
  expect(readSave().character.battle.turn[0].outcome).toEqual(["fail"]);

  await user.click(screen.getByRole("button", { name: "Trafienie" }));
  expect(energy()).toBe(2);
  expect(readSave().character.battle.turn[0].outcome).toEqual(["hit"]);
  await user.click(screen.getByRole("button", { name: "Cofnij" }));
  expect(energy()).toBe(5);
});
