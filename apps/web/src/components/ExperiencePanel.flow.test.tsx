// @vitest-environment happy-dom
/** Check keyboard entry when adding session XP from the Info tab. */
import dalinar from "@/domain/character/__fixtures__/v1-saves/dalinar.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

it("focuses the session XP field as soon as the dialog opens", async () => {
  seedSave(dalinar);
  const user = await openApp("/info");
  await user.click(await screen.findByRole("button", { name: "PD" }));
  const input = await screen.findByRole("textbox", {
    name: "Surowe PD z sesji",
  });
  expect(document.activeElement).toBe(input);
});
