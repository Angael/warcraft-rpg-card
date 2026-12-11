// @vitest-environment happy-dom
/**
 * Using an ability outside a campaign: the cost leaves the character's Energy, "Cofnij" in the toast gives it
 * back, and a use with too little Energy still goes through and stops at 0.
 */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

const NAME = "Pocisk Błyskawic";

const energy = (): number => readSave().character.resources.energy;

const useButton = async () =>
  within(
    (await screen.findByText(NAME, { selector: "article h4" })).closest(
      "article",
    ) as HTMLElement,
  ).getByRole("button", { name: new RegExp(`^Użyj: ${NAME}`) });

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
