// @vitest-environment happy-dom
/** The character menu in the top bar works from the keyboard. */
import sali from "@/domain/save/__fixtures__/v2-saves/sali.json";
import { openApp, seedSave } from "@/test/renderApp";
import { screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";

it("opens, moves, closes and picks with keys", async () => {
  seedSave(sali);
  const user = await openApp("/wiki");
  const trigger = await screen.findByLabelText("Menu postaci");
  const expectFocus = (index: number) =>
    waitFor(() =>
      expect(screen.getAllByRole("menuitem").at(index)).toBe(
        document.activeElement,
      ),
    );

  trigger.focus();
  await user.keyboard("{Enter}");
  await expectFocus(0);
  await user.keyboard("{ArrowDown}");
  await expectFocus(1);
  await user.keyboard("{End}");
  await expectFocus(-1);
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(trigger));

  await user.keyboard("{Enter}");
  await expectFocus(0);
  await user.keyboard("{Enter}");
  await waitFor(() => expect(window.location.pathname).toBe("/info"));
  expect(screen.queryByRole("menu")).toBeNull();
});

it("opens a row's own actions in a second menu on top", async () => {
  seedSave(sali);
  const user = await openApp("/wiki");
  await user.click(await screen.findByLabelText("Menu postaci"));
  const more = await screen.findByLabelText(/^Więcej: /);

  await user.click(more);
  const action = await screen.findByText("Eksportuj do JSON");
  expect(screen.getAllByRole("menu")).toHaveLength(2);
  expect(action.closest("[role=menu]")?.contains(more)).toBe(false);

  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.getAllByRole("menu")).toHaveLength(1));
  await waitFor(() => expect(document.activeElement).toBe(more));

  // Keyboard: → opens it on its first action, ← goes back.
  await user.keyboard("{ArrowRight}");
  await waitFor(() =>
    expect(document.activeElement?.textContent).toBe("Eksportuj do JSON"),
  );
  await user.keyboard("{ArrowLeft}");
  await waitFor(() => expect(screen.getAllByRole("menu")).toHaveLength(1));

  await user.click(more);
  await user.click(document.body);
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
});
