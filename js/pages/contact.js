import { html } from '../lib/dom.js';
import { getSite } from '../lib/api.js';
import { icon } from '../lib/icons.js';
import { contactOptions } from '../components/chrome.js';
import { enquiryForm, mountEnquiryForm } from '../components/enquiry-form.js';
import { pageHero } from '../components/cards.js';

export default async function contact() {
  const site = await getSite(), c = site?.contact || {};
  return {
    title: 'Contact', description: 'Contact Almuazzin Tech by enquiry form, WhatsApp or email.',
    html: html`${pageHero({ eyebrow: 'Contact', title: "Let's talk", lead: 'Choose whichever is easiest for you. The enquiry form prepares a message that you can review and send through WhatsApp or email.' })}
    <section class="section"><div class="container">${contactOptions(site)}
      <div class="form-layout" style="margin-top:var(--s-8)"><div class="form-card reveal"><h2 style="font-size:var(--fs-4);margin-bottom:var(--s-5)">Send a general message</h2>${enquiryForm({ mode: 'general', site })}</div>
        <aside class="aside-card reveal"><h3>Details</h3><ul class="assure">
          ${site?.location ? html`<li>${icon('pin')}${site.maps_url ? html`<a href="${site.maps_url}" target="_blank" rel="noopener noreferrer">${site.location} · Open in Maps</a>` : html`<span>${site.location}</span>`}</li>` : ''}
          ${c.email ? html`<li>${icon('mail')}<a href="mailto:${c.email}">${c.email}</a></li>` : ''}
          ${c.phone ? html`<li>${icon('phone')}<a href="tel:${c.phone_link || c.phone}">${c.phone}</a></li>` : ''}
          ${!c.email && !c.phone ? html`<li class="muted">Direct contact details will appear here soon.</li>` : ''}</ul>
          <p class="share-note">This static website does not store enquiries. Messages are sent only when you press Send in WhatsApp or your email app.</p></aside></div></div></section>`,
    mount: mountEnquiryForm,
  };
}
