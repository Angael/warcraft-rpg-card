// @vitest-environment happy-dom
/**
 * The weapon picked for the basic attack is saved: it survives a reload and stays picked.
 */
import { toSave } from "@/domain/save/saveV2";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import type { Weapon } from "@/types/schemas/combat";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const weapon = (name: string): Weapon => ({
  name,
  type: "melee",
  damage: "1d6",
  hitModifier: 0,
  count: 1,
  weight: 1,
  notes: "",
});

const attackWeaponSelect = async () => {
  const row = (await screen.findAllByText("Atak podstawowy"))
    .map((el) => el.closest("li"))
    .find(Boolean) as HTMLElement;
  return within(row).getByRole("combobox", { name: "Broń" });
};

it("keeps the basic attack's weapon pick across a reload", async () => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.weapons = [
    weapon("Łuk"),
    weapon("Topór jednoręczny"),
    weapon("Miecz dwuręczny"),
  ];
  character.weapons[0]!.type = "ranged";
  seedSave({ character: toSave(character) });
  const user = await openApp("/battle");

  const select = await attackWeaponSelect();
  expect((select as HTMLSelectElement).selectedOptions[0]?.textContent).toBe(
    "Topór jednoręczny",
  );
  await user.selectOptions(select, "1");

  await waitFor(() =>
    expect(readSave().character.attackWeapons).toEqual({ basicAttack: 2 }),
  );

  await openApp("/battle");
  const reloaded = await attackWeaponSelect();
  expect((reloaded as HTMLSelectElement).selectedOptions[0]?.textContent).toBe(
    "Miecz dwuręczny",
  );
});
