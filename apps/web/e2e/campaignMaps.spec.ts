// A map in the GM's notes: its scale, an arrow with its length, and the players getting the drawing only when shared with it.
import { type Locator, type Page, expect } from "@playwright/test";
import { button, test } from "./campaignTable";

const MAP =
  "public/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif";
const MAP_TITLE = "paladyn rycerz srebrnej dloni 06";
const SHOTS = process.env.E2E_SHOTS;

const loaded = (picture: Locator) =>
  expect
    .poll(() =>
      picture.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);

/** A drag across the picture, from and to fractions of its box on screen. */
async function drag(
  page: Page,
  picture: Locator,
  from: [number, number],
  to: [number, number],
) {
  const box = await picture.boundingBox();
  if (!box) throw new Error("No picture");
  const at = ([x, y]: [number, number]) =>
    [box.x + box.width * x, box.y + box.height * y] as const;
  await page.mouse.move(...at(from));
  await page.mouse.down();
  await page.mouse.move(...at(to), { steps: 8 });
  await page.mouse.up();
}

test("the GM draws a route on a map and shares it with or without the drawing", async ({
  campaign: { gm, player },
}, testInfo) => {
  const shot = (page: Page, name: string) =>
    SHOTS
      ? page.screenshot({
          path: `${SHOTS}/${testInfo.project.name}-${name}.png`,
        })
      : null;
  await gm.getByRole("link", { name: "Materiały", exact: true }).click();
  await gm.locator("input[type=file]").setInputFiles(MAP);
  const picture = gm.getByRole("img", { name: MAP_TITLE });
  await loaded(picture);

  // A map with a scale: a segment across half the picture is 100 km.
  await gm.getByRole("button", { name: /^Mapa/ }).click();
  await gm.getByRole("switch", { name: "To jest mapa" }).check();
  await shot(gm, "map-settings");
  await button(gm, "Wyznacz skalę").click();
  await drag(gm, picture, [0.25, 0.5], [0.75, 0.5]);
  await gm.getByRole("textbox", { name: "Długość odcinka" }).fill("100");
  await button(gm, "Ustaw skalę").click();
  await expect(
    gm.getByRole("button", { name: /^Mapa, 100 px =/ }),
  ).toBeVisible();

  await button(gm, "Strzałka").click();
  await drag(gm, picture, [0.2, 0.8], [0.45, 0.3]);
  const drawn = gm.locator("svg [data-shape-id]");
  await expect(drawn).toHaveCount(1);
  await expect(gm.locator("svg text")).toContainText([/km · /]);
  await button(gm, "Napis").click();
  await drag(gm, picture, [0.5, 0.25], [0.5, 0.25]);
  await gm.getByRole("textbox", { name: "Napis" }).fill("Wrak");
  await button(gm, "Dodaj napis").click();
  await expect(drawn).toHaveCount(2);
  await shot(gm, "gm-map");

  // Shown with the drawing: the player sees the arrow, and what the GM adds, live.
  await player.goto("/info");
  // A drawn-on picture is shown with its drawing.
  await button(gm, "Pokaż graczom").click();
  await player.getByRole("button", { name: /Marek pokazuje/ }).click();
  const viewer = player.getByRole("dialog", { name: MAP_TITLE });
  await loaded(viewer.getByRole("img", { name: MAP_TITLE }));
  const seen = viewer.locator("svg [data-shape-id]");
  await expect(seen).toHaveCount(2);
  await expect(viewer.locator("svg text")).toContainText([/km ·/, "Wrak"]);
  await button(gm, "Linia").click();
  await drag(gm, picture, [0.6, 0.7], [0.9, 0.75]);
  await expect(seen).toHaveCount(3);
  await player.waitForTimeout(SHOTS ? 600 : 0);
  await shot(player, "player-map");
  await shot(gm, "gm-shared");

  // Without it: the same picture, nothing drawn on it.
  await button(gm, "Więcej").click();
  await gm.getByRole("menuitem", { name: "Pokazuj bez rysunków" }).click();
  await expect(seen).toHaveCount(0);
  await expect(viewer.getByRole("img", { name: MAP_TITLE })).toBeVisible();
  await button(gm, "Więcej").click();
  await gm.getByRole("menuitem", { name: "Pokazuj z rysunkami" }).click();
  await expect(seen).toHaveCount(3);
});
