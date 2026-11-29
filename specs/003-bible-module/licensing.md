# Bible Module — Licensing Decision Record

**Checked**: 2026-11-27 and 2026-11-29 (sources opened and read; terms can change, re-verify before acting). This is a summary of published policies, not legal advice.

## Reina-Valera 1960 (RVR1960)
- Copyright: © Sociedades Bíblicas en América Latina 1960; renewed Sociedades Bíblicas Unidas 1988.
  "Reina-Valera 1960®" is a registered trademark of Sociedades Bíblicas Unidas, usable only under license.
- American Bible Society (ABS) manages rights and permissions for RVR 1960.
- **Mobile apps, websites and other new-media platforms require written permission.** The fair-use allowance
  (up to 500 verses, under 25% of the work, under 50% of any book, non-commercial) does not cover them.
  The RVR 1960 copyright notice must appear on the product and in acknowledgments.
- How to request: complete ABS's Permission Request Form and email licensing@americanbible.org with the portions,
  medium, share of the work, purpose, distribution, and any price/income. Each request is reviewed individually.
- Source: https://bibles.com/pages/american-bible-society-rights-and-permissions and https://www.americanbible.org/rights-and-permissions/ ("Written permission is required for any electronic use of ABS-managed Bible translations", including software applications; may involve royalties or other fees)
- Regional policy example: https://sba.org.ar/politica-sobre-derechos-y-permisos-de-uso-de-los-textos-biblicos/

## API.Bible (alternative route to RVR)
- Offers RVR (with CEV, GNT, KJV) for non-commercial use; commercial use needs approval (support@api.bible).
- Limits: 5,000 queries/day by default; display ≤500 consecutive verses; cache ≤500 consecutive verses and clear ≤14 days;
  show each version's copyright; include the Fair Use Management System script; the API token is secret → server-side proxy only.
- Source: https://scripture.api.bible/faq
- Consequence: an offline, fully bundled RVR1960 is not possible through this route.

## What we ship today (public domain)
| Version | Source used | Notes |
|---|---|---|
| RV1909 | public GitHub JSON "Biblia_RV1909_para_GitHub.json" (`chinchillamartin1982-cyber/biblia-reina-valera-1909`) | 1909 orthography verified ("crió", "fué", "vió") |
| KJV, WEB, ASV | `thiagobodruk/bible` JSON (`en_kjv`, `en_web`, `en_asv`) | texts are public domain; the repository's MIT license covers the code/data packaging, not the Scripture |

**Do not use** `thiagobodruk/bible` `es_rvr1960` or any repo labelled "MIT" that redistributes RVR1960: the code license does not grant rights
to the copyrighted text. The same applies to other copyrighted versions (NVI, NTV, LBLA, …).

## Ways to obtain RVR1960 (researched 2026-11-29)

| Route | What it gives | Conditions found | Best when |
|---|---|---|---|
| **A. Written permission from ABS** | Right to include the text in the app (bundled/offline possible if granted) | Form (PDF) sent to licensing@americanbible.org or mailed to Copyrights & Permissions, 101 N. Independence Mall East FL8, Philadelphia PA 19106. App use "may involve royalties or other fees"; priced case by case; nonprofit and commercial applicants both considered, with ministry value weighed. No turnaround time published | We want a full offline Bible in the PWA |
| **B. API.Bible** | RVR text served by API, no licensing paperwork for non-commercial use | Free for non-commercial use; commercial needs approval (support@api.bible); ≤500 consecutive verses shown; cache ≤14 days; copyright + fair-use script; key server-side | We want it fast and accept online-only reading |
| **C. Regional Bible society** | Possible local contact / guidance | Sociedad Bíblica Argentina publishes a policy: quotes up to 500 verses (<50% of a book, <25% of a work) need no permission with the notice; commercial and non-commercial (incl. free distribution) uses beyond that need its form; it lists "electronic" use broadly (Internet, handhelds, CD-ROM, computers) and gives info@biblica.org for requests. Its policy does not mention apps by name. A Colombian society's policy was not found | A local society may route or accelerate the request; confirm which entity decides for Colombia |
| **D. Quotes only (no bundled Bible)** | Members paste or type short passages in club posts, labeled "(RVR 1960)" | Within the 500-verse/50%/25% limits and with the notice, per the policies above; ABS states apps are not on its free-use list, so this is a gray area that needs confirmation in the request | Cheapest interim step for clubs |
| **E. Public-domain texts** | RV1909 (done), KJV/WEB/ASV | No permission needed | Already shipped |

Also note: **"Reina-Valera 1960®" is a registered trademark** usable only under license (UBS), so labeling a version with that name inside the app should wait until permission is granted.

### Recommended sequence
1. Decide the facts the form asks for: free or paid, expected number of users, whether the project has an organization or is personal, and the exact portions (complete Bible).
2. Send the permission request (draft below) to ABS and, in parallel, ask the local Bible society which entity grants the license for Colombia.
3. Ask explicitly: (a) bundled text vs API, (b) fees/royalties and term, (c) whether the text may sit in a public repository and be downloadable from the web app, (d) the exact copyright notice and trademark wording, (e) whether club members may quote passages in posts.
4. While waiting, keep RV1909 and the provider interface; optionally enable route B for personal, non-commercial testing.
5. When granted: add a provider in `versions.ts`; if the license forbids public redistribution, serve the text through an authenticated serverless endpoint instead of static files in `public/` (anyone can download static files); update `spec.md` and the bundled-versions table.

### Questions to include in the request
- Is a fee or royalty required for a free app with no advertising? Is there a flat annual option?
- May the text be cached offline in users' browsers (PWA)?
- Do you provide the text file or an API, and in what format?
- Which notice must appear, and where?

## Draft permission request (send from the project owner's address)
> Subject: Permission request — Reina-Valera 1960 in a reading-club web app
>
> Dear American Bible Society Licensing team,
>
> I develop "Reading Pal", a free progressive web app for reading clubs (https://hobby-app-dusky.vercel.app). I would like to include a Bible reader
> with the Reina-Valera 1960 text. Portions: the complete Bible (66 books). Medium: web app / installable PWA, displayed one chapter at a time,
> with offline caching in the user's browser. Purpose: personal and group Bible reading; no advertising. Distribution: free, [expected number of users].
> Income: none [or describe]. We will display the required RVR 1960 copyright notice. Please let us know the terms, any fees, and whether
> a licensed text file or an API arrangement applies.
>
> Thank you, [name, organization, contact]
