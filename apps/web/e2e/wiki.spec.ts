/**
 * Verifies the wiki's visible content in both Vite modes and that it never fetches the full
 * handbook loader. Content modules are in the eager graph (the sheet catalog imports them), so
 * per-file requests (and delaying one file) are no longer tested.
 */
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const fullLoader =
  /\/(?:loadHandbook(?:-[^/]+)?\.(?:ts|js)|search-aliases(?:-[^/]+)?\.(?:json|js))$/;

function handbookRequests(page: Page) {
  const legacy: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (fullLoader.test(new URL(url).pathname)) legacy.push(url);
  });
  return async () => {
    // All requests from child render effects and Vite preloads have settled by this point.
    await page.waitForLoadState("networkidle");
    expect(legacy, "full handbook loader and aliases").toEqual([]);
  };
}

const entry = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}`;
const racePage = entry("race:gnomy");

test("home renders the handbook links from the manifest", async ({ page }) => {
  const requests = handbookRequests(page);
  await page.goto("/wiki");
  await expect(
    page.getByRole("heading", { name: "Warcraft RPG 10.1" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Szkoły i księgi zdolności" }),
  ).toBeVisible();
  await requests();
});

test("Gnomy loads one race file, including its origins and abilities", async ({
  page,
}) => {
  const requests = handbookRequests(page);
  await page.goto(racePage);
  await expect(
    page.getByRole("heading", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Dzieci Tytanów" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Gnomy Gnomereganu", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Zwiększa Współczynnik Doświadczenia o 10%/i),
  ).toBeVisible();
  await requests();
});

test("Kula Ognia loads one school file", async ({ page }) => {
  const requests = handbookRequests(page);
  await page.goto(entry("ability:ksiega_ognia:kula_ognia"));
  await expect(
    page.getByRole("heading", { name: "Kula Ognia", exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Wystrzeliwujesz we wroga/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Księga Ognia", exact: true }).first(),
  ).toBeVisible();
  await requests();
});

test("race finder loads a domain only for the desktop pane", async ({
  page,
  isMobile,
}) => {
  const requests = handbookRequests(page);
  await page.goto("/wiki/rasy");
  await expect(
    page.getByRole("heading", { name: "Rasy", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("option", { name: /^Aqir/ })).toBeVisible();
  if (isMobile) {
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toHaveCount(0);
    await requests();
  } else {
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(/Aqir to zdecydowanie jedna z najstarszych ras/),
    ).toBeVisible();
    await requests();
  }
});

test("plain kind list shows path levels without loading path files", async ({
  page,
}) => {
  const requests = handbookRequests(page);
  await page.goto("/wiki/poziomy-sciezek");
  await expect(
    page.getByRole("heading", { name: "Poziomy ścieżek", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Rycerz · Poziom 1", exact: true }),
  ).toBeVisible();
  await requests();
});

test("a path-level URL preserves its anchor after loading", async ({
  page,
  isMobile,
}) => {
  const requests = handbookRequests(page);
  await page.goto(entry("pathLevel:wojownik:rycerz:4"));
  await expect(
    page.getByRole("heading", { name: "Rycerz", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#poziom-4")).toBeInViewport();
  if (!isMobile) await expect(page).toHaveURL(/#poziom-4$/);
  await requests();
});

test("rules load inline tables from their own file", async ({ page }) => {
  const requests = handbookRequests(page);
  await page.goto(entry("rule:rozwoj_postaci:poziom_postaci"));
  await expect(
    page.getByRole("heading", { name: "Poziom postaci", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Doświadczenie wymagane do awansu",
      exact: true,
    }),
  ).toBeVisible();
  await requests();
});

test("a table's item links do not load the item file", async ({ page }) => {
  const requests = handbookRequests(page);
  await page.goto(entry("table:bronie_jednoreczne"));
  await expect(
    page.getByRole("heading", { name: "Bronie Jednoręczne", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Miecz Jednoręczny", exact: true }),
  ).toHaveAttribute("href", /\/wpis\/item%3A/);
  await requests();
});

test("schools load recipe cards from crafting", async ({ page }) => {
  const requests = handbookRequests(page);
  await page.goto(entry("abilitySchool:ksiega_tajemnic_alchemicznych_krag_i"));
  await expect(
    page.getByRole("heading", {
      name: "Księga Tajemnic Alchemicznych — Krąg I",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page
      .locator('[id="recipe:mikstura_prawdziwego_spokoju"]')
      .getByRole("link", {
        name: "Mikstura Prawdziwego Spokoju",
        exact: true,
      }),
  ).toBeVisible();
  await requests();
});

test("hovering a home link requests just its preview file", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Touch navigation does not open hover previews.");
  const requests = handbookRequests(page);
  await page.goto("/wiki");
  await page.getByRole("link", { name: "Gnomy", exact: true }).hover();
  await expect(
    page.getByRole("heading", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Gnomy zostały stworzone przez wszechmocnych Tytanów/),
  ).toBeVisible();
  await requests();
});

test("kind filters still match full text through the kind shard", async ({
  page,
  isMobile,
}) => {
  const requests = handbookRequests(page);
  await page.goto("/wiki/rasy?q=placówkami");
  await expect(page.getByRole("option", { name: /^Aqir/ })).toHaveCount(0);
  await expect(page.getByRole("option", { name: /^Gnomy\b/ })).toBeVisible();
  if (!isMobile) {
    await expect(
      page.getByRole("heading", { name: "Gnomy", exact: true }),
    ).toBeVisible();
  }
  await requests();
});
