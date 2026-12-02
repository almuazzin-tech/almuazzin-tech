
function meta(sel, attr, value) {
  let el = document.head.querySelector(sel);

  if (!el) {
    el = document.createElement('meta');
    const m = sel.match(/\[([\w:]+)="([^"]+)"\]/);
    el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }

  el.setAttribute(attr, value);
}

function canonical(path) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = location.origin + path;
}

export function setSeo({
  title,
  description,
  noindex = false,
  image
} = {}) {
  const full = title
    ? `${title} | Almuazzin Tech`
    : 'Almuazzin Tech | Software solutions built around real problems';

  const defaultDescription =
    'Almuazzin Tech builds web applications, business management systems, e-commerce platforms and software solutions.';

  const pageDescription = description || defaultDescription;

  const defaultImage = '/og-image.png';
  const pageImage = new URL(
    image || defaultImage,
    location.origin
  ).href;

  const pageUrl = location.origin + location.pathname;

  document.title = full;

  meta('meta[name="description"]', 'content', pageDescription);
  meta('meta[property="og:title"]', 'content', full);
  meta('meta[property="og:description"]', 'content', pageDescription);
  meta('meta[property="og:type"]', 'content', 'website');
  meta('meta[property="og:url"]', 'content', pageUrl);
  meta('meta[property="og:image"]', 'content', pageImage);

  meta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  meta('meta[name="twitter:title"]', 'content', full);
  meta('meta[name="twitter:description"]', 'content', pageDescription);
  meta('meta[name="twitter:image"]', 'content', pageImage);

  meta(
    'meta[name="robots"]',
    'content',
    noindex ? 'noindex, nofollow' : 'index, follow'
  );

  canonical(location.pathname);
}
