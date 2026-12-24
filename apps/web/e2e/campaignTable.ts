// Several signed-in browsers at one campaign, against the real API (apps/api/e2e/server.ts).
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

type SavedCharacter = { name: string; character: object };

export const sali = "Sali";
export const zhaara = "Zhaara";
export const campaignName = "Mroczny Portal";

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

/** Escape on an open dialog. It gets the focus a frame after it is drawn, and until then the key goes to the page. */
export const closeWithEscape = async (page: Page, dialog: Locator) => {
  await expect
    .poll(() =>
      dialog.evaluate((element) => element.contains(document.activeElement)),
    )
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
};

export const table = (page: Page) =>
  page.getByRole("list", { name: "Kolejność" });
/** The fight's dock (TurnDock), on every page of a player in a fight. */
export const dock = (page: Page) =>
  page.getByRole("complementary", { name: "Walka" });
/** The dock's order of play; it unfolds with its toggle. */
export const dockQueue = (page: Page) =>
  page.getByRole("list", { name: "Kolejka" });
/** The creatures behind the GM's screen. */
export const bench = (page: Page) =>
  page.getByRole("list", { name: "Za zasłoną" });
export const row = (list: Locator, name: string) =>
  list.getByRole("listitem", { name, exact: true });
export const button = (scope: Page | Locator, name: string | RegExp) =>
  scope.getByRole("button", { name, exact: true });
/** The GM's "Ustawienia" tab, or a player's gear (and the empty state's link). */
export const settings = (page: Page) =>
  page.getByRole("link", { name: /^Ustawienia( kampanii)?$/ }).first();

export async function joinCampaign(
  page: Page,
  link: string,
  character: string,
) {
  await page.goto(link);
  await button(page, `Dołącz jako ${character}`).click();
  await expect(page).toHaveURL(/\/campaigns\/[^/]+$/);
}

export const test = base.extend<{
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
    await gm.getByRole("button", { name: /Nowa kampania/ }).click();
    await gm
      .getByRole("textbox", { name: "Nazwa kampanii", exact: true })
      .fill(campaignName);
    await button(gm, "Załóż kampanię").click();
    // Right after creating, the invite link is the next step; "Później" goes on to the campaign.
    await expect(gm).toHaveURL(/\/campaigns\/[^/]+\/start$/);
    await expect(gm.getByText(/\/join\//)).toBeVisible();
    await button(gm, "Później").click();
    await expect(gm.getByRole("heading", { name: campaignName })).toBeVisible();
    // The GM's tab and the empty state's settings link lead to the same page.
    await settings(gm).click();
    await expect(gm).toHaveURL(/\/campaigns\/[^/]+\/settings$/);
    const invite = await gm
      .getByRole("textbox", { name: "Link z zaproszeniem" })
      .inputValue();
    await gm.getByRole("link", { name: "Stół", exact: true }).click();

    await joinCampaign(player, invite, sali);
    await expect(row(table(gm), sali)).toBeVisible();
    await expect(row(table(player), sali)).toBeVisible();
    await use({ gm, player, invite });
  },
});

/** Starts the fight once the initiative is called. The button that called it takes a quick second press for a double
 * click and ignores it, and a test types the rolls faster than that. */
export async function startRolled(gm: Page) {
  await gm.waitForTimeout(400);
  await button(gm, "Do walki!").click();
}

/** Calls for initiative and starts at once, whoever has rolled. */
export async function startFight(gm: Page) {
  await button(gm, "Zacznij walkę").click();
  await expect(button(gm, "Jednak bez walki")).toBeVisible();
  await startRolled(gm);
}
