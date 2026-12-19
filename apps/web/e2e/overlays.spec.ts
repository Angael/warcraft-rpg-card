// Covers modals in a real browser: focus stays inside and returns, they stack, and the phone back button closes quick find.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import zhaara from "../src/domain/save/__fixtures__/v2-saves/zhaara.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("a new note saves while typing without losing focus", async ({ page }) => {
  await seedSave(page, sali);
  await page.goto("/info");
  const add = page.getByRole("button", { name: "Dodaj notatkę" }).last();
  await add.click();
  const editor = page.getByRole("dialog");
  const title = editor.getByLabel("Tytuł");
  await expect(title).toBeFocused();
  await page.keyboard.type("Karczma");
  // The first autosave gives the note its id.
  await expect(editor).toHaveAccessibleName("Edytuj notatkę");
  await page.keyboard.type(" pod Smokiem");
  await expect(title).toHaveValue("Karczma pod Smokiem");

  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  await expect(editor.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(editor).toHaveCount(0);
  await expect(add).toBeFocused();
  await page.reload();
  await expect(page.getByText("Karczma pod Smokiem").last()).toBeVisible();
});

test("a note opened from the phone sheet closes back to the sheet", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "the sheet exists on phones only");
  await seedSave(page, zhaara);
  await page.goto("/stats");
  // Hold the sheet below the viewport edge to catch a scrollbar during its entrance.
  const pause = await page.addStyleTag({
    content: '[role="dialog"] { animation-play-state: paused !important; }',
  });
  await page.getByRole("button", { name: /zasob/i }).first().click();
  const sheet = page.getByRole("dialog", { name: "Zasoby i notatki" });
  const overlayScroll = await sheet.locator("..").evaluate((overlay) => {
    overlay.scrollTop = 1;
    return overlay.scrollTop;
  });
  expect(overlayScroll).toBe(0);
  await pause.evaluate((style) => {
    style.parentNode?.removeChild(style);
  });
  await sheet.getByText(zhaara.notes[0]?.title ?? "").click();
  const editor = page.getByRole("dialog", { name: "Edytuj notatkę" });
  await editor.getByLabel("Treść").click();
  await page.keyboard.press("Escape");
  await expect(editor).toHaveCount(0);
  await expect(sheet).toBeVisible();
});

test("quick find takes typing at once and gives focus back", async ({
  page,
  isMobile,
}) => {
  await page.goto("/wiki");
  const trigger = page
    .getByRole("button", { name: "Szukaj w podręczniku (Ctrl+K)" })
    .first();
  await trigger.focus();
  await page.keyboard.press("Control+k");
  const find = page.getByRole("dialog", { name: "Szukaj w podręczniku" });
  await expect(find.getByRole("combobox")).toBeFocused();
  if (isMobile) await page.goBack();
  else await page.keyboard.press("Escape");
  await expect(find).toHaveCount(0);
  await expect(page).toHaveURL(/\/wiki$/);
  await expect(trigger).toBeFocused();
});

test("the sheet fills the mobile layout and stays put under quick find", async ({
  page,
}) => {
  await seedSave(page, zhaara);
  await page.goto("/abilities");
  const main = page.locator("main");
  await expect(main).toBeVisible();
  const bounds = () =>
    main.evaluate((element) => {
      const { left, right } = element.getBoundingClientRect();
      return { left, right };
    });
  const before = await bounds();
  if ((page.viewportSize()?.width ?? 0) <= 992) {
    expect(before.right - before.left).toBe(
      await main.evaluate((element) => element.parentElement?.clientWidth),
    );
  }
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(bounds).toEqual(before);
});
