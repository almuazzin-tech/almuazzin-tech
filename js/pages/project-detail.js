import { html, raw, esc, $, fmtMonth } from '../lib/dom.js';
import { api } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { markdown } from '../components/markdown.js';
import { projectCard, pageHero, TYPE_LABEL, STATUS_LABEL } from '../components/cards.js';

export default async function projectDetail({ slug }) {
  const p = await api.get(`/api/public/projects/${encodeURIComponent(slug)}`);   // only verified static portfolio records are available
  const link = `/start-a-project?project=${encodeURIComponent(p.slug)}`;
  const extra = html`<div class="btn-row" style="margin-top:var(--s-3)"><a href="${link}" class="btn">Build Something Similar ${icon('arrow', 'class="arrow"')}</a>
    ${p.live_url ? html`<a class="btn btn--ghost" href="${p.live_url}" target="_blank" rel="noopener noreferrer">Live demo ${icon('external')}</a>` : ''}
    ${p.source_url ? html`<a class="btn btn--ghost" href="${p.source_url}" target="_blank" rel="noopener noreferrer">${icon('code')} Source code</a>` : ''}</div>`;
  return {
    title: p.meta_title || p.name, description: p.meta_description || p.summary, image: p.cover?.full || p.cover?.src,
    html: html`${pageHero({ crumbs: [['/projects', 'Our Work']], eyebrow: TYPE_LABEL[p.type], title: p.name, lead: p.summary, extra })}
    <section class="section"><div class="container detail"><div>
      ${p.gallery.length ? html`<div class="block"><div class="gallery">${p.gallery.map((g, i) => html`<button class="${i === 0 ? 'main' : ''}" data-light="${i}" aria-label="Open image: ${g.alt}">
        <img src="${g.src}" ${g.srcset ? raw(`srcset="${esc(g.srcset)}"`) : ''} sizes="${i === 0 ? '(min-width:980px) 760px, 100vw' : '(min-width:700px) 240px, 100vw'}" width="960" height="600" alt="${g.alt}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"></button>`)}</div></div>` : ''}
      ${p.description ? html`<div class="block"><h2>About this project</h2>${markdown(p.description)}</div>` : ''}
      ${p.problem || p.solution ? html`<div class="block ps">${p.problem ? html`<div><h3>The problem</h3><p>${p.problem}</p></div>` : ''}${p.solution ? html`<div><h3>The solution</h3><p>${p.solution}</p></div>` : ''}</div>` : ''}
      ${p.features.length ? html`<div class="block"><h2>Key features</h2><div class="feat-list">${p.features.map((f) => html`<div class="feat"><b>${f.title}</b>${f.description ? html`<span>${f.description}</span>` : ''}</div>`)}</div></div>` : ''}</div>
      <aside class="aside"><div class="aside-card"><dl>
        <div><dt>Type</dt><dd>${TYPE_LABEL[p.type]}</dd></div>
        ${p.category ? html`<div><dt>Category</dt><dd>${p.category.name}</dd></div>` : ''}
        <div><dt>Status</dt><dd><span class="status status--${p.status}">${STATUS_LABEL[p.status]}</span></dd></div>
        ${p.completed ? html`<div><dt>Completed</dt><dd>${fmtMonth(p.completed)}</dd></div>` : ''}
        ${p.technologies.length ? html`<div><dt>Technologies</dt><dd class="tags" style="padding:0">${p.technologies.map((t) => html`<span class="tag">${t}</span>`)}</dd></div>` : ''}</dl>
        <a href="${link}" class="btn">Build Something Similar</a><p class="share-note">Like what you see? Tell us what you'd like to build.</p></div></aside></div></section>
    ${p.related.length ? html`<section class="section section--white"><div class="container"><div class="section-head"><h2>More projects</h2></div><div class="grid grid--3">${p.related.map(projectCard)}</div></div></section>` : ''}`,
    mount(root) {
      root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-light]');
        if (!b) return;
        const g = p.gallery[Number(b.dataset.light)];
        const fig = document.createElement('figure');
        fig.className = 'lightbox'; fig.setAttribute('role', 'dialog'); fig.setAttribute('aria-modal', 'true'); fig.setAttribute('aria-label', g.alt);
        fig.innerHTML = html`<button aria-label="Close image">×</button><div><img src="${g.full || g.src}" alt="${g.alt}">${g.caption ? html`<figcaption>${g.caption}</figcaption>` : ''}</div>`.toString();
        const close = () => { fig.remove(); document.removeEventListener('keydown', onKey); b.focus(); };
        const onKey = (ev) => ev.key === 'Escape' && close();
        fig.addEventListener('click', close); document.addEventListener('keydown', onKey);
        document.body.appendChild(fig); fig.querySelector('button').focus();
      });
    },
  };
}
