// Covers "Bonusy od MG": a maximum is rules + bonus, saved as one modifier, and removing the bonus restores it.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("a GM bonus goes on top of the maximum from the rules", async ({
  page,
  isMobile,
}) => {
  await seedSave(page, sali);
  await page.goto("/stats");

  // On phones the resource panel sits in a sheet opened from the resource strip.
  const openPanel = async () => {
    if (isMobile)
      await page
        .getByRole("button")
        .filter({ hasText: "Kondycja" })
        .first()
        .click();
  };
  await openPanel();
  const open = page
    .getByRole("button", { name: "Bonusy od MG i dodatkowy zasób" })
    .first();
  const bonus = page.getByLabel("Bonus od MG: Zdrowie");
  const health = page.getByRole("slider", { name: /Zdrowie/ }).first();

  await open.click();
  await bonus.fill("0");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(bonus).toHaveCount(0);
  const base = Number(await health.getAttribute("aria-valuemax"));

  await open.click();
  await bonus.fill("5");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(health).toHaveAttribute("aria-valuemax", String(base + 5));

  await page.reload();
  await openPanel();
  await expect(health).toHaveAttribute("aria-valuemax", String(base + 5));
  await open.click();
  await expect(bonus).toHaveValue("5");
  await bonus.fill("");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(health).toHaveAttribute("aria-valuemax", String(base));

  // A higher destiny maximum refills the points; a lower one only caps them.
  const destinyBonus = page.getByLabel("Bonus od MG: Przeznaczenie");
  const destiny = page.getByRole("textbox", {
    name: "Przeznaczenie",
    exact: true,
  });
  await expect(destiny).toHaveValue("0");
  await open.click();
  await destinyBonus.fill("1");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(destiny).toHaveValue("4");
  await open.click();
  await destinyBonus.fill("");
  await page.getByRole("button", { name: "Zapisz" }).click();
  await expect(destiny).toHaveValue("3");
});
