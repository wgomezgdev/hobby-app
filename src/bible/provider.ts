/**
 * Text source abstraction. The UI only talks to a BibleTextProvider, so the
 * version can be swapped (e.g. a licensed Reina-Valera 1960 provider) without
 * touching the navigator or tabs.
 */
export interface BibleVersionInfo {
  id: string;
  name: string;
  abbreviation: string;
  /** Language of the text (also used for book names). */
  language: 'es' | 'en';
  /** Copyright / attribution line that must be shown with the text. */
  copyright: string;
}

export interface BibleTextProvider {
  readonly version: BibleVersionInfo;
  /** True when the text data is installed and loadable. */
  isAvailable(): Promise<boolean>;
  /** Verses of a chapter (index 0 = verse 1), or null if unavailable. */
  getChapter(bookId: string, chapter: number): Promise<string[] | null>;
}
