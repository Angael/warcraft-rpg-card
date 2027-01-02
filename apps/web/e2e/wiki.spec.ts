// The wiki behaviour that needs a real browser: scrolling to an anchor and hover previews.
import { expect, test } from "./fixtures";

const entry = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}`;

test("a path-level URL preserves its anchor after loading", async ({
  page,
}) => {
  await page.goto(entry("pathLevel:wojownik:rycerz:4"));
  await expect(
    page.getByRole("heading", { name: "Rycerz", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#poziom-4")).toBeInViewport();
  await expect(page).toHaveURL(/#poziom-4$/);
});

test("hovering a home link opens its preview", async ({ page }) => {
  await page.goto("/wiki");
  const link = page.getByRole("link", { name: "Gnomy", exact: true });
  // Scrolling closes previews, so it has to be over before the pointer comes.
  await link.scrollIntoViewIfNeeded();
  await link.hover();
  await expect(
    page.getByRole("heading", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Gnomy zostały stworzone przez wszechmocnych Tytanów/),
  ).toBeVisible();
});

test("Quick Find reveals the selected creature in the sidebar", async ({
  page,
}) => {
  const name = "Wielki Małpiszon";
  await page.goto("/wiki");
  await page.getByLabel("Szukaj w podręczniku (Ctrl+K)").first().waitFor();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox").fill(name);
  await dialog.getByRole("option", { name }).first().click();
  await expect(
    page.getByRole("heading", { name, exact: true }).first(),
  ).toBeVisible();
  const selected = page.getByRole("listbox").locator('[aria-current="page"]');
  await expect(selected).toContainText(name);
  await expect(selected).toBeInViewport({ ratio: 1 });
});
