import { Page, expect } from '@playwright/test';

/**
 * Small, reusable helper functions shared across pages and tests.
 * Keeping them pure and framework-agnostic makes them easy to unit test.
 */

/** Returns a random integer between min and max (inclusive). */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Picks a random element from a non-empty array. */
export function pickRandom<T>(items: readonly T[]): T {
  if (items.length === 0) {
    throw new Error('Cannot pick a random item from an empty array.');
  }
  return items[randomInt(0, items.length - 1)];
}

/**
 * Asserts the current page URL contains the given path fragment.
 * Useful for navigation verifications without hardcoding the full domain.
 */
export async function expectUrlToContain(page: Page, fragment: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(escapeRegExp(fragment)));
}

/** Escapes a string so it can be safely used inside a RegExp. */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
