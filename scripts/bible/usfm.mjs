// Minimal USFM parser: one book file -> { id, chapters: string[][] }.
// Only chapter/verse structure and verse text are kept; headings, notes,
// cross references and character markup are dropped.

const TEXT_PARAGRAPH = /^\\(?:p|m|mi|nb|pi\d?|ph\d?|li\d?|q\d?|qm\d?|qr|qc|b)\b\s*(.*)$/;

export function cleanInline(s) {
  return s
    .replace(/\\f\s.*?\\f\*/g, '')            // footnotes
    .replace(/\\x\s.*?\\x\*/g, '')            // cross references
    .replace(/\\fig\s.*?\\fig\*/g, '')
    .replace(/\\w\s+([^|\\]*)(?:\|[^\\]*)?\\w\*/g, '$1') // \w word|attrs\w*
    .replace(/\\\+?[a-z0-9]+\*?/gi, '')       // remaining inline markers
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseUsfm(source) {
  let id = null;
  let chapter = 0;
  let verse = 0;
  const chapters = [];
  const lines = source.replace(/\r/g, '').split('\n');

  const append = (text) => {
    const t = cleanInline(text);
    if (!t || chapter === 0 || verse === 0) return;
    const arr = chapters[chapter - 1];
    arr[verse - 1] = arr[verse - 1] ? `${arr[verse - 1]} ${t}` : t;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line.startsWith('\\')) { if (line) append(line); continue; }

    let m = line.match(/^\\id\s+([A-Z0-9]{3})/);
    if (m) { id = m[1]; continue; }

    m = line.match(/^\\c\s+(\d+)/);
    if (m) {
      chapter = Number(m[1]);
      verse = 0;
      if (!chapters[chapter - 1]) chapters[chapter - 1] = [];
      continue;
    }

    m = line.match(/^\\v\s+(\d+)(?:-(\d+))?\s*(.*)$/);
    if (m) {
      if (chapter === 0) continue;
      verse = Number(m[1]);
      const arr = chapters[chapter - 1];
      // Fill gaps so index always equals verse - 1.
      while (arr.length < verse) arr.push('');
      arr[verse - 1] = '';
      append(m[3]);
      continue;
    }

    m = line.match(TEXT_PARAGRAPH);
    if (m) { append(m[1]); continue; }
    // Everything else (\h, \mt, \s, \r, \d, \toc, ...) is ignored.
  }

  if (!id) throw new Error('Missing \\id marker');
  for (let i = 0; i < chapters.length; i++) {
    if (!chapters[i]) chapters[i] = [];
  }
  return { id, chapters };
}
