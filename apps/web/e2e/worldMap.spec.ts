// The world map's gestures need a real browser: canvas, wheel, drag, hover and the flight to a place.
import { expect, test } from "./fixtures";

test("cities stay passive, regions focus and navigation clears focus", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=stormwind");
  const card = (name: string) =>
    page.getByRole("region", { name, exact: true });
  await expect(card("Stormwind")).toBeVisible();

  const map = page.getByRole("region", { name: /^Mapa\./ });
  // Match and read in one browser operation. A new frame can clear data-view after a separate assertion.
  const canvas = map.locator(":scope > canvas[data-view]");
  /** Where the map came to rest: the middle and the scale. */
  const view = async () => {
    const [x, y, k] = (await canvas.getAttribute("data-view"))!
      .split(" ")
      .map(Number);
    return { x: x!, y: y!, k: k! };
  };
  await view();
  const inset = map.getByRole("button", { name: /^Minimapa/ });
  await expect(inset).toBeVisible();
  const box = (await map.boundingBox())!;
  const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };

  // No floating tooltip over the map.
  await page.mouse.move(middle.x + 90, middle.y + 50);
  await expect(map.getByText("Kraina · Wschodnie Królestwa")).toHaveCount(0);

  // A click on a city passes through to its region.
  await page.mouse.click(middle.x, middle.y);
  await expect(page).toHaveURL(/miejsce=elwynn$/);
  await expect(card("Las Elwynn")).toBeVisible();

  const focused = await view();
  await page.mouse.wheel(0, -300);
  await expect.poll(async () => (await view()).k).toBeGreaterThan(focused.k);

  // A drag moves the map with the pointer and picks nothing.
  const before = await view();
  await page.mouse.down();
  await page.mouse.move(middle.x + 290, middle.y + 50, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(async () => (await view()).x)
    .toBeLessThan(before.x - 190 / before.k);
  await expect(page).toHaveURL(/wiki\/mapa$/);

  // The search travels to the other end of the world.
  const search = page.getByRole("combobox", { name: "Szukaj na mapie" });
  await search.fill("darn");
  await search.press("Enter");
  await expect(card("Darnassus")).toBeVisible();
  await expect.poll(async () => (await view()).x).toBeLessThan(700);
  const far = await view();
  await inset.click();
  await expect(card("Darnassus")).toHaveCount(0);
  await expect(search).toHaveValue("");
  await expect.poll(async () => (await view()).x).toBeCloseTo(1500, -1);
  await expect.poll(async () => (await view()).k).toBeCloseTo(far.k);
  await inset.press("Enter");
  await expect(inset).toBeHidden();
});

test("the small overview stays below search and accepts taps @phone-only", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=silvermoon");
  const inset = page.getByRole("button", { name: /^Minimapa/ });
  await expect(inset).toBeVisible();
  const search = (await page
    .getByRole("combobox", { name: "Szukaj na mapie" })
    .boundingBox())!;
  expect((await inset.boundingBox())!.y).toBeGreaterThan(
    search.y + search.height,
  );
  const canvas = page.locator("canvas[data-view]");
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await inset.tap();
  // A single CSS pixel on this inset spans about 33 world units.
  await expect
    .poll(async () => {
      const view = await canvas.getAttribute("data-view");
      return Math.abs(Number(view?.split(" ")[0]) - 1500);
    })
    .toBeLessThan(35);
});

test("the entire viewport is a map and clicking Duskwood fits the zone @phone", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=twilight_grove");
  const canvas = page.locator("canvas[data-view]");
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  const { width, height } = page.viewportSize()!;
  expect(await canvas.boundingBox()).toEqual({ x: 0, y: 0, width, height });
  await expect(
    page.getByRole("heading", { name: "Twilight Grove" }),
  ).toBeVisible();
  // Inside the basin, away from the portal sign.
  await page.mouse.click(width / 2 + 45, height / 2 + 30);
  await expect(page).toHaveURL(/miejsce=duskwood$/);
  /** Duskwood with a little of its neighbours, under the page's bar. */
  const fitted = width / 102.9;
  await expect
    .poll(async () =>
      Number((await canvas.getAttribute("data-view"))?.split(" ")[2]),
    )
    .toBeCloseTo(fitted, 1);
  await page.mouse.click(width / 2, height / 2);
  await expect(page).toHaveURL(/wiki\/mapa$/);
  await page.mouse.click(width / 2, height / 2);
  await expect(page).toHaveURL(/miejsce=duskwood$/);
  await page.getByRole("button", { name: "Przybliż", exact: true }).click();
  await expect(page).toHaveURL(/wiki\/mapa$/);
  await expect
    .poll(async () =>
      Number((await canvas.getAttribute("data-view"))?.split(" ")[2]),
    )
    .toBeGreaterThan(fitted * 1.5);
});

test("a city's picture gives way to its plan and comes back @phone", async ({
  page,
}) => {
  await page.goto("/wiki/mapa?miejsce=stormwind");
  const canvas = page.locator("canvas[data-view]");
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  const { width, height } = page.viewportSize()!;
  await page.mouse.move(width / 2, height / 2);
  const scale = async () =>
    Number((await canvas.getAttribute("data-view"))!.split(" ")[2]);
  const shown = async (k: number) => {
    for (let turn = 0; turn < 20; turn++) {
      const by = -Math.log(k / (await scale())) / 0.0021;
      if (Math.abs(by) < 8) break;
      await page.mouse.wheel(0, Math.max(-240, Math.min(240, by)));
      // The wheel wakes the map only with the next frame.
      await page.waitForTimeout(60);
    }
    // At rest: everything is painted and the one has wholly changed for the other.
    await expect(canvas).toBeVisible({ timeout: 15_000 });
    return canvas.getAttribute("data-cities");
  };
  const seen: (string | null)[] = [];
  for (const k of [1.7, 4, 20, 4, 1.7]) seen.push(await shown(k));
  expect(seen).toEqual(["pictures", "plans", "plans", "plans", "pictures"]);
});
