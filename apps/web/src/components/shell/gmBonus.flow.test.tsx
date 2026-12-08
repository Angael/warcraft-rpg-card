// @vitest-environment happy-dom
/** "Bonusy od MG": a maximum is rules + bonus, saved as one modifier, and removing the bonus restores it. */
import sali from "@/domain/character/__fixtures__/v1-saves/sali.json";
import { openApp, seedSave, setViewportWidth } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { expect, it } from "vitest";

const findHealth = async () =>
  (await screen.findAllByRole("slider", { name: /Zdrowie/ }))[0];

const openBonuses = async (user: UserEvent) => {
  await user.click(
    screen.getAllByLabelText("Bonusy od MG i dodatkowy zasób")[0],
  );
  return screen.findByRole("dialog");
};

const bonusInput = (dialog: HTMLElement, resource: string) =>
  within(dialog).getByLabelText<HTMLInputElement>(`Bonus od MG: ${resource}`);

const saveBonus = async (
  user: UserEvent,
  dialog: HTMLElement,
  resource: string,
  value: string,
) => {
  const input = bonusInput(dialog, resource);
  await user.clear(input);
  if (value) await user.type(input, value);
  await user.click(within(dialog).getByRole("button", { name: "Zapisz" }));
  await waitFor(() => expect(dialog.isConnected).toBe(false));
};

it("a GM bonus goes on top of the maximum from the rules", async () => {
  seedSave(sali);
  let user = await openApp("/stats");
  let health = await findHealth();
  const max = () => Number(health.getAttribute("aria-valuemax"));

  await saveBonus(user, await openBonuses(user), "Zdrowie", "0");
  const base = max();
  expect(base).toBeGreaterThan(0);

  await saveBonus(user, await openBonuses(user), "Zdrowie", "5");
  expect(max()).toBe(base + 5);

  user = await openApp("/stats");
  health = await findHealth();
  expect(max()).toBe(base + 5);
  const dialog = await openBonuses(user);
  expect(bonusInput(dialog, "Zdrowie").value).toBe("5");
  await saveBonus(user, dialog, "Zdrowie", "");
  expect(max()).toBe(base);
});

it("a higher destiny maximum refills the points; a lower one only caps them", async () => {
  seedSave(sali);
  const user = await openApp("/stats");
  await findHealth();
  const destiny = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Przeznaczenie",
  });
  expect(destiny.value).toBe("0");
  await saveBonus(user, await openBonuses(user), "Przeznaczenie", "1");
  expect(destiny.value).toBe("4");
  await saveBonus(user, await openBonuses(user), "Przeznaczenie", "");
  expect(destiny.value).toBe("3");
});

it("on a phone the resource panel opens from the strip in the top bar", async () => {
  setViewportWidth(400);
  seedSave(sali);
  const user = await openApp("/stats");
  const strip = (await screen.findAllByText(/Kondycja/))
    .map((label) => label.closest("button"))
    .find((button) => button !== null);
  if (!strip) throw new Error("no resource strip");
  expect(screen.queryByRole("slider", { name: /Zdrowie/ })).toBeNull();
  await user.click(strip);
  const panel = within(await screen.findByRole("dialog"));
  expect(panel.getByRole("slider", { name: /Zdrowie/ })).toBeTruthy();
});
