import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:5197";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH;
// CI runs against the production build: the dev server recompiles modules on every
// navigation and is too slow on shared runners for multi-page flows.
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  workers: 2,
  timeout: ci ? 60_000 : 30_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    actionTimeout: 10_000,
    browserName: "chromium",
    launchOptions: executablePath ? { executablePath } : undefined,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1400, height: 1000 } } },
    {
      name: "phone",
      use: {
        viewport: { width: 400, height: 900 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: ci
      ? "pnpm exec vite build --manifest && pnpm exec vite preview --port 5197 --strictPort"
      : "pnpm exec vite --port 5197 --strictPort",
    url: baseURL,
    timeout: 240_000,
    reuseExistingServer: !ci,
  },
});
