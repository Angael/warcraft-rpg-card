// @vitest-environment happy-dom
/** A GM whose own character plays at the table they run sees that campaign on the character too. */
import dalinar from "@/domain/save/__fixtures__/v2-saves/dalinar.json";
import { mockApi, openApp } from "@/test/renderApp";
import { screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";

it("shows the campaign on the character of its own GM", async () => {
  vi.stubGlobal(
    "EventSource",
    class extends EventTarget {
      static CLOSED = 2;
      close() {}
    },
  );
  mockApi((path, init) => {
    if (path === "/api/auth/me")
      return Response.json({
        user: { id: "1", email: "gm@example.test", name: "MG", picture: null },
      });
    if (path === "/api/characters")
      return Response.json([
        { slug: "dalinar", name: "Dalinar", savedAt: "2026-01-01T00:00:00Z" },
      ]);
    if (path === "/api/characters/dalinar" && !init?.method)
      return Response.json({ ...dalinar, name: "Dalinar" });
    if (path === "/api/campaigns")
      return Response.json([
        {
          id: "stol",
          name: "Test towarzysze",
          role: "gm",
          gmName: "MG",
          characterCount: 1,
          inCombat: false,
          mySlugs: ["dalinar"],
        },
      ]);
    return undefined;
  });

  const user = await openApp("/");
  // The only cloud character opens by itself.
  await screen.findByLabelText("Dalinar (aktywna): pokaż");
  const link = await screen.findByRole("link", { name: "Test towarzysze" });
  expect(link.getAttribute("href")).toBe("/campaigns/stol");

  await user.click(screen.getByRole("link", { name: "Otwórz kartę" }));
  const nav = screen.getByRole("navigation", { name: "Nawigacja" });
  await user.click(await within(nav).findByRole("link", { name: "Kampania" }));
  // At the table they are its GM: its tabs, not the sheet's.
  await within(nav).findByRole("link", { name: "Ustawienia" });
  expect(within(nav).queryByRole("link", { name: "Kampania" })).toBeNull();
});
