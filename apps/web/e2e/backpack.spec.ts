// Browser coverage for the inventory list: nothing moves on focus or on a switch, and the layout fits.
import dalinar from "../src/domain/character/__fixtures__/v1-saves/dalinar.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await seedSave(page, {
    ...dalinar,
    equipment: {
      ...dalinar.equipment,
      inventoryNotes:
        "Kostur 1 j\nBroszka +2 INT, +2 SPT\nAmulet +5 SPT chroni przed urokami\nLampa świeci INT/15 godzin",
    },
  });
  await page.goto("/equipment");
});

test("focus, typing and switches do not move the list", async ({ page }) => {
  const bonus = page.getByRole("button", { name: "+5 SPT" });
  await bonus.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const list = page.getByRole("region", { name: "Ozdoby" });
  const boxes = () =>
    list.evaluate((section) =>
      [...section.querySelectorAll("button, textarea, input")].map((el) => {
        const box = el.getBoundingClientRect();
        const top = section.getBoundingClientRect().top;
        return [box.x, box.y - top, box.width, box.height].map(Math.round);
      }),
    );
  const before = await boxes();
  await page.getByLabel("Opis: Amulet").click();
  expect(await boxes()).toEqual(before);
  await bonus.click();
  await expect(bonus).toHaveAttribute("aria-pressed", "true");
  expect(await boxes()).toEqual(before);
  await page.getByLabel("Nazwa: Amulet").click();
  expect(await boxes()).toEqual(before);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("a changed number keeps the bonus on", async ({ page }) => {
  await page.getByRole("button", { name: "+5 SPT" }).click();
  const notes = page.getByLabel("Opis: Amulet");
  await notes.focus();
  await notes.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(2, 2));
  await page.keyboard.press("Backspace");
  await page.keyboard.insertText("7");
  await expect(page.getByRole("button", { name: "+7 SPT" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("a pasted description becomes one item", async ({ page }) => {
  await page.getByLabel("Nazwa nowego przedmiotu").evaluate((el) => {
    const data = new DataTransfer();
    data.setData("text", "Pas strażnika\n+3 STA\nZnaleziony w Dalaranie.");
    el.dispatchEvent(
      new ClipboardEvent("paste", { clipboardData: data, bubbles: true }),
    );
  });
  const row = page.getByRole("listitem").filter({
    has: page.getByLabel("Nazwa: Pas strażnika"),
  });
  await expect(row).toBeInViewport();
  await row.getByRole("button", { name: "+3 STA" }).click();
  await page.goto("/stats");
  await page.getByRole("button", { name: /\(STA\):/ }).click();
  await expect(page.getByText("Pas strażnika", { exact: true })).toBeVisible();
});
