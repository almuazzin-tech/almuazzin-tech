import { html } from '../lib/dom.js';
import { api } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { markdown } from '../components/markdown.js';
import { pageHero } from '../components/cards.js';

const VALUES = [
  ['shield', 'Honest by default', 'Clear scope, honest timelines and no inflated claims. If something is not a good fit, we say so.'],
  ['code', 'Practical over fancy', 'We choose proven tools and simple designs that your team can actually use and maintain.'],
  ['users', 'Built with you', 'You work directly with the person building your system, and you see progress at every step.'],
  ['rocket', 'Fast and reliable', 'Lightweight pages that load quickly on any phone or connection, and software that keeps working.'],
];
export default async function about() {
  const data = await api.get('/api/public/pages/about').catch(() => null);
  return {
    title: 'About', description: 'Almuazzin Tech builds practical software for small businesses, schools and startups.',
    html: html`${pageHero({ eyebrow: 'About us', title: 'Software that solves practical problems', lead: 'Almuazzin Tech designs and builds web applications, business systems, online stores and websites for the people who need them.' })}
    <section class="section"><div class="container">${data?.content ? markdown(data.content) : html`<div class="prose reveal"><h2>Our purpose</h2>
      <p>Many organisations still run on paper, spreadsheets and disconnected tools. We exist to replace that friction with simple, dependable software that fits the way you already work.</p>
      <h2>Who we serve</h2><ul><li>Small and medium-sized businesses</li><li>Schools and educational institutions</li><li>Startups and entrepreneurs</li></ul>
      <p>Almuazzin Tech is a small company, and that is a strength: you deal directly with the developer, decisions are quick, and your project gets proper attention.</p></div>`}</div></section>
    <section class="section section--dark"><div class="glow-bg"></div><div class="container"><div class="section-head reveal"><span class="eyebrow">How we work</span><h2>What you can expect</h2></div>
      <div class="process" style="counter-reset:none">${VALUES.map(([i, t, d], n) => html`<div class="step reveal" style="--d:${n * 80}ms"><span class="svc-ico" style="margin-bottom:var(--s-4)">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`)}</div></div></section>
    <section class="section"><div class="container"><div class="cta reveal"><h2>Let's talk about your project.</h2><p>Share what you need and we'll reply with honest next steps.</p>
      <div class="btn-row"><a href="/start-a-project" class="btn btn--light">Start a Project ${icon('arrow', 'class="arrow"')}</a><a href="/founder" class="btn btn--ghost">Meet the founder</a></div></div></div></section>`,
  };
}
