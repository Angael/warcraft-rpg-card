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
  // Every test makes its own accounts, campaign and save, so any two can run together.
  fullyParallel: true,
  // CI runners have 4 cores. More locally makes the drags miss on a busy machine.
  workers: ci ? 4 : 2,
  // The retry is there for its trace: a test that passes only then still fails the run.
  retries: ci ? 1 : 0,
  failOnFlakyTests: ci,
  timeout: ci ? 60_000 : 30_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    actionTimeout: 10_000,
    browserName: "chromium",
    launchOptions: executablePath ? { executablePath } : undefined,
    // Recording every test costs a quarter of the run, so in CI only a retry of a failed test is recorded.
    trace: ci ? "on-first-retry" : "retain-on-failure",
  },
  projects: [
    // A test runs on the desktop. `@phone` runs it on a phone too: only for what the phone lays out or handles
    // differently. `@phone-only` is for touch and phone-only parts.
    {
      name: "desktop",
      grepInvert: /@phone-only/,
      use: { viewport: { width: 1400, height: 1000 } },
    },
    {
      name: "phone",
      grep: /@phone/,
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
      command: "pnpm --filter @wrpg/api exec bun e2e/server.ts",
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
