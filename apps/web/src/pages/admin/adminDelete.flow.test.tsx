// @vitest-environment happy-dom
/** An admin deletes another player's character from the admin page, only after confirming. */
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";

const DELETE_URL = "/api/admin/users/2/characters/thrall";

const meta = (slug: string, name: string) => ({
  slug,
  name,
  savedAt: "2026-01-01T00:00:00Z",
  raceId: "race:orkowie",
  classId: "class:szaman",
  owner: { id: "2", name: "Gracz", email: "player@example.test" },
});

let stored = [meta("thrall", "Thrall"), meta("garona", "Garona")];
let deleted: string[] = [];
let failing = false;

beforeEach(() => {
  stored = [meta("thrall", "Thrall"), meta("garona", "Garona")];
  deleted = [];
  failing = false;
  mockApi((path, init) => {
    if (init?.method === "DELETE") {
      deleted.push(path);
      if (failing) return new Response(null, { status: 500 });
      stored = stored.filter(({ slug }) => !path.endsWith(`/${slug}`));
      return new Response(null, { status: 204 });
    }
    if (path === "/api/auth/me")
      return Response.json({
        user: {
          id: "1",
          email: "admin@example.test",
          name: "Admin",
          picture: null,
          isAdmin: true,
        },
      });
    if (path === "/api/characters") return Response.json([]);
    if (path === "/api/admin/characters") return Response.json(stored);
    return undefined;
  });
});

const askToDelete = async () => {
  const user = await openApp("/admin");
  await user.click(await screen.findByLabelText("Usuń Thrall"));
  const dialog = await screen.findByRole("dialog", { name: "Usuń postać" });
  expect(dialog.textContent).toContain("Thrall");
  expect(dialog.textContent).toContain("Gracz");
  return { user, dialog };
};

it("deletes only after the confirmation", async () => {
  const { user, dialog } = await askToDelete();
  await user.click(within(dialog).getByRole("button", { name: "Anuluj" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(deleted).toEqual([]);

  await user.click(screen.getByLabelText("Usuń Thrall"));
  await user.click(
    within(await screen.findByRole("dialog")).getByRole("button", {
      name: "Usuń postać",
    }),
  );
  await waitFor(() =>
    expect(screen.queryByLabelText("Thrall: wybierz")).toBeNull(),
  );
  expect(deleted).toEqual([DELETE_URL]);
  expect(screen.getByLabelText("Garona: wybierz")).not.toBeNull();
});

it("a failed delete keeps the character and says so", async () => {
  failing = true;
  const { user, dialog } = await askToDelete();
  await user.click(within(dialog).getByRole("button", { name: "Usuń postać" }));
  await screen.findByText(/Nie udało się usunąć postaci/);
  expect(screen.getByLabelText("Thrall: wybierz")).not.toBeNull();
});
