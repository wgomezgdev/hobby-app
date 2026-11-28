import { describe, expect, it } from 'vitest';
import { parseUsfm, cleanInline } from '../../scripts/bible/usfm.mjs';

// Synthetic fixture (not Scripture text) exercising the markup the parser handles.
const FIXTURE = String.raw`\id TST Test book
\h Test
\mt1 Test
\c 1
\s1 A heading
\p
\v 1 alpha one \f + \fr 1.1 \ft a note\f* end
\v 2 bravo
\q1 poetic continuation
\v 3 \w charlie|strong="X"\w* three
\c 2
\p
\v 1 delta
\v 3 skipped two
`;

describe('parseUsfm', () => {
  const book = parseUsfm(FIXTURE);

  it('reads id and chapters', () => {
    expect(book.id).toBe('TST');
    expect(book.chapters).toHaveLength(2);
  });

  it('drops headings and footnotes, keeps verse text', () => {
    expect(book.chapters[0][0]).toBe('alpha one end');
    expect(book.chapters[0][2]).toBe('charlie three');
  });

  it('appends poetry continuation lines to the current verse', () => {
    expect(book.chapters[0][1]).toBe('bravo poetic continuation');
  });

  it('keeps index = verse - 1 across gaps', () => {
    expect(book.chapters[1]).toEqual(['delta', '', 'skipped two']);
  });

  it('requires an id marker', () => {
    expect(() => parseUsfm('\\c 1\n\\v 1 x')).toThrow();
  });
});

describe('cleanInline', () => {
  it('collapses whitespace', () => {
    expect(cleanInline('a   b \n c')).toBe('a b c');
  });
});
