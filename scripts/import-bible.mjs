#!/usr/bin/env node
// Converts a directory of USFM files into the JSON files the app loads.
//
//   node scripts/import-bible.mjs <usfm-dir> [--id rv1909] [--out public/bible/rv1909]
//
// Recommended source (public domain): the "spaRV1909" USFM download from
// https://ebible.org — unzip it and pass the folder. Do NOT use this script with
// copyrighted texts (e.g. Reina-Valera 1960) unless you hold a license.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseUsfm } from './bible/usfm.mjs';

const EXPECTED_BOOKS = 66;
const EXPECTED_CHAPTERS = 1189;

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const dir = args[0] && !args[0].startsWith('--') ? args[0] : undefined;
const id = flag('--id', 'rv1909');
const out = flag('--out', join('public', 'bible', id));

if (!dir) {
  console.error('Usage: node scripts/import-bible.mjs <usfm-dir> [--id rv1909] [--out dir]');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
const books = [];
let chapterTotal = 0;
let verseTotal = 0;

for (const file of readdirSync(dir).filter(f => /\.(usfm|sfm)$/i.test(f)).sort()) {
  let parsed;
  try { parsed = parseUsfm(readFileSync(join(dir, file), 'utf8')); }
  catch (e) { console.warn(`skip ${file}: ${e.message}`); continue; }
  // Only the 66 canonical books (skips front/back matter such as FRT, GLO).
  if (parsed.chapters.length === 0) { console.warn(`skip ${file}: no chapters`); continue; }
  const empty = parsed.chapters.flatMap((c, i) => (c.length === 0 ? [i + 1] : []));
  if (empty.length) console.warn(`${parsed.id}: empty chapters ${empty.join(',')}`);
  writeFileSync(join(out, `${parsed.id}.json`), JSON.stringify(parsed));
  books.push(parsed.id);
  chapterTotal += parsed.chapters.length;
  verseTotal += parsed.chapters.reduce((n, c) => n + c.filter(Boolean).length, 0);
}

writeFileSync(join(out, 'manifest.json'), JSON.stringify({ id, books }));
console.log(`${books.length} books, ${chapterTotal} chapters, ${verseTotal} verses -> ${out}`);
if (books.length !== EXPECTED_BOOKS || chapterTotal !== EXPECTED_CHAPTERS) {
  console.warn(`WARNING: expected ${EXPECTED_BOOKS} books / ${EXPECTED_CHAPTERS} chapters.`);
  process.exitCode = 2;
}
