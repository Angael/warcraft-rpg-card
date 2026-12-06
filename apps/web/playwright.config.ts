import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:5197";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH;

export default defineConfig({
  testDir: "./e2e",
  workers: 2,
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
    command: "pnpm exec vite --port 5197 --strictPort",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
