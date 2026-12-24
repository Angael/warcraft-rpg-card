// Opening an editor must not move the page. The edits themselves: src/components/tabs/sheetEditing.flow.test.tsx.
import type { Page } from "@playwright/test";
import dalinar from "../src/domain/character/__fixtures__/v1-saves/dalinar.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

const pageGeometry = (page: Page) =>
  page.evaluate(() => ({
    scroll: window.scrollY,
    main: document.querySelector("main")?.getBoundingClientRect().toJSON(),
  }));

test("the characteristic popover does not move the page @phone", async ({
  page,
}) => {
  await seedSave(page, dalinar);
  await page.goto("/stats");
  const plate = page.getByRole("button", { name: /^Walka wręcz \(WS\)/ });
  await expect(plate).toContainText("41");
  const before = await pageGeometry(page);
  await plate.click();
  await expect(page.getByRole("dialog", { name: "Walka wręcz" })).toBeVisible();
  expect(await pageGeometry(page)).toEqual(before);
});

test("the currency popover does not move the page @phone", async ({ page }) => {
  await seedSave(page, dalinar);
  await page.goto("/equipment");
  const change = page.getByRole("button", { name: "Dodaj / odejmij" });
  // Clear of the phone's bottom bar, so the click itself has nothing to scroll.
  await change.evaluate((button) => button.scrollIntoView({ block: "center" }));
  const before = await pageGeometry(page);
  await change.click();
  const purse = page.getByRole("dialog", { name: "Zmień walutę" });
  await expect(purse.getByLabel("Złoto")).toBeFocused();
  expect(await pageGeometry(page)).toEqual(before);
});
