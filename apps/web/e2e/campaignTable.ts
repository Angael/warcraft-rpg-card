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

export const table = (page: Page) =>
  page.getByRole("list", { name: "Kolejność" });
export const bench = (page: Page) =>
  page.getByRole("list", { name: "Pod stołem" });
export const row = (list: Locator, name: string) =>
  list.getByRole("listitem", { name, exact: true });
export const button = (scope: Page | Locator, name: string | RegExp) =>
  scope.getByRole("button", { name, exact: true });
export const settings = (page: Page) =>
  page.getByRole("link", { name: "Ustawienia kampanii", exact: true });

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
    await gm.getByRole("link", { name: "Wróć do kampanii" }).click();

    await joinCampaign(player, invite, sali);
    await expect(row(table(gm), sali)).toBeVisible();
    await expect(row(table(player), sali)).toBeVisible();
    await use({ gm, player, invite });
  },
});
