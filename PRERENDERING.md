# Prerendering, SEO and Netlify

Every public page is delivered as real HTML that already contains its content, so search engines, AI
crawlers, link-preview bots and visitors without JavaScript see the page without running any script.
The SPA router and client-side navigation still work exactly as before.

## How it works
- `scripts/prerender.mjs` (plain Node 18+, **no dependencies, no package.json**) renders each route with the
  site's own page modules (`js/pages/*.js`) and data (`js/site-config.js`, `js/site-data.js`). Nothing is copy-pasted.
- `scripts/template.html` is the HTML shell. `index.html` and all other `.html` pages are **generated**: edit
  the template, pages or data, then regenerate. Do not hand-edit the generated `.html` files.
- In the browser, the first view of a prerendered page is *hydrated*: the router keeps the existing DOM and only
  attaches behaviour (`<body data-prerendered="/path">` is the marker). Later clicks render client-side as before.

| URL | File |
|---|---|
| `/` | `index.html` |
| `/services`, `/projects`, `/about`, `/founder`, `/contact`, `/start-a-project`, `/privacy`, `/terms` | `<name>.html` |
| `/services/<slug>` | `services/<slug>.html` (one per entry in `SERVICES`) |
| `/projects/<slug>` | `projects/<slug>.html` (one per entry in `PROJECTS`; none yet, the list is empty) |
| any unknown URL | `404.html`, served by Netlify with a real 404 status and `noindex` |

Each page gets its own `<title>`, description, canonical URL, Open Graph and Twitter tags, robots directive and
JSON-LD (Organization everywhere, WebSite on the home page, Service on service pages). `sitemap.xml` is regenerated too.
The Organization data uses only configured facts: email, telephone, country and the exact coordinates.

## When to run it
```
node scripts/prerender.mjs
```
Run after changing `js/site-config.js`, `js/site-data.js`, `js/pages/*.js`, shared components or `scripts/template.html`.
`netlify.toml` runs it automatically on every Netlify deploy (publish directory `.`, no install step), so the
deployed pages can never be stale. The generated files are also committed so any other static host works unchanged.

## Netlify behaviour
- `_redirects` has **no** `/* /index.html 200` catch-all: that rule would show the homepage for unknown URLs.
- `/services` resolves to `services.html` (Netlify Pretty URLs), refresh and direct links work, unknown routes get `404.html`.
- `preview_server.py` / `OPEN_WEBSITE.bat` emulate this locally (extensionless URLs, real 404 status).
- Error preview routes `/403` and `/500` exist in the router for the app only; they are not public pages and are not prerendered.

## Limits
- The SPA's live project search/filter (`/projects?q=...`) runs in the browser; the prerendered `/projects` page lists all projects.
- Adding a project or service means editing `js/site-data.js` and re-running the script so its own page is generated.
- If you change `websiteUrl` in `js/site-config.js` (new domain), re-run the script: canonical, Open Graph, JSON-LD and the sitemap use it.
