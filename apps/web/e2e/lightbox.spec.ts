// Zooms, drags, turns and pages a handbook picture in the full-screen viewer, with a mouse, keys and two fingers.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const viewer = (page: Page) =>
  page.getByRole("dialog", { name: "Rycerz Srebrnej Dłoni" });
const picture = (page: Page) =>
  viewer(page).getByRole("img", { name: /ilustracja/ });
const widthOf = async (page: Page) =>
  (await picture(page).boundingBox())?.width ?? 0;

/** Where the picture is once it has stopped moving. */
async function restingBox(page: Page) {
  await expect
    .poll(() =>
      picture(page).evaluate((image) =>
        document.getAnimations().every(({ effect }) => {
          const target = (effect as KeyframeEffect | null)?.target;
          return !target?.contains(image);
        }),
      ),
    )
    .toBe(true);
  const box = await picture(page).boundingBox();
  if (!box) throw new Error("No picture");
  return box;
}

test.beforeEach(async ({ page }) => {
  await page.goto("/wiki/wpis/classPath:paladyn:rycerz_srebrnej_dloni");
  await page.getByRole("button", { name: /^Powiększ: .*ilustracja 1/ }).click();
  await expect(picture(page)).toBeVisible();
});

test("zooms to the cursor, drags, turns and pages", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "phone", "a mouse and a keyboard");
  const whole = await restingBox(page);
  const at = { x: whole.x + whole.width * 0.25, y: whole.y + 60 };
  await page.mouse.move(at.x, at.y);
  // `wheel` does not wait for the page, so each turn is waited for.
  let width = whole.width;
  for (let i = 0; i < 3; i++) {
    await page.mouse.wheel(0, -200);
    await expect.poll(() => widthOf(page)).toBeGreaterThan(width + 1);
    width = (await restingBox(page)).width;
  }
  expect(width).toBeGreaterThan(whole.width * 2);
  // What was under the cursor is still there.
  const close = await restingBox(page);
  expect((at.x - close.x) / close.width).toBeCloseTo(0.25, 1);

  await page.mouse.down();
  await page.mouse.move(at.x + 120, at.y + 40, { steps: 6 });
  await page.waitForTimeout(100);
  await page.mouse.up();
  const dragged = await restingBox(page);
  expect(Math.round(dragged.x - close.x)).toBeGreaterThan(90);
  await page.screenshot({ path: testInfo.outputPath("zoomed.png") });

  // Arrows move a zoomed picture and page a whole one.
  await page.keyboard.press("ArrowRight");
  await expect(picture(page)).toHaveAccessibleName(/ilustracja 1/);
  await page.keyboard.press("0");
  await expect.poll(() => widthOf(page)).toBeLessThan(whole.width + 1);
  await page.keyboard.press("r");
  await expect
    .poll(async () => {
      const box = await picture(page).boundingBox();
      return box && box.width / box.height;
    })
    .toBeCloseTo(whole.height / whole.width, 1);
  await page.keyboard.press("ArrowRight");
  await expect(picture(page)).toHaveAccessibleName(/ilustracja 2/);
  await page.waitForTimeout(400);
  await page.screenshot({ path: testInfo.outputPath("whole.png") });

  const next = await widthOf(page);
  await picture(page).dblclick();
  await expect.poll(() => widthOf(page)).toBeGreaterThan(next * 1.5);
  await picture(page).dblclick();
  await expect.poll(() => widthOf(page)).toBeLessThan(next + 1);

  await page.mouse.click(5, 450);
  await expect(viewer(page)).toHaveCount(0);
});

test("pinches and swipes", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "phone", "fingers");
  await page.waitForTimeout(400);
  const cdp = await page.context().newCDPSession(page);
  const touch = (
    type: "touchStart" | "touchMove" | "touchEnd",
    ...points: [number, number][]
  ) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
  await touch("touchStart", [320, 400]);
  for (let x = 300; x >= 100; x -= 25) await touch("touchMove", [x, 402]);
  await touch("touchEnd");
  await expect(picture(page)).toHaveAccessibleName(/ilustracja 2/);
  await page.waitForTimeout(400);

  const whole = await widthOf(page);
  await touch("touchStart", [180, 400], [220, 400]);
  for (let d = 30; d <= 120; d += 10)
    await touch("touchMove", [200 - d, 400], [200 + d, 400]);
  await touch("touchEnd");
  await expect.poll(() => widthOf(page)).toBeGreaterThan(whole * 2);
  await page.screenshot({ path: testInfo.outputPath("pinched.png") });
  // A finger now moves the picture instead of paging.
  await touch("touchStart", [320, 400]);
  for (let x = 300; x >= 100; x -= 25) await touch("touchMove", [x, 402]);
  await touch("touchEnd");
  await expect(picture(page)).toHaveAccessibleName(/ilustracja 2/);
});
