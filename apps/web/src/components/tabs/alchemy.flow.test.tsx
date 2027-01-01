// @vitest-environment happy-dom
/** Zhaara's migrated recipe collection, the Adept quest's PER reward from the Herbalizm counter, and tabs that keep their search. */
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

it("Zhaara's Adept quest stays done after the migration, and the counter can take it back", async () => {
  const perception = async () => {
    await openApp("/stats");
    const plate = await screen.findByLabelText(/^Percepcja \(PER\): \d+$/);
    return Number(plate.getAttribute("aria-label")?.split(": ")[1]);
  };
  seedSave(zhaara);
  const before = await perception();
  const user = await openApp("/alchemy");
  expect((await screen.findByTestId("herbalism-reward")).textContent).toContain(
    "Zielarz: Adept",
  );
  // Earned long ago: nothing to celebrate on opening the page.
  expect(screen.queryByTestId("unlock-burst")).toBeNull();
  const field = screen.getByLabelText(
    "Punkty Przygotowania zużyte na Herbalizm",
  );
  await user.clear(field);
  await user.type(field, "9{Enter}");
  await waitFor(() =>
    expect(screen.queryByTestId("herbalism-reward")).toBeNull(),
  );
  expect(await perception()).toBe(before - 3);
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

it("a plant written in the inventory is the handbook's, joins the stock and can be brewed", async () => {
  seedSave(zhaara);
  let user = await openApp("/equipment");
  const field = await screen.findByLabelText("Nazwa nowego przedmiotu");
  const alchemy = within(screen.getByRole("region", { name: "Składniki" }));
  const potions = within(screen.getByRole("region", { name: "Mikstury" }));
  expect(alchemy.queryByLabelText("Ilość: Mikstura Energii")).toBeNull();
  expect(potions.getByLabelText("Ilość: Mikstura Energii")).toBeTruthy();
  // A click on the button, with the list closed: still the plant.
  await user.type(field, "2x czarny lotos{Escape}");
  await user.click(screen.getByRole("button", { name: "Dodaj" }));
  await user.type(field, "czarny lotos{Enter}");
  await user.type(field, "czarny lotos (od Sali){Enter}");
  const counts = () =>
    alchemy
      .getAllByLabelText<HTMLInputElement>("Ilość: Czarny Lotos")
      .map(({ value }) => value);
  expect(counts()).toEqual(["3", "1"]);
  expect(screen.queryByLabelText("Nazwa: Czarny Lotos")).toBeNull();
  expect(
    alchemy.getByLabelText<HTMLInputElement>("Notatka: Czarny Lotos").value,
  ).toBe("od Sali");

  user = await openApp("/alchemy");
  await user.click(await screen.findByRole("tab", { name: "Mikstury" }));
  const potion = (
    await screen.findByText("Mikstura Prawdziwego Spokoju")
  ).closest<HTMLElement>("[data-dimmed]");
  if (!potion) throw new Error("no recipe card");
  expect(potion.textContent).toContain("Czarny Lotos (masz 4)");
  await user.click(within(potion).getByRole("button", { name: "Uwarz" }));
  await user.click(
    within(await screen.findByRole("dialog")).getByRole("button", {
      name: "Uwarz",
    }),
  );
  expect(potion.textContent).toContain("Czarny Lotos (masz 3)");

  await openApp("/equipment");
  expect(
    await screen.findByLabelText("Ilość: Mikstura Prawdziwego Spokoju"),
  ).toBeTruthy();
});
