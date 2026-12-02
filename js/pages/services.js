import { html } from '../lib/dom.js';
import { api } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { serviceCard, empty, pageHero } from '../components/cards.js';

export default async function services() {
  const data = await api.get('/api/public/services').catch(() => ({ items: [] }));
  return {
    title: 'Services', description: 'Web application development, business management systems, e-commerce and website development by Almuazzin Tech.',
    html: html`${pageHero({ eyebrow: 'Services', title: 'Software built around real problems', lead: 'Everything we offer is designed to be fast, dependable and easy for your team to use.' })}
    <section class="section"><div class="container">
      ${data.items.length ? html`<div class="grid grid--2">${data.items.map(serviceCard)}</div>` : empty('No services published yet')}
      <div class="cta reveal" style="margin-top:var(--s-8)"><h2>Not sure which service you need?</h2><p>Describe the problem. We will recommend the simplest solution that works.</p>
        <a href="/start-a-project" class="btn btn--light">Discuss Your Project ${icon('arrow', 'class="arrow"')}</a></div></div></section>`,
  };
}
