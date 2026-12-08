// Covers the ability editor: buying, persistence, removing with a PU refund,
// buying despite an unmet requirement, and a custom ability.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await seedSave(page, sali);
  await page.goto("/abilities");
});

test("Sali can buy and remove an ability from Dzikość", async ({ page }) => {
  const editor = page.getByRole("dialog", { name: "Edycja zdolności" });
  const open = page.getByRole("button", { name: "Edytuj", exact: true });
  const freePu = editor.getByText("Wolne PU", { exact: true }).locator("..");
  const abilityName = "Forma Morsa";
  const row = editor.getByRole("option").filter({ hasText: abilityName });
  const buy = editor.getByRole("button", { name: "Wykup za 1 PU" });
  const remove = editor.getByRole("button", { name: "Usuń", exact: true });
  const purchased = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: abilityName, exact: true }),
  });
  const expectFreePu = (value: number) =>
    expect(freePu).toHaveText(new RegExp(`^Wolne PU\\s*${value}$`));

  await expect(purchased).toHaveCount(0);
  await open.click();
  await expect(freePu).toHaveText(/Wolne PU\s*\d+/);
  const before = Number(
    (await freePu.textContent())?.replace("Wolne PU", "").trim(),
  );
  await row.click();
  await buy.click();
  // The editor stays open: the same ability can now be removed.
  await expect(remove).toBeVisible();
  await expect(editor.getByText("Wykupiona", { exact: true })).toBeVisible();
  await expectFreePu(before - 1);

  await page.reload();
  await expect(purchased).toBeVisible();
  await open.click();
  await row.click();
  await expect(editor.getByText("Usunięcie zwróci 1 PU.")).toBeVisible();
  await remove.click();
  await expect(buy).toBeVisible();
  await expectFreePu(before);
  await editor.getByRole("button", { name: "Zamknij" }).click();
  await expect(purchased).toHaveCount(0);
});

test("an unmet requirement warns but does not block the purchase", async ({
  page,
}) => {
  const editor = page.getByRole("dialog", { name: "Edycja zdolności" });
  const row = editor
    .getByRole("option")
    .filter({ hasText: "Cierniste Pociski" });
  await page.getByRole("button", { name: "Edytuj", exact: true }).click();
  await expect(
    row.getByRole("img", { name: /^Niespełnione wymagania: .*Nasionka/ }),
  ).toBeVisible();
  await row.click();
  await expect(
    editor
      .getByRole("complementary", { name: "Wymagania przy wykupie" })
      .getByRole("listitem")
      .filter({ hasText: "Nasionka" }),
  ).toContainText("niespełnione");

  await editor.getByRole("button", { name: "Kup mimo to" }).click();
  await expect(editor.getByText("Wykupiona", { exact: true })).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Cierniste Pociski", exact: true }),
  ).toBeVisible();
});

test("the book select narrows the list to one book", async ({ page }) => {
  await page.getByRole("button", { name: "Edytuj", exact: true }).click();
  const editor = page.getByRole("dialog", { name: "Edycja zdolności" });
  const options = editor.getByRole("listbox").getByRole("option");
  const book = editor.getByRole("combobox", { name: "Księga" });
  const all = await options.count();
  await book.selectOption("Dzikość");
  await expect(options.filter({ hasText: "Forma Morsa" })).toBeVisible();
  expect(await options.count()).toBeLessThan(all);
  await book.selectOption("Wszystkie księgi");
  await expect(options).toHaveCount(all);
});

test("a custom ability is added, edited and removed in the editor", async ({
  page,
}) => {
  const editor = page.getByRole("dialog", { name: "Edycja zdolności" });
  await page.getByRole("button", { name: "Edytuj", exact: true }).click();
  await editor.getByRole("button", { name: "Dodaj własną" }).click();
  await editor.getByLabel("Nazwa").fill("Dar MG");
  await editor.getByRole("button", { name: "Zapisz" }).click();
  await expect(editor.getByRole("heading", { name: "Dar MG" })).toBeVisible();

  await editor.getByRole("button", { name: "Edytuj", exact: true }).click();
  await editor.getByLabel("Nazwa").fill("Dar Mistrza");
  await editor.getByRole("button", { name: "Zapisz" }).click();
  await expect(
    editor.getByRole("heading", { name: "Dar Mistrza" }),
  ).toBeVisible();

  page.once("dialog", (confirmation) => confirmation.accept());
  await editor.getByRole("button", { name: "Usuń", exact: true }).click();
  await expect(
    editor.getByRole("heading", { name: "Dar Mistrza" }),
  ).toHaveCount(0);
});
