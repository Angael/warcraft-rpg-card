// Covers the "new version" banner: shown after a newer build is deployed, can be put off, reloads on OK.
import sali from "../src/domain/character/__fixtures__/v1-saves/sali.json" with {
  type: "json",
};
import { expect, seedSave, test } from "./fixtures";

test("offers a reload when a new version is deployed", async ({ page }) => {
  let build = "a";
  await page.route("/", (route) =>
    route.request().resourceType() === "fetch"
      ? route.fulfill({
          contentType: "text/html",
          body: `<script type="module" src="/assets/index-${build}.js"></script>`,
        })
      : route.continue(),
  );
  await page.clock.install();
  await seedSave(page, sali);
  await page.goto("/stats");
  const ok = page.getByRole("button", { name: "OK, odśwież" });
  await expect(
    page.getByRole("heading", { name: "Cechy" }).first(),
  ).toBeVisible();
  await expect(ok).toHaveCount(0);

  await page.clock.runFor("05:01");
  await expect(ok).toBeVisible();
  await page.getByRole("button", { name: "Później" }).click();
  await expect(ok).toHaveCount(0);

  // An even newer build, noticed on return to the window.
  build = "b";
  await page.clock.runFor("01:01");
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(ok).toBeVisible();

  const reloaded = page.waitForEvent("load");
  await ok.click();
  await reloaded;
  await expect(ok).toHaveCount(0);
});
