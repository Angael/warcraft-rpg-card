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
  const list = page.getByRole("region", { name: "Inne" });
  // While a description is edited its switches are plain text, so focus is checked on the fields.
  const boxes = (selector = "button, textarea, input") =>
    list.evaluate(
      (section, selector) =>
        [...section.querySelectorAll(selector)].map((el) => {
          const box = el.getBoundingClientRect();
          const top = section.getBoundingClientRect().top;
          return [box.x, box.y - top, box.width, box.height].map(Math.round);
        }),
      selector,
    );
  const before = await boxes();
  await bonus.click();
  await expect(bonus).toHaveAttribute("aria-pressed", "true");
  expect(await boxes()).toEqual(before);
  const fields = await boxes("textarea, input");
  await list.locator("span", { hasText: "chroni przed urokami" }).click();
  await expect(page.getByLabel("Opis: Amulet")).toBeFocused();
  expect(await boxes("textarea, input")).toEqual(fields);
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
  await notes.blur();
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
