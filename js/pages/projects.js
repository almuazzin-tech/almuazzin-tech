import { html, raw, $, $$, debounce } from '../lib/dom.js';
import { api, qs } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { currentQuery, replaceQuery } from '../lib/router.js';
import { reveal } from '../lib/reveal.js';
import { projectCard, skeletonGrid, empty, pagination, pageHero, TYPE_LABEL } from '../components/cards.js';

function results(data, filtered, error) {
  if (error) return empty("Couldn't load projects", error, html`<button class="btn" data-retry>Try again</button>`);
  if (data.items.length) return html`<div class="grid grid--3">${data.items.map(projectCard)}</div>${pagination(data.page, data.pages)}`;
  if (filtered) return empty('No projects match your search', 'Try a different keyword or remove a filter.', html`<button class="btn btn--outline" data-clear>Clear filters</button>`);
  return empty('Our first projects are coming soon', "We're preparing our case studies. Have an idea? Let's build something.", html`<a href="/start-a-project" class="btn">Start a Project</a>`);
}
const pills = (items, current, name) => html`<button class="pill" data-${name}="" aria-pressed="${!current}">All</button>${items.map(([v, l]) => html`<button class="pill" data-${name}="${v}" aria-pressed="${current === v}">${l}</button>`)}`;

export default async function projects() {
  const cats = await api.get('/api/public/categories').catch(() => ({ items: [] }));
  const q = currentQuery();
  const state = { q: q.get('q') || '', category: q.get('category') || '', type: q.get('type') || '', page: Number(q.get('page') || 1) };
  const initial = await api.get('/api/public/projects' + qs({ ...state, page: state.page > 1 ? state.page : '' })).catch((e) => ({ error: e.message }));
  const filtered = () => !!(state.q || state.category || state.type);

  return {
    title: 'Our Work', description: 'Client projects, company products, personal projects and experiments by Almuazzin Tech.',
    html: html`${pageHero({ eyebrow: 'Our work', title: "Projects we've built and are building", lead: 'Every project is labelled honestly: client work, our own products, personal projects or experiments.' })}
    <section class="section"><div class="container"><div class="toolbar">
      <div class="search" role="search">${icon('search')}<label for="psearch" class="sr-only">Search projects</label><input id="psearch" type="search" placeholder="Search projects…" value="${state.q}" autocomplete="off"></div>
      <div><div class="filter-label">Project type</div><div class="filters" id="f-type" role="group" aria-label="Filter by project type">${pills(Object.entries(TYPE_LABEL), state.type, 'type')}</div></div>
      ${cats.items.length ? html`<div><div class="filter-label">Category</div><div class="filters" id="f-cat" role="group" aria-label="Filter by category">${pills(cats.items.map((c) => [c.slug, c.name]), state.category, 'category')}</div></div>` : ''}</div>
      <p class="sr-only" id="pcount" role="status" aria-live="polite"></p>
      <div id="presults">${results(initial.error ? { items: [] } : initial, filtered(), initial.error)}</div></div></section>`,
    mount(root) {
      const box = $('#presults', root), count = $('#pcount', root);
      let seq = 0;
      async function load(scroll = false) {
        const my = ++seq;
        box.style.opacity = '.6';
        let data, error;
        try { data = await api.get('/api/public/projects' + qs({ ...state, page: state.page > 1 ? state.page : '' })); } catch (e) { error = e.message; }
        if (my !== seq) return;
        box.style.opacity = '1';
        box.innerHTML = results(data || { items: [] }, filtered(), error).toString();
        count.textContent = data ? `${data.total} projects found` : '';
        reveal(box);
        if (scroll) window.scrollTo({ top: 300, behavior: 'smooth' });
      }
      const change = (patch) => {
        Object.assign(state, patch, patch.page ? {} : { page: 1 });
        replaceQuery({ q: state.q, category: state.category, type: state.type, page: state.page > 1 ? state.page : '' });
        load();
      };
      const syncPills = (sel, key) => $$(`${sel} .pill`, root).forEach((b) => b.setAttribute('aria-pressed', String((b.dataset[key] || '') === state[key])));
      $('#psearch', root).addEventListener('input', debounce((e) => change({ q: e.target.value.trim() }), 350));
      root.addEventListener('click', (e) => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.type !== undefined && t.closest('#f-type')) { change({ type: state.type === t.dataset.type ? '' : t.dataset.type }); syncPills('#f-type', 'type'); }
        else if (t.dataset.category !== undefined && t.closest('#f-cat')) { change({ category: state.category === t.dataset.category ? '' : t.dataset.category }); syncPills('#f-cat', 'category'); }
        else if (t.dataset.page) { state.page = Number(t.dataset.page); replaceQuery({ page: state.page > 1 ? state.page : '' }); load(true); }
        else if ('retry' in t.dataset) load();
        else if ('clear' in t.dataset) { $('#psearch', root).value = ''; change({ q: '', category: '', type: '' }); syncPills('#f-type', 'type'); syncPills('#f-cat', 'category'); }
      });
    },
  };
}
