# Tasks: Bible Module

**Spec**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md)

## Done
- [x] T-B01 Canon (66 books), name tables, next/prev chapter, ref validation + tests
- [x] T-B02 `BibleTextProvider` interface + static JSON provider (manifest check handles SPA fallbacks)
- [x] T-B03 Persisted tabs store (max 12, migration, validation) + tests
- [x] T-B04 USFM parser + `import-bible.mjs` + tests
- [x] T-B05 Bible page, navigator, passage view, i18n (en/es), route, Profile link (v0.18.0, PR #60)
- [x] T-B06 Bundle Reina-Valera 1909 (`import-bible-json.mjs`)
- [x] T-B08 Language/version selector, per-tab version, KJV/WEB/ASV data, Home card, store migration v2 (v0.19.0, PR #61)

## Pending
- [ ] **T-B07 [P1 — blocked on license] Reina-Valera 1960.** Steps in [licensing.md](licensing.md):
  1. Send the permission request to American Bible Society (licensing@americanbible.org) and ask the local Bible society which entity grants it for Colombia (routes A–E and the question list are in `licensing.md`).
  2. Depending on the answer, either (a) add a static provider with the licensed file and the exact
     copyright notice they require, or (b) add an API.Bible provider behind a Vercel serverless proxy
     (key server-side; ≤500 consecutive verses; cache ≤14 days; fair-use script) — reuse the Phase 36 pattern of spec 002.
  3. Register it in `versions.ts` (language `es`), show the required notice, and keep the file out of git if the license forbids redistribution.
- [ ] T-B09 [P2] Run the unit tests and a production build in CI/locally and record the result here.
- [ ] T-B10 [P2] Bookmarks / highlights / "save verse as quote" (links to the Quotes feature).
- [ ] T-B11 [P2] Verse search across the active version (client-side index, lazy per book).
- [ ] T-B12 [P3] Split view (two versions side by side) and reading plans.
- [ ] T-B13 [P3] Club reading assignments linked to passages (spec 002 clubs).
- [ ] T-B14 [P3] Optionally add a second Spanish public-domain version if a clean, verifiable source is found.
- [ ] T-B15 [P3] Bible/Reading Pal data in export/import and cloud sync (tabs are local-only today).

## Release checklist for adding a version
1. Confirm the license permits redistribution in a public repo and web app; record it in `licensing.md`.
2. Generate data with the import script; check totals, spot-check 5 verses, check `Ps 119` length.
3. Add the provider in `versions.ts` with the exact copyright line; add it to the tables in `spec.md`.
4. Update `tests/bible/versions.test.ts`; bump the minor version and the README changelog.
