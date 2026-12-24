/**
 * Why: one browser profile per playtested character, so a run can be split into short Playwright
 * scripts and the character survives between them (it lives in the profile's localStorage).
 * Use in: throwaway scripts in the gitignored `tmp/playtest/`; see SKILL.md › Drive the app.
 * Keep out: assertions and app selectors; a playtest reads the screen, it is not a test suite.
 */
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import type { Page } from "@playwright/test";

const root = path.resolve(import.meta.dirname, "../../../..");
const { chromium } = createRequire(path.join(root, "apps/web/package.json"))(
  "@playwright/test",
) as typeof import("@playwright/test");

const BASE_URL = process.env.PLAYTEST_URL ?? "http://localhost:5198";

/** Opens the character's profile at `route`, runs `play`, prints browser errors, closes. */
export async function session(
  character: string,
  route: string,
  play: (page: Page, shot: (name: string) => Promise<void>) => Promise<void>,
  { phone = false } = {},
) {
  const dir = path.join(root, "tmp/playtest", character);
  mkdirSync(path.join(dir, "shots"), { recursive: true });
  const context = await chromium.launchPersistentContext(
    path.join(dir, "profile"),
    {
      baseURL: BASE_URL,
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
      viewport: phone
        ? { width: 400, height: 900 }
        : { width: 1400, height: 1000 },
    },
  );
  context.setDefaultTimeout(10_000);
  // Signed out, and nothing reaches the production analytics.
  await context.route("**/api/auth/me", (request) =>
    request.fulfill({ json: { user: null } }),
  );
  await context.route("https://pulse.widacki.me/**", (request) =>
    request.fulfill({
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "content-type",
      },
    }),
  );
  const page = context.pages()[0] ?? (await context.newPage());
  page.on("pageerror", (error) => console.log("PAGE ERROR", error.message));
  page.on("console", (message) => {
    if (message.type() === "error") console.log("CONSOLE", message.text());
  });
  const shot = async (name: string) => {
    const file = path.join(dir, "shots", `${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log("shot", file);
  };
  try {
    await page.goto(route);
    // Lazy routes and the saved character show "Wczytywanie…" first.
    await page.waitForFunction(() => {
      const text = document.body.innerText.trim();
      return text !== "" && !text.includes("Wczytywanie");
    });
    await play(page, shot);
    // Saves are debounced; let the last edit reach localStorage before the profile closes.
    await page.waitForTimeout(1_000);
  } catch (error) {
    await shot("failure");
    throw error;
  } finally {
    await context.close();
  }
}
