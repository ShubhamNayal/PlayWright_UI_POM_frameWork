/**
 * Application-wide constants and route paths.
 * Centralising routes means a URL change only needs editing in one place.
 */
export const ROUTES = {
  home: '/',
  search: '/search',
} as const;

export const TIMEOUTS = {
  short: 5_000,
  medium: 15_000,
  long: 30_000,
} as const;

/**
 * Page title fragments / brand text used in assertions.
 * Eventim localises content, so we assert on stable brand tokens.
 */
export const BRAND = {
  name: 'Eventim',
  titleFragment: 'Eventim',
} as const;
