import { defineConfig, devices } from "@playwright/test";

/**
 * QA suite. Run against a production build:
 *   npm run build && npx next start -p 3200   (or set BASE_URL to the deployed site)
 *   npx playwright test
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  fullyParallel: false,
  workers: 2,
  reporter: [["list"]],
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3200",
    trace: "off",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
