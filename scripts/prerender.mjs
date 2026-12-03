#!/usr/bin/env node
/*
 * Almuazzin Tech static prerenderer. No dependencies, no package.json: plain Node 18+.
 *
 *   node scripts/prerender.mjs
 *
 * It renders every public route with the website's own page modules (js/pages/*.js) and data
 * (js/site-config.js, js/site-data.js), then writes real HTML files so that crawlers, AI search
 * bots, link previews and visitors without JavaScript receive the actual content:
 *
 *   /                   -> index.html
 *   /services           -> services.html
 *   /services/<slug>    -> services/<slug>.html
 *   /projects/<slug>    -> projects/<slug>.html   (one per entry in js/site-data.js PROJECTS)
 *   unknown URLs        -> 404.html (served by Netlify with a real 404 status)
 *
 * It also writes sitemap.xml. The browser JavaScript then "hydrates" the page: the SPA router keeps the
 * prerendered DOM for the first view and only attaches behaviour, so there is no duplicate content.
 * Run it again after editing js/site-config.js, js/site-data.js, any js/pages/*.js or scripts/template.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---- 1. Load the public configuration exactly as the browser does ---- */
const sandbox = { window: {} };
vm.runInNewContext(read('js/site-config.js'), sandbox);
const CONFIG = sandbox.window.SITE_CONFIG;
const BASE = String(CONFIG.websiteUrl || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(BASE)) { console.error('Set websiteUrl in js/site-config.js (e.g. https://your-site.netlify.app) first.'); process.exit(1); }

/* ---- 2. Minimal browser stand-ins so the page modules can run under Node ---- */
const noop = () => {};
Object.assign(globalThis, { window: globalThis, SITE_CONFIG: CONFIG, addEventListener: noop, removeEventListener: noop });
globalThis.window.SITE_CONFIG = CONFIG;
Object.defineProperty(globalThis, 'navigator', { value: { userAgent: '', platform: '', maxTouchPoints: 0 }, configurable: true });
globalThis.document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, documentElement: { classList: { add: noop } }, body: { dataset: {} } };
const setLocation = (p) => { globalThis.location = new URL(BASE + p); };
setLocation('/');

const mod = (f) => import(pathToFileURL(path.join(ROOT, f)).href);
const { ROUTES, match } = await mod('js/lib/router.js');
const { seoData } = await mod('js/lib/seo.js');
const { getSite } = await mod('js/lib/api.js');
const chrome = await mod('js/components/chrome.js');
const { SERVICES, PROJECTS } = await mod('js/site-data.js');
const { errorPage } = await mod('js/pages/errors.js');

/* ---- 3. Route list: every public route, including one per service and per project ---- */
const PRELOAD = { '/': 'home', '/services': 'services', '/projects': 'projects', '/about': 'about', '/founder': 'founder', '/contact': 'contact', '/start-a-project': 'start', '/privacy': 'legal', '/terms': 'legal' };
const routes = ['/', '/services', ...SERVICES.map((s) => `/services/${s.slug}`), '/projects', ...PROJECTS.map((p) => `/projects/${p.slug}`),
  '/about', '/founder', '/contact', '/start-a-project', '/privacy', '/terms'];
const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

/* ---- 4. Structured data (only facts that exist in the configuration) ---- */
const c = CONFIG.contact || {}, g = CONFIG.coordinates || {};
const organization = () => {
  const o = {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${BASE}/#organization`,
    name: 'Almuazzin Tech', url: `${BASE}/`, logo: `${BASE}/logo-mark.webp`,
    description: 'Almuazzin Tech builds web applications, business management systems, e-commerce platforms and software solutions built around real problems.',
    founder: { '@type': 'Person', name: CONFIG.founder?.name || 'Hamid Muhammad Almuazzin' },
  };
  if (c.email) o.email = c.email;
  if (c.phoneLink) o.telephone = c.phoneLink;
  if (c.email || c.phoneLink) o.contactPoint = [{ '@type': 'ContactPoint', contactType: 'customer support', ...(c.email && { email: c.email }), ...(c.phoneLink && { telephone: c.phoneLink }) }];
  if (CONFIG.location === 'Nigeria') o.address = { '@type': 'PostalAddress', addressCountry: 'NG' };
  if (g.lat && g.lng) o.geo = { '@type': 'GeoCoordinates', latitude: Number(g.lat), longitude: Number(g.lng) };
  return o;
};
const jsonld = (...items) => items.map((o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 2).replace(/</g, '\\u003c')}\n    </script>`).join('\n    ');

/* ---- 5. Render ---- */
const template = read('scripts/template.html');
const site = await getSite();
const written = [];

async function renderRoute(route, { error } = {}) {
  setLocation(route);
  let result;
  if (error) result = errorPage(error);
  else {
    let hit = null;
    for (const [pattern, load] of ROUTES) { const params = match(pattern, route); if (params) { hit = { load, params }; break; } }
    if (!hit) throw new Error(`No route matches ${route}`);
    result = await (await hit.load()).default(hit.params, new URLSearchParams());
  }
  const html = result.html.toString();
  if (/needs JavaScript|Loading/i.test(html) && html.length < 400) throw new Error(`${route} produced a placeholder instead of content`);

  const seo = seoData(result, BASE, route);
  const canonical = error ? '' : `<link rel="canonical" href="${esc(seo.url)}" />\n    `;
  const tags = `<title>${esc(seo.full)}</title>
    <meta name="description" content="${esc(seo.description)}" />
    <meta name="robots" content="${seo.robots}" />
    ${canonical}<meta property="og:site_name" content="Almuazzin Tech" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(seo.full)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${esc(seo.url)}" />
    <meta property="og:image" content="${esc(seo.image)}" />
    <meta property="og:image:alt" content="Almuazzin Tech — Software solutions built around real problems" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(seo.full)}" />
    <meta name="twitter:description" content="${esc(seo.description)}" />
    <meta name="twitter:image" content="${esc(seo.image)}" />`;

  const ld = [organization()];
  if (route === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${BASE}/#website`, url: `${BASE}/`, name: 'Almuazzin Tech', publisher: { '@id': `${BASE}/#organization` } });
  const svc = SERVICES.find((s) => route === `/services/${s.slug}`);
  if (svc) ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: svc.title, description: svc.summary, url: seo.url, provider: { '@id': `${BASE}/#organization` } });

  const key = PRELOAD[route] || (route.startsWith('/services/') ? 'service-detail' : route.startsWith('/projects/') ? 'project-detail' : '');
  const preload = key ? `<link rel="modulepreload" href="/js/pages/${key}.js" />` : '';
  const float = chrome.floatingHTML(site);
  const marker = error ? '/404' : route;

  const out = template
    .replace('<!--SEO-->', tags)
    .replace('<!--PRELOAD-->', preload)
    .replace('<!--JSONLD-->', jsonld(...ld))
    .replace('<body<!--BODYATTR-->>', `<body data-prerendered="${esc(marker)}">`)
    .replace('<!--HEADER-->', () => chrome.headerHTML(error ? '/404' : route))
    .replace('<!--DRAWER-->', () => chrome.drawerHTML(error ? '/404' : route))
    .replace('<!--MAIN-->', () => html)
    .replace('<!--FOOTER-->', () => chrome.footerHTML(site))
    .replace('<!--MOBILEBAR-->', () => chrome.mobileBarHTML(site))
    .replace('<!--FLOATATTR-->', float.hidden ? ' hidden' : '')
    .replace('<!--FLOATING-->', () => float.html);
  if (/<!--[A-Z]+-->/.test(out)) throw new Error(`Unfilled template slot in ${route}`);

  const file = error ? '404.html' : fileFor(route);
  fs.mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, file), out);
  written.push({ route: error ? '(any unknown URL)' : route, file, bytes: Buffer.byteLength(out), text: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length });
}

for (const r of routes) await renderRoute(r);
await renderRoute('/404', { error: 404 });

/* ---- 6. sitemap.xml ---- */
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>\n    <loc>${esc(BASE + (r === '/' ? '/' : r))}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);

console.log(`Prerendered ${written.length} pages for ${BASE}`);
for (const w of written) console.log(`  ${w.route.padEnd(42)} -> ${w.file.padEnd(46)} ${String(w.bytes).padStart(6)} bytes, ${String(w.text).padStart(5)} chars of visible text`);
console.log('  sitemap.xml updated');
