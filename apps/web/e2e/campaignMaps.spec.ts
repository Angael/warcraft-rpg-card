// Drawing on a picture in the GM's materials, its scale, and the players getting the drawing exactly where it was drawn.
import { type Locator, type Page, expect } from "@playwright/test";
import { button, test } from "./campaignTable";

const MAP =
  "public/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif";
const MAP_TITLE = "paladyn rycerz srebrnej dloni 06";
const SHOTS = process.env.E2E_SHOTS;

type Spot = [number, number];
type Box = { x: number; y: number; width: number; height: number };

const loaded = (picture: Locator) =>
  expect
    .poll(() =>
      picture.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);

const boxOf = async (what: Locator): Promise<Box> => {
  const box = await what.boundingBox();
  if (!box) throw new Error("Not on screen");
  return box;
};

/** A drag across the picture, from and to fractions of its box on screen (also beside it). */
async function drag(page: Page, picture: Locator, from: Spot, to: Spot) {
  const box = await boxOf(picture);
  const at = ([x, y]: Spot) =>
    [box.x + box.width * x, box.y + box.height * y] as const;
  await page.mouse.move(...at(from));
  await page.mouse.down();
  await page.mouse.move(...at(to), { steps: 8 });
  await page.mouse.up();
}

/** Where something lies on the picture, in fractions of it: the same on every screen. */
async function placeOn(picture: Locator, what: Locator) {
  const [frame, box] = await Promise.all([boxOf(picture), boxOf(what)]);
  return {
    x: (box.x - frame.x) / frame.width,
    y: (box.y - frame.y) / frame.height,
    width: box.width / frame.width,
    height: box.height / frame.height,
  };
}
const expectSamePlace = (
  a: Awaited<ReturnType<typeof placeOn>>,
  b: typeof a,
) => {
  for (const side of ["x", "y", "width", "height"] as const)
    expect(Math.abs(a[side] - b[side]), side).toBeLessThan(0.008);
};

const shapes = (scope: Page | Locator) =>
  scope.locator("svg [data-shape-id]:not([data-shape-id] *)");
const shot = (page: Page, name: string) =>
  SHOTS ? page.screenshot({ path: `${SHOTS}/${name}.png` }) : null;

/** The picture, added to the GM's materials and open there. */
async function openPicture(gm: Page) {
  await gm.getByRole("link", { name: "Materiały", exact: true }).click();
  await gm.locator("input[type=file]").setInputFiles(MAP);
  const picture = gm.getByRole("img", { name: MAP_TITLE });
  await loaded(picture);
  await picture.scrollIntoViewIfNeeded();
  // It fades in.
  await gm.waitForTimeout(400);
  return picture;
}

test("a scale is added to any picture with one arrow, and lines then show distances", async ({
  campaign: { gm, player },
}) => {
  const picture = await openPicture(gm);
  const before = await boxOf(picture);
  await shot(gm, "1-picture");

  // One click: what to do is said on the picture, and the arrow can be drawn at once.
  await button(gm, "Dodaj skalę").click();
  await expect(gm.getByText("Narysuj strzałkę")).toBeVisible();
  await gm.waitForTimeout(SHOTS ? 300 : 0);
  await shot(gm, "2-scale-guide");
  await drag(gm, picture, [0.25, 0.4], [0.75, 0.4]);
  const length = gm.getByRole("textbox", { name: "Długość w rzeczywistości" });
  await expect(length).toBeFocused();
  // At the arrow's tip, not somewhere on the page.
  const ask = await boxOf(gm.getByRole("form", { name: "Długość strzałki" }));
  expect(ask.y - (before.y + before.height * 0.4)).toBeLessThan(40);
  await gm.keyboard.type("100");
  await shot(gm, "3-scale-length");
  await gm.keyboard.press("Enter");
  await expect(
    gm.getByRole("button", { name: "Skala", exact: true }),
  ).toBeVisible();
  // Drawing was not on and did not turn on; the picture has not moved.
  await expect(button(gm, "Rysuj")).toHaveAttribute("aria-pressed", "false");
  expect(await boxOf(picture)).toEqual(before);

  await button(gm, "Rysuj").click();
  await button(gm, "Strzałka").click();
  await drag(gm, picture, [0.2, 0.8], [0.45, 0.3]);
  await expect(shapes(gm)).toHaveCount(1);
  await expect(gm.locator("svg text")).toContainText([/km · /]);
  // On from its end: one route of two legs.
  await drag(gm, picture, [0.45, 0.3], [0.8, 0.5]);
  await expect(shapes(gm)).toHaveCount(1);

  // A label is typed in place, in the size and place it keeps.
  await button(gm, "Napis").click();
  await drag(gm, picture, [0.5, 0.7], [0.5, 0.7]);
  const field = gm.getByRole("textbox", { name: "Napis" });
  await expect(field).toBeFocused();
  await gm.keyboard.type("Wrak");
  await shot(gm, "4-label");
  const typed = await placeOn(picture, field);
  await gm.keyboard.press("Enter");
  const label = gm.locator("svg text", { hasText: "Wrak" });
  const written = await placeOn(picture, label);
  expect(Math.abs(typed.x - written.x)).toBeLessThan(0.012);
  expect(
    Math.abs(typed.y + typed.height / 2 - written.y - written.height / 2),
  ).toBeLessThan(0.012);
  await expect(shapes(gm)).toHaveCount(2);
  await shot(gm, "5-drawn");

  // Drawing on, off, saved: the picture and what is on it stay where they are.
  const placed = await placeOn(picture, label);
  await button(gm, "Rysuj").click();
  expect(await boxOf(picture)).toEqual(before);
  await gm.waitForTimeout(900);
  expectSamePlace(await placeOn(picture, label), placed);

  // The player sees the same drawing in the same place, and the map's scale.
  await player.goto("/info");
  await button(gm, "Pokaż graczom").click();
  const notice = player.getByRole("button", { name: /Marek pokazuje/ });
  await expect(shapes(notice)).toHaveCount(2);
  await notice.click();
  const viewer = player.getByRole("dialog", { name: MAP_TITLE });
  const seen = viewer.getByRole("img", { name: MAP_TITLE });
  await loaded(seen);
  await player.waitForTimeout(500);
  await expect(shapes(viewer)).toHaveCount(2);
  await expect(viewer.getByRole("img", { name: /^Podziałka/ })).toBeVisible();
  expectSamePlace(
    await placeOn(seen, viewer.locator("svg text", { hasText: "Wrak" })),
    placed,
  );
  await expect(button(viewer, "Rysuj")).toHaveCount(0);
  await shot(player, "6-player");

  // Live, without and with the drawing.
  await button(gm, "Rysuj").click();
  await button(gm, "Linia").click();
  await drag(gm, picture, [0.6, 0.85], [0.9, 0.8]);
  await expect(shapes(viewer)).toHaveCount(3);
  await button(gm, "Więcej").click();
  await gm.getByRole("menuitem", { name: "Pokazuj bez rysunków" }).click();
  await expect(shapes(viewer)).toHaveCount(0);
  await expect(seen).toBeVisible();
  await button(gm, "Więcej").click();
  await gm.getByRole("menuitem", { name: "Pokazuj z rysunkami" }).click();
  await expect(shapes(viewer)).toHaveCount(3);

  await player.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  const preview = button(player, MAP_TITLE);
  await expect(shapes(preview)).toHaveCount(3);
  await expect(preview.locator("svg text", { hasText: "Wrak" })).toBeVisible();
  await shot(player, "gallery");
  await button(gm, "Więcej").click();
  await gm.getByRole("menuitem", { name: "Pokazuj bez rysunków" }).click();
  await expect(shapes(preview)).toHaveCount(0);

  // The scale's settings and taking it away.
  await gm.getByRole("button", { name: "Skala", exact: true }).click();
  await gm.getByRole("textbox", { name: /dzień podróży/ }).fill("50");
  await shot(gm, "7-scale-settings");
  await button(gm, "Usuń skalę").click();
  await expect(button(gm, "Dodaj skalę")).toBeVisible();
  await expect(gm.locator("svg text")).toHaveText(["Wrak"]);
});

test("strokes are whole: off the edge, from beside it, fast and long", async ({
  campaign: { gm },
}) => {
  const picture = await openPicture(gm);
  await button(gm, "Rysuj").click();
  const box = await boxOf(picture);
  const all = shapes(gm);

  // Off the picture and back: it keeps to the edge and goes on.
  await gm.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await gm.mouse.down();
  await gm.mouse.move(box.x + box.width * 0.6, box.y - 30, { steps: 6 });
  await gm.mouse.move(box.x + box.width * 0.8, box.y - 30, { steps: 6 });
  await gm.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.5, {
    steps: 6,
  });
  await gm.mouse.up();
  await expect(all).toHaveCount(1);
  const first = await placeOn(picture, all.first());
  expect(first.y).toBeLessThan(0.02);
  expect(first.x + first.width).toBeGreaterThan(0.89);

  // Started just above the picture, where a hand aiming at the edge lands.
  await drag(gm, picture, [0.1, -12 / box.height], [0.1, 0.6]);
  await expect(all).toHaveCount(2);
  expect((await placeOn(picture, all.nth(1))).height).toBeGreaterThan(0.55);

  // A dot, and a scribble of thousands of points that is saved all the same.
  await drag(gm, picture, [0.3, 0.3], [0.3, 0.3]);
  await expect(all).toHaveCount(3);
  await picture.evaluate(() => {
    const svg = document.querySelector("svg[data-editing]") as SVGSVGElement;
    svg.setPointerCapture = () => {};
    const area = svg.getBoundingClientRect();
    const send = (type: string, i: number, buttons: number) =>
      svg.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          pointerId: 1,
          pointerType: "mouse",
          buttons,
          clientX:
            area.left + area.width * (0.5 + 0.4 * Math.sin(i / 9) * (i / 4000)),
          clientY:
            area.top + area.height * (0.5 + 0.4 * Math.cos(i / 7) * (i / 4000)),
        }),
      );
    send("pointerdown", 0, 1);
    // All before the page can render once.
    for (let i = 1; i < 4000; i++) send("pointermove", i, 1);
    send("pointerup", 4000, 0);
  });
  await expect(all).toHaveCount(4);
  const scribble = await placeOn(picture, all.nth(3));
  expect(scribble.width).toBeGreaterThan(0.75);
  await gm.waitForTimeout(1_000);
  await expect(gm.getByRole("alert")).toHaveCount(0);
  await gm.reload();
  await expect(all).toHaveCount(4);
});

test("a finger draws and two fingers zoom while drawing is on @phone-only", async ({
  campaign: { gm },
}) => {
  const picture = await openPicture(gm);
  await button(gm, "Rysuj").click();
  const box = await boxOf(picture);
  const cdp = await gm.context().newCDPSession(gm);
  const touch = (
    type: "touchStart" | "touchMove" | "touchEnd",
    ...points: Spot[]
  ) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await button(gm, "Wskaż miejsce").tap();
  await gm.touchscreen.tap(x, y);
  await expect(shapes(gm)).toHaveCount(1);
  await gm.touchscreen.tap(x + 30, y);
  await expect(shapes(gm)).toHaveCount(1);
  await button(gm, "Cofnij").tap();
  await button(gm, "Cofnij").tap();
  await expect(shapes(gm)).toHaveCount(0);
  await button(gm, "Pióro").tap();
  // Down the whole picture: the page must not take it for scrolling.
  const scrolled = await gm.evaluate(() => window.scrollY);
  await touch("touchStart", [x, box.y - 10]);
  for (let i = 0; i <= 20; i++)
    await touch("touchMove", [x + i, box.y + (box.height * i) / 20]);
  await touch("touchEnd");
  await expect(shapes(gm)).toHaveCount(1);
  expect((await placeOn(picture, shapes(gm))).height).toBeGreaterThan(0.95);
  expect(await gm.evaluate(() => window.scrollY)).toBe(scrolled);

  await touch("touchStart", [x - 20, y]);
  await touch("touchStart", [x - 20, y], [x + 20, y]);
  for (let d = 30; d <= 100; d += 10)
    await touch("touchMove", [x - d, y], [x + d, y]);
  await touch("touchEnd");
  await expect
    .poll(async () => (await boxOf(picture)).width)
    .toBeGreaterThan(box.width * 2);
  await expect(shapes(gm)).toHaveCount(1);
});

test("the GM draws full screen with the same tools", async ({
  campaign: { gm },
}) => {
  await openPicture(gm);
  await button(gm, "Pełny ekran").click();
  const viewer = gm.getByRole("dialog", { name: MAP_TITLE });
  const picture = viewer.getByRole("img", { name: MAP_TITLE });
  await loaded(picture);
  await gm.waitForTimeout(500);
  const before = await boxOf(picture);
  await button(viewer, "Rysuj").click();
  expect(await boxOf(picture)).toEqual(before);
  await drag(gm, picture, [0.2, 0.3], [0.7, 0.6]);
  await expect(shapes(viewer)).toHaveCount(1);
  await button(viewer, "Napis").click();
  await drag(gm, picture, [0.9, 0.2], [0.9, 0.2]);
  // "r" is a letter here, not a turn; near the edge the label moves to stay whole.
  await gm.keyboard.type("Stary port");
  await gm.keyboard.press("Enter");
  await expect(shapes(viewer)).toHaveCount(2);
  expect(await boxOf(picture)).toEqual(before);
  const label = await placeOn(picture, viewer.locator("svg text"));
  expect(label.x + label.width).toBeLessThan(1.01);
  expect(label.x + label.width).toBeGreaterThan(0.95);
  await shot(gm, "8-fullscreen");

  // Beside the picture while drawing: the viewer stays. Esc puts the pen down first, then closes.
  await gm.mouse.click(before.x + before.width / 2, before.y - 90);
  await expect(viewer).toBeVisible();
  await gm.keyboard.press("Escape");
  await expect(button(viewer, "Rysuj")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await gm.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(shapes(gm)).toHaveCount(2);
});
