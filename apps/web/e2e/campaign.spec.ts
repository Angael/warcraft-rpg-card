// Exercises the campaign board, character sheets and settings in separate signed-in browsers against the real API.
import {
  type BrowserContext,
  type Locator,
  type Page,
  test as base,
  expect,
} from "@playwright/test";
import saliSave from "../src/domain/save/__fixtures__/v4-saves/sali.json" with {
  type: "json",
};
import zhaaraSave from "../src/domain/save/__fixtures__/v4-saves/zhaara.json" with {
  type: "json",
};

type SavedCharacter = { name: string; character: object };

const sali = "Sali";
const zhaara = "Zhaara";
const campaignName = "Mroczny Portal";

/** A signed-in browser, with one saved character when given. */
async function join(
  context: BrowserContext,
  name: string,
  save?: SavedCharacter,
): Promise<Page> {
  await context.route("https://**", (route) => route.abort());
  const api = context.request;
  // A new account every run: the local server may be reused.
  const email = `${name}-${crypto.randomUUID()}@example.test`;
  await expect(
    await api.post("/api/test/login", { data: { email, name } }),
  ).toBeOK();
  if (save)
    await expect(
      await api.put(`/api/characters/${save.name.toLowerCase()}`, {
        data: {
          character: { ...save.character, name: save.name },
          meta: { savedAt: "2026-01-01T00:00:00Z" },
        },
      }),
    ).toBeOK();
  return context.newPage();
}

const table = (page: Page) => page.getByRole("list", { name: "Kolejność" });
const bench = (page: Page) => page.getByRole("list", { name: "Pod stołem" });
const row = (list: Locator, name: string) =>
  list.getByRole("listitem", { name, exact: true });
const button = (scope: Page | Locator, name: string | RegExp) =>
  scope.getByRole("button", { name, exact: true });
const settings = (page: Page) =>
  page.getByRole("link", { name: "Ustawienia kampanii", exact: true });

async function joinCampaign(page: Page, link: string, character: string) {
  await page.goto(link);
  await button(page, `${character}: wybierz`).click();
  await expect(page).toHaveURL(/\/campaigns\/[^/]+$/);
}

const test = base.extend<{
  signIn: (name: string, save?: SavedCharacter) => Promise<Page>;
  campaign: { gm: Page; player: Page; invite: string };
}>({
  signIn: async (
    { browser, contextOptions, baseURL, viewport, isMobile, hasTouch },
    use,
  ) => {
    const contexts: BrowserContext[] = [];
    await use(async (name, save) => {
      const context = await browser.newContext({
        ...contextOptions,
        baseURL,
        viewport,
        isMobile,
        hasTouch,
      });
      contexts.push(context);
      return join(context, name, save);
    });
    await Promise.all(contexts.map((context) => context.close()));
  },
  campaign: async ({ signIn }, use) => {
    const [gm, player] = await Promise.all([
      signIn("Marek"),
      signIn("Ala", { name: sali, character: saliSave }),
    ]);

    await gm.goto("/campaigns");
    await gm
      .getByRole("textbox", { name: "Nazwa", exact: true })
      .fill(campaignName);
    await button(gm, "Załóż kampanię").click();
    await expect(gm.getByRole("heading", { name: campaignName })).toBeVisible();
    // The header gear and the empty state's settings link lead to the same page.
    await settings(gm).first().click();
    await expect(gm).toHaveURL(/\/campaigns\/[^/]+\/settings$/);
    const invite = await gm
      .getByRole("textbox", { name: "Link z zaproszeniem" })
      .inputValue();
    await gm.getByRole("link", { name: campaignName, exact: true }).click();

    await joinCampaign(player, invite, sali);
    await expect(row(table(gm), sali)).toBeVisible();
    await expect(row(table(player), sali)).toBeVisible();
    await use({ gm, player, invite });
  },
});

async function addCreature(gm: Page, name: string, health?: number) {
  await gm.getByRole("textbox", { name: "Nazwa", exact: true }).fill(name);
  if (health !== undefined)
    await gm
      .getByRole("spinbutton", { name: "Zdrowie", exact: true })
      .fill(String(health));
  await button(gm, "Dodaj").click();
  await expect(row(bench(gm), name)).toBeVisible();
}

async function expectOrder(list: Locator, names: string[]) {
  const rows = list.getByRole("listitem");
  await expect(rows).toHaveCount(names.length);
  for (const [index, name] of names.entries())
    await expect(rows.nth(index)).toHaveAccessibleName(name);
}

async function openBattle(page: Page, phone: boolean) {
  await page.goto("/battle");
  await openResources(page, phone);
}

async function openResources(page: Page, phone: boolean) {
  if (phone) await button(page, "Zasoby i notatki: otwórz panel").click();
}

async function selectSali(page: Page) {
  await page.goto("/");
  await button(page, `${sali}: wybierz`).click();
  await expect(button(page, `${sali} (aktywna): otwórz kartę`)).toBeVisible();
}

test("a GM runs a fight for two players", async ({
  campaign: { gm, player, invite },
  signIn,
}, testInfo) => {
  const other = await signIn("Olek", { name: zhaara, character: zhaaraSave });
  await joinCampaign(other, invite, zhaara);
  // Both arrive on the GM's open page without a reload, in the order they joined.
  await expectOrder(table(gm), [sali, zhaara]);
  await expectOrder(table(player), [sali, zhaara]);

  await addCreature(gm, "Ork", 20);
  await expect(
    button(row(bench(gm), "Ork"), "Zdrowie: Ork (20/20)"),
  ).toBeVisible();
  await expect(table(player).getByRole("listitem")).toHaveCount(2);
  await expect(
    player.getByRole("listitem", { name: "Ork", exact: true }),
  ).toHaveCount(0);
  await button(row(bench(gm), "Ork"), "Pokaż graczom: Ork").click();
  await expectOrder(table(player), [sali, zhaara, "Ork"]);
  await gm.getByLabel("Inicjatywa: Ork").fill("12");
  await gm.getByLabel("Inicjatywa: Ork").press("Enter");
  await gm.getByLabel(`Inicjatywa: ${zhaara}`).fill("4");
  await gm.getByLabel(`Inicjatywa: ${zhaara}`).press("Enter");
  await player.getByLabel(`Inicjatywa: ${sali}`).fill("9");
  await player.getByLabel(`Inicjatywa: ${sali}`).press("Enter");
  await expect(gm.getByLabel(`Inicjatywa: ${sali}`)).toHaveValue("9");
  await button(gm, "Rozpocznij walkę").click();
  await expectOrder(table(gm), ["Ork", sali, zhaara]);
  await expect(row(table(gm), "Ork")).toHaveAttribute("aria-current", "step");
  await expectOrder(table(other), ["Ork", sali, zhaara]);
  await expect(row(table(other), "Ork")).toHaveAttribute(
    "aria-current",
    "step",
  );

  await gm.getByRole("button", { name: `Dodaj status: ${sali}` }).click();
  await gm.getByRole("radio", { name: "Ogłuszenie", exact: true }).check();
  await gm.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("status.png"),
  });
  await gm.getByRole("button", { name: "Nadaj status" }).click();

  // The other player sees the enemy and the status, but not the enemy's health.
  const seen = table(other);
  await expect(seen.getByRole("listitem", { name: sali })).toContainText(
    "Ogłuszenie",
  );
  await expect(seen.getByRole("listitem", { name: "Ork" })).not.toContainText(
    "20/20",
  );

  // On their own sheet the player is reminded of the turn and the status, and ends the turn there.
  await selectSali(player);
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
  await expect(row(table(gm), zhaara)).toHaveAttribute("aria-current", "step");

  // The player loses health on their sheet and the GM sees it without a reload.
  await openBattle(player, testInfo.project.name === "phone");
  const health = player.getByRole("slider", { name: "Zdrowie" });
  const before = Number(await health.getAttribute("aria-valuenow"));
  const healthButton = button(row(table(gm), sali), /^Zdrowie: Sali /);
  await expect(healthButton).toHaveAccessibleName(new RegExp(`\\(${before}/`));
  await player.getByRole("button", { name: "Zdrowie −1" }).click();
  await expect(healthButton).toHaveAccessibleName(
    new RegExp(`\\(${before - 1}/`),
  );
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

async function mouseDrag(
  gm: Page,
  name: string,
  target: Locator,
  placement: "above" | "below",
) {
  const item = row(table(gm), name);
  const handle = button(item, `Przenieś: ${name}`);
  await target.scrollIntoViewIfNeeded();
  await handle.scrollIntoViewIfNeeded();
  const grip = await handle.boundingBox();
  const source = await item.boundingBox();
  const destination = await target.boundingBox();
  if (!grip || !source || !destination)
    throw new Error(`Cannot find the drag handle or drop target for ${name}`);
  const x = grip.x + grip.width / 2;
  const y = grip.y + grip.height / 2;
  const targetTop =
    placement === "above" ? destination.y : destination.y + destination.height;
  await gm.mouse.move(x, y);
  await gm.mouse.down();
  const distance = targetTop - source.y;
  await gm.mouse.move(x, y + Math.sign(distance) * 8, { steps: 4 });
  await expect(handle).toHaveAttribute("aria-pressed", "true");
  await gm.mouse.move(x, y + distance, { steps: 12 });
  await gm.mouse.up();
}

test("the GM drags creatures between the table and under it", async ({
  campaign: { gm, player },
}, testInfo) => {
  await addCreature(gm, "Ork");
  await addCreature(gm, "Troll");
  await expectOrder(table(player), [sali]);

  const handle = button(row(bench(gm), "Ork"), "Przenieś: Ork");
  const announcements = gm.getByRole("status");
  await handle.focus();
  await gm.keyboard.press("Space");
  await expect(
    announcements.filter({ hasText: "Podniesiono. Ork: pod stołem" }),
  ).toHaveCount(1);
  // dnd-kit ignores arrows for the few milliseconds it measures the rows after the pickup.
  await expect(async () => {
    await gm.keyboard.press("ArrowUp");
    await expect(
      announcements.filter({ hasText: "Ork: na stole, miejsce 2 z 2" }),
    ).toHaveCount(1, { timeout: 1_500 });
  }).toPass();
  await gm.keyboard.press("Space");
  await expectOrder(table(gm), [sali, "Ork"]);
  await expectOrder(table(player), [sali, "Ork"]);
  await expectOrder(bench(gm), ["Troll"]);

  if (testInfo.project.name === "desktop") {
    await button(row(bench(gm), "Troll"), "Pokaż graczom: Troll").click();
    await expectOrder(table(player), [sali, "Ork", "Troll"]);
    await mouseDrag(gm, "Troll", row(table(gm), "Ork"), "above");
    await expectOrder(table(gm), [sali, "Troll", "Ork"]);
    await expectOrder(table(player), [sali, "Troll", "Ork"]);

    await Promise.all([gm.reload(), player.reload()]);
    await expectOrder(table(gm), [sali, "Troll", "Ork"]);
    await expectOrder(table(player), [sali, "Troll", "Ork"]);

    await mouseDrag(
      gm,
      "Ork",
      gm.getByRole("heading", { name: "Pod stołem" }),
      "below",
    );
    await expectOrder(table(gm), [sali, "Troll"]);
    await expectOrder(bench(gm), ["Ork"]);
    await expectOrder(table(player), [sali, "Troll"]);
    await expect(
      player.getByRole("listitem", { name: "Ork", exact: true }),
    ).toHaveCount(0);
  } else {
    await Promise.all([gm.reload(), player.reload()]);
    await expectOrder(table(gm), [sali, "Ork"]);
    await expectOrder(table(player), [sali, "Ork"]);
    await expectOrder(bench(gm), ["Troll"]);
  }
});

test("the GM changes a player's resources while the sheet is open", async ({
  campaign: { gm, player },
}, testInfo) => {
  const phone = testInfo.project.name === "phone";
  await selectSali(player);
  await openBattle(player, phone);

  const health = player.getByRole("slider", { name: "Zdrowie", exact: true });
  const stamina = player.getByRole("slider", { name: "Kondycja", exact: true });
  await expect(health).toBeVisible();
  await expect(stamina).toBeVisible();
  const current = Number(await health.getAttribute("aria-valuenow"));
  const max = Number(await health.getAttribute("aria-valuemax"));
  const staminaCurrent = Number(await stamina.getAttribute("aria-valuenow"));
  const staminaMax = Number(await stamina.getAttribute("aria-valuemax"));
  const damaged = current - 3;
  const raisedMax = max + 5;
  const playerRow = row(table(gm), sali);
  const gmHealth = (value: number, maximum: number) =>
    button(playerRow, `Zdrowie: ${sali} (${value}/${maximum})`);

  await gmHealth(current, max).click();
  const editor = gm.getByRole("dialog", { name: "Zdrowie", exact: true });
  await editor.getByRole("textbox", { name: "O ile" }).fill("3");
  await button(editor, "Obrażenia").click();
  await expect(health).toHaveAttribute("aria-valuenow", String(damaged));

  await gmHealth(damaged, max).click();
  const maximum = editor.getByRole("textbox", { name: "Maksimum" });
  await maximum.fill(String(raisedMax));
  await maximum.press("Enter");
  await expect(health).toHaveAttribute("aria-valuemax", String(raisedMax));
  await expect(health).toHaveAttribute("aria-valuenow", String(damaged));

  await button(player, "Kondycja −1").click();
  await expect(
    button(
      playerRow,
      `Kondycja: ${sali} (${staminaCurrent - 1}/${staminaMax})`,
    ),
  ).toBeVisible();
  await expect(gmHealth(damaged, raisedMax)).toBeVisible();

  await button(player, "Zdrowie −1").click();
  await expect(gmHealth(damaged - 1, raisedMax)).toBeVisible();

  await player.reload();
  await openResources(player, phone);
  await expect(health).toHaveAttribute("aria-valuenow", String(damaged - 1));
  await expect(health).toHaveAttribute("aria-valuemax", String(raisedMax));
  await expect(stamina).toHaveAttribute(
    "aria-valuenow",
    String(staminaCurrent - 1),
  );
});

test("the GM renames, toggles and previews", async ({
  campaign: { gm, player },
}) => {
  await addCreature(gm, "Ork", 20);
  await addCreature(gm, "Troll");
  await button(row(bench(gm), "Ork"), "Pokaż graczom: Ork").click();
  const ork = row(table(gm), "Ork");
  const enemyPortrait = button(ork, "Ork: Wróg, zmień na NPC");
  const npcPortrait = button(ork, "Ork: NPC, zmień na wroga");
  await enemyPortrait.click();
  await expect(npcPortrait).toBeVisible();
  await npcPortrait.click();
  await expect(enemyPortrait).toBeVisible();

  await button(ork, "Ork: zmień nazwę lub usuń").click();
  const nameEditor = gm.getByRole("dialog", { name: "Ork", exact: true });
  await nameEditor.getByRole("textbox", { name: "Nazwa" }).fill("Strażnik");
  await button(nameEditor, "Zapisz").click();
  await expectOrder(table(player), [sali, "Strażnik"]);
  const guard = row(table(gm), "Strażnik");
  const guardHealth = button(guard, "Zdrowie: Strażnik (20/20)");
  await expect(guardHealth).toBeVisible();

  await button(gm, "Widok gracza").click();
  await expect(button(gm, "Wróć do widoku mistrza")).toBeVisible();
  await expectOrder(table(gm), [sali, "Strażnik"]);
  await expect(bench(gm)).toHaveCount(0);
  await expect(
    gm.getByRole("listitem", { name: "Troll", exact: true }),
  ).toHaveCount(0);
  await expect(guard).not.toContainText("20/20");
  await expect(button(gm, /^Przenieś:/)).toHaveCount(0);

  await button(gm, "Wróć do widoku mistrza").click();
  await expect(row(bench(gm), "Troll")).toBeVisible();
  await expect(guardHealth).toBeVisible();
  await expect(button(guard, "Przenieś: Strażnik")).toBeVisible();
});

test("campaign settings", async ({ campaign: { gm, player } }) => {
  const renamed = "Nowy Portal";
  await settings(gm).click();
  await gm.getByRole("textbox", { name: "Nazwa kampanii" }).fill(renamed);
  await button(gm, "Zapisz").click();
  await expect(player.getByRole("heading", { name: renamed })).toBeVisible();

  await button(gm, `Usuń z kampanii: ${sali}`).click();
  await button(
    gm.getByRole("dialog", { name: `Usunąć z kampanii: ${sali}?` }),
    "Usuń z kampanii",
  ).click();
  await expect(
    player.getByText("Nie ma takiej kampanii", { exact: true }),
  ).toBeVisible();

  await button(gm, "Usuń kampanię").click();
  await button(
    gm.getByRole("dialog", { name: `Usunąć kampanię ${renamed}?` }),
    "Usuń kampanię",
  ).click();
  await expect(gm).toHaveURL(/\/campaigns$/);
  await expect(
    gm.getByText("Nie masz jeszcze kampanii", { exact: true }),
  ).toBeVisible();
  await expect(gm.getByRole("link", { name: renamed })).toHaveCount(0);
});
