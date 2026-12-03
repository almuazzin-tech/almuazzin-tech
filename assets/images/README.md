# Website images

The project ZIP did not include the founder's uploaded portrait file, although the database setting referenced `founder/3556d748e16ff3fae2b103e2-1600.webp`.

To add the real founder portrait:
1. Copy the original image into this folder, preferably as `founder.webp`.
2. In `js/site-config.js` at the static site root, set `founder.photo` to `/assets/images/founder.webp`.
3. Keep `founder.photoAlt` descriptive.

Recommended founder image: WebP or JPEG, portrait crop around 4:5, at least 800 × 1000 pixels. Do not use an unrelated stock portrait.

Project screenshots can also be placed here. Add verified project entries to `js/site-data.js` only when their names, descriptions, statuses, and images are confirmed.

## Founder gallery photos
Three extra founder photos (`founder-whiteboard-flowchart.webp`, `founder-presenting-system-design.webp`, `founder-coding-at-desk.webp`) are listed in `founder.photos` in `js/site-config.js` with alt text, size and crop focus (`position`). Add more the same way, then run `node scripts/prerender.mjs`. Captions are optional and left blank.
