// Covers the read-first sheet: values are edited from their popover, dialog or in place, the page does not move when
// an editor opens, and the edits survive a reload.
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

test("a characteristic and a skill rank are edited from their popovers", async ({
  page,
}) => {
  await seedSave(page, dalinar);
  await page.goto("/stats");

  const plate = page.getByRole("button", { name: /^Walka wręcz \(WS\)/ });
  await expect(plate).toContainText("41");
  const before = await pageGeometry(page);
  await plate.click();
  const editor = page.getByRole("dialog", { name: "Walka wręcz" });
  await expect(editor).toBeVisible();
  expect(await pageGeometry(page)).toEqual(before);

  await editor.getByLabel("WS tymczasowe", { exact: true }).fill("-5");
  await expect(plate).toContainText("36");
  await expect(plate).toContainText("−5 tymcz.");
  // The last owned upgrade is a toggle: 15 → 10 → 15.
  const upgrade = editor.getByRole("button", { name: "Rozwój +15, 3 PU" });
  await upgrade.click();
  await expect(plate).toContainText("31");
  await upgrade.click();
  await page.keyboard.press("Escape");
  await expect(editor).toHaveCount(0);

  const row = page.getByRole("button", { name: /^Przeszukiwanie PER/ });
  await expect(row).toContainText("35");
  await row.click();
  const rank = page.getByRole("button", { name: "Przeszukiwanie, ranga 2" });
  await rank.click();
  await expect(row).toContainText("45");
  await expect(rank).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(plate).toContainText("36");
  await expect(row).toContainText("45");
});

test("money, armour and weapons", async ({ page }) => {
  await seedSave(page, dalinar);
  await page.goto("/equipment");

  const silver = page.getByRole("textbox", { name: "Srebro" }).first();
  await expect(silver).toHaveValue("82");
  await silver.fill("80");

  const change = page.getByRole("button", { name: "Dodaj / odejmij" });
  // Clear of the phone's bottom bar, so the click itself has nothing to scroll.
  await change.evaluate((button) => button.scrollIntoView({ block: "center" }));
  const before = await pageGeometry(page);
  await change.click();
  const purse = page.getByRole("dialog", { name: "Zmień walutę" });
  await expect(purse.getByLabel("Złoto")).toBeFocused();
  expect(await pageGeometry(page)).toEqual(before);
  await purse.getByLabel("Srebro").fill("5");
  await purse.getByRole("button", { name: "Dodaj" }).click();
  await expect(silver).toHaveValue("85");

  await page.getByRole("button", { name: /^Nogi/ }).click();
  const armour = page.getByRole("dialog", { name: "Edytuj zbroję" });
  await expect(armour.getByLabel("Nogi", { exact: true })).toBeFocused();
  await armour.getByLabel("Nogi pancerz").fill("2,5");
  await armour.getByRole("button", { name: "Gotowe" }).click();
  await expect(page.getByRole("button", { name: /^Nogi/ })).toContainText(
    "2.5",
  );

  // A cancelled new weapon leaves nothing behind.
  const weapons = page.getByRole("button", { name: /^Edytuj: / });
  await expect(weapons).toHaveCount(3);
  await page.getByRole("button", { name: "Dodaj broń" }).click();
  await page.getByRole("button", { name: "Anuluj" }).click();
  await expect(weapons).toHaveCount(3);
  await page.getByRole("button", { name: "Dodaj broń" }).click();
  await page.getByLabel("Nazwa").fill("Sztylet");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(weapons).toHaveCount(4);

  await page.reload();
  await expect(silver).toHaveValue("85");
  await page.getByRole("button", { name: "Edytuj: Sztylet" }).click();
  await page.getByRole("button", { name: "Usuń" }).click();
  await expect(weapons).toHaveCount(3);
});
