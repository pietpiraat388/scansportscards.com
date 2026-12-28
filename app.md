# CardSense: Sports Card Scanner - listing contract

Source: iTunes lookup `id=6757801294&country=us` plus App Store product page, fetched 2026-12-28.
What the app shows was checked against version 1.2.0. Where the store text and the app differ, site copy follows the app: see "What the app shows" below.
Live site: https://scansportscards.com (evolve in place; do not scaffold a sibling landing).

## Identity

| Field | Value |
| --- | --- |
| App name (`trackName`) | CardSense: Sports Card Scanner |
| Subtitle | AI Grading, Value, Price Check |
| Bundle ID | `com.parivee.cardlens` |
| App Store ID | 6757801294 |
| Site App Store URL (keep) | https://apps.apple.com/app/id6757801294 |
| Lookup `trackViewUrl` | https://apps.apple.com/us/app/cardsense-sports-card-scanner/id6757801294 |
| Developer / seller | Patrick van der Ploeg |
| Seller URL | https://www.vejoapps.com |
| Artist ID | 1789764470 |
| Primary genre | Sports (`6004`) |
| Genres | Sports, Reference |
| Price | Free (`0.00` USD) |
| Premium | In-app subscription (weekly $6.99, annual $49.99 on the US product page). Say: unlimited scans and your full collection. The listing does not state the number of free scans. |
| Version | 1.2.0 |
| First released | 2026-01-20 |
| Current version released | 2026-10-25 |
| Release notes | All-new design made for collectors; more accurate card recognition; better eBay market prices; collection value chart, sorting and sport filter; now available in more languages |
| Minimum OS | iOS 18.2 |
| Size | 35,955,712 bytes (36 MB on the product page) |
| Age rating | 4+ |
| Languages | 13: English, Dutch, French, German, Italian, Japanese, Korean, Norwegian Bokmål, Polish, Portuguese, Spanish, Swedish, Traditional Chinese |
| Average rating | 4.34 |
| Rating count | 38 (under 50: **skip `aggregateRating` in JSON-LD**) |
| iPad screenshots | none |
| Platforms claimed | iPhone (product page: "Only for iPhone") |
| Google Play (`com.parivee.cardlens`) | **404** |
| Google Play (`com.parivee.cardsense`) | **404** |
| Google Play (`com.parivee.cardscanner`) | **404** |
| Marketing site | https://scansportscards.com |
| Site App Store badge country | none (`/app/id…`, not `/us/` or `/de/`). Do not silently switch. |

## Positioning (from listing + screenshot pixels)

Headline on screenshot 1: "Scan any card in seconds" / "Point your camera, CardSense identifies player, set and year."

CardSense turns an iPhone camera into a card identifier and price checker. Snap a baseball, basketball, football, hockey, or soccer card; the app returns player, team, year, set, card number, rarity, and an estimated value, and lists active eBay listings of comparable cards. After the scan, cards go into a digital collection with folders, search, and a running total.

## What the app shows (rules for site copy)

| Topic | True for 1.2.0 | Do not write |
| --- | --- | --- |
| Estimated value | An AI estimate for the scanned card. The app itself says to verify it with comparable listings. | "from recent eBay sales", "eBay-based estimate", "what it sold for" |
| Market data | "Active eBay Listings": an "Indicative Asking Price", the range, the number of matches, match quality, and a sortable list of comparable listings. A notice appears when there are too few. | sold prices, sold comps, average or median of sales, sales velocity, demand, volatility |
| Charts | A value chart for the whole collection. | a price history chart per card |
| Condition | An AI estimate from the photo. Collectors can also record an official grade. | an official or guaranteed grade |
| Free version | A limited number of scans. | unlimited saved cards, or a number of free scans |
| Old claims | Gone from the listing since 1.2.0. | "10,000+ collectors", "5,000+ card types" |

General advice to check sold listings on eBay is fine: it is about eBay, not about the app.

## Palette and type (from pixels)

Pulled from the App Store icon and marketing screenshots. The live site already matches this.

| Token | Hex | Where it shows |
| --- | --- | --- |
| Brand | `#1554f0` | Scan-frame glow, buttons, links |
| Brand deep | `#0b3bd6` | Icon background, screenshot gradients |
| Brand bright | `#2f7bff` | Highlights, CTA band |
| Paper | `#ffffff` | Phone chrome, cards |
| Ink | `#0a1a33` | UI copy |
| Foil / rookie badge | `#a97b1f` | Site accent for rookie content |
| Brand tint | `#e8efff` | Soft fills |

Display type on the listing is a heavy rounded geometric sans (white on blue). Site uses Bricolage Grotesque for headlines, Inter for body, IBM Plex Mono for eyebrows and stat labels.

## Screenshot-derived features

Read from `public/assets/full/screenshot-1.png` through `screenshot-8.png`. The numbers follow the App Store display order (`screenshotUrls` array), and `src/assets/` uses the same numbers. These are marketing frames with captions, not cropped UI.

| # | Headline on the frame | What the pixels actually show |
| --- | --- | --- |
| 1 | Scan any card in seconds | Scan card camera screen: a hockey card inside the scan frame, "Frame card in the center guide", a "Card identified" label. |
| 2 | Know what it's worth | Card result for a 2023 Prizm Silver basketball card #241: estimated value $248, 12 eBay listings, range $210 to $290. |
| 3 | Track your collection's value | Home screen: collection value $12,480 (+8.2%), 47 cards, value chart. |
| 4 | Live market prices | Market data: indicative asking price $252, 12 matches, range $210 to $290, quality High, comparable listings sorted high to low. |
| 5 | Organize folders & sets | Collection: 47 cards, $12.4k, 6 folders, search, filters, folders for Rookies, Football, Basketball, and Wishlist. |
| 6 | Every detail, explained | Specifications (year, brand, number, parallel, sport, team), player, rarity score 7.8 Rare, save to folder. |
| 7 | Share your best pulls | Share image of a card with its estimated value. |
| 8 | Every sport you collect | Sport picker with the supported sports. |

Players, prices and totals in these frames are mock values. Do not treat them as live data.

## Other listing claims

- Supported sports: baseball, basketball, football, hockey, soccer
- Card brands mentioned: Topps, Panini, Upper Deck, Bowman, Prizm
- Recognizes rookies, inserts, parallels, autographs, numbered and memorabilia cards
- Folders by team, sport, player, set or rarity; one card can sit in multiple folders
- Share images with card details and value
- Use cases: seasoned collectors, and people who "just found a box of old cards in the attic"

## Asset manifest

Originals from mzstatic at 1320×2868. Resize with sharp: 1054 wide for `full`, 640 wide JPEG quality 80 for `gallery`.

| Role | Path | Format / size |
| --- | --- | --- |
| Icon original | `public/assets/full/app-icon.png` | PNG 1024×1024 |
| Screenshots original | `public/assets/full/screenshot-1.png` … `screenshot-8.png` | PNG 1054×2290 (display order) |
| Gallery JPEGs | `public/assets/gallery/screenshot-1.jpg` … `screenshot-8.jpg` | JPEG 640×1391, all ≤100 KB |
| Site gallery (Astro) | `src/assets/screenshot-1.png` … `screenshot-8.png` | PNG 1320×2868, display order. Processed to WebP at build time. |
| Site icon | `src/assets/app-icon.png` | PNG 1024×1024 |
| OG images | `public/og/*.png` | 1200×630, generated from the icon |

## Original App Store description (verbatim)

Quoted as published on 2026-12-28. Two lines under "PRICE CHECK WITH REAL MARKET DATA" and one in the intro mention recent eBay sales or averages. The app shows active listings, so do not copy those lines to the site.

CardSense is the sports card scanner for collectors: take a photo and see who is on the card, what it is worth and an AI grade estimate. Check card values against recent eBay sales and keep your baseball, football, basketball, hockey and soccer cards in one collection.

SMART IDENTIFICATION
• Scan cards from Topps, Panini, Upper Deck, Bowman, Prizm and more
• Identifies player, team, year, set, card number and rarity
• Recognizes rookies, inserts, parallels, autographs, numbered and memorabilia cards
• Works with your camera or with photos from your library

AI GRADING
• Use CardSense as your AI card grader: get an estimated grade on the PSA 1–10 scale based on visible condition
• Mark cards that are already graded by PSA, BGS, SGC or CGC
• See which cards could be worth sending in for grading

PRICE CHECK WITH REAL MARKET DATA
• Card values based on recent eBay sales and listings (comps)
• See the average, median and price range for each card
• A clear notice when there is not enough market data for a card

COLLECTION MANAGEMENT
• Save cards to your digital collection
• Create folders by team, sport, player, set or rarity
• Put one card in multiple folders
• Follow the total value of your collection

VALUABLE INSIGHTS
• A chart of your collection value over time
• Your most valuable cards at a glance
• Add notes and edit card details
• Search your whole collection

SHARE YOUR FINDS
• Create clean share images with card details and value
• Share to Instagram, X and more

Whether you are a seasoned collector or just found a box of old cards in the attic, CardSense helps you find out what you have and what it is worth, without endless Google searches or forum posts.

Download CardSense and scan your first card.

## Stack (Phase 0)

Existing Astro 7 static site. Not greenfield.

| Item | Value |
| --- | --- |
| Framework | Astro `^7.0.7` |
| Output | `dist/` prerendered HTML (`astro build`) |
| URL style | `trailingSlash: 'never'` (also `vercel.json` `trailingSlash: false`) |
| Site | `https://scansportscards.com` |
| Sitemap | `@astrojs/sitemap` → `/sitemap-index.xml` |
| Validator | none (`scripts/validate-site.mjs` not present; add one in Phase 6) |
| Data today | Copy lives in page files + `src/lib/site.ts`. Phase 3 should collapse copy/FAQs/guides into `src/data/`. |

Existing guide URLs (keep; do not rename without a redirect):

- `/sports-card-value`
- `/sports-card-prices`
- `/sports-card-worth`
- `/sports-card-grading`
- `/baseball-card-values`
- `/basketball-card-values`
- `/football-card-values`
- `/hockey-card-values`
- `/soccer-card-values`
- `/best-sports-card-scanner-app`
- `/baseball-card-scanner`

## Keywords (Phase 2)

Researched 2026-08-26. Google metrics from OpenSEO project `SportCards` (`scansportscards.com`, location 2840/en). App Store ranks from Astro ASO (`6757801294`, stores us/gb/de/nl). Do not invent missing metrics. Do not add or delete Astro-tracked keywords without confirmation. Do not `save_keywords` without confirmation.

OpenSEO GSC (last 3 months): **0 clicks**, ~2k impressions across the site. Best page ranks: `/best-sports-card-scanner-app` pos 5.7 (3 impr), `/baseball-card-scanner` pos 15.1 (12 impr), `/soccer-card-values` pos 21.0 (98 impr). Most impressions sit on `/baseball-card-values` (408, pos 59.7). Brand query `cardsense` is pos 8.4.

### Primary (homepage: title, exactly one H1, hero, meta)

Do **not** use `sports card value` (vol 22,200, KD 71) or `sports card prices` (vol 22,200, KD 58) as the H1. Those SERPs are SportsCardsPro, CardLadder, eBay, Wikipedia. This site cannot win them as a database.

| Keyword | Intent | Vol | KD | Why |
| --- | --- | ---: | ---: | --- |
| sports card scanner | transactional | 3600 | 22 | Matches the listing and screenshots. Google SERP is apps (CollX, StarSnap, eBay scan, Reddit) plus a few hardware hits. Winnable commercial variant. |
| sports card scanner app | transactional | 1900 | 33 | Cleaner app-intent than the head term. SERP is App Store / Play / CollX / Ludex / Reddit. |
| sports card scanner app free | transactional | 1000 | 28 | Listing is free with a premium unlock. Hero + FAQ, not a second H1. |
| baseball card scanner | transactional | 2400 | 13 | Highest sport-specific scanner demand. Also a dedicated guide. |

Title (≤60): `CardSense: Sports Card Scanner App for Collectors` (46)
H1: carry **sports card scanner app** (one H1).
Meta (110–180): scan any card, identify it, see its value and eBay listings; iPhone; five sports.

### Secondary (section H2s, feature copy)

| Keyword | Intent | Vol | KD | Placement |
| --- | --- | ---: | ---: | --- |
| sports card prices | commercial | 22200 | 58 | H2 on home + `/sports-card-prices`. Teach sold vs asking; do not pretend to be a price-guide database. |
| sports card value | informational | 22200 | 71 | H2 language on `/sports-card-value` (five factors). Not the homepage H1. |
| sports card worth | informational | 22200 | 27 | `/sports-card-worth` cluster. Same SERP family as value/prices. |
| sports card price guide | commercial | 8100 | 32 | FAQ / prices guide. SERP is databases. |
| sports card grading | informational | 3600 | 36 | `/sports-card-grading`. SERP is PSA/SGC/CGC/TAG services. Keep the page as "when grading pays", not a grading-company clone. |
| sports card value scanner | informational | 720 | 41 | Feature copy: scan then see value. |
| sport card value scanner | informational | 720 | 18 | Same job, lower KD variant. |
| baseball card values | informational | 18100 | 25 | `/baseball-card-values` |
| football card values | informational | 5400 | 7 | `/football-card-values` |
| basketball card values | informational | 4400 | 13 | `/basketball-card-values` |
| hockey card values | informational | 1000 | 2 | `/hockey-card-values` |
| soccer card values | informational | 390 | 6 | `/soccer-card-values` (already pos ~21) |

### Long-tail (one URL each)

Every item maps to a pain the listing and screenshots actually show (scan → identify → estimated value and active eBay listings → collection). Keep every existing URL. Add two sport-scanner pages that follow `/baseball-card-scanner` (already striking distance).

| Keyword | Vol | KD | Pain (screenshot) | URL |
| --- | ---: | ---: | --- | --- |
| best sports card scanner app | 1900 | 35 | Choosing an app; comparison page already pos 5.7 | `/best-sports-card-scanner-app` (keep) |
| baseball card scanner | 2400 | 13 | Scan baseball cardboard (scan frame + specifications screens) | `/baseball-card-scanner` (keep) |
| football card scanner | 880 | 20 | Same scan flow, NFL cards | `/football-card-scanner` **new** |
| basketball card scanner | 320 | 27 | Basketball card result / Basketball folder | `/basketball-card-scanner` **new** |
| what are my sports cards worth | 210 | 9 | Attic/shoebox use case in the listing | `/sports-card-worth` (keep) |
| how to find value of sports cards | 720 | 16 | How-to SERP (Reddit + CollX + CardLadder). Teach the method; app is the tool. | `/sports-card-worth` (same URL; do not split) |
| how to check sports card value | 210 | 30 | Five value factors | `/sports-card-value` (keep) |
| baseball card values | 18100 | 25 | Vault + market-data screens | `/baseball-card-values` (keep) |
| basketball card values | 4400 | 13 | Basketball card result + market-data screens | `/basketball-card-values` (keep) |
| football card values | 5400 | 7 | Supported-sport claim | `/football-card-values` (keep) |

Also keep (already live, impressions, not in the 10): `/sports-card-prices`, `/sports-card-grading`, `/hockey-card-values`, `/soccer-card-values`. Do not 404 them.

Dropped / poisoned:

- `card scanner`, `trading card scanner`: Pokémon / TCG / Collectr.
- Hardware `scanner` (Ricoh/Fujitsu) on "sports card scanner" image packs.
- `sports card value` / `sports card prices` as homepage H1 (price-guide databases).
- Player-specific worth queries (Judge/Trout/Jordan rookies): listing cannot uniquely serve them.
- Android-only queries: Play listing is 404.
- `collx`, `ludex`: competitor navigational.

### Placement map

| Surface | Keyword |
| --- | --- |
| `<title>` | CardSense: Sports Card Scanner App for Collectors |
| One H1 | sports card scanner app |
| Hero lede / meta | identify + estimated value + active eBay listings; five sports; free iPhone download |
| How-it-works H2 | scan → identify → market value |
| Market H2 | sports card prices / live eBay listings |
| Collection H2 | digital card vault / collection value |
| Guides index | long-tails above |
| FAQ | free app, which sports, how ID works, worth, best app |

### App Store ranks (US unless noted)

Astro is tracking 40 US keywords. `currentRanking` is empty for all of them. Live `search_app_store` (limit 50, exact name `CardSense: Sports Card Scanner`) on 2026-08-26:

| Keyword | ASO pop | ASO diff | US rank | Notes |
| --- | ---: | ---: | ---: | --- |
| cardsense | n/a | n/a | **1** | Brand. GB tracked keyword also rank 1 (pop 5). |
| card sense | n/a | n/a | **1** | Same. Competitor "CardSense AI - Sports & TCG" sits at #2. |
| sports card scanner | 56 | 67 | not in top 50 | CollX, PSA, Ludex, StarSnap, Sports Card Investor |
| baseball card scanner | 52 | 47 | not in top 50 | CollX, PSA, Baseball Card Scanner - BSC9 |
| sports card value | n/a | n/a | not in top 50 | CollX, PSA, SC9, Card Ladder |
| card scanner | n/a | n/a | not in top 50 | CollX then TCG apps |
| sports cards | 51 | 71 | not in top 50 | CollX, Investor, PSA, Card Ladder |

DE (low pop): `sportkartenwert` 15 (↑3), `sportkartenwert scanner` 16 (↑9), `sportkartenscanner` 17 (↑7). NL: `sports kaarten` 15.

US ASO popularity leaders currently tracked (rank unknown / unranked): sports card scanner 56, collx: sports card scanner 55, ludex sports card scanner 53, baseball card scanner 52.

### Google SERP notes

| Query | Who ranks | Takeaway |
| --- | --- | --- |
| sports card scanner | Play StarSnap, App Store CollX, SportsCardsPro app, eBay scan, Reddit, Ricoh hardware | App + how-to mix. Homepage can compete if it is clearly an app landing, not a hardware review. |
| sports card scanner app | CollX App Store, Reddit, Ludex Play, StarSnap, CollX site | Pure app SERP. Best homepage target. |
| best sports card scanner app | Ludex, Reddit, CollX, StarSnap, Facebook | Comparison intent. Existing page already pos 5.7. |
| baseball card scanner | CollX, SportsCardsPro, eBay, StarSnap, Reddit | Same as head scanner. Keep `/baseball-card-scanner`. |
| sports card value | SportsCardsPro, Card Investor, Reddit guide, eBay, CardLadder, CollX | Databases win. Guide teaches factors; do not fake a price index. |
| sports card prices | SportsCardsPro, Investor, CardLadder, Wikipedia expensive-cards list | Same. |
| baseball card values | SportsCardsPro, CardLadder, CardHedger, Beckett, Sportlots | Databases. Keep the explainer URL. |
| what are my sports cards worth | CollX, SportsCardsPro, Reddit, CardLadder, Play identifier | How-to + app. Strongest converting long-tail for the attic story. |
| how to find value of sports cards | CardLadder, Reddit, CollX, SportsCardsPro, eBay | Blogs rank. Put the method on `/sports-card-worth`. |
| sports card grading | SGC, CGC, TAG, GameStop, Reddit | Grading companies. Page must answer "when it pays", not "submit to us". |

### Saved OpenSEO keywords (already in project, metrics were empty)

sports card scanner app, sports card scanner app free, baseball card scanner, scan baseball cards, best sports card scanner app, best app to scan sports cards, sports card value scanner, free sports card value scanner, football card scanner, app to scan sports cards for value.

Do not save more unless asked.

## ASO notes (do not mutate the live listing from this skill)

Title already contains: CardSense, Sports, Card, Scanner.
Subtitle already contains: AI, Grading, Value, Price, Check.

**US visibility:** brand queries only. Not in the top 50 for `sports card scanner`, `baseball card scanner`, or `sports card value`. CollX/PSA/Ludex/StarSnap occupy those lists. A competitor named **CardSense AI - Sports & TCG** sits at #2 for `cardsense` / `card sense`.

**Subtitle keyword gaps:** "AI Grading, Value, Price Check" omits identify, collection, baseball, and eBay. Title already has scanner; do not spend subtitle characters on scanner again. Stronger unused angles (30 chars): collection + baseball, identify + eBay listings.

**Keyword-field suggestions** (skip tokens already in title/subtitle: cardsense, sports, card, scanner, ai, value, price, check, grading):

- guide, identify, identification, ebay, collection, inventory, baseball, basketball, football, hockey, soccer, rookie, parallel, worth, appraisal, topps, panini

**Rating-count blocker:** 38 ratings, 4.34 average. Under 50, so the site must not output `aggregateRating`. An in-app review prompt at a success milestone (first successful ID, or first card saved to the collection) beats an onboarding prompt. iOS grants about 3 prompts per year.
