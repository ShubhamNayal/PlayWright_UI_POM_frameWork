import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * Strongly-typed access to environment configuration.
 * Keeping env access in one place avoids scattered `process.env` lookups
 * and makes the test suite easy to point at different environments.
 */
export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://www.eventim.de',
  defaultSearchTerm: process.env.DEFAULT_SEARCH_TERM ?? 'Coldplay',
  isCI: !!process.env.CI,
} as const;

export type Env = typeof ENV;
