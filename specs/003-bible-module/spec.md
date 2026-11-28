# Feature Specification: Bible Module

**Feature Branch**: `003-bible-module` | **Created**: 2026-11-27
**Status**: ✅ Implemented in v0.18.0–v0.19.0 · ⏳ Reina-Valera 1960 pending license
**Route**: `/bible` | **Related**: [plan.md](plan.md), [tasks.md](tasks.md), [licensing.md](licensing.md)

## Summary

A Bible reader inside Reading Pal: several passages open at once in tabs, a book / chapter / verse
navigator, and a choice of language and version. The originally requested version is
**Reina-Valera 1960 (RVR1960)**, which is copyrighted; until it is licensed the app ships only
**public-domain** texts behind a swappable provider interface (see [licensing.md](licensing.md)).

## Version history

| Version | PR | Change |
|---|---|---|
| v0.18.0 | #60 | Module: tabs, navigator, provider interface, RV1909, import scripts, PWA cache |
| v0.19.0 | #61 | Language + version selector, per-tab version, KJV/WEB/ASV, Home card |

## User Scenarios & Testing

### User Story 1 — Read a passage (Priority: P1)
**Acceptance Scenarios**
1. **Given** the user opens `/bible` for the first time, **Then** John 1 opens in a tab using the default
   version for the UI language (es → RV1909, otherwise KJV).
2. **Given** a chapter is shown, **When** the user taps Next/Previous, **Then** the chapter changes,
   crossing book boundaries (Genesis 50 → Exodus 1); the buttons are disabled at Genesis 1 and Revelation 22.
3. **Given** the text cannot be loaded, **Then** a retry alert is shown instead of a blank page.

### User Story 2 — Several passages in tabs (Priority: P1)
1. **Given** a tab is open, **When** the user taps **+** and picks a passage, **Then** a new tab opens and is active.
2. **Given** several tabs, **When** the user switches or closes tabs, **Then** the active tab moves to a
   neighbour; closing the last tab reopens the default passage.
3. **Given** the user reloads or returns later, **Then** the same tabs, active tab and text size are restored.
4. **Given** 12 tabs are open, **When** another is requested, **Then** the active tab is reused (no unbounded growth).

### User Story 3 — Navigator (Priority: P1)
1. **Given** the navigator, **Then** books are listed per testament (OT/NT toggle), and typing in the search
   box filters across both testaments in Spanish and English, ignoring accents.
2. **Given** a book, **Then** its chapters are shown as a grid; picking one offers **Whole chapter** or a verse.
3. **Given** a verse is chosen, **Then** it is highlighted and scrolled into view.

### User Story 4 — Language and version (Priority: P1)
1. **Given** the page header, **When** the user picks a language (Español / English), **Then** the active tab
   switches to the first version of that language.
2. **Given** a version select, **When** the user picks a version, **Then** only the active tab changes version.
3. **Given** a new tab is opened, **Then** it inherits the active tab's version, so the same passage can be
   compared in two versions side by side in tabs.
4. Book names follow the language of the version shown, not the UI language.

### User Story 5 — Access from Home (Priority: P2)
1. **Given** the Home screen, **Then** a Bible card below the stat counters opens `/bible`. The Profile page also links to it.

### Edge cases
- Stored tab data that is corrupt, edited, or from an older schema is validated and cleaned on load
  (v1 tabs without a version become RV1909; unknown version ids fall back to RV1909).
- A host that answers missing files with `index.html` (SPA rewrite) is treated as "text not installed".
- Verses missing from a version (e.g. 31,084 verses in RV1909 vs 31,102 in KJV) are skipped, never shown empty.

## Functional Requirements

- **FR-B01** Multiple passages open simultaneously as tabs; add, switch and close; maximum 12.
- **FR-B02** Tabs, active tab, text size and last version persist locally between visits; invalid stored data is discarded.
- **FR-B03** Navigator: book (OT/NT toggle, accent-insensitive search in es/en) → chapter → verse or whole chapter.
- **FR-B04** Previous/next chapter crosses book boundaries; disabled at Genesis 1 / Revelation 22.
- **FR-B05** The selected verse is highlighted and scrolled into view.
- **FR-B06** All text comes from a `BibleTextProvider`; the UI never assumes a specific version.
- **FR-B07** The version name and its copyright line are always visible under the text.
- **FR-B08** Text files are cached by the PWA after the first read (offline reading).
- **FR-B09** If a version's text is not installed the page says so instead of failing silently.
- **FR-B10** UI strings exist in English and Spanish (`bible.*`, `home.bibleTitle`, `home.bibleSubtitle`).
- **FR-B11** Language selector (es/en) and version selector; every tab stores its own `versionId`;
  new tabs inherit the active tab's version; book names follow the version's language.
- **FR-B12** Only public-domain texts are bundled: RV1909 (es), KJV, WEB, ASV (en).
  Copyrighted versions (RVR1960 and any other) MUST NOT be committed without a license (see licensing.md).
- **FR-B13** The Home screen shows a card linking to `/bible`; Profile also links to it.
- **FR-B14** Font size adjustable between 0.8× and 1.6×.

## Non-Functional Requirements
- **NFR-B01** Loading a chapter fetches one book file (≈2–230 KB) on first use; later chapters of that book are instant.
- **NFR-B02** No third-party runtime dependency or API key; no network call other than same-origin static files.
- **NFR-B03** Adding a version requires no change to the navigator, tabs or page layout.

## Bundled versions

| id | Language | Name | Verses | License |
|---|---|---|---|---|
| `rv1909` | es | Reina-Valera 1909 | 31,084 | Public domain |
| `kjv` | en | King James Version | 31,102 | Public domain |
| `web` | en | World English Bible | 31,098 | Public domain |
| `asv` | en | American Standard Version (1901) | 31,086 | Public domain |

## Out of scope / future
- Reina-Valera 1960 (needs license — [tasks.md](tasks.md) T-B07).
- Verse search, bookmarks and highlights, saving a verse as a quote, reading plans, sync of tabs across devices.
- Linking a club's reading assignment to a passage.
- Showing two versions in one split pane (today: two tabs).
