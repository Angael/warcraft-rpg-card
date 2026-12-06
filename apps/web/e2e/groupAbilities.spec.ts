// Covers the "Grupuj zdolności" switch: off by default (active first, passive last), remembered after a reload.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("abilities are one list until circles are grouped", async ({ page }) => {
  await seedSave(page, sali);
  await page.goto("/abilities");

  const toggle = page.getByRole("switch", { name: "Grupuj zdolności" });
  // The group label is a paragraph; an ability of the same name is an <h4>.
  const heading = page.locator("p").filter({ hasText: /^Dzikość$/ });
  await expect(toggle).not.toBeChecked();
  await expect(page.getByRole("article").first()).toBeVisible();
  await expect(heading).toHaveCount(0);

  const passive = await page
    .getByRole("article")
    .evaluateAll((cards) =>
      cards.map((card) =>
        /pasywna$/.test(card.querySelector("h4 + span")?.textContent ?? ""),
      ),
    );
  expect(passive).toContain(true);
  expect(passive).toContain(false);
  expect(passive).toEqual([...passive].sort((a, b) => Number(a) - Number(b)));

  await toggle.click();
  await expect(heading).toBeVisible();
  await page.reload();
  await expect(toggle).toBeChecked();
  await expect(heading).toBeVisible();
});
