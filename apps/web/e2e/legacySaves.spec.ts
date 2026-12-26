// A v1 save loads the lazy migration chunk once and not again after the upgrade. Every save shape: the golden and migration tests in src/domain/save.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, readSave, seedSave, test } from "./fixtures";

const legacyModule = /\/migrateLegacySave(?:-[^/?]+)?\.(?:ts|js)(?:\?|$)/;

test("a v1 save upgrades to the current version and loads the migrator only once", async ({
  page,
}) => {
  const migrationRequests: string[] = [];
  page.on("request", (request) => {
    if (legacyModule.test(request.url())) migrationRequests.push(request.url());
  });
  await seedSave(page, sali);
  await page.goto("/stats");
  const ws = page.getByRole("button", {
    name: "Walka wręcz (WS): 31",
    exact: true,
  });
  await expect(ws).toBeVisible();
  await expect
    .poll(() => readSave(page))
    .toMatchObject({ character: { schemaVersion: 13 } });
  expect(migrationRequests).not.toHaveLength(0);

  migrationRequests.length = 0;
  await page.reload();
  await expect(ws).toBeVisible();
  expect(migrationRequests).toEqual([]);
});
