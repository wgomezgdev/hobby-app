# Implementation Plan: Bible Module

**Spec**: [spec.md](spec.md) | **Status**: implemented (v0.19.0)

## Technical Context
Same stack as the app (React 18, TypeScript strict, MUI v5, Zustand, i18next, Vite + vite-plugin-pwa, Vitest).
No backend, no new dependencies, no Dexie schema change: tab state lives in `localStorage` through Zustand `persist`.

## Architecture

```text
BiblePage ──▶ useBibleTabs (Zustand, persisted)     tabs[], activeId, fontScale, versionId
   │
   ├──▶ versions.ts ── registry ──▶ BibleTextProvider (interface, provider.ts)
   │                                   └─ staticProvider.ts  fetch /bible/<id>/<BOOK>.json
   ├──▶ BiblePassage   (loads chapter via provider, highlight + scroll to verse)
   └──▶ BibleNavigator (book → chapter → verse dialog; verse count from loaded text)
canon.ts: 66 books, chapter counts, es/en names, next/prev chapter, ref validation
```

### Provider contract (`src/bible/provider.ts`)
```ts
interface BibleVersionInfo { id; name; abbreviation; language: 'es' | 'en'; copyright }
interface BibleTextProvider {
  version: BibleVersionInfo;
  isAvailable(): Promise<boolean>;                       // manifest present and non-empty
  getChapter(bookId, chapter): Promise<string[] | null>; // index 0 = verse 1
}
```
To add a version: implement the interface (static files, licensed API through a serverless proxy, …) and add it to
`PROVIDERS` in `src/bible/versions.ts`. Nothing else changes.

### Tab state (`src/bible/tabsStore.ts`)
- `BibleTab { id, bookId, chapter, verse?, versionId }`; `MAX_TABS = 12`.
- Actions: `openTab`, `closeTab`, `setActive`, `goTo` (replace passage in active tab, keeps its version),
  `step(±1)`, `setVersion` (active tab + default), `setFontScale` (clamped 0.8–1.6).
- Persistence key `reading-pal.bible.tabs`, schema `version: 2`. `merge` drops invalid refs, caps tabs, defaults
  missing/unknown `versionId` to `rv1909`, repairs `activeId`.

### Data format
`public/bible/<versionId>/manifest.json` → `{ "id": "kjv", "books": ["GEN", …] }`
`public/bible/<versionId>/<BOOK>.json` → `{ "id": "GEN", "chapters": [["verse 1", "verse 2", …], …] }`
(book ids are USFM codes: `GEN … REV`, `SNG`, `EZK`, `JOL`, `NAM`, `PHP`, `JAS`, `JHN`, `MRK` …).
Chapter counts are in `canon.ts` (total 1189); verse counts come from the loaded text.

### Import scripts (`scripts/`)
| Script | Input | Notes |
|---|---|---|
| `import-bible-json.mjs <file> --id <id>` | `{books[].chapters[].verses[].html}` or `[{chapters: string[][]}]` | strips HTML, fixes spaces before punctuation, validates 66 books / 1189 chapters |
| `import-bible.mjs <usfm-dir> --id <id>` | folder of USFM files (e.g. eBible) | uses `scripts/bible/usfm.mjs`; skips non-canonical files |
Exit code ≠ 0 when totals are off. **Only run them on texts whose license allows redistribution.**

### PWA
Workbox runtime caching rule `CacheFirst` for `/bible/*` (`cacheName: bible-text`, 300 entries ≈ 4 versions × 67 files).
JSON is deliberately not in the precache so installs stay small; each book is cached on first read.

### Routing / navigation
`/bible` (in `App.tsx`, inside `Layout`; bottom-nav highlights *Profile* because no tab is reserved for it).
Entry points: Home card, Profile link.

## Files

```text
src/bible/{canon,provider,staticProvider,versions,tabsStore}.ts
src/pages/BiblePage/{BiblePage,BiblePassage,BibleNavigator}.tsx
public/bible/{rv1909,kjv,web,asv}/…        (~16 MB total in git)
scripts/{import-bible.mjs,import-bible-json.mjs,bible/usfm.mjs,bible/usfm.d.mts}
tests/bible/{canon,tabsStore,usfm,versions}.test.ts
src/locales/{en,es}.json                     keys: bible.*, home.bibleTitle/bibleSubtitle
```

## Decisions and rationale
- **Public-domain text bundled, RVR1960 deferred** — copyright; see [licensing.md](licensing.md).
- **Static JSON, not an API** — works offline, no key, no quota; an API (RVR1960 via API.Bible) would need a
  serverless proxy like Phase 36 of spec 002.
- **Per-tab version** — enables comparing versions without a split-pane UI.
- **Chapter counts hard-coded, verse counts derived** — the canon is fixed; versions differ in verse numbering.
- **localStorage, not Dexie** — UI state only, not user data; excluded from export/import and cloud sync.

## Verification status
- Totals and John 3:16 / Psalm 23:1 / Psalm 119 (176 verses) spot-checked per version at import time.
- Vitest suites in `tests/bible/` (canon, store incl. versions, USFM parser, registry) written; Vercel builds of
  PRs #60 and #61 passed. Local `npm ci`/tests could not run in the authoring environment (npm registry blocked).
- Manual checklist: tabs persist after reload; per-tab version; Next at Genesis 50; offline after first read;
  language switch; Home card.
