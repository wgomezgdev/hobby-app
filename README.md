# Reading Pal

A personal reading tracker PWA built with React, TypeScript, and MUI. Track your books, log reading sessions, save quotes, rate what you've read, and keep your library in sync across devices.

**Current version: v0.22.1**

---

## Features

### Library management
- Add books manually
- Search and set covers online from Google Books or Open Library
- Bulk "Find missing covers" scan — auto-fetches covers for all books without one
- Filter by status (Reading, Want to Read, Finished) and sort by recent, title, or author
- Import your library from a Goodreads CSV export (covers fetched automatically)
- Edit or delete books at any time

### Reading progress
- Log reading sessions with date, duration, and page/progress tracking
- Visual progress bar and percentage on every book card
- Pace stats: start date, days reading, average pages per day, estimated days to finish

### Quotes
- Save quotes from any book with optional page number and favorite flag
- Search and filter quotes; mark favorites

### Ratings & Ranking
- Rate finished books 1–5 stars with an optional review
- Ranking page sorted by stars or recently finished

### Bible reader
- Multiple passages open at once in tabs (persisted between visits)
- Book / chapter / verse navigator with accent-insensitive book search, previous/next chapter, adjustable text size
- Switch language (Español / English) and version per tab: RV1909, KJV, WEB, ASV (all public domain); linked from Home and Profile
- Text sources are pluggable (`src/bible/provider.ts`). The default is **Reina-Valera 1909 (public domain)**; Reina-Valera 1960 is copyrighted and needs a license (see below)
- The full Reina-Valera 1909 text is bundled in `public/bible/rv1909/` (66 books, 1189 chapters, 31,084 verses). Regenerate from a JSON file with `node scripts/import-bible-json.mjs <file>`, or from USFM: download the *spaRV1909* USFM zip from [ebible.org](https://ebible.org), unzip it and run `node scripts/import-bible.mjs <folder>` (writes `public/bible/rv1909/`)

### Statistics
- Annual reading count vs. goal
- Monthly activity chart (books per month)
- Reading streaks, total sessions, time read
- Genre breakdown and all-time page count

### Cloud sync
- Sign in with Google (Firebase Auth)
- Push to / restore from Firestore cloud backup
- Local-first: all data stored in IndexedDB via Dexie; app works fully offline

### PWA
- Installable on iOS and Android
- Offline support via Workbox service worker
- iOS safe-area insets respected

### Localization
- English and Spanish (auto-detected from browser)

---

## Specifications

Feature specs live in `specs/`: `002-reading-pal-app/` (core app, clubs, secure-AI plan) and `003-bible-module/` (Bible reader, version licensing decisions).

## Tech stack

| Layer | Technology |
|-------|-----------|
| UI | React 18 + MUI v5 |
| State | Zustand + dexie-react-hooks |
| Local DB | Dexie.js v4 (IndexedDB) |
| Cloud | Firebase Auth + Firestore |
| Forms | React Hook Form |
| Routing | React Router v6 |
| Charts | Recharts |
| i18n | i18next + react-i18next |
| Cover search | Google Books API + Open Library |
| Build | Vite + vite-plugin-pwa |
| Tests | Vitest + Testing Library |

---

## Getting started

```bash
npm install
npm run dev
```

### Environment variables

Create a `.env.local` file in the project root:

```env
# Firebase (required for Auth + cloud sync)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Google Books API (optional — increases cover search quota)
VITE_GOOGLE_BOOKS_API_KEY=
```

All Firebase variables are optional: the app runs fully offline without them; only cloud sync and Google Sign-In are disabled.

---

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Type-check + production build
npm run test       # Run tests in watch mode
npm run test:run   # Run tests once
npm run typecheck  # TypeScript check only
```

---

## Changelog

### v0.22.1
- Fix oversized corner radii (numeric `borderRadius` is multiplied by the theme radius, so the Home hero rendered as a 96 px blob and clipped its buttons); use explicit pixel radii
- Bottom navigation always shows tab labels

### v0.22.0
- New "forest" colour palette: green primary (#1F6F54, 6.1:1 with white), cool off-white background, amber accent; replaces the beige and brown scheme across the app, charts and PWA colours
- Bottom navigation back to five evenly spaced tabs; the add-book button is now a floating button above the bar on Home and Library only

### v0.21.0
- Visual refresh across the app: Fraunces display headings with Inter body text, rounder cards and pill buttons, softer shadows, visible keyboard focus ring and reduced-motion support
- Floating bottom navigation with a pill indicator on the active tab; the version number moved from the bar to Profile
- Home: dark "Continue reading" hero with a blurred cover backdrop, a "This week" card (days read, reading minutes, streak) computed from local dates, staggered entrance animation
- Theme colour and PWA background now match the cream app background

### v0.20.0
- Redesigned Home screen: "Continue reading" hero card with a one-tap "Log session" button, compact library counts, Bible shortcut row, and a horizontal "Recently finished" strip (last 10 books, "See all" opens the Library filtered to Finished) instead of listing every finished book
- Accessible profile button, a single page heading, progress bars with accessible names
- Darker primary orange (#B5501A, 5.1:1 contrast with white) and secondary text colour for readable buttons and text across the app

### v0.19.1
- Fix the bottom navigation on phones: tabs no longer spill past the screen edges and the add button is centred in its gap
- Remove the duplicate floating add button from the Library page (it overlapped the bottom bar)

### v0.19.0
- Bible: choose language and version (RV1909, KJV, WEB, ASV); each tab remembers its own version, so passages can be compared side by side in tabs
- Bible card on the Home screen
- Import script accepts the thiagobodruk/bible JSON shape

### v0.18.0
- New Bible module (`/bible`, linked from Profile): multi-passage tabs, book/chapter/verse navigator, offline-cached text
- Bundled full Reina-Valera 1909 text for testing
- Provider interface for the Bible text; Reina-Valera 1909 (public domain) via `scripts/import-bible.mjs`; Reina-Valera 1960 pending license from American Bible Society

### v0.17.1
- Removed the AI integration: cover scan, discussion questions, "Catch up" summaries and AI capsule summaries
- Milestone prompts (25/50/75%) now use a fixed reflection question
- New club capsules no longer include an AI summary (existing ones still display it)

### v0.16.3
- Profile page: "Library Tools" section with "Find missing covers" bulk scan

### v0.16.2
- Goodreads import: strip series notation from titles before cover search
- Cover search: 4-attempt fallback chain (Google Books + Open Library, title+author then title-only)

### v0.16.1
- Fixed broken cover images across Library, Ranking, Book Detail, and Home screens

### v0.16.0
- Stable release: full reading tracker with library, sessions, quotes, ratings, stats, ranking, Goodreads import, cloud sync, and PWA support
