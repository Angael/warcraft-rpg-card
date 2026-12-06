/**
 * Verifies the wiki's visible content in both Vite modes: pages, finders, hover previews and the
 * Quick Find full-text search, all on the eagerly loaded handbook data.
 */
import { expect, test } from "./fixtures";

const entry = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}`;
const racePage = entry("race:gnomy");

test("home renders the handbook links", async ({ page }) => {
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
});

test("Gnomy shows its origins and abilities", async ({ page }) => {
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
});

test("Kula Ognia shows its text and school", async ({ page }) => {
  await page.goto(entry("ability:ksiega_ognia:kula_ognia"));
  await expect(
    page.getByRole("heading", { name: "Kula Ognia", exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Wystrzeliwujesz we wroga/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Księga Ognia", exact: true }).first(),
  ).toBeVisible();
});

test("race finder shows the entry pane only on desktop", async ({
  page,
  isMobile,
}) => {
  await page.goto("/wiki/rasy");
  await expect(
    page.getByRole("heading", { name: "Rasy", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("option", { name: /^Aqir/ })).toBeVisible();
  if (isMobile) {
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toHaveCount(0);
  } else {
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText(/Aqir to zdecydowanie jedna z najstarszych ras/),
    ).toBeVisible();
  }
});

test("plain kind list shows path levels", async ({ page }) => {
  await page.goto("/wiki/poziomy-sciezek");
  await expect(
    page.getByRole("heading", { name: "Poziomy ścieżek", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Rycerz · Poziom 1", exact: true }),
  ).toBeVisible();
});

test("a path-level URL preserves its anchor after loading", async ({
  page,
  isMobile,
}) => {
  await page.goto(entry("pathLevel:wojownik:rycerz:4"));
  await expect(
    page.getByRole("heading", { name: "Rycerz", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#poziom-4")).toBeInViewport();
  if (!isMobile) await expect(page).toHaveURL(/#poziom-4$/);
});

test("rules show their inline tables", async ({ page }) => {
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
});

test("a table links its items", async ({ page }) => {
  await page.goto(entry("table:bronie_jednoreczne"));
  await expect(
    page.getByRole("heading", { name: "Bronie Jednoręczne", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Miecz Jednoręczny", exact: true }),
  ).toHaveAttribute("href", /\/wpis\/item%3A/);
});

test("schools show recipe cards from crafting", async ({ page }) => {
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
});

test("hovering a home link opens its preview", async ({ page, isMobile }) => {
  test.skip(isMobile, "Touch navigation does not open hover previews.");
  await page.goto("/wiki");
  await page.getByRole("link", { name: "Gnomy", exact: true }).hover();
  await expect(
    page.getByRole("heading", { name: "Gnomy", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/Gnomy zostały stworzone przez wszechmocnych Tytanów/),
  ).toBeVisible();
});

test("kind filters match full text", async ({ page, isMobile }) => {
  await page.goto("/wiki/rasy?q=placówkami");
  await expect(page.getByRole("option", { name: /^Aqir/ })).toHaveCount(0);
  await expect(page.getByRole("option", { name: /^Gnomy\b/ })).toBeVisible();
  if (!isMobile) {
    await expect(
      page.getByRole("heading", { name: "Gnomy", exact: true }),
    ).toBeVisible();
  }
});

test("Quick Find matches body text", async ({ page }) => {
  await page.goto("/wiki");
  await page
    .getByRole("button", { name: "Szukaj w podręczniku (Ctrl+K)" })
    .first()
    .click();
  await page.getByRole("combobox").fill("Wystrzeliwujesz we wroga");
  await expect(
    page.getByRole("option", { name: /Kula Ognia/ }).first(),
  ).toBeVisible();
});
