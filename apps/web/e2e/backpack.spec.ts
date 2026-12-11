// The backpack reads weights and formulas in its text: while reading, "INT/15" shows the character's
// number; a click on the read view puts the caret at that spot of the source, and nothing moves.
import dalinar from "../src/domain/character/__fixtures__/v1-saves/dalinar.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("backpack formulas show numbers and a click edits in place", async ({
  page,
}, testInfo) => {
  await seedSave(page, dalinar);
  await page.goto("/equipment");
  const field = page.getByRole("textbox", { name: "Przedmioty i ekwipunek" });
  await field.fill("Czapka 0,5 j, świeci INT/15 godzin\nKostur 1 j, +7 INT");
  await field.blur();

  const pad = page.locator("label", { has: field });
  const computed = pad.locator("[data-display]");
  await expect(computed).toHaveCount(1);
  await expect(computed).not.toHaveText("INT/15");
  await pad.scrollIntoViewIfNeeded();
  await computed.hover();
  await expect(page.getByRole("dialog")).toContainText("INT/15");
  await pad.screenshot({ path: testInfo.outputPath("backpack-read.png") });

  const before = await pad.boundingBox();
  // Click inside "Kostur", between "Kos" and "tur".
  const point = await page.evaluate(() => {
    const span = [...document.querySelectorAll("[data-start]")].find((el) =>
      el.textContent?.includes("Kostur"),
    )!;
    const node = span.firstChild!;
    const at = node.textContent!.indexOf("Kostur") + 3;
    const range = document.createRange();
    range.setStart(node, at);
    range.setEnd(node, at + 1);
    const box = range.getBoundingClientRect();
    return { x: box.x + 1, y: box.y + box.height / 2 };
  });
  await page.mouse.click(point.x, point.y);
  await expect(field).toBeFocused();
  const caret = await field.evaluate((el: HTMLTextAreaElement) =>
    el.value.slice(0, el.selectionStart).split("\n").pop(),
  );
  expect(caret).toBe("Kos");
  await expect(pad.locator("[data-display]")).toHaveCount(0);
  await expect(pad).toContainText("INT/15");
  expect(await pad.boundingBox()).toEqual(before);
  await pad.screenshot({ path: testInfo.outputPath("backpack-edit.png") });
});
