/* Almuazzin Tech static PWA service worker. No API or private data is cached. */
const BUILD = '2026-12-03-prerender-1'; // Bump this value whenever you publish a new service-worker version.
const CACHE = `almuazzin-static-${BUILD}`;
const SHELL = [
  '/', '/index.html', '/offline.html', '/manifest.webmanifest', '/favicon.png', '/apple-touch-icon.png',
  '/logo-full.webp', '/logo-mark-sm.webp', '/logo-word.webp', '/logo-mark.webp', '/og-image.png',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-192.png', '/icons/maskable-512.png',
  '/css/site.css', '/js/site-config.js', '/js/site-data.js', '/js/main.js',
  '/js/lib/api.js', '/js/lib/dom.js', '/js/lib/icons.js', '/js/lib/install.js', '/js/lib/reveal.js', '/js/lib/router.js', '/js/lib/seo.js',
  '/js/components/cards.js', '/js/components/chrome.js', '/js/components/enquiry-form.js', '/js/components/founder.js', '/js/components/markdown.js',
  '/js/pages/about.js', '/js/pages/contact.js', '/js/pages/errors.js', '/js/pages/founder.js', '/js/pages/home.js', '/js/pages/legal.js',
  '/js/pages/project-detail.js', '/js/pages/projects.js', '/js/pages/service-detail.js', '/js/pages/services.js', '/js/pages/start.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('almuazzin-static-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // Each page is its own prerendered HTML file: cache it under its own URL, never under another page's.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        // Offline: the same page if it was visited, otherwise the cached home shell (the router renders the URL), then offline.html.
        return (await cache.match(request)) || (await cache.match('/')) || (await cache.match('/offline.html')) || Response.error();
      }
    })());
    return;
  }

  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) return;
  // Same-origin assets: network-first so edited CSS/JS show up immediately; the cache is only the offline fallback.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, { cache: 'no-cache' });
      if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
      return response;
    } catch {
      return (await cache.match(request)) || Response.error();
    }
  })());
});
