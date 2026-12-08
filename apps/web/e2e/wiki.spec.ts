// The wiki behaviour that needs a real browser: scrolling to an anchor and hover previews.
import { expect, test } from "./fixtures";

const entry = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}`;

test("a path-level URL preserves its anchor after loading", async ({
  page,
  isMobile,
}) => {
  await page.goto(entry("pathLevel:wojownik:rycerz:4"));
  await expect(
    page.getByRole("heading", { name: "Rycerz", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#poziom-4")).toBeInViewport();
  if (!isMobile) await expect(page).toHaveURL(/#poziom-4$/);
});

test("hovering a home link opens its preview", async ({ page, isMobile }) => {
  test.skip(isMobile, "Touch navigation does not open hover previews.");
  await page.goto("/wiki");
  await page.getByRole("link", { name: "Gnomy", exact: true }).hover();
  await expect(
    page.getByRole("heading", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Gnomy zostały stworzone przez wszechmocnych Tytanów/),
  ).toBeVisible();
});
