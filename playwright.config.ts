import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.DOCS_URL ?? "http://localhost:3333";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 2,
  reporter: "list",
  timeout: 60_000,
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  webServer: process.env.DOCS_URL
    ? undefined
    : {
        command: "npx mint dev --port 3333",
        url: "http://localhost:3333",
        reuseExistingServer: true,
        timeout: 120_000,
      },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});