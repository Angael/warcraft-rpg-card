// @vitest-environment happy-dom
/** Quick Find, opened from the app header on a wiki page, searches the body text of entries. */
import { openApp } from "@/test/renderApp";
import { screen, within } from "@testing-library/react";
import { expect, it } from "vitest";

it("Quick Find matches body text", async () => {
  const user = await openApp("/wiki");
  const [trigger] = await screen.findAllByLabelText(
    "Szukaj w podręczniku (Ctrl+K)",
  );
  await user.click(trigger);
  const dialog = within(await screen.findByRole("dialog"));
  await user.click(await dialog.findByRole("combobox"));
  await user.paste("Wystrzeliwujesz we wroga");
  expect(
    (await dialog.findAllByRole("option", { name: /Kula Ognia/ })).length,
  ).toBeGreaterThan(0);
});
