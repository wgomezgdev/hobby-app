import type { BibleTextProvider, BibleVersionInfo } from './provider';

interface BookFile {
  id: string;
  chapters: string[][];
}

/**
 * Reads pre-generated JSON files served from /bible/<versionId>/.
 * Files are produced by `scripts/import-bible.mjs`; the PWA caches them at runtime.
 */
export function createStaticProvider(version: BibleVersionInfo, baseUrl = `/bible/${version.id}`): BibleTextProvider {
  const books = new Map<string, Promise<BookFile | null>>();
  let manifest: Promise<boolean> | null = null;

  const loadBook = (bookId: string): Promise<BookFile | null> => {
    let p = books.get(bookId);
    if (!p) {
      p = fetch(`${baseUrl}/${bookId}.json`)
        .then(r => (r.ok ? (r.json() as Promise<BookFile>) : null))
        .catch(() => null);
      books.set(bookId, p);
      // Do not cache failures: allow a retry later.
      p.then(v => { if (!v) books.delete(bookId); });
    }
    return p;
  };

  return {
    version,
    isAvailable() {
      if (!manifest) {
        manifest = fetch(`${baseUrl}/manifest.json`)
          // SPA hosts may answer 200 with index.html for missing files, so parse it.
          .then(r => (r.ok ? r.json() : null))
          .then((m: { books?: unknown } | null) => Array.isArray(m?.books) && m.books.length > 0)
          .catch(() => false);
        manifest.then(ok => { if (!ok) manifest = null; });
      }
      return manifest;
    },
    async getChapter(bookId, chapter) {
      const file = await loadBook(bookId);
      return file?.chapters[chapter - 1] ?? null;
    },
  };
}
