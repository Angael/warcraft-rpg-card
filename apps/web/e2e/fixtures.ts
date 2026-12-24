// Keeps sheet tests signed out and offline, seeds browser saves once, and fails on browser errors.
import { type Page, test as base, expect } from "@playwright/test";

export const test = base.extend<{ browserChecks: undefined }>({
  browserChecks: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      await page.route("**/api/auth/me", (route) =>
        route.fulfill({ json: { user: null } }),
      );
      await page.route("**/api/campaigns", (route) =>
        route.fulfill({ json: [] }),
      );
      await page.route("https://pulse.widacki.me/**", (route) =>
        route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-methods": "POST, OPTIONS",
            "access-control-allow-headers": "content-type",
          },
        }),
      );
      await page.route("https://fonts.googleapis.com/**", (route) =>
        route.fulfill({ contentType: "text/css", body: "" }),
      );
      await page.route(/^https:\/\/i\.(?:imgur\.com|redd\.it)\//, (route) =>
        route.fulfill({
          contentType: "image/png",
          body: Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=",
            "base64",
          ),
        }),
      );
      await use(undefined);
      expect(errors, "browser console errors and uncaught exceptions").toEqual(
        [],
      );
    },
    { auto: true },
  ],
});

export { expect };

const storageKey = "wow-rpg-character";

export async function seedSave(page: Page, save: unknown) {
  await page.addInitScript(
    ({ key, serialized }) => {
      if (window.top !== window || sessionStorage.getItem("e2e:seeded")) return;
      localStorage.setItem(key, serialized);
      sessionStorage.setItem("e2e:seeded", "1");
    },
    { key: storageKey, serialized: JSON.stringify(save) },
  );
}

export async function readSave(page: Page) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null"),
    storageKey,
  );
}
