import { html, raw } from '../lib/dom.js';
import { api, getSite } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { serviceCard, projectCard, skeletonGrid, empty } from '../components/cards.js';
import { contactOptions } from '../components/chrome.js';
import { founderSection } from '../components/founder.js';

const STEPS = [
  ['Understand', 'We listen first. What problem are you solving, who uses it, and what does success look like?'],
  ['Plan', 'A clear scope, a sensible timeline and an honest quote before any code is written.'],
  ['Build', 'We build in small steps you can review, so there are no surprises at the end.'],
  ['Launch & support', 'We deploy, train you to use it and stay available when something needs attention.'],
];
const CURVES = raw(`<div class="hero-curves" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none"><defs>
  <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f6bff" stop-opacity="0"/><stop offset=".5" stop-color="#2b86ff"/><stop offset="1" stop-color="#19d3ff" stop-opacity="0"/></linearGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <g filter="url(#blur)" opacity=".55"><path d="M-40 140C240 60 420 -40 640 -90" stroke="url(#cg)" stroke-width="6"/><path d="M1480 790C1200 840 1040 960 820 1000" stroke="url(#cg)" stroke-width="6"/></g>
  <g opacity=".9"><path d="M-40 140C240 60 420 -40 640 -90" stroke="url(#cg)" stroke-width="1.5"/><path d="M-40 210C220 120 380 20 560 -60" stroke="url(#cg)" stroke-width="1"/><path d="M1480 790C1200 840 1040 960 820 1000" stroke="url(#cg)" stroke-width="1.5"/><path d="M1480 720C1220 770 1080 870 900 960" stroke="url(#cg)" stroke-width="1"/></g></svg></div>`);

const PIXELS = [['right:-6%;top:4%', 60, -40, '1.0s', 12], ['right:6%;top:-8%', 40, -60, '1.12s', 8], ['right:-12%;top:22%', 70, 10, '1.24s', 12], ['right:14%;top:14%', 30, -30, '1.36s', 8]];
export const heroMark = () => html`<div class="hero-mark" style="--m:url(/logo-mark.webp)"><img src="/logo-mark.webp" width="416" height="300" alt="" fetchpriority="high" decoding="async"><span class="gleam"></span>
  ${PIXELS.map(([pos, dx, dy, d, size]) => html`<span class="px" aria-hidden="true" style="${pos};width:${size}px;height:${size}px;--dx:${dx}px;--dy:${dy}px;--d:${d}"></span>`)}</div>`;

export default async function home() {
  const [site, services, featured, founder] = await Promise.all([
    getSite(),
    api.get('/api/public/services').catch(() => ({ items: [] })),
    api.get('/api/public/projects?featured=1&size=3').catch(() => ({ items: [] })),
    api.get('/api/public/founder').catch(() => null),
  ]);
  const items = services.items, projects = featured.items;
  return {
    title: '', description: site?.seo_description,
    html: html`
    <section class="hero">${CURVES}<div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="container"><div class="hero-copy"><span class="eyebrow">${site?.tagline || 'Software solutions built around real problems.'}</span>
        <h1>${site?.hero_headline || 'We Build Software That Solves Real Problems.'}</h1>
        <p class="hero-lead">${site?.hero_description || 'From web applications to business management systems, we turn ideas into practical digital solutions.'}</p>
        <div class="btn-row"><a href="/start-a-project" class="btn">Start a Project ${icon('arrow', 'class="arrow"')}</a><a href="/projects" class="btn btn--ghost">Explore Our Work</a></div>
        <div class="hero-chips" aria-label="What we build">${['Web apps', 'Business systems', 'E-commerce', 'Websites'].map((t) => html`<span class="chip"><i></i>${t}</span>`)}</div></div>
        <div class="hero-art">${heroMark()}</div></div><span class="scroll-cue" aria-hidden="true"></span></section>

    <div class="container"><div class="audience">${[['store', 'Small & medium businesses', 'Systems that replace paperwork and spreadsheets.'], ['school', 'Schools & institutions', 'Records, results, fees and attendance in one place.'], ['rocket', 'Startups & entrepreneurs', 'Turn a good idea into a working product.']]
      .map(([i, t, d], n) => html`<div class="aud reveal" style="--d:${n * 80}ms"><i>${icon(i)}</i><div><b>${t}</b><span>${d}</span></div></div>`)}</div></div>

    <section class="section" id="services"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">What we do</span><h2>Practical software for the way you work</h2><p>Four focused services, built to be fast, dependable and easy to use.</p></div>
      ${items.length ? html`<div class="grid grid--2">${items.map(serviceCard)}</div>` : empty('Services coming soon', 'Our services are being published. In the meantime, tell us what you need.')}</div></section>

    <section class="section section--white"><div class="container">
      <div class="section-head reveal"><span class="eyebrow">Selected work</span><h2>Featured projects</h2><p>Client projects, company products and our own experiments, each clearly labelled.</p></div>
      ${projects.length ? html`<div class="grid grid--3">${projects.map(projectCard)}</div><div style="margin-top:var(--s-6)"><a href="/projects" class="link-arrow">View all projects ${icon('arrow')}</a></div>`
        : empty('Projects are on the way', 'We are preparing our first case studies. Have a project in mind? You could be among the first.', html`<a href="/start-a-project" class="btn">Have an idea? Let's talk</a>`)}</div></section>

    <section class="section section--dark"><div class="glow-bg"></div><div class="container">
      <div class="section-head reveal"><span class="eyebrow">How we work</span><h2>A simple process, no surprises</h2><p>You always know what is happening and what comes next.</p></div>
      <div class="process">${STEPS.map(([t, d], i) => html`<div class="step reveal" style="--d:${i * 90}ms"><h3>${t}</h3><p>${d}</p></div>`)}</div></div></section>

    ${founderSection(founder)}

    <section class="section" style="padding-top:0"><div class="container"><div class="cta reveal"><span class="eyebrow">Have an idea?</span><h2>Let's build something that works.</h2>
      <p>Tell us what you want to achieve. We will come back with honest advice, a clear scope and a fair quote.</p>
      <a href="/start-a-project" class="btn btn--light">Start a Project ${icon('arrow', 'class="arrow"')}</a></div></div></section>
    <section class="section" style="padding-top:0"><div class="container">${contactOptions(site)}</div></section>`,
    mount() { if (site?.seo_title) document.title = site.seo_title; },
  };
}
