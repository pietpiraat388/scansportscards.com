# 2026-12-05 scansportscards.com card grading calculator

One new page: `/card-grading-calculator` (free tool, "Is my card worth grading?"). No existing H1, URL/slug, title tag, or meta description changed. Revert the internal links by restoring the **old** snippet on each page; revert the page by deleting `src/pages/card-grading-calculator.astro`, `src/data/grading-calculator.ts`, `src/lib/grading-calculator.ts`, `tests/` and the `toolPages` entry in `scripts/validate-site.mjs`.

## New page

- Path: `/card-grading-calculator`
- Title: `Is My Card Worth Grading? Free Calculator | CardSense`
- Meta description: `Free card grading calculator: enter centering, condition and PSA, BGS or CGC fees to see the likely grade, profit per grade and break-even value.`
- H1: `Is My Card Worth Grading? Centering and Profit Calculator`
- JSON-LD: `WebApplication`, `FAQPage`, `BreadcrumbList`
- Sitemap: added automatically by `@astrojs/sitemap`
- First page on the site that ships client JavaScript (one bundled module, about 27 kB before compression)

## Data sources, checked on 5 Dec 2026

- PSA fees and centering standards: read live from psacard.com. Tier names and the Super Express / Premier declared-value caps come from the 28 Nov 2026 archived copy of the same page, matched by price.
- Beckett fees and the Pristine 10 centering line: read live from beckett.com. BGS 9.5 and lower centering figures come from Beckett's own scale as archived on 3 May 2026.
- CGC Cards fees and scale: read live from cgccards.com.
- SGC: not included. gosgc.com blocked the check, so its fees and centering figures could not be verified, and the site does not publish unverified fees. The calculator covers PSA, BGS and CGC only. SGC was removed from the company picker, both tables, the sources, the copy and the JSON-LD feature list before release; an old `co=sgc` share link falls back to PSA.

## Internal links added

### `/sports-card-grading`

- Location: new closing sentence in "The simple math before you submit"
- New: `To run those numbers for one card, use the <a href="/card-grading-calculator">is my card worth grading calculator</a>. It turns your centering measurements into a likely grade range and shows the profit or loss at each grade.`
- Location: FAQ about grading a $20 card, new "learn more" link
- New: `Check a card with the grading calculator` -> `/card-grading-calculator`

### `/sports-card-worth`

- Location: "Grade" list item
- Old: `See <a href="/sports-card-grading">sports card grading</a>.`
- New: `See <a href="/sports-card-grading">sports card grading</a>, or check one card with the <a href="/card-grading-calculator">card grading calculator</a>.`

### `/sports-card-value`

- Anchor: `centering`
- Old: `Collectors look at corners, edges, surface, and centering.`
- New: `Collectors look at corners, edges, surface, and <a href="/card-grading-calculator#centering-standards">centering</a>.`

### Site-wide

- Footer: `Card grading calculator` -> `/card-grading-calculator`
- `public/llms.txt`: new Tools section

## Not changed, but worth a look

The fee table on `/sports-card-grading` was last checked on 22 Oct 2026. PSA's page read differently on 5 Dec 2026 (Value tiers open again, different turnaround times), so that table is due a refresh.
