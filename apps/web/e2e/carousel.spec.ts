// The portraits on the home page: dragged with the mouse, without opening the one under it, and turned with arrows.
import { expect, test } from "./fixtures";

test("the rail of races follows the mouse and the arrows", async ({ page }) => {
  await page.goto("/");
  const rail = page.getByRole("region", { name: "Ludy Azeroth" });
  const first = rail.getByRole("link", { name: "Ludzie", exact: true });
  const previous = rail.getByRole("button", { name: "Poprzednie" });
  await first.scrollIntoViewIfNeeded();
  await expect(previous).toBeDisabled();

  const grabbed = rail.getByRole("link", { name: "Gnomy", exact: true });
  const box = await grabbed.boundingBox();
  if (!box) throw new Error("No portrait");
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 60, y);
  await page.mouse.down();
  await page.mouse.move(box.x - 200, y, { steps: 8 });
  await page.mouse.up();
  await expect(first).not.toBeInViewport();
  await expect(page).toHaveURL("/");

  await previous.click();
  await expect(first).toBeInViewport({ ratio: 0.95 });
  await expect(previous).toBeDisabled();
});
