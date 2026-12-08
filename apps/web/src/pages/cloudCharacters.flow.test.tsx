// @vitest-environment happy-dom
/** A signed-in player opens cloud characters from the list and the top bar, keeps them after a reload, and sees why one failed. */
import sali from "@/domain/save/__fixtures__/v2-saves/sali.json";
import zhaara from "@/domain/save/__fixtures__/v2-saves/zhaara.json";
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";

const saves: Record<string, unknown> = {
  sali: { ...sali, name: "sali" },
  zhaara: { ...zhaara, name: "zhaara" },
};
const MISSING = "Nie znaleziono postaci w chmurze.";

let requests: string[] = [];

beforeEach(() => {
  requests = [];
  mockApi((path, init) => {
    const method = init?.method ?? "GET";
    requests.push(`${method} ${path}`);
    if (path === "/api/auth/me")
      return Response.json({
        user: {
          id: "1",
          email: "player@example.test",
          name: "Gracz",
          picture: null,
        },
      });
    if (path === "/api/characters")
      return Response.json(
        ["sali", "zhaara", "zaginiony"].map((slug) => ({
          slug,
          name: slug,
          savedAt: "2026-01-01T00:00:00Z",
        })),
      );
    const slug = /^\/api\/characters\/([^/]+)$/.exec(path)?.[1];
    if (!slug) return undefined;
    if (method !== "GET") return new Response(null, { status: 204 });
    return Response.json(saves[slug] ?? null);
  });
});

const findMenu = async (name: string) => {
  const menu = await screen.findByLabelText("Menu postaci");
  await waitFor(() => expect(menu.textContent).toContain(name));
  return menu;
};

it("opens, restores and switches cloud characters", async () => {
  let user = await openApp("/");
  await user.click(await screen.findByLabelText("zaginiony: wybierz"));
  await screen.findByText(MISSING);

  await user.click(screen.getByLabelText("sali: wybierz"));
  await findMenu("sali");
  expect(screen.queryByText(MISSING)).toBeNull();

  user = await openApp(window.location.pathname);
  const menu = await findMenu("sali");
  await user.click(menu);
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  // Without layout Mantine takes the trigger for scrolled away and hides the open dropdown.
  const list = await screen.findByRole("menu", { hidden: true });
  await user.click(
    within(list).getByRole("menuitem", { name: /zhaara/, hidden: true }),
  );
  await waitFor(() => expect(window.location.pathname).toBe("/info"));
  await findMenu("zhaara");
});

it("the delete confirmation closes without deleting", async () => {
  const user = await openApp("/");
  await user.click(await screen.findByLabelText("Usuń zhaara"));
  await screen.findByRole("dialog", { name: "Usuń postać z chmury" });

  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(
    screen.getByRole("button", { name: "zhaara: wybierz" }),
  ).not.toBeNull();
  expect(requests).toContain("GET /api/characters");
  expect(requests.filter((r) => r.startsWith("DELETE"))).toEqual([]);
});
