// @vitest-environment happy-dom
/** The admin page downloads every player's stored saves as one JSON file, or a single character's save. */
import { mockApi, openApp } from "@/test/renderApp";
import { screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

const exported = {
  exportedAt: "2026-01-02T00:00:00Z",
  characters: [
    {
      owner: { id: "2", name: "Gracz" },
      slug: "thrall",
      savedAt: "2026-01-01T00:00:00Z",
      save: { character: { name: "Thrall", schemaVersion: 1 } },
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
      raceId: "race:orkowie",
      classId: "class:szaman",
      owner: { id: "2", name: "Gracz", email: "player@example.test" },
    },
  ],
  "/api/admin/export": exported,
  "/api/admin/users/2/characters/thrall": exported.characters[0].save,
};

afterEach(() => vi.restoreAllMocks());

/** Answers the API and records what the page downloads. */
const watchDownloads = () => {
  mockApi((path) =>
    path in answers ? Response.json(answers[path]) : undefined,
  );
  const createUrl = vi
    .spyOn(URL, "createObjectURL")
    .mockReturnValue("blob:export");
  const downloads: { href: string; name: string }[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    downloads.push({ href: this.href, name: this.download });
  });
  return { createUrl, downloads };
};

it("an admin exports all characters", async () => {
  const { createUrl, downloads } = watchDownloads();

  const user = await openApp("/admin");
  const button = await screen.findByRole<HTMLButtonElement>("button", {
    name: /Eksportuj wszystkie/,
  });
  await waitFor(() => expect(button.disabled).toBe(false));
  await user.click(button);

  await waitFor(() => expect(downloads).toHaveLength(1));
  expect(downloads[0].href).toBe("blob:export");
  expect(downloads[0].name).toMatch(
    /^warcraft-rpg-characters-\d{4}-\d{2}-\d{2}\.json$/,
  );
  expect(createUrl).toHaveBeenCalledTimes(1);
  const blob = createUrl.mock.calls[0][0] as Blob;
  expect(JSON.parse(await blob.text())).toEqual(exported);
});

it("an admin exports one character from its card", async () => {
  const { createUrl, downloads } = watchDownloads();

  const user = await openApp("/admin");
  await user.click(
    await screen.findByRole("button", { name: "Eksportuj Thrall (JSON)" }),
  );

  await waitFor(() => expect(downloads).toHaveLength(1));
  expect(downloads[0].name).toBe("Thrall-character.json");
  const blob = createUrl.mock.calls[0][0] as Blob;
  expect(JSON.parse(await blob.text())).toEqual(exported.characters[0].save);
});
