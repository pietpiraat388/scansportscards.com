# 2026-12-28 scansportscards.com address line in six guide images

Below 1000 px wide the site crops guide images to 16:9. On six of them that left `scansportscards.com` against the bottom edge.

- Pages: `/baseball-cards-worth-money`, `/rookie-card-values`, `/rookie-card-values/aaron-judge`, `/rookie-card-values/mike-trout`, `/rookie-card-values/michael-jordan`, `/rookie-card-values/babe-ruth`
- The address moved up, and the corner marks on the left moved out of the text, as on `/football-cards-worth-money` and `/card-grading-app`
- The lettering is now Helvetica, like those two images. Words, colors and the drawn cards are the same.
- Image addresses, size (1536x1024) and alt text unchanged. No H1, URL/slug, title tag, meta description, direct answer, body copy, link or structured data changed.
- To revert, restore `scripts/generate-guide-feature.mjs` and the six files in `public/assets/guides/` from git
