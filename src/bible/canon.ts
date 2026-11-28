// Protestant canon (66 books). Chapter counts are fixed facts of the canon;
// verse counts are NOT stored here — they come from the loaded text.

export type Testament = 'OT' | 'NT';

export interface BookInfo {
  id: string; // USFM book id
  chapters: number;
  testament: Testament;
  es: string;
  en: string;
}

const b = (id: string, chapters: number, testament: Testament, es: string, en: string): BookInfo =>
  ({ id, chapters, testament, es, en });

export const BOOKS: readonly BookInfo[] = [
  b('GEN', 50, 'OT', 'Génesis', 'Genesis'),
  b('EXO', 40, 'OT', 'Éxodo', 'Exodus'),
  b('LEV', 27, 'OT', 'Levítico', 'Leviticus'),
  b('NUM', 36, 'OT', 'Números', 'Numbers'),
  b('DEU', 34, 'OT', 'Deuteronomio', 'Deuteronomy'),
  b('JOS', 24, 'OT', 'Josué', 'Joshua'),
  b('JDG', 21, 'OT', 'Jueces', 'Judges'),
  b('RUT', 4, 'OT', 'Rut', 'Ruth'),
  b('1SA', 31, 'OT', '1 Samuel', '1 Samuel'),
  b('2SA', 24, 'OT', '2 Samuel', '2 Samuel'),
  b('1KI', 22, 'OT', '1 Reyes', '1 Kings'),
  b('2KI', 25, 'OT', '2 Reyes', '2 Kings'),
  b('1CH', 29, 'OT', '1 Crónicas', '1 Chronicles'),
  b('2CH', 36, 'OT', '2 Crónicas', '2 Chronicles'),
  b('EZR', 10, 'OT', 'Esdras', 'Ezra'),
  b('NEH', 13, 'OT', 'Nehemías', 'Nehemiah'),
  b('EST', 10, 'OT', 'Ester', 'Esther'),
  b('JOB', 42, 'OT', 'Job', 'Job'),
  b('PSA', 150, 'OT', 'Salmos', 'Psalms'),
  b('PRO', 31, 'OT', 'Proverbios', 'Proverbs'),
  b('ECC', 12, 'OT', 'Eclesiastés', 'Ecclesiastes'),
  b('SNG', 8, 'OT', 'Cantares', 'Song of Solomon'),
  b('ISA', 66, 'OT', 'Isaías', 'Isaiah'),
  b('JER', 52, 'OT', 'Jeremías', 'Jeremiah'),
  b('LAM', 5, 'OT', 'Lamentaciones', 'Lamentations'),
  b('EZK', 48, 'OT', 'Ezequiel', 'Ezekiel'),
  b('DAN', 12, 'OT', 'Daniel', 'Daniel'),
  b('HOS', 14, 'OT', 'Oseas', 'Hosea'),
  b('JOL', 3, 'OT', 'Joel', 'Joel'),
  b('AMO', 9, 'OT', 'Amós', 'Amos'),
  b('OBA', 1, 'OT', 'Abdías', 'Obadiah'),
  b('JON', 4, 'OT', 'Jonás', 'Jonah'),
  b('MIC', 7, 'OT', 'Miqueas', 'Micah'),
  b('NAM', 3, 'OT', 'Nahúm', 'Nahum'),
  b('HAB', 3, 'OT', 'Habacuc', 'Habakkuk'),
  b('ZEP', 3, 'OT', 'Sofonías', 'Zephaniah'),
  b('HAG', 2, 'OT', 'Hageo', 'Haggai'),
  b('ZEC', 14, 'OT', 'Zacarías', 'Zechariah'),
  b('MAL', 4, 'OT', 'Malaquías', 'Malachi'),
  b('MAT', 28, 'NT', 'Mateo', 'Matthew'),
  b('MRK', 16, 'NT', 'Marcos', 'Mark'),
  b('LUK', 24, 'NT', 'Lucas', 'Luke'),
  b('JHN', 21, 'NT', 'Juan', 'John'),
  b('ACT', 28, 'NT', 'Hechos', 'Acts'),
  b('ROM', 16, 'NT', 'Romanos', 'Romans'),
  b('1CO', 16, 'NT', '1 Corintios', '1 Corinthians'),
  b('2CO', 13, 'NT', '2 Corintios', '2 Corinthians'),
  b('GAL', 6, 'NT', 'Gálatas', 'Galatians'),
  b('EPH', 6, 'NT', 'Efesios', 'Ephesians'),
  b('PHP', 4, 'NT', 'Filipenses', 'Philippians'),
  b('COL', 4, 'NT', 'Colosenses', 'Colossians'),
  b('1TH', 5, 'NT', '1 Tesalonicenses', '1 Thessalonians'),
  b('2TH', 3, 'NT', '2 Tesalonicenses', '2 Thessalonians'),
  b('1TI', 6, 'NT', '1 Timoteo', '1 Timothy'),
  b('2TI', 4, 'NT', '2 Timoteo', '2 Timothy'),
  b('TIT', 3, 'NT', 'Tito', 'Titus'),
  b('PHM', 1, 'NT', 'Filemón', 'Philemon'),
  b('HEB', 13, 'NT', 'Hebreos', 'Hebrews'),
  b('JAS', 5, 'NT', 'Santiago', 'James'),
  b('1PE', 5, 'NT', '1 Pedro', '1 Peter'),
  b('2PE', 3, 'NT', '2 Pedro', '2 Peter'),
  b('1JN', 5, 'NT', '1 Juan', '1 John'),
  b('2JN', 1, 'NT', '2 Juan', '2 John'),
  b('3JN', 1, 'NT', '3 Juan', '3 John'),
  b('JUD', 1, 'NT', 'Judas', 'Jude'),
  b('REV', 22, 'NT', 'Apocalipsis', 'Revelation'),
];

export const TOTAL_CHAPTERS = 1189;

export function getBook(id: string): BookInfo | undefined {
  return BOOKS.find(x => x.id === id);
}

export function bookName(id: string, lang: string): string {
  const book = getBook(id);
  if (!book) return id;
  return lang.startsWith('es') ? book.es : book.en;
}

export interface ChapterRef {
  bookId: string;
  chapter: number;
}

export function isValidRef(ref: ChapterRef): boolean {
  const book = getBook(ref.bookId);
  return !!book && Number.isInteger(ref.chapter) && ref.chapter >= 1 && ref.chapter <= book.chapters;
}

/** Next chapter, crossing book boundaries; null at the end of Revelation. */
export function nextChapter(ref: ChapterRef): ChapterRef | null {
  const i = BOOKS.findIndex(x => x.id === ref.bookId);
  if (i < 0) return null;
  if (ref.chapter < BOOKS[i].chapters) return { bookId: ref.bookId, chapter: ref.chapter + 1 };
  const next = BOOKS[i + 1];
  return next ? { bookId: next.id, chapter: 1 } : null;
}

/** Previous chapter, crossing book boundaries; null at the start of Genesis. */
export function prevChapter(ref: ChapterRef): ChapterRef | null {
  const i = BOOKS.findIndex(x => x.id === ref.bookId);
  if (i < 0) return null;
  if (ref.chapter > 1) return { bookId: ref.bookId, chapter: ref.chapter - 1 };
  const prev = BOOKS[i - 1];
  return prev ? { bookId: prev.id, chapter: prev.chapters } : null;
}
