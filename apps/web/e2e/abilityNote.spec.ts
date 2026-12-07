// Covers the ability note: edited in place, saved while typing, focus kept (also when the first letter adds a granted ability to the save).
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, readSave, seedSave, test } from "./fixtures";

test("a note saves while typing and survives a reload", async ({ page }) => {
  await seedSave(page, sali);
  await page.goto("/abilities");
  const cards = page.getByRole("article").filter({
    has: page.getByRole("button", { name: "Dodaj notatkę" }),
  });
  const name = await cards.first().getByRole("heading").innerText();
  const card = page.getByRole("article").filter({
    has: page.getByRole("heading", { name, exact: true }),
  });
  const field = card.getByRole("textbox", { name: "Notatka" });

  await card.getByRole("button", { name: "Dodaj notatkę" }).click();
  await expect(field).toBeFocused();
  await page.keyboard.type("Ładunki: 5 sztuk");
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("Ładunki: 5 sztuk");
  // Saved without leaving the field.
  expect(JSON.stringify(await readSave(page))).toContain("Ładunki: 5 sztuk");

  await page.reload();
  await card.getByText("Ładunki: 5 sztuk").click();
  await page.keyboard.type("!");
  await card.getByRole("button", { name: "Gotowe" }).click();
  await expect(field).toHaveCount(0);
  await expect(card.getByText("Ładunki: 5 sztuk!")).toBeVisible();

  await card.getByRole("button", { name: "Edytuj notatkę" }).click();
  await field.fill("");
  await page.keyboard.press("Escape");
  await expect(
    card.getByRole("button", { name: "Dodaj notatkę" }),
  ).toBeVisible();
});

test("typing a note on a granted ability missing from the save keeps the card", async ({
  page,
}) => {
  const save = structuredClone(sali);
  save.abilities.abilities = [];
  await seedSave(page, save);
  for (const path of ["/abilities", "/battle"]) {
    await page.goto(path);
    const add = page.getByRole("button", { name: "Dodaj notatkę" });
    await expect(add.first()).toBeVisible();
    const headings = page.getByRole("article").getByRole("heading");
    const order = await headings.allInnerTexts();
    await add.last().click();
    const field = page.getByRole("textbox", { name: "Notatka" });
    await page.keyboard.type(`Od MG ${path}`);
    await expect(field).toBeFocused();
    await expect(field).toHaveValue(`Od MG ${path}`);
    expect(await headings.allInnerTexts()).toEqual(order);
    await page.keyboard.press("Escape");
    await expect(field).toHaveCount(0);
  }
});
