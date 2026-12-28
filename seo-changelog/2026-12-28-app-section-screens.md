# 2026-12-28 scansportscards.com real app screens in the closing app section

The two iPhones in the closing app section showed screens pieced together from the App Store pictures. They now show captures of CardSense 1.2.0.

- Pages: every page with the closing app section (homepage, calculator and all guides)
- The result screen shows what the app shows: an estimated value range, the condition and "AI estimate - verify with comparable listings". The old picture said "Based on 12 comparable listings" under the estimate, which the app does not do.
- The card art, player and value are made-up samples; the art and player are the ones in the App Store pictures.
- Image quality in `src/components/Cta.astro` is set to 70, so the new files weigh no more than the old ones.
- Image size on the page, alt text and lazy loading unchanged. No H1, URL/slug, title tag, meta description, direct answer, body copy, link or structured data changed.
- To revert, restore `src/assets/app-phone-scan.webp` and `src/assets/app-phone-result.webp` from git and remove `quality` in `src/components/Cta.astro`
