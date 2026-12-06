// Exercises each legacy save shape through sheet hydration and a current-save reload.
import { readFileSync, readdirSync } from "node:fs";
import { expect, readSave, seedSave, test } from "./fixtures";

const groups = [
  ["v1-saves", "../src/domain/character/__fixtures__/v1-saves/"],
  ["v1-exports", "../src/domain/save/__fixtures__/v1-exports/"],
  ["v2-saves", "../src/domain/save/__fixtures__/v2-saves/"],
] as const;

// WS, health and class PU come from the v1 golden snapshot.
const goldenValues = {
  dalinar: {
    ws: 41,
    health: 32,
    basicPu: 3,
    ability: "Gniew",
    path: "Gladiator",
  },
  sali: {
    ws: 31,
    health: 27,
    basicPu: 3,
    ability: "Forma Kobry",
    path: "Druid Kła",
  },
  zhaara: {
    ws: 19,
    health: 33,
    basicPu: 5,
    ability: "Zniknięcie",
    path: "Truciciel",
  },
};

// The v4 copy fixtures are from earlier levels (Sali 9, Zhaara 8).
const copyHealth: Partial<Record<string, number>> = {
  "sali-copy": 26,
  "zhaara-copy": 30,
};

const legacyModule = /\/migrateLegacySave(?:-[^/?]+)?\.(?:ts|js)(?:\?|$)/;

for (const [group, path] of groups) {
  const directory = new URL(path, import.meta.url);
  const files = readdirSync(directory).filter(
    (file) => file.endsWith(".json") && !file.endsWith(".report.json"),
  );

  for (const file of files) {
    const save = JSON.parse(readFileSync(new URL(file, directory), "utf8"));
    const { name } = save.character ?? save;
    const fixture = file.replace(/^export-/, "").replace(/\.json$/, "");
    const hero = fixture.split("-")[0] as keyof typeof goldenValues;
    const golden = goldenValues[hero];
    const maxHealth = copyHealth[fixture] ?? golden.health;

    test(`${group}/${file} upgrades to v7 and renders the sheet`, async ({
      page,
      isMobile,
    }) => {
      const migrationRequests: string[] = [];
      page.on("request", (request) => {
        if (legacyModule.test(request.url()))
          migrationRequests.push(request.url());
      });
      await seedSave(page, save);
      await page.goto("/stats");

      const characterMenu = page.getByRole("button", { name: "Menu postaci" });
      await expect(
        characterMenu.getByText(name, { exact: true }),
      ).toBeVisible();
      await expect
        .poll(() => readSave(page))
        .toMatchObject({
          meta: { schemaVersion: 7 },
          character: { schemaVersion: 7, name },
        });
      expect(migrationRequests).not.toHaveLength(0);

      const wsRow = page.getByRole("row").filter({
        has: page.getByRole("rowheader", { name: /^WS\b/ }),
      });
      await expect(wsRow.getByRole("cell").last()).toHaveText(
        String(golden.ws),
      );

      const resourceSheet = page.getByRole("dialog", {
        name: "Zasoby i notatki",
      });
      if (isMobile) {
        await page
          .getByRole("button", { name: "Zasoby i notatki: otwórz panel" })
          .click();
      }
      await expect(
        page.getByRole("slider", { name: "Zdrowie", exact: true }),
      ).toHaveAttribute("aria-valuemax", String(maxHealth));
      if (isMobile) {
        await resourceSheet
          .getByRole("button", { name: "Zamknij", exact: true })
          .click();
      }

      const tabs = page.getByRole("navigation", {
        name: isMobile ? "Zakładki karty" : "Nawigacja",
      });
      await tabs.getByRole("link", { name: "Zdolności", exact: true }).click();
      await expect(
        page.getByRole("heading", { name: golden.ability, exact: true }),
      ).toBeVisible();
      await tabs.getByRole("link", { name: "Klasa", exact: true }).click();
      const pathHeading = page.getByRole("heading", {
        name: new RegExp(` · ${golden.path}$`),
      });
      await expect(pathHeading).toBeVisible();
      await expect(page.getByText(/^Darmowe PU$/).locator("..")).toHaveText(
        new RegExp(`Darmowe PU\\s*${golden.basicPu}`),
      );

      migrationRequests.length = 0;
      await page.reload();
      await expect(pathHeading).toBeVisible();
      expect(
        migrationRequests,
        "legacy module requests after reloading v7",
      ).toEqual([]);
    });
  }
}
