import { defineConfig } from "@playwright/test";

// Another worktree may hold the default ports locally: E2E_PORT moves both servers.
const port = Number(process.env.E2E_PORT ?? 5197);
const baseURL = `http://localhost:${port}`;
const apiPort = port + 1;
const apiURL = `http://localhost:${apiPort}`;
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
  webServer: [
    {
      // The real API with an empty in-memory database and a test sign-in, for tests with several players.
      command: "bun ../api/e2e/server.ts",
      env: { PORT: String(apiPort) },
      url: `${apiURL}/api/health`,
      reuseExistingServer: !ci,
    },
    {
      command: ci
        ? `pnpm exec vite build && pnpm exec vite preview --port ${port} --strictPort`
        : `pnpm exec vite --port ${port} --strictPort --bypass-lock`,
      env: { API_URL: apiURL },
      url: baseURL,
      timeout: 240_000,
      reuseExistingServer: !ci,
    },
  ],
});
