// Two tabs share browser storage and a login, but each must restore its own sheet.
import sali from "../src/domain/save/__fixtures__/v2-saves/sali.json" with {
  type: "json",
};
import zhaara from "../src/domain/save/__fixtures__/v2-saves/zhaara.json" with {
  type: "json",
};
import { expect, test } from "./fixtures";

test("refresh keeps each tab's cloud character", async ({ context }) => {
  test.slow();
  const saves = { sali, zhaara };
  await context.route("https://**/*", (route) => route.abort());
  await context.route("**/api/auth/me", (route) =>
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
  await context.route("**/api/characters", (route) =>
    route.fulfill({
      json: Object.keys(saves).map((slug) => ({
        slug,
        name: slug,
        savedAt: "2026-01-01T00:00:00Z",
      })),
    }),
  );
  for (const [name, save] of Object.entries(saves)) {
    await context.route(`**/api/characters/${name}`, (route) =>
      route.request().method() === "GET"
        ? route.fulfill({ json: { ...save, name, characterImageUrl: "" } })
        : route.fulfill({ status: 204 }),
    );
  }

  const openSheet = async (name: string) => {
    const tab = await context.newPage();
    await tab.goto("/");
    await tab.getByLabel(`${name}: wybierz`, { exact: true }).click();
    await tab.getByRole("link", { name: "Otwórz kartę", exact: true }).click();
    await expect(tab).toHaveURL(/\/info$/);
    const menu = tab.getByLabel("Menu postaci");
    await expect(menu).toContainText(name);
    return async () => {
      await tab.reload();
      await expect(menu).toContainText(name);
    };
  };

  const reloadSali = await openSheet("sali");
  const reloadZhaara = await openSheet("zhaara");
  await reloadSali();
  await reloadZhaara();
});
