import { createStaticProvider } from './staticProvider';
import type { BibleTextProvider } from './provider';

/**
 * Active text. Reina-Valera 1909 is public domain and ships as the default.
 * Reina-Valera 1960 is © Sociedades Bíblicas Unidas (rights managed by American
 * Bible Society) and may only be added with written permission or a licensed API.
 * To add it, create another BibleTextProvider and register it here.
 */
export const rv1909: BibleTextProvider = createStaticProvider({
  id: 'rv1909',
  name: 'Reina-Valera 1909',
  abbreviation: 'RV1909',
  copyright: 'Reina-Valera 1909 — public domain.',
});

export const activeProvider: BibleTextProvider = rv1909;
