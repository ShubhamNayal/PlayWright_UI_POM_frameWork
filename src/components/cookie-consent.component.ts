import { Page, Locator } from '@playwright/test';
import { logger } from '@utils/logger';
import { TIMEOUTS } from '@config/constants';

/**
 * Reusable component that handles the cookie / privacy consent banner shown by
 * eventim.de (and its CMP provider). Components model self-contained UI widgets
 * that appear across multiple pages, keeping page objects lean.
 */
export class CookieConsentComponent {
  private readonly page: Page;

  // The CMP renders inside the main document and occasionally an iframe; we
  // target the most common, stable selectors and fall back gracefully.
  private readonly acceptButtonSelectors = [
    'button#cmpwelcomebtnyes',
    'button[id*="accept"]',
    'button:has-text("Alle akzeptieren")',
    'button:has-text("Akzeptieren")',
    'button:has-text("Accept all")',
    '[data-testid="uc-accept-all-button"]',
  ];

  constructor(page: Page) {
    this.page = page;
  }

  private acceptButton(): Locator {
    return this.page.locator(this.acceptButtonSelectors.join(', ')).first();
  }

  /**
   * Dismisses the consent banner if present. This is intentionally tolerant:
   * if no banner appears within a short window the method is a no-op, so it is
   * safe to call at the start of every test.
   */
  async acceptIfPresent(): Promise<void> {
    try {
      const button = this.acceptButton();
      await button.waitFor({ state: 'visible', timeout: TIMEOUTS.short });
      await button.click();
      logger.info('Cookie consent accepted.');
    } catch {
      logger.info('No cookie consent banner detected — continuing.');
    }
  }
}
