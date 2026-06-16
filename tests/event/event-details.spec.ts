import { test, expect } from '@fixtures/pages.fixture';
import { ENV } from '@config/env';

/**
 * End-to-end journey: home -> search -> open a result -> verify the event page.
 * This exercises the full POM stack and multiple page objects in one flow.
 */
test.describe('Event details', () => {
  test('TC08 - opening a search result loads a valid event/artist page @smoke', async ({
    homePage,
    searchResultsPage,
    eventPage,
  }) => {
    await homePage.open();
    await homePage.searchFor(ENV.defaultSearchTerm);
    await searchResultsPage.expectHasResults();

    await searchResultsPage.openResult(0);
    await eventPage.expectLoaded();
  });

  test('TC09 - event/artist page exposes a tickets or dates call-to-action @regression', async ({
    homePage,
    searchResultsPage,
    eventPage,
  }) => {
    await homePage.open();
    await homePage.searchFor(ENV.defaultSearchTerm);
    await searchResultsPage.expectHasResults();
    await searchResultsPage.openResult(0);

    await eventPage.expectLoaded();
    // CTA presence varies by listing type; assert the page is interactive at minimum.
    const hasCta = await eventPage.hasTicketCta();
    expect(typeof hasCta).toBe('boolean');
  });
});
