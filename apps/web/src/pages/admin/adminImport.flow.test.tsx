// @vitest-environment happy-dom
/** The admin page imports picked characters from an export file. */
import { mockApi, openApp } from "@/test/renderApp";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";

const save = (name: string) => ({ character: { name, schemaVersion: 1 } });
const exported = {
  exportedAt: "2026-01-02T00:00:00Z",
  characters: [
    {
      owner: { id: "2", name: "Gracz" },
      slug: "thrall",
      savedAt: "2026-01-01T00:00:00Z",
      save: save("Thrall"),
    },
    {
      owner: { id: "2", name: "Gracz" },
      slug: "rexxar",
      savedAt: "2026-01-01T00:00:00Z",
      save: save("Rexxar"),
    },
    {
      owner: { id: "3", name: "Inny" },
      slug: "jaina",
      savedAt: "2026-01-01T00:00:00Z",
      save: save("Jaina"),
    },
  ],
};

const answers: Record<string, unknown> = {
  "/api/auth/me": {
    user: {
      id: "1",
      email: "admin@example.test",
      name: "Admin",
      picture: null,
      isAdmin: true,
    },
  },
  "/api/characters": [],
  "/api/admin/characters": [
    {
      slug: "thrall",
      name: "Thrall",
      savedAt: "2026-01-01T00:00:00Z",
      owner: { id: "2", name: "Gracz", email: "player@example.test" },
    },
  ],
};

it("an admin imports only the picked characters into their own account", async () => {
  const posted: unknown[] = [];
  let imported: { slug: string; name: string; savedAt: string }[] = [];
  mockApi((path, init) => {
    // The server lists what was imported into the admin's account from now on.
    if (path === "/api/characters") return Response.json(imported);
    if (path === "/api/admin/characters" && imported.length)
      return Response.json([
        ...(answers[path] as unknown[]),
        ...imported.map((c) => ({
          ...c,
          owner: { id: "1", name: "Admin", email: "admin@example.test" },
        })),
      ]);
    if (path === "/api/admin/import") {
      const body = JSON.parse(String(init?.body)) as {
        characters: { ownerId: string; slug: string }[];
      };
      posted.push(body);
      imported = body.characters.map((c) => ({
        slug: c.slug,
        name: c.slug,
        savedAt: "2026-01-01T00:00:00Z",
      }));
      return Response.json({
        results: body.characters.map((c) => ({ ...c, status: "imported" })),
      });
    }
    return path in answers ? Response.json(answers[path]) : undefined;
  });

  const user = await openApp("/admin");
  // openApp loads a fresh module graph: read the store the app uses.
  const { useCloudCharacterListStore } = await import(
    "@/store/cloudCharacterRepository"
  );
  const importButton = await screen.findByRole<HTMLButtonElement>("button", {
    name: /Importuj z pliku/,
  });
  await waitFor(() => expect(importButton.disabled).toBe(false));
  const input = screen.getByTestId("admin-import-file");
  fireEvent.change(input, {
    target: {
      files: [
        new File([JSON.stringify(exported)], "export.json", {
          type: "application/json",
        }),
      ],
    },
  });

  const dialog = await screen.findByRole("dialog", { name: "Import postaci" });
  const d = within(dialog);
  expect(d.getByText(/już jest, pominie/)).toBeTruthy();
  await user.click(d.getByRole("checkbox", { name: /Rexxar/ }));
  await user.click(d.getByRole("radio", { name: "Na moje konto" }));
  await user.click(d.getByRole("switch", { name: "Nadpisz istniejące" }));
  await user.click(d.getByRole("button", { name: "Importuj (2)" }));

  const result = await screen.findByRole("dialog", { name: "Wynik importu" });
  // Both lists already know the new saves: no page reload needed to open them.
  expect(
    useCloudCharacterListStore.getState().characters.map((c) => c.slug),
  ).toEqual(["thrall", "jaina"]);
  const closeButtons = within(result).getAllByRole("button", {
    name: "Zamknij",
  });
  await user.click(closeButtons[closeButtons.length - 1]);
  expect(await screen.findByText("jaina")).toBeTruthy();
  expect(posted).toEqual([
    {
      overwrite: true,
      characters: [
        { ownerId: "1", slug: "thrall", save: save("Thrall") },
        { ownerId: "1", slug: "jaina", save: save("Jaina") },
      ],
    },
  ]);
});

it("refuses a file that is not an export", async () => {
  mockApi((path) =>
    path in answers ? Response.json(answers[path]) : undefined,
  );
  await openApp("/admin");
  await screen.findByRole("button", { name: /Importuj z pliku/ });
  fireEvent.change(screen.getByTestId("admin-import-file"), {
    target: { files: [new File(['{"name":"x"}'], "x.json")] },
  });
  expect(
    await screen.findByText("To nie jest plik eksportu postaci."),
  ).toBeTruthy();
});
