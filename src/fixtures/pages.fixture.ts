import { test as base } from '@playwright/test';
import { HomePage } from '@pages/home.page';
import { SearchResultsPage } from '@pages/search-results.page';
import { EventPage } from '@pages/event.page';

/**
 * Custom Playwright fixtures.
 *
 * Instead of instantiating page objects manually in every test, we expose them
 * as fixtures. Tests simply destructure the page object they need, which keeps
 * the test body focused on behaviour and guarantees a fresh, isolated instance
 * per test (one of the biggest wins of the fixtures pattern).
 */
export interface Pages {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
  eventPage: EventPage;
}

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
  eventPage: async ({ page }, use) => {
    await use(new EventPage(page));
  },
});

export { expect } from '@playwright/test';
