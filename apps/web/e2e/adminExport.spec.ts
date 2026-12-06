// The admin page downloads every player's stored saves as one JSON file.
import { readFile } from "node:fs/promises";
import { expect, test } from "./fixtures";

test("an admin exports all characters", async ({ page }, testInfo) => {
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
  await page.route("**/api/auth/me", (route) =>
    route.fulfill({
      json: {
        user: {
          id: "1",
          email: "admin@example.test",
          name: "Admin",
          picture: null,
          isAdmin: true,
        },
      },
    }),
  );
  await page.route("**/api/characters", (route) => route.fulfill({ json: [] }));
  await page.route("**/api/admin/characters", (route) =>
    route.fulfill({
      json: [
        {
          slug: "thrall",
          name: "Thrall",
          savedAt: "2026-01-01T00:00:00Z",
          raceId: "race:orkowie",
          classId: "class:szaman",
          owner: { id: "2", name: "Gracz", email: "player@example.test" },
        },
      ],
    }),
  );
  await page.route("**/api/admin/export", (route) =>
    route.fulfill({ json: exported }),
  );

  await page.goto("/admin");
  const button = page.getByRole("button", { name: "Eksportuj wszystkie" });
  await expect(button).toBeEnabled();
  await page.screenshot({ path: testInfo.outputPath("admin.png") });
  const downloadPromise = page.waitForEvent("download");
  await button.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(
    /^warcraft-rpg-characters-\d{4}-\d{2}-\d{2}\.json$/,
  );
  expect(JSON.parse(await readFile(await download.path(), "utf8"))).toEqual(
    exported,
  );
});
