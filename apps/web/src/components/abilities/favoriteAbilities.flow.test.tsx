// @vitest-environment happy-dom
/** Starring an ability moves it to the top of the battle view, also after a reload. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const cardNames = () =>
  screen
    .getAllByRole("article")
    .map((card) => within(card).getByRole("heading").textContent);

it("a starred ability is first in the battle view", async () => {
  seedSave(dalinar);
  let user = await openApp("/battle");
  await screen.findAllByRole("button", { name: "Dodaj do ulubionych" });
  const before = cardNames();
  const last = before.at(-1);
  const card = screen.getAllByRole("article").at(-1) as HTMLElement;
  await user.click(
    within(card).getByRole("button", { name: "Dodaj do ulubionych" }),
  );
  await waitFor(() => expect(cardNames()[0]).toBe(last));
  expect(cardNames()).toHaveLength(before.length);

  user = await openApp("/battle");
  const star = await screen.findByRole("button", { name: "Usuń z ulubionych" });
  expect(cardNames()[0]).toBe(last);
  await user.click(star);
  await waitFor(() => expect(cardNames()).toEqual(before));
});
