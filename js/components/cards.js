import { html, esc, raw } from '../lib/dom.js';
import { icon } from '../lib/icons.js';

export const TYPE_LABEL = { client: 'Client project', company_product: 'Company product', personal: 'Personal project', experimental: 'Experiment' };
export const STATUS_LABEL = { planned: 'Planned', in_development: 'In development', prototype: 'Prototype', completed: 'Completed' };
const ICONS = { app: 'app', system: 'system', cart: 'cart', globe: 'globe' };

export const serviceCard = (s, i) => html`
  <a href="/services/${encodeURIComponent(s.slug)}" class="svc reveal" style="--d:${i * 70}ms">
    <div class="svc-top"><span class="svc-ico">${icon(ICONS[s.icon] || 'app')}</span><span class="svc-n">${String(i + 1).padStart(2, '0')}</span></div>
    <h3>${s.title}</h3><p>${s.summary}</p>
    <span class="link-arrow">Learn more ${icon('arrow')}</span>
  </a>`;

export function projectCard(p, i = 0) {
  const c = p.cover;
  return html`
  <a href="/projects/${encodeURIComponent(p.slug)}" class="proj reveal" style="--d:${(i % 3) * 80}ms">
    <div class="proj-media">
      ${c ? html`<img class="cover" src="${c.src}" ${c.srcset ? raw(`srcset="${esc(c.srcset)}"`) : ''} sizes="(min-width:1000px) 380px, (min-width:600px) 50vw, 100vw" width="960" height="600" alt="${p.cover_alt}" loading="lazy" decoding="async">`
        : html`<img class="ph" src="/logo-mark-sm.webp" width="120" height="87" alt="">`}
      <div class="proj-badges"><span class="badge badge--${p.type}">${TYPE_LABEL[p.type]}</span>${p.featured ? html`<span class="badge badge--feat">Featured</span>` : ''}</div>
    </div>
    <div class="proj-body">
      ${p.category ? html`<span class="proj-cat">${p.category.name}</span>` : ''}
      <h3>${p.name}</h3><p>${p.summary}</p>
      <span class="status status--${p.status}">${STATUS_LABEL[p.status]}</span>
      ${p.technologies?.length ? html`<div class="tags">${p.technologies.map((t) => html`<span class="tag">${t}</span>`)}</div>` : ''}
    </div>
  </a>`;
}

export const skeletonGrid = (n = 3) => raw(`<div class="grid grid--3" aria-busy="true" aria-label="Loading">${'<div class="skeleton"></div>'.repeat(n)}</div>`);

export const empty = (title, body, action) => html`
  <div class="empty"><img src="/logo-mark-sm.webp" width="120" height="87" alt=""><h3>${title}</h3>${body ? html`<p>${body}</p>` : ''}${action || ''}</div>`;

export function pagination(page, pages) {
  if (pages <= 1) return raw('');
  const nums = [];
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
  return html`<nav class="pager" aria-label="Pagination">
    <button data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''} aria-label="Previous page">‹</button>
    ${nums.map((n, i) => html`${i > 0 && n - nums[i - 1] > 1 ? html`<span aria-hidden="true">…</span>` : ''}<button data-page="${n}" ${n === page ? 'aria-current="page"' : ''} aria-label="Page ${n}">${n}</button>`)}
    <button data-page="${page + 1}" ${page >= pages ? 'disabled' : ''} aria-label="Next page">›</button></nav>`;
}

export const pageHero = ({ eyebrow, title, lead, crumbs = [], extra = '' }) => html`
  <section class="page-hero"><div class="container">
    ${crumbs.length ? html`<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs.map(([to, l]) => html`<span>/ <a href="${to}">${l}</a></span>`)}</nav>` : ''}
    ${eyebrow ? html`<span class="eyebrow">${eyebrow}</span>` : ''}
    <h1>${title}</h1>${lead ? html`<p>${lead}</p>` : ''}${extra}
  </div></section>`;
