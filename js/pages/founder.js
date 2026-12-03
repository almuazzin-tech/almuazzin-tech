import { html } from '../lib/dom.js';
import { api, getSite } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { markdown } from '../components/markdown.js';
import { pageHero } from '../components/cards.js';
import { founderPhoto, cvButton } from '../components/founder.js';

const list = (title, items) => (items?.length ? html`<div class="fact reveal"><h3>${title}</h3><ul>${items.map((x) => html`<li>${x}</li>`)}</ul></div>` : '');
const chip = 'color:var(--ink-900);background:#fff;border-color:var(--line)';

export default async function founder() {
  const [f, site] = await Promise.all([api.get('/api/public/founder'), getSite()]);
  const c = site?.contact || {};
  return {
    title: f.name ? `${f.name} - ${f.title}` : 'Founder', description: f.bio?.slice(0, 160),
    html: html`${pageHero({ eyebrow: 'Founder profile', title: f.name || 'Founder & Software Developer', lead: f.name ? f.title : '' })}
    <section class="section"><div class="container"><div class="founder"><div class="reveal">${founderPhoto(f)}</div>
      <div class="reveal" style="--d:100ms">
        ${f.bio ? html`<p class="bio" style="font-size:var(--fs-2);line-height:1.7;color:#2a3a5e">${f.bio}</p>` : html`<div class="notice">The founder's full profile is being written. Check back soon, or get in touch directly.</div>`}
        <div class="btn-row" style="margin-top:var(--s-5)"><a href="/start-a-project" class="btn">Discuss Your Project ${icon('arrow', 'class="arrow"')}</a>${cvButton(f, true)}</div>
        <div class="social" style="margin-top:var(--s-5)">
          ${c.whatsapp_url ? html`<a style="${chip}" href="${c.whatsapp_url}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${icon('whatsapp')}</a>` : ''}
          ${c.email ? html`<a style="${chip}" href="mailto:${c.email}" aria-label="Email">${icon('mail')}</a>` : ''}
          ${f.links.map((l) => html`<a style="${chip};width:auto;padding:0 1rem;font-weight:700;font-size:.9rem" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)}
          ${(site?.socials || []).map((s) => html`<a style="${chip}" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">${icon(s.key)}</a>`)}</div></div></div>
      ${f.background ? html`<div class="block reveal" style="margin-top:var(--s-8)"><h2>Background &amp; journey</h2>${markdown(f.background)}</div>` : ''}
      <div class="facts">${list('Education & qualifications', f.education)}${list('Institutions attended', f.institutions)}${list('Professional experience', f.experience)}${list('Projects & achievements', f.achievements)}${list('Professional interests', f.interests)}
        ${f.skills.length ? html`<div class="fact reveal"><h3>Technical skills</h3><div class="skills">${f.skills.map((s) => html`<span>${s}</span>`)}</div></div>` : ''}</div>
      ${(f.photo || f.photos.length) ? html`<div class="block reveal" style="margin-top:var(--s-8)"><h2>Photos</h2><p class="muted">A gallery of the founder and the journey behind Almuazzin Tech.</p><div class="gallery founder-photo-gallery">${(f.photo ? [{src:f.photo.src,alt:f.photo_alt || f.name || 'Founder',caption:'Founder of Almuazzin Tech'}, ...f.photos] : f.photos).map((g) => html`<figure class="founder-gallery-item"><img src="${g.src}" width="${g.width || 960}" height="${g.height || 720}" alt="${g.alt}" loading="lazy" decoding="async" ${g.position ? `style="object-position:${g.position}"` : ''}>${g.caption ? html`<figcaption class="muted">${g.caption}</figcaption>` : ''}</figure>`)}</div></div>` : ''}
    </div></section>`,
  };
}
