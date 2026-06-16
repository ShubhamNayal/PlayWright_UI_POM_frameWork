import { Page, Locator, expect } from '@playwright/test';
import { logger } from '@utils/logger';
import { TIMEOUTS } from '@config/constants';

/**
 * BasePage encapsulates behaviour common to every page object:
 * navigation, waiting, title checks and safe interaction helpers.
 *
 * Every concrete page extends this class so that shared logic lives in
 * exactly one place (DRY) and individual pages stay focused on their own
 * locators and actions.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a path relative to the configured baseURL.
   *
   * Eventim.de occasionally returns transient network errors
   * (`ERR_HTTP2_PROTOCOL_ERROR`, `ERR_CONNECTION_RESET`, ...) during the
   * initial handshake. We retry a couple of times with a short backoff before
   * letting Playwright surface the failure, which removes flakiness without
   * masking real outages.
   */
  async goto(path = '/'): Promise<void> {
    logger.step(`Navigating to "${path}"`);

    const transientNetworkErrors = [
      'ERR_HTTP2_PROTOCOL_ERROR',
      'ERR_NETWORK_CHANGED',
      'ERR_CONNECTION_RESET',
      'ERR_CONNECTION_CLOSED',
    ];
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await this.page.goto(path, { waitUntil: 'domcontentloaded' });
        return;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        const isTransient = transientNetworkErrors.some((code) => message.includes(code));
        if (!isTransient || attempt === maxAttempts) {
          throw error;
        }
        logger.step(
          `Navigation attempt ${attempt}/${maxAttempts} failed with transient network error — retrying`,
        );
        await this.page.waitForTimeout(500 * attempt);
      }
    }
  }

  /** Returns the current page title. */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Returns the current URL. */
  url(): string {
    return this.page.url();
  }

  /** Asserts the document title contains the expected fragment. */
  async expectTitleContains(fragment: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(fragment, 'i'));
  }

  /** Waits until the page has fully loaded — useful after heavy client navigation. */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('load', { timeout: TIMEOUTS.long });
  }

  /** Safely clicks a locator after ensuring it is visible and enabled. */
  protected async safeClick(locator: Locator, name: string): Promise<void> {
    logger.step(`Clicking "${name}"`);
    await locator.waitFor({ state: 'visible', timeout: TIMEOUTS.medium });
    await locator.click();
  }

  /** Types text into a field after clearing any existing value. */
  protected async safeFill(locator: Locator, value: string, name: string): Promise<void> {
    logger.step(`Filling "${name}" with "${value}"`);
    await locator.waitFor({ state: 'visible', timeout: TIMEOUTS.medium });
    await locator.fill(value);
  }

  /** Returns true when the locator is visible within the short timeout. */
  protected async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }
}
