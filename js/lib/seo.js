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
export function setSeo({ title, description, noindex = false, image } = {}) {
  const full = title ? `${title} | Almuazzin Tech` : 'Almuazzin Tech | Software solutions built around real problems';
  document.title = full;
  if (description) { meta('meta[name="description"]', 'content', description); meta('meta[property="og:description"]', 'content', description); }
  meta('meta[property="og:title"]', 'content', full);
  meta('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow');
  if (image) meta('meta[property="og:image"]', 'content', new URL(image, location.origin).href);
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = location.origin + location.pathname;
}
