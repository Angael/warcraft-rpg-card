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

test.describe("when the cloud does not answer (#82)", () => {
  test.use({
    allowedErrors:
      /status of 500|Failed to list characters|Failed to delete character/,
  });

  test("a character list that failed says so and can be read again", async ({
    page,
  }, testInfo) => {
    let listFails = true;
    await page.route("**/api/characters", (route) =>
      listFails ? route.fulfill({ status: 500 }) : route.fallback(),
    );
    await page.goto("/");
    const failure = page.getByText(
      "Nie udało się wczytać listy postaci z chmury.",
      { exact: false },
    );
    await expect(failure).toBeVisible();
    await expect(page.getByText("Twoja drużyna jest pusta")).toBeHidden();
    await page.screenshot({
      path: testInfo.outputPath("list-failed.png"),
      animations: "disabled",
    });

    listFails = false;
    await page.getByRole("button", { name: "Spróbuj ponownie" }).click();
    await expect(
      page.getByRole("button", { name: "sali: wybierz" }),
    ).toBeVisible();
    await expect(failure).toBeHidden();
  });

  test("a failed delete keeps the character and says so", async ({ page }) => {
    await page.route("**/api/characters/zhaara", (route) =>
      route.request().method() === "DELETE"
        ? route.fulfill({ status: 500 })
        : route.fallback(),
    );
    await page.goto("/");
    await page.getByRole("button", { name: "Usuń zhaara" }).click();
    const dialog = page.getByRole("dialog", { name: "Usuń postać z chmury" });
    await dialog.getByRole("button", { name: "Usuń" }).click();
    await expect(dialog).toBeHidden();
    await expect(
      page.getByText("Nie udało się usunąć postaci. Sprawdź połączenie."),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "zhaara: wybierz" }),
    ).toBeVisible();
  });

  test("signing out sends the last save first and asks when it fails", async ({
    page,
  }, testInfo) => {
    let savesFail = true;
    const saved: string[] = [];
    await page.route("**/api/characters/*", (route) => {
      if (route.request().method() !== "PUT") return route.fallback();
      if (savesFail) return route.fulfill({ status: 500 });
      saved.push(route.request().postDataJSON().character?.name);
      return route.fulfill({ status: 204 });
    });
    await page.route("**/api/auth/logout", (route) =>
      route.fulfill({ status: 204 }),
    );
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "sali: wybierz" }),
    ).toBeVisible();

    // Importing a file saves it to the cloud at once; the save fails.
    await page.locator('input[type="file"]').setInputFiles({
      name: "z-pliku.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({ ...sali, name: "Z pliku" })),
    });
    await expect(page).toHaveURL(/\/info$/);
    await page.goBack(); // in the app, not a reload: the failed save is held in memory

    const signOut = page.getByRole("button", { name: "Wyloguj" });
    const dialog = page.getByRole("dialog", {
      name: "Ostatnie zmiany nie są zapisane",
    });
    await signOut.click();
    await expect(dialog).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath("sign-out-unsaved.png"),
      animations: "disabled",
    });
    await dialog.getByRole("button", { name: "Anuluj" }).click();
    await expect(dialog).toBeHidden();
    await expect(signOut).toBeVisible();

    await signOut.click();
    await expect(dialog).toBeVisible();
    savesFail = false;
    await dialog.getByRole("button", { name: "Spróbuj ponownie" }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByText("Nie jesteś zalogowany")).toBeVisible();
    expect(saved).toEqual(["Z pliku"]);
  });
});
