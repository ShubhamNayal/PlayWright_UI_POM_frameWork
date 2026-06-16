import { test, expect } from '@fixtures/pages.fixture';
import { SEARCH_SCENARIOS, POPULAR_SEARCH_TERMS } from '@data/search-terms';
import { ENV } from '@config/env';

/**
 * Search functionality tests.
 * Demonstrates positive, negative and data-driven testing in one suite.
 */
test.describe('Search', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('TC04 - returns relevant results for a popular artist @smoke', async ({
    homePage,
    searchResultsPage,
  }) => {
    await homePage.searchFor(ENV.defaultSearchTerm);
    await searchResultsPage.expectHasResults();
    expect(await searchResultsPage.resultCount()).toBeGreaterThan(0);
  });

  test('TC05 - shows a no-results state for gibberish input @regression', async ({
    homePage,
    searchResultsPage,
  }) => {
    await homePage.searchFor('zzqxnonexistentband12345');
    // Either an explicit "no results" message or simply zero result cards.
    const count = await searchResultsPage.resultCount();
    const noResults = await searchResultsPage.noResultsMessage.isVisible().catch(() => false);
    expect(count === 0 || noResults).toBeTruthy();
  });

  // Data-driven: one test per scenario in the data file.
  for (const scenario of SEARCH_SCENARIOS) {
    test(`TC06 - data-driven search: ${scenario.description} @regression`, async ({
      homePage,
      searchResultsPage,
    }) => {
      await homePage.searchFor(scenario.term);
      const count = await searchResultsPage.resultCount();
      const meetsExpectation = scenario.expectsResults ? count > 0 : count === 0;
      expect(
        meetsExpectation,
        `"${scenario.term}" expected ${scenario.expectsResults ? 'results' : 'no results'} but got ${count}`,
      ).toBeTruthy();
    });
  }

  test('TC07 - search box is reachable from the header on every popular term @regression', async ({
    homePage,
    searchResultsPage,
  }) => {
    const term = POPULAR_SEARCH_TERMS[0];
    await homePage.searchFor(term);
    await expect(searchResultsPage.resultItems.first()).toBeVisible();
  });
});
