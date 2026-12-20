// @vitest-environment happy-dom
/**
 * A manual trigger is a button for an event the app can't see: "Udana Parada" on Większa Parada primes +2 damage
 * on the next basic attack (listed in Twoje statusy); using the basic attack consumes it. Undo in the toast takes
 * the primed effect back.
 */
import { toSave } from "@/domain/save/saveV2";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { createDefaultCharacter } from "@/types/character";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const PARRY = "ability:walka:wieksza_parada";

const seed = () => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.abilities.abilities.push({ abilityId: PARRY, bought: true });
  seedSave({ character: toSave(character) });
};

const card = async (name: string) =>
  (await screen.findByText(name, { selector: "article h4" })).closest(
    "article",
  ) as HTMLElement;

it("Udana Parada primes +2 damage on the next basic attack; the attack consumes it", async () => {
  seed();
  const user = await openApp("/battle");
  await user.click(
    within(await card("Większa Parada")).getByRole("button", {
      name: "Udana Parada",
    }),
  );
  expect(readSave().character.battle.active).toEqual([{ entryId: PARRY }]);
  const statuses = screen.getByRole("region", { name: "Twoje statusy" });
  within(statuses).getByText("Większa Parada");

  await user.click(
    await screen.findByRole("button", { name: /^Użyj: Atak podstawowy/ }),
  );
  expect(readSave().character.battle.active).toEqual([]);
  expect(
    readSave().character.battle.turn.map((use: { key: string }) => use.key),
  ).toEqual([`manual:${PARRY}:0`, "action:atak"]);
});

it("Undo in the toast takes a fired manual trigger back", async () => {
  seed();
  const user = await openApp("/battle");
  await user.click(
    within(await card("Większa Parada")).getByRole("button", {
      name: "Udana Parada",
    }),
  );
  const toast = (await screen.findByText("„Udana Parada”")).closest(
    "[role=status],[role=alert],li,div",
  ) as HTMLElement;
  await user.click(within(toast).getByRole("button", { name: "Cofnij" }));
  expect(readSave().character.battle.active).toEqual([]);
  expect(readSave().character.battle.turn).toEqual([]);
});
