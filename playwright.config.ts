import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config for the Automation Practice training.
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // All spec files live in ./tests
  testDir: './tests',

  // Run spec files in parallel
  fullyParallel: true,

  // Fail the run on CI if test.only was left in the code
  forbidOnly: !!process.env.CI,

  // Retry only on CI
  retries: process.env.CI ? 2 : 0,

  // HTML report in ./playwright-report (open with: npm run report)
  reporter: 'html',

  use: {
    // Most TCs use the-internet; TC05 (jsbin) and TC15-22 (TodoMVC) use full URLs
    baseURL: 'https://the-internet.herokuapp.com',

    // Record a trace when a failed test is retried
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Enable later if you want cross-browser runs:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
