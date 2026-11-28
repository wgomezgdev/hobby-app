import { describe, expect, it } from 'vitest';
import { BOOKS, TOTAL_CHAPTERS, bookName, isValidRef, nextChapter, prevChapter } from '../../src/bible/canon';

describe('canon', () => {
  it('has 66 books and 1189 chapters', () => {
    expect(BOOKS).toHaveLength(66);
    expect(BOOKS.reduce((n, b) => n + b.chapters, 0)).toBe(TOTAL_CHAPTERS);
    expect(BOOKS.filter(b => b.testament === 'OT')).toHaveLength(39);
    expect(BOOKS.filter(b => b.testament === 'NT')).toHaveLength(27);
  });

  it('has unique ids', () => {
    expect(new Set(BOOKS.map(b => b.id)).size).toBe(66);
  });

  it('validates references', () => {
    expect(isValidRef({ bookId: 'PSA', chapter: 150 })).toBe(true);
    expect(isValidRef({ bookId: 'PSA', chapter: 151 })).toBe(false);
    expect(isValidRef({ bookId: 'XXX', chapter: 1 })).toBe(false);
    expect(isValidRef({ bookId: 'GEN', chapter: 0 })).toBe(false);
  });

  it('steps across book boundaries and stops at the ends', () => {
    expect(nextChapter({ bookId: 'GEN', chapter: 50 })).toEqual({ bookId: 'EXO', chapter: 1 });
    expect(prevChapter({ bookId: 'EXO', chapter: 1 })).toEqual({ bookId: 'GEN', chapter: 50 });
    expect(nextChapter({ bookId: 'REV', chapter: 22 })).toBeNull();
    expect(prevChapter({ bookId: 'GEN', chapter: 1 })).toBeNull();
    expect(nextChapter({ bookId: 'MAL', chapter: 4 })).toEqual({ bookId: 'MAT', chapter: 1 });
  });

  it('localizes names', () => {
    expect(bookName('GEN', 'es')).toBe('Génesis');
    expect(bookName('GEN', 'en-US')).toBe('Genesis');
    expect(bookName('NOPE', 'es')).toBe('NOPE');
  });
});
