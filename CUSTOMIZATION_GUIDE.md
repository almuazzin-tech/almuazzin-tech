# Almuazzin Tech — customization guide

All editable public settings are in **`js/site-config.js`**. Open that file and change values marked `EDIT THIS`.

## 1. Contact details

In `contact`:
- `email`: public business email address.
- `phone`: public phone number shown on the Contact page.
- `whatsappNumber`: WhatsApp number in international digits only. For a Nigerian number, use `234` followed by the number without the leading zero. Do not include `+`, spaces, or dashes.
- `whatsappMessage`: default greeting used by the WhatsApp links.

The form opens WhatsApp if a WhatsApp number is configured; otherwise it opens the configured email application. Visitors review and send the message themselves. The static website does not store enquiries.

## 2. Founder profile

In `founder`:
- `name`, `title`, `bio`, `background`: public founder profile content.
- `education`, `institutions`, `experience`, `skills`, `achievements`, `interests`: arrays of public text items.
- `photo`: set to `/assets/images/founder.webp` after adding the actual image.
- `photoAlt`: accessible description for the image.
- `cvUrl`: optional public PDF path, such as `/assets/documents/hamid-cv.pdf`.
- `cvPublished`: set to `true` only when the PDF is added and you intend to publish it.

The database indicated `cv_published = 0`, so the CV is not published in this static version. The ZIP did not contain the founder portrait or uploaded CV file.

## 3. Social links

Add full `https://` URLs under `socials`. Blank values are hidden automatically.

## 4. Company details and SEO

Edit `siteName`, `tagline`, `heroHeadline`, `heroDescription`, `footerText`, `location`, `websiteUrl`, and the `seo` values in `js/site-config.js`.

## 5. Services and projects

The four published starter services from `backend/database/migrations/002_seed_services.sql` have been moved into `js/site-data.js`. Edit their text there.

No published project records or project images were included in the supplied ZIP or database settings. The portfolio is therefore intentionally empty instead of displaying made-up case studies. Add verified projects to the `PROJECTS` array in `js/site-data.js` when you have their actual details.

## 6. PWA updates

If you change cached assets or page modules, increment the `BUILD` value near the top of `sw.js`, for example from `2026-11-20-static-1` to `2026-11-20-static-2`.

## 7. Public information warning

Everything under this static website is downloadable by visitors. Never add passwords, API keys, database credentials, admin information, private customer data, or secret tokens to these files.


## Founder photo gallery

The main founder portrait is controlled by `founder.photo` and `founder.photoAlt` in `js/site-config.js`.
To show several additional photos on the Founder page, copy the image files into `assets/images/`, then add entries to `founder.photos`, for example:

```js
photos: [
  { src: '/assets/images/founder-event.webp', alt: 'Hamid at a technology event', caption: 'Technology and learning' },
  { src: '/assets/images/founder-workspace.webp', alt: 'Hamid working at his desk', caption: 'Building practical software' }
],
```

Use image files you own or have permission to publish. The Founder page gallery now automatically includes the main founder portrait first, followed by every image listed in `founder.photos`. Add at least one extra image entry to display multiple distinct photographs; the website cannot create additional real photographs from the existing single portrait.

## After you edit content (important)
Pages are prerendered for search engines. After changing `js/site-config.js`, `js/site-data.js` or any page file, run
`node scripts/prerender.mjs` (Netlify does this automatically on deploy, see `PRERENDERING.md`).

Official contact values live in `js/site-config.js`: `contact.phone` (display), `contact.phoneLink` (tel: link),
`contact.whatsappNumber`, `contact.email` and `coordinates` (map links and structured data).
