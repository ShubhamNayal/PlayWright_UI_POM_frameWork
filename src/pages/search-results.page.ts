import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '@components/header.component';
import { logger } from '@utils/logger';

/**
 * Page object for the search-results listing page.
 * Provides assertions and actions around result tiles, result counts and
 * opening an individual result.
 */
export class SearchResultsPage extends BasePage {
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  /* ---- Locators ---- */

  /** Individual result cards linking to an event or artist page. */
  get resultItems(): Locator {
    return this.page.locator('a[href*="/event/"], a[href*="/artist/"], [data-testid*="result"]');
  }

  get resultsHeading(): Locator {
    return this.page.getByRole('heading').first();
  }

  get noResultsMessage(): Locator {
    return this.page.locator('text=/keine.*ergebnisse|no.*results/i').first();
  }

  /* ---- Actions / Queries ---- */

  /** Number of result cards currently rendered. */
  async resultCount(): Promise<number> {
    await this.resultItems
      .first()
      .waitFor({ state: 'visible', timeout: 15_000 })
      .catch(() => {
        logger.warn('No result items became visible within the timeout.');
      });
    return this.resultItems.count();
  }

  /** Asserts that at least one result is shown. */
  async expectHasResults(): Promise<void> {
    await expect(this.resultItems.first()).toBeVisible();
  }

  /** Opens the Nth result (0-indexed) and returns its href. */
  async openResult(index = 0): Promise<string | null> {
    const item = this.resultItems.nth(index);
    await item.waitFor({ state: 'visible' });
    const href = await item.getAttribute('href');
    await this.safeClick(item, `search result #${index}`);
    return href;
  }

  /** Returns the trimmed text of every visible result title. */
  async resultTitles(): Promise<string[]> {
    const texts = await this.resultItems.allInnerTexts();
    return texts.map((t) => t.trim()).filter(Boolean);
  }
}
