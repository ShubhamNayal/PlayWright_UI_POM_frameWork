import { test, expect } from '@fixtures/pages.fixture';

/**
 * Cross-cutting navigation and footer tests.
 */
test.describe('Navigation & footer', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('TC10 - clicking the logo from a results page returns to the homepage @regression', async ({
    homePage,
    searchResultsPage,
  }) => {
    await homePage.searchFor('Coldplay');
    await searchResultsPage.expectHasResults();

    await searchResultsPage.header.clickLogo();
    await expect(homePage.navigationBar).toBeVisible();
    expect(homePage.url()).toMatch(/eventim\.de\/?($|\?)/);
  });

  test('TC11 - footer renders informational links @regression', async ({ homePage }) => {
    await homePage.footer.scrollIntoView();
    const linkCount = await homePage.footer.linkCount();
    expect(linkCount, 'footer should contain navigation links').toBeGreaterThan(0);
  });
});
