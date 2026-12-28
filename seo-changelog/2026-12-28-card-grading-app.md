# 2026-12-28 scansportscards.com card grading apps guide

One new page: `/card-grading-app`. No existing H1, URL, title tag, meta description or direct answer changed. Revert the page by deleting its entry in `src/data/guides.ts`, its feature image, its `llms.txt` line and its `requiredLocs` entry in `scripts/validate-site.mjs`, and by removing the three links below.

## New page

- Path: `/card-grading-app`
- Title: `Best Card Grading App (2026): 5 AI Card Graders Compared`
- Meta description: `What an AI card grader can and cannot see in a photo, five card grading apps compared from their own listings, and why an estimate is not a PSA grade.`
- H1: `Card Grading Apps: 5 AI Card Graders Compared`
- Target searches: ai card grader, card grading app, best card grading app
- JSON-LD: `Article`, `BreadcrumbList`, `FAQPage`
- Sitemap: added automatically by `@astrojs/sitemap`

## Scope, to avoid overlap

- `/sports-card-grading` keeps grading companies and fees.
- `/card-grading-calculator` keeps the question whether one card is worth grading.
- `/best-sports-card-scanner-app` keeps apps that identify cards.
- The new page covers apps that estimate a grade from a photo, and links to the other three.

## Data sources, checked on 28 Dec 2026

- Five apps: their own App Store descriptions, plus a Google Play listing for each. The apps were not tested, and the page says so.
- PSA 10 requirements: psacard.com/gradingstandards.
- CardSense 1.2.0 shows a condition label after a scan, not a 1 to 10 grade. The page does not promise a grade, and the heading "This app does not grade cards" on `/sports-card-grading` stays.

## Internal links added

- `/sports-card-grading`, under "This app does not grade cards": new paragraph, anchor `card grading apps`
- `/best-sports-card-scanner-app`, under 'What "best" cannot mean': new sentence, anchor `AI card grading apps`
- `/card-grading-calculator`, under "What this calculator cannot tell you": new sentence, anchor `AI card grading apps`
- `public/llms.txt`: new line under Guides
