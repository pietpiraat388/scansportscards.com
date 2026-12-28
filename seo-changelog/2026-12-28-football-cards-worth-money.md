# 2026-12-28 scansportscards.com football cards worth money

One new page: `/football-cards-worth-money`. No existing H1, URL/slug, title tag, meta description, or direct answer changed. Revert the internal links by restoring the **old** snippet on each page; revert the page by deleting its entry in `src/data/guides.ts`, its feature image, and its lines in `scripts/validate-site.mjs`, `scripts/generate-guide-feature.mjs`, `public/llms.txt`, and `README.md`.

## New page

- Path: `/football-cards-worth-money`
- Title: `Football Cards Worth Money: Real Sales and How to Tell`
- Meta description: `Which football cards are worth money? See dated sales from about $1 to $4.3 million, the signs to look for, and how to find out what your card is worth.`
- H1: `Football Cards Worth Money: Which Ones, and Is Yours One?`
- JSON-LD: `Article`, `BreadcrumbList`, `FAQPage`, `HowTo`
- Sitemap: added automatically by `@astrojs/sitemap`, and now required by `scripts/validate-site.mjs`

## Which page answers what

| Page | Role |
| --- | --- |
| `/football-cards-worth-money` | Which cards are worth money, dated sales, and "how much is my football card worth" |
| `/football-card-values` | How the football market works: position, parallels, season, and what drives values |
| `/football-card-scanner` | How to photograph and identify an NFL card |
| `/sports-card-worth` | The same three-step method for any sport or a mixed box |

Before this change, Google showed `/football-card-values` for "how much is my football card worth" (US average position 62, 14 impressions, Sep 25 to Dec 25, 2026). It had no page for "football cards worth money". Its title and H1 still ask "What Are Your Cards Worth?", so check whether the two pages trade places for the "worth" searches before changing either one.

## Data sources, checked on 28 Dec 2026

Every price on the page was read on the linked source page. The page links the source and gives the sale date, or the report date where the source gives no sale date. Prices are historical and do not update; recheck the "most expensive" FAQ when a new record is reported.

## Internal links added

### `/football-card-values`

- Location: "How to check an NFL card you just found"
- Added after `Those four marks do more than the player name.`: `Dated examples are in <a href="/football-cards-worth-money">football cards worth money</a>.`

### `/football-card-scanner`

- Location: "Working through a football binder"
- Added after `most are not worth a long lookup.`: `The guide to <a href="/football-cards-worth-money">which football cards are worth money</a> shows the exceptions.`

### `/sports-card-worth`

- Location: "Pull the obvious candidates" list item
- Old: `checklist names the same traits.`
- New: `checklist names the same traits; for football, see <a href="/football-cards-worth-money">football cards worth money</a>.`

### `/baseball-cards-worth-money`

- Location: closing paragraph of "What about basketball cards?"
- Added: `For NFL cards, see <a href="/football-cards-worth-money">football cards worth money</a>.`

### `/` (homepage)

- Location: football card in the sports section
- Old: `walkthrough and <a href="/football-card-values">football card values</a>.`
- New: `walkthrough, <a href="/football-card-values">football card values</a>, and <a href="/football-cards-worth-money">football cards worth money</a>.`
- Guides grid: the new guide is a twelfth card

### `public/llms.txt`

- New line under Guides
