# Bible Module — Licensing Decision Record

**Checked**: 2026-11-27 (sources opened and read; terms can change, re-verify before acting)

## Reina-Valera 1960 (RVR1960)
- Copyright: © Sociedades Bíblicas en América Latina 1960; renewed Sociedades Bíblicas Unidas 1988.
  "Reina-Valera 1960®" is a registered trademark of Sociedades Bíblicas Unidas, usable only under license.
- American Bible Society (ABS) manages rights and permissions for RVR 1960.
- **Mobile apps, websites and other new-media platforms require written permission.** The fair-use allowance
  (up to 500 verses, under 25% of the work, under 50% of any book, non-commercial) does not cover them.
  The RVR 1960 copyright notice must appear on the product and in acknowledgments.
- How to request: complete ABS's Permission Request Form and email licensing@americanbible.org with the portions,
  medium, share of the work, purpose, distribution, and any price/income. Each request is reviewed individually.
- Source: https://bibles.com/pages/american-bible-society-rights-and-permissions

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
