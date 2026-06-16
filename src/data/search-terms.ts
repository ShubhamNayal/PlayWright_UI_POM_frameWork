/**
 * Centralised test data. Driving tests from data files (rather than hardcoding
 * values inline) keeps tests readable and makes data-driven testing trivial.
 */

export interface SearchScenario {
  readonly term: string;
  readonly description: string;
  readonly expectsResults: boolean;
}

/** Popular, stable search terms expected to return results. */
export const POPULAR_SEARCH_TERMS: readonly string[] = [
  'Coldplay',
  'Rammstein',
  'Helene Fischer',
] as const;

/** Mixed scenarios covering both positive and negative search paths. */
export const SEARCH_SCENARIOS: readonly SearchScenario[] = [
  { term: 'Coldplay', description: 'popular band returns results', expectsResults: true },
  { term: 'Rammstein', description: 'popular band returns results', expectsResults: true },
  {
    term: 'zzqxnonexistentband12345',
    description: 'gibberish returns no results',
    expectsResults: false,
  },
] as const;
