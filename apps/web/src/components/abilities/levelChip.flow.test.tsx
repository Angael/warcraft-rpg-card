// @vitest-environment happy-dom
/** The level an ability was bought at: picked on its card, saved, and what its "Awanse" count from. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, readSave, seedSave } from "@/test/renderApp";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

it("picking the level on the card saves it and counts the advances from it", async () => {
  seedSave(sali);
  const user = await openApp("/abilities");
  const name = await screen.findByText("Forma Wrony", {
    selector: "article h4",
  });
  const card = within(name.closest("article") as HTMLElement);
  const chip = card.getByRole<HTMLSelectElement>("combobox", {
    name: "Poziom wykupienia",
  });
  expect(chip.selectedOptions[0]?.textContent).toBe("Od ? lvl");
  expect(card.queryByText("działa")).toBeNull();

  await user.selectOptions(chip, "Od 1 lvl");
  expect(chip.selectedOptions[0]?.textContent).toBe("Od 1 lvl");
  expect(card.getAllByText("działa").length).toBeGreaterThan(0);
  expect(JSON.stringify(readSave())).toContain('"takenAtLevel":1');

  // Removing is the editor's job.
  expect(card.queryByRole("button", { name: /Usuń zdolność/ })).toBeNull();
});
