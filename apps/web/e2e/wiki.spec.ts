/** Verifies the wiki's visible content and per-page handbook requests in both Vite modes. */
import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const contentPath = /(?:^|\/)packages\/handbook\/content\/(.+\.json)$/;
const fullLoader =
  /\/(?:loadHandbook(?:-[^/]+)?\.(?:ts|js)|search-aliases(?:-[^/]+)?\.(?:json|js))$/;
const buildChunks = new Map<string, string>();
if (process.env.CI) {
  // The E2E build emits Vite's source-to-chunk map, including files with colliding basenames.
  const chunks: Record<string, { file: string }> = JSON.parse(
    readFileSync(
      new URL("../dist/.vite/manifest.json", import.meta.url),
      "utf8",
    ),
  );
  for (const [source, chunk] of Object.entries(chunks)) {
    const path = contentPath.exec(source)?.[1];
    if (path) buildChunks.set(`/${chunk.file}`, path);
  }
  expect(buildChunks.size).toBeGreaterThan(0);
}

function contentFile(url: string) {
  const path = decodeURIComponent(new URL(url).pathname);
  return contentPath.exec(path)?.[1] ?? buildChunks.get(path);
}

function handbookRequests(page: Page) {
  const files: string[] = [];
  const legacy: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    const file = contentFile(url);
    if (file) files.push(file);
    if (fullLoader.test(new URL(url).pathname)) legacy.push(url);
  });
  return async (...expected: string[]) => {
    // All requests from child render effects and Vite preloads have settled by this point.
    await page.waitForLoadState("networkidle");
    expect([...files].sort(), "handbook content files").toEqual(
      expected.sort(),
    );
    expect(legacy, "full handbook loader and aliases").toEqual([]);
  };
}

const entry = (id: string) => `/wiki/wpis/${encodeURIComponent(id)}`;
const racePage = entry("race:gnomy");
const gnomy = "races/gnomy.json";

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
  await requests(gnomy);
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
  await requests("schools/ksiega_ognia.json");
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
    await requests("races/aqir.json");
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

test("a delayed desktop selection clears the old detail and cannot replace a newer entry", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The detail pane appears on desktop.");
  const requests = handbookRequests(page);
  let releaseFile!: () => void;
  const gate = new Promise<void>((resolve) => {
    releaseFile = resolve;
  });
  await page.route(
    (url) => contentFile(url.href) === gnomy,
    async (route) => {
      await gate;
      await route.continue();
    },
  );

  try {
    await page.goto("/wiki/rasy");
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toBeVisible();
    await page.getByRole("option", { name: /^Gnomy/ }).click();
    await expect(
      page.getByText("Wczytywanie podręcznika…", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Aqir", exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Rasy", exact: true }),
    ).toBeVisible();
    await expect(page).toHaveURL(/id=race%3Agnomy$/);

    await page.getByRole("option", { name: /^Arakkoa/ }).click();
    await expect(
      page.getByRole("heading", { name: "Arakkoa", exact: true }),
    ).toBeVisible();
    releaseFile();
    await requests("races/aqir.json", gnomy, "races/arakkoa.json");
    await expect(
      page.getByRole("heading", { name: "Arakkoa", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Gnomy", exact: true }),
    ).toHaveCount(0);
  } finally {
    releaseFile();
  }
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
  await requests("classes/wojownik/paths/rycerz.json");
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
  await requests("rules.json", "tables.json");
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
  await requests("tables.json");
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
  await requests(
    "schools/ksiega_tajemnic_alchemicznych_krag_i.json",
    "crafting.json",
  );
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
  await requests(gnomy);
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
  await requests(...(isMobile ? [] : [gnomy]));
});
