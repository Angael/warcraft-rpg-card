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

it("money, armour and weapons", async () => {
  seedSave(dalinar);
  let user = await openApp("/equipment");
  const findSilver = async () =>
    (await screen.findAllByLabelText<HTMLInputElement>("Srebro"))[0];
  const weapons = () => screen.getAllByLabelText(/^Edytuj: /);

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

  const legs = screen.getByRole("button", { name: /^Nogi/ });
  await user.click(legs);
  const armour = within(
    await screen.findByRole("dialog", { name: "Edytuj zbroję" }),
  );
  await waitFor(() =>
    expect(document.activeElement).toBe(armour.getByLabelText("Nogi")),
  );
  await fill(user, armour.getByLabelText("Nogi pancerz"), "2,5");
  await user.click(armour.getByRole("button", { name: "Gotowe" }));
  await waitFor(() => expect(legs.textContent).toContain("2.5"));

  // A cancelled new weapon leaves nothing behind.
  expect(weapons()).toHaveLength(3);
  const openNewWeapon = async () => {
    await user.click(screen.getByRole("button", { name: "Dodaj broń" }));
    return screen.findByRole("dialog");
  };
  let dialog = await openNewWeapon();
  await user.click(within(dialog).getByRole("button", { name: "Anuluj" }));
  await waitFor(() => expect(dialog.isConnected).toBe(false));
  expect(weapons()).toHaveLength(3);
  dialog = await openNewWeapon();
  await fill(user, within(dialog).getByLabelText("Nazwa"), "Sztylet");
  await user.click(within(dialog).getByRole("button", { name: "Zapisz" }));
  await waitFor(() => expect(weapons()).toHaveLength(4));

  user = await openApp("/equipment");
  expect((await findSilver()).value).toBe("85");
  await user.click(screen.getByLabelText("Edytuj: Sztylet"));
  dialog = await screen.findByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Usuń" }));
  await waitFor(() => expect(weapons()).toHaveLength(3));
});

it("backpack switches survive reload, stack with old equipment and leave base corrections locked", async () => {
  seedSave(dalinar);
  let user = await openApp("/equipment");
  const notes = await screen.findByLabelText("Przedmioty i ekwipunek");
  await fill(user, notes, "Pas +2 STA, tarcza -1 STA");
  await user.tab();
  await user.click(
    await screen.findByRole("button", { name: "+2 STA, wyłączony" }),
  );
  await user.click(
    screen.getByRole("switch", { name: "Dolicz 2 do aktualnej wartości STA" }),
  );
  await user.keyboard("{Escape}");

  user = await openApp("/stats");
  const findPlate = () => screen.findByRole("button", { name: /\(STA\):/ });
  await user.click(await findPlate());
  const getEquipment = () =>
    screen.findByLabelText<HTMLInputElement>("STA ekwipunek");
  expect((await getEquipment()).value).toBe("5");
  user = await openApp("/equipment");
  await user.click(
    await screen.findByRole("button", { name: "+2 STA, włączony" }),
  );
  await user.click(
    screen.getByRole("switch", { name: "Dolicz 2 do aktualnej wartości STA" }),
  );
  await user.keyboard("{Escape}");
  user = await openApp("/stats");
  const plate = await findPlate();
  await user.click(plate);
  expect((await getEquipment()).value).toBe("3");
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
