import { html } from '../lib/dom.js';
import { api, getSite } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { safeUrl } from '../lib/dom.js';
import { enquiryForm, mountEnquiryForm } from '../components/enquiry-form.js';
import { pageHero } from '../components/cards.js';

export default async function start(_p, q) {
  const slug = q.get('project') || '';
  const [site, services, proj] = await Promise.all([
    getSite(), api.get('/api/public/services').catch(() => ({ items: [] })),
    slug ? api.get(`/api/public/projects/${encodeURIComponent(slug)}`).catch(() => null) : null,
  ]);
  const preset = { service: q.get('service') || '', related_project: proj?.slug || '', project_title: proj ? `Similar to ${proj.name}` : '' };
  const c = site?.contact || {};
  return {
    title: 'Start a Project', description: 'Tell Almuazzin Tech about your project idea and get a clear scope, timeline and quote.',
    html: html`${pageHero({ eyebrow: 'Start a project', title: 'Tell us about your idea', lead: 'A few details are enough. We will review it and reply with honest advice and next steps.' })}
    <section class="section"><div class="container form-layout"><div class="form-card reveal">
      ${proj ? html`<div class="alert alert--info" style="margin-bottom:var(--s-5)">You're enquiring about something similar to <b>${proj.name}</b>.</div>` : ''}
      ${enquiryForm({ mode: 'project', site, services: services.items, preset })}</div>
      <aside class="reveal" style="--d:100ms"><div class="aside-card"><h3>What happens next</h3><ul class="assure">
        ${['You provide a few details about the project.', 'Your message opens in WhatsApp or your email app.', 'Review the details and press Send there.', 'We can then discuss scope, timing and next steps.'].map((t) => html`<li>${icon('check')}<span>${t}</span></li>`)}</ul></div>
        ${c.whatsapp_url || c.email ? html`<div style="margin-top:var(--s-5)"><p class="muted" style="margin-bottom:var(--s-3)">Prefer to chat?</p><div class="btn-row">
          ${c.whatsapp_url ? html`<a class="btn btn--wa btn--sm" href="${safeUrl(c.whatsapp_url)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp</a>` : ''}
          ${c.email ? html`<a class="btn btn--outline btn--sm" href="mailto:${c.email}">${icon('mail')} Email</a>` : ''}</div></div>` : ''}</aside></div></section>`,
    mount: mountEnquiryForm,
  };
}
