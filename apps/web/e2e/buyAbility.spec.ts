// Covers ability-book purchase, persistence, and removal with a PU refund.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("Sali can buy and remove an ability from Dzikość", async ({ page }) => {
  await seedSave(page, sali);
  await page.goto("/abilities");

  const book = page.getByRole("dialog", { name: "Księgi zdolności" });
  const add = page.getByRole("button", { name: "Dodaj", exact: true });
  const freePu = book.getByText("Wolne PU", { exact: true }).locator("..");
  const abilityName = "Forma Morsa";
  const purchased = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: abilityName, exact: true }),
  });
  const price = 1;

  await expect(purchased).toHaveCount(0);
  await add.click();
  await book.getByRole("button", { name: "Dzikość", exact: true }).click();
  const offer = book.locator('[data-state="open"]').filter({
    has: page.getByText(abilityName, { exact: true }),
  });
  await expect(offer.getByText(`${price} PU`, { exact: true })).toBeVisible();
  await expect(offer.getByText("Za mało wolnych PU")).toHaveCount(0);
  await expect(freePu).toHaveText(/Wolne PU\s*\d+/);
  const before = Number(
    (await freePu.innerText()).replace("Wolne PU", "").trim(),
  );
  await offer.getByRole("button", { name: "Wykup", exact: true }).click();
  await expect(purchased).toBeVisible();
  await add.click();
  await expect(freePu).toHaveText(
    new RegExp(`^Wolne PU\\s*${before - price}$`),
  );

  await page.reload();
  await expect(purchased).toBeVisible();
  page.once("dialog", (confirmation) => confirmation.accept());
  await purchased.getByRole("button", { name: "Usuń zdolność" }).click();
  await expect(purchased).toHaveCount(0);

  await add.click();
  await expect(freePu).toHaveText(new RegExp(`^Wolne PU\\s*${before}$`));
});
