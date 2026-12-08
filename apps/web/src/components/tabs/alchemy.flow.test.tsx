// @vitest-environment happy-dom
/** Zhaara's migrated recipe collection, the Adept quest's live PER reward, and tabs that keep their search. */
import zhaara from "@/domain/character/__fixtures__/v1-saves/zhaara.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

it("Zhaara's known recipes survive migration", async () => {
  seedSave(zhaara);
  const user = await openApp("/alchemy");
  await user.click(await screen.findByRole("tab", { name: "Mikstury" }));
  const recipes = within(
    await screen.findByRole("tabpanel", { name: "Mikstury" }),
  );
  expect(
    recipes.getByRole("radio", { name: "Tylko znane", checked: true }),
  ).toBeTruthy();
  expect(recipes.getByText("Prosta Trucizna")).toBeTruthy();
});

it("completing Zielarz: Adept adds 3 PER", async () => {
  const openAdept = async () => {
    const user = await openApp("/alchemy");
    await user.click(
      await screen.findByRole("tab", { name: "Zadania księgi" }),
    );
    const quest = (await screen.findAllByTestId("alchemy-quest")).find((card) =>
      card.textContent?.includes("Zielarz: Adept"),
    );
    if (!quest) throw new Error("no Adept quest");
    return { user, adept: within(quest) };
  };
  const readPerception = async () => {
    await openApp("/stats");
    const plate = await screen.findByLabelText(/^Percepcja \(PER\): \d+$/);
    return Number(plate.getAttribute("aria-label")?.split(": ")[1]);
  };

  seedSave(zhaara);
  // This save already completed Adept. Toggle it off to measure the baseline.
  let { user, adept } = await openAdept();
  expect(adept.getByText("Perk aktywny")).toBeTruthy();
  await user.click(adept.getByRole("button", { name: "Ukończone" }));
  await waitFor(() => expect(adept.queryByText("Perk aktywny")).toBeNull());
  const before = await readPerception();

  ({ user, adept } = await openAdept());
  await user.click(
    adept.getByRole("button", { name: "Oznacz jako ukończone" }),
  );
  expect(await adept.findByText("Perk aktywny")).toBeTruthy();
  expect(await readPerception()).toBe(before + 3);
});

it("tabs keep their search and move with the arrows", async () => {
  seedSave(zhaara);
  const user = await openApp("/alchemy");
  const search =
    await screen.findByLabelText<HTMLInputElement>("Szukaj składnika");
  await user.type(search, "korzeń");
  await user.click(screen.getByRole("tab", { name: "Składniki" }));
  await user.keyboard("{ArrowRight}");
  const recipes = screen.getByRole("tab", { name: "Mikstury", selected: true });
  expect(document.activeElement).toBe(recipes);
  await user.keyboard("{ArrowLeft}");
  expect(screen.getByRole("tab", { name: "Składniki", selected: true }));
  expect(search.isConnected).toBe(true);
  expect(search.value).toBe("korzeń");
});
