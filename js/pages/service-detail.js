import { html } from '../lib/dom.js';
import { api } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { markdown } from '../components/markdown.js';
import { pageHero } from '../components/cards.js';

export default async function serviceDetail({ slug }) {
  const s = await api.get(`/api/public/services/${encodeURIComponent(slug)}`); // 404 -> router shows the 404 page
  return {
    title: s.meta_title || s.title, description: s.meta_description || s.summary,
    html: html`${pageHero({ crumbs: [['/services', 'Services']], eyebrow: 'Service', title: s.title, lead: s.summary })}
    <section class="section"><div class="container"><div class="detail">${markdown(s.description || s.summary)}
      <aside class="aside"><div class="aside-card"><h3>Ready to begin?</h3><p class="muted">Tell us about your project and we will reply with next steps.</p>
        <a href="/start-a-project?service=${encodeURIComponent(s.slug)}" class="btn">Start a Project ${icon('arrow', 'class="arrow"')}</a>
        <a href="/projects" class="link-arrow">See our work ${icon('arrow')}</a></div></aside></div></div></section>`,
  };
}
