// @vitest-environment happy-dom
/**
 * The read-first sheet: values are edited from their popover, dialog or in place, and the edits survive a reload.
 * That the page does not move when an editor opens needs layout, so it is checked in `e2e`.
 */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { expect, it } from "vitest";

const fill = async (user: UserEvent, input: HTMLElement, value: string) => {
  await user.clear(input);
  await user.type(input, value);
};

it("a characteristic and a skill rank are edited from their popovers", async () => {
  seedSave(dalinar);
  let user = await openApp("/stats");
  const findPlate = () =>
    screen.findByRole("button", { name: /^Walka wręcz \(WS\)/ });
  const getRow = () =>
    screen.getByRole("button", { name: /^Przeszukiwanie PER/ });

  const plate = await findPlate();
  expect(plate.textContent).toContain("41");
  await user.click(plate);
  const dialog = await screen.findByRole("dialog", { name: "Walka wręcz" });
  const editor = within(dialog);

  await fill(user, editor.getByLabelText("WS tymczasowe"), "-5");
  await waitFor(() => expect(plate.textContent).toContain("36"));
  expect(plate.textContent).toContain("−5 tymcz.");
  // The last owned upgrade is a toggle: 15 → 10 → 15.
  const upgrade = editor.getByRole("button", { name: "Rozwój +15, 3 PU" });
  await user.click(upgrade);
  await waitFor(() => expect(plate.textContent).toContain("31"));
  await user.click(upgrade);
  await user.keyboard("{Escape}");
  await waitFor(() => expect(dialog.isConnected).toBe(false));

  const row = getRow();
  expect(row.textContent).toContain("35");
  await user.click(row);
  const rank = await screen.findByLabelText("Przeszukiwanie, ranga 2");
  await user.click(rank);
  await waitFor(() => expect(row.textContent).toContain("45"));
  expect(rank.getAttribute("aria-pressed")).toBe("true");

  user = await openApp("/stats");
  expect((await findPlate()).textContent).toContain("36");
  expect(getRow().textContent).toContain("45");
});

it("money", async () => {
  seedSave(dalinar);
  let user = await openApp("/equipment");
  const findSilver = async () =>
    (await screen.findAllByLabelText<HTMLInputElement>("Srebro"))[0];

  const silver = await findSilver();
  expect(silver.value).toBe("82");
  await fill(user, silver, "80");

  await user.click(screen.getByText("Dodaj / odejmij"));
  const purse = within(
    await screen.findByRole("dialog", { name: "Zmień walutę" }),
  );
  await waitFor(() =>
    expect(document.activeElement).toBe(purse.getByLabelText("Złoto")),
  );
  await fill(user, purse.getByLabelText("Srebro"), "5");
  await user.click(purse.getByRole("button", { name: "Dodaj" }));
  await waitFor(() => expect(silver.value).toBe("85"));

  user = await openApp("/equipment");
  expect((await findSilver()).value).toBe("85");
});

it("inventory: the name suggests the type, every value is edited in place, removal can be undone", async () => {
  seedSave(dalinar);
  let user = await openApp("/equipment");
  const field = await screen.findByLabelText("Nazwa nowego przedmiotu");

  await user.type(field, "Sztylet +2 STR");
  expect(screen.getByRole("button", { name: "Typ: Broń biała" })).toBeTruthy();
  await user.keyboard("{Enter}");
  const weapons = within(screen.getByRole("region", { name: "Broń i tarcze" }));
  const name = weapons.getByLabelText<HTMLTextAreaElement>("Nazwa: Sztylet");
  expect((field as HTMLInputElement).value).toBe("");
  await user.type(weapons.getByLabelText("Obrażenia: Sztylet"), "1d4");

  // A new name moves the item to another section once it is finished.
  await fill(user, name, "Pierścień");
  expect(name.isConnected).toBe(true);
  await user.tab();
  const jewellery = within(
    await screen.findByRole("region", { name: "Ozdoby" }),
  );
  expect(jewellery.getByLabelText("Nazwa: Pierścień")).toBeTruthy();
  expect(jewellery.getByRole("button", { name: "+2 STR" })).toBeTruthy();

  // A type the player picked stays.
  await user.click(
    jewellery.getByRole("button", { name: "Typ (Pierścień): Ozdoba" }),
  );
  await user.click(await screen.findByRole("menuitem", { name: "Inne" }));
  const other = () =>
    within(screen.getByRole("region", { name: "Inne" })).getByLabelText(
      /^Nazwa: (Pierścień|Miecz)$/,
    );
  await fill(user, other(), "Miecz");
  await user.tab();
  expect(other()).toBeTruthy();

  await user.click(screen.getByLabelText("Usuń: Miecz"));
  expect(screen.queryByLabelText("Nazwa: Miecz")).toBeNull();
  await user.click(await screen.findByRole("button", { name: "Cofnij" }));
  expect(other()).toBeTruthy();

  user = await openApp("/equipment");
  await screen.findByLabelText("Nazwa: Miecz");
  expect(screen.getByRole("button", { name: "+2 STR" })).toBeTruthy();

  const search = screen.getByLabelText<HTMLInputElement>("Szukaj w plecaku");
  await user.type(search, "miecz");
  expect(screen.queryByRole("region", { name: "Pancerz" })).toBeNull();
  await user.click(search);
  expect([search.selectionStart, search.selectionEnd]).toEqual([0, 5]);
  await user.click(screen.getByLabelText("Wyczyść wyszukiwanie"));
  expect(search.value).toBe("");
  expect(screen.getByRole("region", { name: "Pancerz" })).toBeTruthy();
});

it("bonus switches survive reload, stack with the migrated equipment and leave base corrections locked", async () => {
  seedSave({
    ...dalinar,
    equipment: {
      ...dalinar.equipment,
      inventoryNotes: "Pas +2 STA, tarcza -1 STA",
    },
  });
  let user = await openApp("/equipment");
  await user.click(await screen.findByRole("button", { name: "+2 STA" }));

  user = await openApp("/stats");
  const findPlate = () => screen.findByRole("button", { name: /\(STA\):/ });
  await user.click(await findPlate());
  const getEquipment = () =>
    screen.findByLabelText<HTMLInputElement>("STA ekwipunek");
  expect((await getEquipment()).textContent).toBe("+5");
  user = await openApp("/equipment");
  await user.click(
    await screen.findByRole("button", { name: "+2 STA", pressed: true }),
  );

  user = await openApp("/stats");
  const plate = await findPlate();
  await user.click(plate);
  expect((await getEquipment()).textContent).toBe("+3");
  expect(screen.queryByLabelText("STA baza")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Popraw bazę STA: 20" }));
  await fill(user, screen.getByLabelText("STA baza"), "21");
  await user.keyboard("{Escape}");
  await user.click(plate);
  expect(
    await screen.findByRole("button", { name: "Popraw bazę STA: 21" }),
  ).toBeTruthy();
  expect(screen.queryByLabelText("STA baza")).toBeNull();
});
