// Covers Zhaara's migrated recipe collection and the Adept quest's live PER reward.
import zhaara from "../src/domain/character/__fixtures__/v1-saves/zhaara.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await seedSave(page, zhaara);
  await page.goto("/alchemy");
});

test("Zhaara's known recipes survive migration", async ({ page }) => {
  await page.getByRole("tab", { name: "Mikstury" }).click();
  const recipes = page.getByRole("tabpanel", { name: "Mikstury" });
  await expect(
    recipes.getByRole("radio", { name: "Tylko znane" }),
  ).toBeChecked();
  await expect(
    recipes.getByText("Prosta Trucizna", { exact: true }),
  ).toBeVisible();
});

test("completing Zielarz: Adept adds 3 PER", async ({ page }) => {
  const questsTab = page.getByRole("tab", { name: "Zadania księgi" });
  const adept = page.getByTestId("alchemy-quest").filter({
    hasText: "Zielarz: Adept",
  });

  // This save already completed Adept. Toggle it off to measure the baseline.
  await questsTab.click();
  await adept.getByRole("button", { name: "Ukończone", exact: true }).click();
  await expect(adept.getByText("Perk aktywny")).toBeHidden();
  await page.goto("/stats");
  const perception = page.getByRole("button", { name: /^Percepcja \(PER\): / });
  await expect(perception).toBeVisible();
  const before = Number(
    (await perception.getAttribute("aria-label"))?.split(": ")[1],
  );

  await page.goto("/alchemy");
  await questsTab.click();
  await adept.getByRole("button", { name: "Oznacz jako ukończone" }).click();
  await expect(adept.getByText("Perk aktywny")).toBeVisible();
  await page.goto("/stats");
  await expect(perception).toHaveAccessibleName(
    `Percepcja (PER): ${before + 3}`,
  );
});
