import { html, raw, esc, $, $$ } from '../lib/dom.js';
import { icon } from '../lib/icons.js';

const field = (k, label, control, { optional, hint } = {}) => html`
  <div class="field"><label for="f-${k}">${label} ${optional ? html`<span class="opt">(optional)</span>` : ''}</label>${control}
  ${hint ? html`<span class="hint">${hint}</span>` : ''}<span class="err" id="e-${k}" role="alert" hidden></span></div>`;
const input = (k, v = '', extra = '') => raw(`<input id="f-${k}" name="${k}" value="${esc(v)}" ${extra}>`);

/** Returns a Safe form. `data` = { mode, site, services, preset:{service, related_project, project_title} }. */
export function enquiryForm({ mode = 'project', site, services = [], preset = {} }) {
  const isProject = mode === 'project';
  const opt = (arr, sel) => arr.map((x) => html`<option value="${x.value}" ${x.value === sel ? 'selected' : ''}>${x.label}</option>`);
  return html`<div data-enquiry="${mode}"><form class="form" novalidate>
    <div class="alert alert--err" id="form-error" tabindex="-1" role="alert" hidden></div>
    <div class="row2">${field('full_name', 'Full name', input('full_name', '', 'autocomplete="name" required'))}${field('email', 'Email', input('email', '', 'type="email" autocomplete="email" inputmode="email" required'))}</div>
    <div class="row2">${field('phone', 'Phone', input('phone', '', 'type="tel" autocomplete="tel" inputmode="tel"'), { optional: true })}${field('organization', 'Organization', input('organization', '', 'autocomplete="organization"'), { optional: true })}</div>
    ${isProject ? html`<div class="row2">
      ${field('service', 'Service of interest', html`<select id="f-service" name="service"><option value="">Not sure yet</option>${opt(services.map((s) => ({ value: s.slug, label: s.title })), preset.service)}</select>`, { optional: true })}
      ${field('project_title', 'Project title or idea', input('project_title', preset.project_title || '', 'maxlength="200" placeholder="e.g. School fee management system"'))}</div>` : ''}
    ${field('message', isProject ? 'Describe your project' : 'Your message', raw('<textarea id="f-message" name="message" rows="6" maxlength="5000" required></textarea>'), { hint: isProject ? 'What problem should it solve? Who will use it?' : '' })}
    ${isProject ? html`<div class="row2">
      ${field('budget_range', 'Budget range', html`<select id="f-budget_range" name="budget_range"><option value="">Prefer to discuss</option>${(site?.options?.budgets || []).map((b) => html`<option>${b}</option>`)}</select>`, { optional: true })}
      ${field('timeline', 'Expected timeline', html`<select id="f-timeline" name="timeline"><option value="">Flexible</option>${(site?.options?.timelines || []).map((b) => html`<option>${b}</option>`)}</select>`, { optional: true })}</div>` : ''}
    <input type="hidden" name="related_project" value="${preset.related_project || ''}">
    <div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="btn-row" style="align-items:center"><button class="btn" type="submit"><span class="lbl">${isProject ? 'Prepare enquiry message' : 'Prepare message'}</span> ${icon('arrow', 'class="arrow"')}</button>
      <span class="share-note">Your message will open in WhatsApp or your email app. You will review and send it there.</span></div>
  </form></div>`;
}

export function mountEnquiryForm(root) {
  const wrap = $('[data-enquiry]', root); if (!wrap) return;
  const form = $('form', wrap), mode = wrap.dataset.enquiry;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errorBox = $('#form-error', form);
    $$('.err', form).forEach((x) => { x.hidden = true; x.textContent = ''; });
    $$('[aria-invalid]', form).forEach((x) => x.removeAttribute('aria-invalid'));
    errorBox.hidden = true;
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form).entries());
    const cfg = window.SITE_CONFIG || {};
    const contact = cfg.contact || {};
    const subject = mode === 'project' ? `Project enquiry: ${values.project_title || 'New project idea'}` : 'Website enquiry';
    const lines = [
      `Enquiry type: ${mode === 'project' ? 'Project' : 'General message'}`,
      `Name: ${values.full_name || ''}`,
      `Email: ${values.email || ''}`,
      values.phone ? `Phone: ${values.phone}` : '',
      values.organization ? `Organisation: ${values.organization}` : '',
      values.service ? `Service: ${values.service}` : '',
      values.project_title ? `Project title: ${values.project_title}` : '',
      values.budget_range ? `Budget: ${values.budget_range}` : '',
      values.timeline ? `Timeline: ${values.timeline}` : '',
      '', 'Message:', values.message || ''
    ].filter((line) => line !== '');
    const body = lines.join('\n');
    const number = String(contact.whatsappNumber || '').replace(/\D/g, '');
    let destination = '';
    if (number) {
      destination = `https://wa.me/${number}?text=${encodeURIComponent(body)}`;
    } else if (contact.email) {
      destination = `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    if (!destination) {
      errorBox.textContent = 'Contact details have not been configured yet. Please add a WhatsApp number or email address in js/site-config.js before using this form.';
      errorBox.hidden = false;
      errorBox.focus();
      return;
    }

    if (destination.startsWith('https://')) {
      const opened = window.open(destination, '_blank');
      if (!opened) window.location.href = destination;
      wrap.innerHTML = `<div class="success" role="status"><h2 style="font-size:var(--fs-4)">Your message is ready in WhatsApp.</h2><p class="muted">Review the message and press Send in WhatsApp to deliver it. Nothing has been sent or stored by this website.</p><a class="btn" href="${destination}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a></div>`;
    } else {
      window.location.href = destination;
      errorBox.textContent = 'Your email application should open with the message prepared. Review it and press Send to deliver it.';
      errorBox.hidden = false;
    }
  });
}
