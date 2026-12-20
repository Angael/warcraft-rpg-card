// A v1 save upgrades to the current version in a real browser and still opens after a reload. Every save shape: src/domain/save/legacy*.flow.test.tsx.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, readSave, seedSave, test } from "./fixtures";

test("a v1 save upgrades to v8 and opens again after a reload", async ({
  page,
}) => {
  await seedSave(page, sali);
  await page.goto("/stats");
  const ws = page.getByRole("button", {
    name: "Walka wręcz (WS): 31",
    exact: true,
  });
  await expect(ws).toBeVisible();
  await expect
    .poll(() => readSave(page))
    .toMatchObject({ character: { schemaVersion: 8 } });

  await page.reload();
  await expect(ws).toBeVisible();
});
