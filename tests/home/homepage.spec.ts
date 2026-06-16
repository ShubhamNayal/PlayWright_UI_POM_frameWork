import { test, expect } from '@fixtures/pages.fixture';
import { BRAND } from '@config/constants';

/**
 * Homepage smoke & content tests.
 * Covers the most critical "does the front door open?" checks.
 */
test.describe('Homepage', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('TC01 - loads with the correct title and branding @smoke', async ({ homePage }) => {
    await homePage.expectTitleContains(BRAND.titleFragment);
    expect(homePage.url()).toContain('eventim');
  });

  test('TC02 - renders the primary navigation and header search @smoke', async ({ homePage }) => {
    await expect(homePage.navigationBar).toBeVisible();
    expect(await homePage.header.isSearchVisible()).toBeTruthy();
  });

  test('TC03 - displays promoted event tiles on the landing page @regression', async ({
    homePage,
  }) => {
    const tiles = await homePage.eventTileCount();
    expect(tiles, 'expected at least one promoted event tile').toBeGreaterThan(0);
  });
});
