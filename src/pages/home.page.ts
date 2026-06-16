import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '@components/header.component';
import { FooterComponent } from '@components/footer.component';
import { CookieConsentComponent } from '@components/cookie-consent.component';
import { ROUTES, TIMEOUTS } from '@config/constants';

/**
 * Page object for the eventim.de homepage.
 *
 * It composes shared UI components (header, footer, cookie consent) and
 * exposes a clean, intention-revealing API so tests read like user journeys
 * rather than selector soup.
 */
export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;
  readonly cookieConsent: CookieConsentComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
    this.cookieConsent = new CookieConsentComponent(page);
  }

  /* ---- Locators ---- */

  get heroSection(): Locator {
    return this.page.locator('main, [role="main"]').first();
  }

  get navigationBar(): Locator {
    return this.page.locator('nav').first();
  }

  /** Recommendation / promoted-event tiles on the landing page. */
  get eventTiles(): Locator {
    return this.page.locator('a[href*="/event/"], a[href*="/artist/"]');
  }

  /* ---- Actions ---- */

  /** Opens the homepage and dismisses the consent banner. */
  async open(): Promise<void> {
    await this.goto(ROUTES.home);
    await this.cookieConsent.acceptIfPresent();
  }

  /** Performs a global search and returns control to the caller. */
  async searchFor(term: string): Promise<void> {
    await this.header.search(term);
  }

  /**
   * Count of promoted event tiles currently rendered.
   *
   * Waits for the first tile to be attached so we don't race with the page
   * still streaming in (we navigate with `waitUntil: 'commit'`).
   */
  async eventTileCount(): Promise<number> {
    await this.eventTiles.first().waitFor({ state: 'attached', timeout: TIMEOUTS.medium });
    return this.eventTiles.count();
  }
}
