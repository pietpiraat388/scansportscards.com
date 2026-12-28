# 2026-12-28 scansportscards.com app button and app section

Layout change on all pages. No title tag, meta description, H1, URL, canonical, direct answer, guide text, internal link, or JSON-LD changed. Revert by reverting the pull request.

## What changed

- All 19 guides (`GuideLayout`): the opening has a `Get CardSense for iPhone` button and the line `Free to download. Needs iOS 18.2 or later.` From 1000 px wide the text sits on the left and the photo on the right. On smaller screens the button sits above the photo, which is cropped to 16:9.
- Callout in the guide text and on `/card-grading-calculator`: same title and text, but the text link `Download CardSense free on the App Store` became the same button.
- App section at the end of every page except the 404:
  - Old H2: `Point the camera at a card. Know what it is and what it sold for.`
  - New H2: `Point the camera at a card. Know what it is and what it's worth.`
  - Old text: `CardSense identifies the player, team, year, set, card number, and rarity, then shows an estimated value based on recent eBay sales. Free to download on iPhone.`
  - New text: `CardSense identifies the player, team, year, set, card number, and rarity, then shows an estimated value.`
  - Old note: `Free download · iPhone · baseball, basketball, football, hockey, and soccer`
  - New: three points, a note about Premium, Apple's App Store badge, a QR code on computers, and app screens in Apple's iPhone frame. The images load only when a visitor scrolls near them.
- Header and footer: icon of app 1.2.0. Footer: Apple's trademark line.
- Fallback fonts with the same line width as the web fonts, so the page moves less while fonts load.
- Sitemap: every page now has `lastmod` 2026-12-28. There was no `lastmod` before.

## App Store links

Campaign names in App Store Connect: `ssc-kop` (header), `ssc-opening` (guide opening), `ssc-vak` (callout), `ssc-sectie` (app section), `ssc-qr` (QR code), `ssc-banner` (Apple's own banner in Safari). The badges higher up on the homepage and on the 404, the footer link, and the JSON-LD keep the plain link, so they are not counted per place.
