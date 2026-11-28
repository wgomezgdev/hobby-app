import { createStaticProvider } from './staticProvider';
import type { BibleTextProvider, BibleVersionInfo } from './provider';

/**
 * Registered versions. Only public-domain texts are bundled.
 * Reina-Valera 1960 is © Sociedades Bíblicas Unidas (rights managed by American
 * Bible Society) and may only be added with written permission or a licensed API:
 * create another BibleTextProvider and add it to PROVIDERS.
 */
const info = (
  id: string, language: 'es' | 'en', name: string, abbreviation: string, copyright: string,
): BibleVersionInfo => ({ id, language, name, abbreviation, copyright });

const PROVIDERS: BibleTextProvider[] = [
  createStaticProvider(info('rv1909', 'es', 'Reina-Valera 1909', 'RV1909', 'Reina-Valera 1909 — public domain.')),
  createStaticProvider(info('kjv', 'en', 'King James Version', 'KJV', 'King James Version — public domain.')),
  createStaticProvider(info('web', 'en', 'World English Bible', 'WEB', 'World English Bible — public domain.')),
  createStaticProvider(info('asv', 'en', 'American Standard Version (1901)', 'ASV', 'American Standard Version (1901) — public domain.')),
];

export const BIBLE_LANGUAGES = ['es', 'en'] as const;
export type BibleLanguage = (typeof BIBLE_LANGUAGES)[number];

export const VERSION_IDS: readonly string[] = PROVIDERS.map(p => p.version.id);

export function isKnownVersion(id: unknown): id is string {
  return typeof id === 'string' && VERSION_IDS.includes(id);
}

export function getProvider(id: string): BibleTextProvider {
  return PROVIDERS.find(p => p.version.id === id) ?? PROVIDERS[0];
}

export function versionsFor(language: BibleLanguage): BibleTextProvider[] {
  return PROVIDERS.filter(p => p.version.language === language);
}

/** Default version for a UI language (es → RV1909, anything else → KJV). */
export function defaultVersionFor(uiLanguage: string): string {
  return uiLanguage.startsWith('es') ? 'rv1909' : 'kjv';
}
