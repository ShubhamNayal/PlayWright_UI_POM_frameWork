import { Page, Locator } from '@playwright/test';
import { logger } from '@utils/logger';

/**
 * Models the global site header: logo, search box and account entry point.
 * Shared by every page, so it lives as a standalone component rather than
 * being duplicated in each page object.
 */
export class HeaderComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /* ---- Locators (kept as getters so they resolve lazily) ---- */

  get logo(): Locator {
    return this.page.locator('a[href="/"], a[aria-label*="Eventim" i]').first();
  }

  get searchInput(): Locator {
    return this.page
      .locator('input[type="search"], input[placeholder*="such" i], input[name*="search" i]')
      .first();
  }

  get searchButton(): Locator {
    return this.page.locator('button[type="submit"], button[aria-label*="such" i]').first();
  }

  get accountLink(): Locator {
    return this.page.locator('a[href*="myaccount"], a[aria-label*="konto" i]').first();
  }

  /* ---- Actions ---- */

  /** Types a term into the global search box and submits it. */
  async search(term: string): Promise<void> {
    logger.step(`Searching for "${term}" via header`);
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  /** Clicks the brand logo to return to the homepage. */
  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  /** Whether the search input is rendered and visible. */
  async isSearchVisible(): Promise<boolean> {
    return this.searchInput.isVisible();
  }
}
