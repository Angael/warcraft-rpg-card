// The world map's gestures need a real browser: canvas, wheel, drag, hover and the flight to a place.
import { expect, test } from "./fixtures";

test("the world map zooms, pans, flies and picks what is pointed at", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=stormwind");
  const card = (name: string) =>
    page.getByRole("region", { name, exact: true });
  await expect(card("Stormwind")).toBeVisible();

  const map = page.getByRole("region", { name: /^Mapa\./ });
  const canvas = map.locator("canvas");
  /** Where the map came to rest: the middle and the scale. */
  const view = async () => {
    await expect(canvas).toHaveAttribute("data-view", /./);
    const [x, y, k] = (await canvas.getAttribute("data-view"))!
      .split(" ")
      .map(Number);
    return { x: x!, y: y!, k: k! };
  };
  const start = await view();
  const box = (await map.boundingBox())!;
  const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };

  // The linked place is in the middle; the card at the pointer says what lies beside it.
  await page.mouse.move(middle.x + 90, middle.y + 50);
  await expect(map.getByText("Kraina · Wschodnie Królestwa")).toBeVisible();

  // A click beside the city picks its region.
  await page.mouse.click(middle.x + 90, middle.y + 50);
  await expect(page).toHaveURL(/miejsce=elwynn$/);
  await expect(card("Las Elwynn")).toBeVisible();

  await page.mouse.wheel(0, -300);
  await expect.poll(async () => (await view()).k).toBeGreaterThan(start.k);

  // A drag moves the map with the pointer and picks nothing.
  const before = await view();
  await page.mouse.down();
  await page.mouse.move(middle.x + 290, middle.y + 50, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(async () => (await view()).x)
    .toBeLessThan(before.x - 190 / before.k);
  await expect(page).toHaveURL(/miejsce=elwynn$/);

  // The search travels to the other end of the world.
  const search = page.getByRole("combobox", { name: "Szukaj na mapie" });
  await search.fill("darn");
  await search.press("Enter");
  await expect(card("Darnassus")).toBeVisible();
  await expect.poll(async () => (await view()).x).toBeLessThan(700);
});
