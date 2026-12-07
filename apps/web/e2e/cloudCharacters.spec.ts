// A signed-in player opens cloud characters from the list and the top bar, keeps them after a refresh, and sees why one failed.
import sali from "../src/domain/save/__fixtures__/v2-saves/sali.json" with {
  type: "json",
};
import zhaara from "../src/domain/save/__fixtures__/v2-saves/zhaara.json" with {
  type: "json",
};
import { expect, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) =>
    route.fulfill({
      json: {
        user: {
          id: "1",
          email: "player@example.test",
          name: "Gracz",
          picture: null,
        },
      },
    }),
  );
  await page.route("**/api/characters", (route) =>
    route.fulfill({
      json: ["sali", "zhaara", "zaginiony"].map((slug) => ({
        slug,
        name: slug,
        savedAt: "2026-01-01T00:00:00Z",
      })),
    }),
  );
  const saves = {
    sali: { ...sali, name: "sali" },
    zhaara: { ...zhaara, name: "zhaara" },
  };
  await page.route("**/api/characters/*", (route) => {
    if (route.request().method() !== "GET")
      return route.fulfill({ status: 204 });
    const slug = new URL(route.request().url()).pathname.split("/").pop();
    if (slug === "sali" || slug === "zhaara")
      return route.fulfill({ json: saves[slug] });
    // An empty 200 body reads as "no save" without the console error a 404 logs.
    return route.fulfill({ json: null });
  });
});

test("opens, restores and switches cloud characters", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "zaginiony: wybierz" }).click();
  await expect(
    page.getByText("Nie znaleziono postaci w chmurze."),
  ).toBeVisible();

  const menu = page.getByRole("button", { name: "Menu postaci" });
  await page.getByRole("button", { name: "sali: wybierz" }).click();
  await expect(menu).toContainText("sali");
  await expect(
    page.getByText("Nie znaleziono postaci w chmurze."),
  ).toBeHidden();

  await page.reload();
  await expect(menu).toContainText("sali");

  await menu.click();
  await page.getByRole("menuitem", { name: /zhaara/ }).click();
  await expect(page).toHaveURL(/\/info$/);
  await expect(menu).toContainText("zhaara");
});

test("the delete confirmation closes without deleting", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Usuń zhaara" }).click();
  const dialog = page.getByRole("dialog", { name: "Usuń postać z chmury" });
  await expect(dialog).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("delete.png"),
    animations: "disabled",
  });
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", { name: "zhaara: wybierz" }),
  ).toBeVisible();
});
