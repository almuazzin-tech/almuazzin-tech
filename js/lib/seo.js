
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

export const SEO_DEFAULT_TITLE = 'Almuazzin Tech | Software solutions built around real problems';
export const SEO_DEFAULT_DESCRIPTION =
  'Almuazzin Tech builds web applications, business management systems, e-commerce platforms and software solutions.';

/** Pure: everything a page needs in <head>. Used by setSeo() in the browser and by scripts/prerender.mjs. */
export function seoData({ title, description, noindex = false, image } = {}, origin, path) {
  const full = title ? `${title} | Almuazzin Tech` : SEO_DEFAULT_TITLE;
  const pageDescription = description || SEO_DEFAULT_DESCRIPTION;
  const pageImage = new URL(image || '/og-image.png', origin).href;
  return { full, description: pageDescription, image: pageImage, url: origin + path, robots: noindex ? 'noindex, nofollow' : 'index, follow' };
}

export function setSeo(result = {}) {
  const d = seoData(result, location.origin, location.pathname);
  document.title = d.full;
  meta('meta[name="description"]', 'content', d.description);
  meta('meta[property="og:title"]', 'content', d.full);
  meta('meta[property="og:description"]', 'content', d.description);
  meta('meta[property="og:type"]', 'content', 'website');
  meta('meta[property="og:url"]', 'content', d.url);
  meta('meta[property="og:image"]', 'content', d.image);
  meta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  meta('meta[name="twitter:title"]', 'content', d.full);
  meta('meta[name="twitter:description"]', 'content', d.description);
  meta('meta[name="twitter:image"]', 'content', d.image);
  meta('meta[name="robots"]', 'content', d.robots);
  canonical(location.pathname);
}
