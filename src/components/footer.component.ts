import { Page, Locator } from '@playwright/test';

/**
 * Models the global site footer and its informational links
 * (imprint, privacy, help, etc.).
 */
export class FooterComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get root(): Locator {
    return this.page.locator('footer').first();
  }

  /** Returns a footer link locator by its visible text (case-insensitive). */
  linkByText(text: string): Locator {
    return this.root.getByRole('link', { name: new RegExp(text, 'i') });
  }

  /** Total number of links present in the footer. */
  async linkCount(): Promise<number> {
    return this.root.getByRole('link').count();
  }

  /** Scrolls the footer into view. */
  async scrollIntoView(): Promise<void> {
    await this.root.scrollIntoViewIfNeeded();
  }
}
