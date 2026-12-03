/* Minimal History-API router. Pages are ES modules loaded on demand; each exports
   `default async (params, query) => ({ title, description, html, mount?, noindex?, image? })`. */
import { $, setHTML } from './dom.js';
import { reveal } from './reveal.js';
import { setSeo } from './seo.js';

export const ROUTES = [
  ['/', () => import('../pages/home.js')],
  ['/services', () => import('../pages/services.js')],
  ['/services/:slug', () => import('../pages/service-detail.js')],
  ['/projects', () => import('../pages/projects.js')],
  ['/projects/:slug', () => import('../pages/project-detail.js')],
  ['/about', () => import('../pages/about.js')],
  ['/founder', () => import('../pages/founder.js')],
  ['/contact', () => import('../pages/contact.js')],
  ['/start-a-project', () => import('../pages/start.js')],
  ['/privacy', () => import('../pages/legal.js').then((m) => ({ default: (p, q) => m.legal('privacy') }))],
  ['/terms', () => import('../pages/legal.js').then((m) => ({ default: (p, q) => m.legal('terms') }))],
  ['/403', () => import('../pages/errors.js').then((m) => ({ default: () => m.errorPage(403) }))],
  ['/500', () => import('../pages/errors.js').then((m) => ({ default: () => m.errorPage(500) }))],
];

export function match(pattern, path) {
  const a = pattern.split('/').filter(Boolean), b = path.split('/').filter(Boolean);
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i][0] === ':') { try { params[a[i].slice(1)] = decodeURIComponent(b[i]); } catch { return null; } } else if (a[i] !== b[i]) return null;
  }
  return params;
}

const listeners = new Set();
export const onRoute = (fn) => listeners.add(fn);
export const currentPath = () => location.pathname.replace(/\/+$/, '') || '/';
export const currentQuery = () => new URLSearchParams(location.search);

let token = 0, first = true;

export function navigate(to, { replace = false, scroll = true } = {}) {
  const url = new URL(to, location.origin);
  if (url.origin !== location.origin) { location.href = to; return; }
  const next = url.pathname + url.search + url.hash;
  if (next !== location.pathname + location.search + location.hash) history[replace ? 'replaceState' : 'pushState']({}, '', next);
  render().then(() => {
    if (!scroll) return;
    if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });
}
/** Update the query string without re-rendering the page (the page re-fetches its own data). */
export function replaceQuery(patch) {
  const q = currentQuery();
  Object.entries(patch).forEach(([k, v]) => (v === '' || v == null ? q.delete(k) : q.set(k, v)));
  const s = q.toString();
  history.replaceState({}, '', location.pathname + (s ? `?${s}` : ''));
}

async function render() {
  const my = ++token, p = currentPath();
  const pub = $('#public');
  pub.hidden = false;
  document.body.classList.remove('admin-mode');

  const main = $('#main'), bar = $('#progress');
  bar.className = 'progress run';
  // Prerendered HTML for exactly this URL is already in <main>: keep it and only attach behaviour.
  const hydrate = first && document.body.dataset.prerendered === p && !location.search && !!main.firstElementChild;
  let loader = hydrate ? 0 : setTimeout(() => { main.innerHTML = '<div class="spin-wrap"><span class="spinner" role="status" aria-label="Loading"></span></div>'; }, 200);
  let result;
  try {
    let hit = null;
    for (const [pat, load] of ROUTES) { const params = match(pat, p); if (params) { hit = { load, params }; break; } }
    if (!hit) result = (await import('../pages/errors.js')).errorPage(404);
    else {
      const mod = await hit.load();
      result = await mod.default(hit.params, currentQuery());
    }
  } catch (err) {
    const errors = await import('../pages/errors.js');
    result = errors.errorPage(err?.status === 404 ? 404 : 500, err?.status === 0 ? err.message : undefined);
  }
  clearTimeout(loader);
  if (my !== token) return;                     // a newer navigation superseded this one
  if (!hydrate) main.innerHTML = result.html.toString();
  delete document.body.dataset.prerendered;
  setSeo(result);
  result.mount?.(main);
  reveal(main);
  bar.className = 'progress finish';
  if (!first) main.focus({ preventScroll: true }); // move keyboard / screen-reader focus to the new content
  first = false;
  listeners.forEach((l) => l(p));
}

export function startRouter() {
  window.addEventListener('popstate', render);
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /^\/(api|uploads)\//.test(u.pathname) || /^\/(sitemap\.xml|robots\.txt)$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return; // in-page anchor: native behaviour
    e.preventDefault();
    navigate(u.pathname + u.search + u.hash);
  });
  return render();
}
