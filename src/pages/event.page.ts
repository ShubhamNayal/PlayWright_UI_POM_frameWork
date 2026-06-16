import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HeaderComponent } from '@components/header.component';

/**
 * Page object for an individual event / artist detail page.
 * Exposes the event title, available dates and the primary call-to-action
 * (tickets / dates) without leaking selectors into the tests.
 */
export class EventPage extends BasePage {
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  /* ---- Locators ---- */

  get title(): Locator {
    return this.page.getByRole('heading', { level: 1 }).first();
  }

  get ticketCtaButton(): Locator {
    return this.page
      .locator('a:has-text("Tickets"), button:has-text("Tickets"), a:has-text("Termine")')
      .first();
  }

  get dateListings(): Locator {
    return this.page.locator('[class*="date" i], [data-testid*="date"]');
  }

  /* ---- Queries ---- */

  /** Asserts the detail page rendered a non-empty title. */
  async expectLoaded(): Promise<void> {
    await expect(this.title).toBeVisible();
    const text = (await this.title.innerText()).trim();
    expect(text.length).toBeGreaterThan(0);
  }

  /** Whether a ticket / dates call-to-action is present. */
  async hasTicketCta(): Promise<boolean> {
    return this.ticketCtaButton.isVisible();
  }
}
