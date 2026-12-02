import { html, raw, esc } from '../lib/dom.js';
import { icon } from '../lib/icons.js';

export function founderPhoto(f) {
  const p = f?.photo;
  return html`<div class="founder-photo"><div class="frame">
    ${p ? html`<img class="pic" src="${esc(p.src || '/assets/images/founder.webp')}" ${p.srcset ? raw(`srcset="${esc(p.srcset)}"`) : ''} sizes="(min-width:900px) 420px, 90vw" width="840" height="1050" alt="${f.photo_alt || f.name || 'Founder'}" loading="lazy" decoding="async">`
      : html`<img class="ph" src="/assets/images/founder.webp" width="200" height="144" alt="">`}</div>
    <span class="founder-corner"><img src="/logo-mark-sm.webp" width="40" height="29" alt=""></span></div>`;
}
export const cvButton = (f, outline = false) => (f?.has_cv && f?.cv_url ? html`<a href="${f.cv_url}" class="btn ${outline ? 'btn--outline' : ''}" download>${icon('download')} Download CV</a>` : raw(''));

export function founderSection(f) {
  const named = !!f?.name;
  const bio = f?.bio ? (f.bio.length > 420 ? f.bio.slice(0, 420).replace(/\s+\S*$/, '') + '…' : f.bio) : '';
  return html`<section class="section section--white"><div class="container founder">
    <div class="reveal">${founderPhoto(f)}</div>
    <div class="reveal" style="--d:120ms"><span class="eyebrow">Meet the founder</span>
      <h2 style="margin-top:.8rem">${named ? f.name : 'The person behind Almuazzin Tech'}</h2><p class="role">${f?.title || 'Founder & Software Developer'}</p>
      ${bio ? html`<p class="bio">${bio}</p>` : html`<p class="bio">Almuazzin Tech is a one-person software company, which means you work directly with the person who builds your system. Founder details will appear here soon.</p>`}
      ${f?.skills?.length ? html`<div class="skills" style="margin:var(--s-5) 0">${f.skills.slice(0, 8).map((s) => html`<span>${s}</span>`)}</div>` : ''}
      <div class="btn-row" style="margin-top:var(--s-5)"><a href="/founder" class="btn">Read the full profile ${icon('arrow', 'class="arrow"')}</a>${cvButton(f, true)}</div></div></div></section>`;
}
