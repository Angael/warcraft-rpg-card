// The world map's gestures need a real browser: layout, wheel, drag and hover.
import { expect, test } from "./fixtures";

test("the world map zooms, pans and picks what is pointed at", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=stormwind");
  const details = page.getByRole("region", { name: "Stormwind", exact: true });
  await expect(details).toBeVisible();

  // The linked place is in the middle.
  const map = page.getByRole("region", { name: /^Mapa\./ });
  const box = (await map.boundingBox())!;
  const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  const scale = map.getByText(/^\d+%$/);
  const before = await scale.textContent();
  await page.mouse.move(middle.x, middle.y);
  await expect(map.getByText("Stolica · Las Elwynn")).toBeVisible();

  await page.mouse.wheel(0, -300);
  await expect(scale).not.toHaveText(before!);

  // A click picks the region under it.
  await page.mouse.click(middle.x + 70, middle.y);
  await expect(page).toHaveURL(/miejsce=elwynn$/);
  await expect(
    page.getByRole("region", { name: "Las Elwynn", exact: true }),
  ).toBeVisible();

  // A drag moves the map and picks nothing.
  const city = map.getByText("Stormwind", { exact: true });
  const { x } = (await city.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(middle.x + 270, middle.y, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(async () => (await city.boundingBox())!.x)
    .toBeGreaterThan(x + 150);
  await expect(page).toHaveURL(/miejsce=elwynn$/);
});
