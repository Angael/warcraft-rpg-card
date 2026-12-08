// A GM and two players, each in their own browser against the real API: invite, join, fight, statuses, live health.
import {
  type Browser,
  type BrowserContextOptions,
  type Page,
  expect,
  test,
} from "@playwright/test";
import saliSave from "../src/domain/save/__fixtures__/v4-saves/sali.json" with {
  type: "json",
};
import zhaaraSave from "../src/domain/save/__fixtures__/v4-saves/zhaara.json" with {
  type: "json",
};

/** A signed-in browser, with one saved character when given. */
async function join(
  browser: Browser,
  options: BrowserContextOptions,
  name: string,
  save?: { name: string; character: object },
): Promise<Page> {
  const context = await browser.newContext(options);
  await context.route("https://**", (route) => route.abort());
  const api = context.request;
  // A new account every run: the local server may be reused.
  const email = `${name}-${crypto.randomUUID()}@example.test`;
  await api.post("/api/test/login", { data: { email, name } });
  if (save)
    await api.put(`/api/characters/${save.name.toLowerCase()}`, {
      data: {
        character: { ...save.character, name: save.name },
        meta: { savedAt: "2026-01-01T00:00:00Z" },
      },
    });
  return context.newPage();
}

test("a GM runs a fight for two players", async ({
  browser,
  contextOptions,
  baseURL,
}, testInfo) => {
  const options = { ...contextOptions, baseURL };
  const sali = "Sali";
  const zhaara = "Zhaara";
  const gm = await join(browser, options, "Marek");
  const player = await join(browser, options, "Ala", {
    name: sali,
    character: saliSave,
  });
  const other = await join(browser, options, "Olek", {
    name: zhaara,
    character: zhaaraSave,
  });

  await gm.goto("/campaigns");
  await gm.getByLabel("Nazwa").fill("Mroczny Portal");
  await gm.getByRole("button", { name: "Załóż kampanię" }).click();
  await expect(
    gm.getByRole("heading", { name: "Mroczny Portal" }),
  ).toBeVisible();
  const link = await gm.getByLabel("Link z zaproszeniem").inputValue();

  for (const [page, slug] of [
    [player, sali],
    [other, zhaara],
  ] as const) {
    await page.goto(link);
    await page.getByRole("button", { name: `${slug}: wybierz` }).click();
    await expect(page).toHaveURL(/\/campaigns\//);
  }
  // Both arrive on the GM's open page without a reload, in the order they joined.
  const order = gm.getByRole("list", { name: "Kolejność" }).locator("> li");
  await expect(order).toHaveCount(2);

  await gm.getByRole("textbox", { name: "Nazwa" }).fill("Ork");
  await gm.getByRole("spinbutton", { name: "Zdrowie", exact: true }).fill("20");
  await gm.getByRole("button", { name: "Dodaj", exact: true }).click();
  await expect(order).toHaveCount(3);
  await gm.getByLabel("Inicjatywa: Ork").fill("12");
  await gm.getByLabel("Inicjatywa: Ork").press("Enter");
  await player.getByLabel(`Inicjatywa: ${sali}`).fill("9");
  await player.getByLabel(`Inicjatywa: ${sali}`).press("Enter");
  await expect(gm.getByLabel(`Inicjatywa: ${sali}`)).toHaveValue("9");
  await gm.getByRole("button", { name: "Ułóż wg inicjatywy" }).click();
  await expect(order.first()).toContainText("Ork");
  await gm.getByRole("button", { name: "Rozpocznij walkę" }).click();

  await gm.getByRole("button", { name: `Dodaj status: ${sali}` }).click();
  await gm.getByRole("radio", { name: "Ogłuszenie", exact: true }).check();
  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("status.png"),
  });
  await gm.getByRole("button", { name: "Nadaj status" }).click();

  // The other player sees the enemy and the status, but not the enemy's health.
  const seen = other.getByRole("list", { name: "Kolejność" });
  await expect(seen.getByRole("listitem", { name: sali })).toContainText(
    "Ogłuszenie",
  );
  await expect(seen.getByRole("listitem", { name: "Ork" })).not.toContainText(
    "20/20",
  );

  // On their own sheet the player is reminded of the turn and the status, and ends the turn there.
  await player.goto("/");
  await player
    .getByRole("button", { name: new RegExp(sali) })
    .first()
    .click();
  const strip = player.getByRole("region", { name: "Walka" });
  await expect(strip).toContainText("Tura: Ork");
  await expect(strip).toContainText("potem ty");
  await expect(strip).toContainText("Ogłuszenie");
  await gm.getByRole("button", { name: "Zakończ turę" }).click();
  await expect(strip).toContainText("Twoja tura!");
  await player.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("strip.png"),
  });
  await strip.getByRole("button", { name: "Zakończ turę" }).click();
  await expect(strip).toContainText("Minęło: Ogłuszenie");
  await expect(
    order.filter({ hasText: zhaara }).getByText("Tura", { exact: true }),
  ).toBeVisible();

  // The player loses health on their sheet and the GM sees it without a reload.
  await player.goto("/battle");
  if (testInfo.project.name === "phone")
    await player
      .getByRole("button", { name: "Zasoby i notatki: otwórz panel" })
      .click();
  const health = player.getByRole("slider", { name: "Zdrowie" });
  const before = Number(await health.getAttribute("aria-valuenow"));
  const row = gm.getByRole("listitem", { name: sali });
  await expect(row).toContainText(`${before}/`);
  await player.getByRole("button", { name: "Zdrowie −1" }).click();
  await expect(row).toContainText(`${before - 1}/`);
  await player.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("sheet.png"),
  });

  // A player opens another's character: abilities yes, private notes no.
  await other.getByRole("button", { name: `${sali}: pokaż kartę` }).click();
  const sheet = other.getByRole("dialog", { name: sali });
  await expect(sheet.getByText("Cechy")).toBeVisible();
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-stats.png"),
  });
  await sheet.getByRole("radio", { name: "Umiejętności" }).check();
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-skills.png"),
  });
  await sheet.getByRole("radio", { name: "Zdolności" }).check();
  await expect(sheet.getByRole("article").first()).toBeVisible();
  await expect(
    sheet.getByRole("button", { name: "Dodaj notatkę" }),
  ).toHaveCount(0);
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("party-sheet.png"),
  });
  await other.keyboard.press("Escape");

  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("gm.png"),
    fullPage: true,
  });
  await other.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("player.png"),
    fullPage: true,
  });
});
