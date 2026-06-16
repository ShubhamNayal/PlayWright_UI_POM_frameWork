import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env (falls back to defaults below).
dotenv.config({ path: path.resolve(__dirname, '.env') });

const BASE_URL = process.env.BASE_URL ?? 'https://www.eventim.de';
const CI = !!process.env.CI;

/**
 * Central Playwright configuration.
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  /* Run tests inside files in parallel for speed. */
  fullyParallel: true,

  /* Fail the build on CI if test.only is accidentally left in the source. */
  forbidOnly: CI,

  /* Retry on CI twice; one local retry absorbs transient upstream network blips. */
  retries: CI ? 2 : 1,

  /* Limit workers on CI for stability. */
  workers: CI ? 2 : undefined,

  /* Global per-test timeout and assertion timeout. */
  timeout: 60_000,
  expect: { timeout: 10_000 },

  /* Rich, shareable reporting — HTML for humans, Allure for dashboards, list for CI logs. */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    ['junit', { outputFile: 'results/junit.xml' }],
  ],

  /* Shared settings for all projects. */
  use: {
    baseURL: BASE_URL,
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
    headless: true,
    actionTimeout: 15_000,
    navigationTimeout: 45_000,

    /* Collect artifacts only when useful to keep runs fast. */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Cross-browser matrix. */
  projects: [
    {
      /*
       * Use the installed Google Chrome (`channel: 'chrome'`) rather than the
       * default `chrome-headless-shell` build. Eventim.de's WAF rejects the
       * headless-shell TLS fingerprint with `ERR_HTTP2_PROTOCOL_ERROR`, while
       * real Chrome is accepted.
       */
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      /* Same WAF workaround as the desktop chromium project (see above). */
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'], channel: 'chrome' },
    },
  ],
});
