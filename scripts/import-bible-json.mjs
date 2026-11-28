#!/usr/bin/env node
// Converts a JSON Bible into the app's per-book files. Two input shapes are supported:
//  - { books: [{ chapters: [{ number, verses: [{ number, html }] }] }] }   (RV1909 file)
//  - [{ abbrev, name, chapters: string[][] }]                              (thiagobodruk/bible)
//
//   node scripts/import-bible-json.mjs <file.json> [--id rv1909] [--out public/bible/rv1909]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const IDS = ['GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL','MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE','2PE','1JN','2JN','3JN','JUD','REV'];

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const file = args[0] && !args[0].startsWith('--') ? args[0] : undefined;
const id = flag('--id', 'rv1909');
const out = flag('--out', join('public', 'bible', id));
if (!file) { console.error('Usage: node scripts/import-bible-json.mjs <file.json> [--id x] [--out dir]'); process.exit(1); }

const strip = (h) => h
  .replace(/<sup>.*?<\/sup>/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+([,.;:!?])/g, '$1')
  .replace(/\s+/g, ' ').trim();

const data = JSON.parse(readFileSync(file, 'utf8'));
const rawBooks = Array.isArray(data) ? data : data.books;
if (rawBooks.length !== 66) { console.error(`Expected 66 books, got ${rawBooks.length}`); process.exit(2); }
// Normalise the array-of-strings shape to the verses shape.
const books = Array.isArray(data)
  ? rawBooks.map(b => ({ chapters: b.chapters.map((c, ci) => ({ number: ci + 1, verses: c.map((t, vi) => ({ number: vi + 1, html: t })) })) }))
  : rawBooks;

mkdirSync(out, { recursive: true });
let chapters = 0, verses = 0, problems = 0;
books.forEach((book, i) => {
  const chs = book.chapters.map((c, ci) => {
    if (c.number !== ci + 1) { console.warn(`${IDS[i]}: chapter order ${c.number} at ${ci + 1}`); problems++; }
    const arr = [];
    for (const v of c.verses) {
      while (arr.length < v.number - 1) arr.push('');
      arr[v.number - 1] = strip(v.html);
    }
    arr.forEach((t, vi) => { if (!t) { console.warn(`${IDS[i]} ${ci + 1}:${vi + 1} empty`); problems++; } });
    verses += arr.filter(Boolean).length;
    return arr;
  });
  chapters += chs.length;
  writeFileSync(join(out, `${IDS[i]}.json`), JSON.stringify({ id: IDS[i], chapters: chs }));
});
writeFileSync(join(out, 'manifest.json'), JSON.stringify({ id, books: IDS }));
console.log(`66 books, ${chapters} chapters, ${verses} verses, ${problems} problems -> ${out}`);
if (chapters !== 1189) process.exitCode = 3;
