/* Site chrome: header, mobile drawer, sticky mobile bar, footer, install banner. */
import { $, html, raw, esc, safeUrl } from '../lib/dom.js';
import { icon } from '../lib/icons.js';
import { getSite } from '../lib/api.js';
import { onRoute, currentPath } from '../lib/router.js';
import { installState, promptInstall, dismissInstall, onInstallChange } from '../lib/install.js';

export const NAV = [['/', 'Home'], ['/services', 'Services'], ['/projects', 'Our Work'], ['/founder', 'Founder'], ['/about', 'About'], ['/contact', 'Contact']];
const active = (to, p) => (to === '/' ? p === '/' : p === to || p.startsWith(to + '/'));
let site = null, engaged = false, helpOpen = false;

const brand = () => raw(`<a href="/" class="brand" aria-label="Almuazzin Tech home"><img src="/logo-mark-sm.webp" width="44" height="32" alt=""><span class="brand-text"><b>ALMUAZZIN</b><span>TECH</span></span></a>`);

export const headerHTML = (p, open = false) => html`<div class="container">${brand()}
    <nav class="nav" aria-label="Main">${NAV.map(([to, l]) => html`<a href="${to}" ${active(to, p) ? 'aria-current="page"' : ''}>${l}</a>`)}</nav>
    <div class="btn-row" style="align-items:center"><a href="/start-a-project" class="btn btn--sm header-cta">Start a Project</a>
      <button class="burger" id="burger" aria-expanded="${open}" aria-controls="drawer" aria-label="${open ? 'Close menu' : 'Open menu'}"><span></span><span></span><span></span></button></div></div>`.toString();
export const drawerHTML = (p, st = installState()) => html`<nav aria-label="Mobile">${NAV.map(([to, l], i) => html`<a href="${to}" style="--i:${i}" ${active(to, p) ? 'aria-current="page"' : ''}>${l}<small>0${i + 1}</small></a>`)}</nav>
    <div class="drawer-foot"><a href="/start-a-project" class="btn">Start a Project ${icon('arrow', 'class="arrow"')}</a>
      ${st.canPrompt ? html`<button class="btn btn--ghost" data-install>${icon('download')} Install App</button>` : ''}
      ${st.iosHelp ? html`<p style="color:var(--muted-on-dark);font-size:.9rem;text-align:center">To install: tap Share, then “Add to Home Screen”.</p>` : ''}</div>`.toString();
function renderHeader() { const open = $('#drawer').classList.contains('open'); $('#header').innerHTML = headerHTML(currentPath(), open); }
function renderDrawer() { $('#drawer').innerHTML = drawerHTML(currentPath()); }
function setDrawer(open) {
  const d = $('#drawer');
  d.classList.toggle('open', open); d.inert = !open; d.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);
  $('#header').classList.toggle('is-solid', open || window.scrollY > 24);
  const b = $('#burger'); if (b) { b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
}

export const footerHTML = (site, st = installState(), helpOpen = false) => {
  const c = site?.contact || {}, year = new Date().getFullYear();
  return html`<div class="container"><div class="footer-grid">
    <div>${brand()}<p>${site?.tagline || 'Software solutions built around real problems.'}</p>
      ${site?.socials?.length ? html`<div class="social">${site.socials.map((s) => html`<a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">${icon(s.key)}</a>`)}</div>` : ''}</div>
    <div><h3>Explore</h3><ul>${NAV.map(([to, l]) => html`<li><a href="${to}">${l}</a></li>`)}</ul></div>
    <div><h3>Services</h3><ul>
      <li><a href="/services/web-application-development">Web Applications</a></li><li><a href="/services/business-management-systems">Business Systems</a></li>
      <li><a href="/services/e-commerce-websites-marketplaces">E-commerce</a></li><li><a href="/services/website-development">Websites</a></li></ul></div>
    <div><h3>Get in touch</h3><ul><li><a href="/start-a-project">Start a project</a></li>
      ${c.whatsapp_url ? html`<li><a href="${safeUrl(c.whatsapp_url)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>` : ''}
      ${c.email ? html`<li><a href="mailto:${c.email}">${c.email}</a></li>` : ''}
      ${site?.location ? html`<li>${site.maps_url ? html`<a href="${site.maps_url}" target="_blank" rel="noopener noreferrer">${site.location}</a>` : site.location}</li>` : ''}
      ${st.available ? html`<li><button class="btn btn--ghost btn--sm" style="margin-top:.5rem" data-install>${icon('download')} Install App</button>
        ${helpOpen && st.iosHelp ? html`<p style="font-size:.88rem">In Safari tap <b>Share</b>, then <b>Add to Home Screen</b>.</p>` : ''}</li>` : ''}</ul></div></div>
    <div class="footer-bottom"><span>© ${year} ${site?.footer_text || 'Almuazzin Tech. Built with purpose.'}</span><span style="display:flex;gap:1.2rem"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></span></div></div>`.toString();
};
function renderFooter() { $('#footer').innerHTML = footerHTML(site, installState(), helpOpen); }

export const mobileBarHTML = (site) => {
  const wa = site?.contact?.whatsapp_url;
  return html`<a href="/start-a-project" class="btn">Start a Project ${icon('arrow', 'class="arrow"')}</a>
    ${wa ? html`<a href="${safeUrl(wa)}" class="btn btn--wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">${icon('whatsapp')}</a>` : ''}`.toString();
};
function renderMobileBar() { $('#mobilebar').innerHTML = mobileBarHTML(site); updateMobileBar(); }
function updateMobileBar() {
  const bar = $('#mobilebar'), show = window.scrollY > 520 && !currentPath().startsWith('/start-a-project');
  bar.classList.toggle('show', show); bar.setAttribute('aria-hidden', String(!show));
  bar.querySelectorAll('a').forEach((a) => { a.tabIndex = show ? 0 : -1; });
}


export const floatingHTML = (site) => {
  const c = site?.contact || {};
  const phone = c.phone ? `tel:${c.phone_link || String(c.phone).replace(/[^+\\d]/g, '')}` : '';
  const location = site?.maps_url || '';
  return { hidden: !(phone || c.whatsapp_url || location), html: html`
    <div class="floating-contact-menu" id="floating-contact-menu" hidden>
      ${phone ? html`<a href="${phone}" aria-label="Call Almuazzin Tech">${icon('phone')}<span>Call us</span></a>` : ''}
      ${c.whatsapp_url ? html`<a href="${safeUrl(c.whatsapp_url)}" target="_blank" rel="noopener noreferrer" aria-label="Message Almuazzin Tech on WhatsApp">${icon('whatsapp')}<span>WhatsApp</span></a>` : ''}
      ${location ? html`<a href="${location}" target="_blank" rel="noopener noreferrer" aria-label="Find Almuazzin Tech location">${icon('pin')}<span>Location</span></a>` : ''}
    </div>
    <button class="floating-contact-toggle" type="button" aria-label="Open contact options" aria-expanded="false" aria-controls="floating-contact-menu">
      <span class="floating-contact-plus">+</span><span class="floating-contact-close">×</span>
    </button>`.toString() };
};
function renderFloatingContact() { const f = floatingHTML(site); $('#floating-contact').innerHTML = f.html; $('#floating-contact').hidden = f.hidden; }

function updateBanner() {
  const root = $('#installroot'), st = installState(), p = currentPath();
  const show = !st.standalone && st.mayNudge && engaged && !p.startsWith('/admin') && !p.startsWith('/start-a-project') && !(st.iosHelp && !st.iosSafari);
  if (!show) { root.innerHTML = ''; return; }
  if (root.firstChild) return;
  root.innerHTML = html`<aside class="install" role="dialog" aria-label="Install Almuazzin Tech app"><img src="/logo-mark-sm.webp" width="46" height="33" alt="">
    <div><b>Install the Almuazzin Tech app</b><span>${st.canPrompt ? 'Faster access from your home screen, and it works with a weak connection.' : 'Tap Share, then “Add to Home Screen”.'}</span></div>
    <button class="x" data-dismiss aria-label="Dismiss">×</button>
    ${st.canPrompt ? html`<button class="btn btn--sm" data-install-banner>${icon('download')} Install</button>` : ''}</aside>`.toString();
}

export async function initChrome() {
  // When the HTML for this exact URL was prerendered, header/footer/etc. are already in the page: keep them.
  const prerendered = document.body.dataset.prerendered === currentPath();
  site = await getSite();
  if (prerendered) { setDrawer(false); updateMobileBar(); } else { renderHeader(); renderDrawer(); setDrawer(false); renderFooter(); renderMobileBar(); renderFloatingContact(); }
  const pub = $('#public');
  pub.addEventListener('click', async (e) => {
    const t = e.target;
    if (t.closest('#burger')) { setDrawer(!$('#drawer').classList.contains('open')); return; }
    if (t.closest('.floating-contact-toggle')) {
      const root = $('#floating-contact'), menu = $('#floating-contact-menu'), button = t.closest('.floating-contact-toggle');
      const open = button.getAttribute('aria-expanded') !== 'true';
      menu.hidden = !open; button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close contact options' : 'Open contact options');
      root.classList.toggle('is-open', open);
      return;
    }
    if (t.closest('#drawer a')) setDrawer(false);
    if (t.closest('[data-install-banner]')) { const r = await promptInstall(); if (r === 'dismissed') dismissInstall(); return; }
    if (t.closest('[data-dismiss]')) { dismissInstall(); return; }
    if (t.closest('[data-install]')) { if (installState().canPrompt) promptInstall(); else { helpOpen = !helpOpen; renderFooter(); } }
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#drawer').classList.contains('open')) { setDrawer(false); $('#burger')?.focus(); } });
  window.addEventListener('scroll', () => { $('#header').classList.toggle('is-solid', window.scrollY > 24 || $('#drawer').classList.contains('open')); updateMobileBar(); if (window.scrollY > 900) { engaged = true; updateBanner(); } }, { passive: true });
  setTimeout(() => { engaged = true; updateBanner(); }, 12000);
  onRoute(() => { setDrawer(false); renderHeader(); renderDrawer(); updateMobileBar(); updateBanner(); });
  onInstallChange(() => { renderDrawer(); renderFooter(); updateBanner(); });
}

export function contactOptions(site, projectSlug) {
  const c = site?.contact || {};
  const link = `/start-a-project${projectSlug ? `?project=${encodeURIComponent(projectSlug)}` : ''}`;
  const hid = '<span class="tag-primary" style="visibility:hidden">.</span>';
  return html`<div class="contact-opts">
    <a href="${link}" class="copt"><span class="tag-primary">Recommended</span><i>${icon('file')}</i><b>Prepare a project enquiry</b><span>Tell us about your idea. Your message will open in WhatsApp or email for you to send.</span></a>
    ${c.whatsapp_url ? html`<a href="${safeUrl(c.whatsapp_url)}" class="copt wa" target="_blank" rel="noopener noreferrer">${raw(hid)}<i>${icon('whatsapp')}</i><b>Chat on WhatsApp</b><span>Opens WhatsApp with a message ready to send. Nothing is sent until you press send.</span></a>`
      : html`<div class="copt" aria-disabled="true" style="opacity:.55">${raw(hid)}<i>${icon('whatsapp')}</i><b>WhatsApp</b><span>Not available yet.</span></div>`}
    ${c.email ? html`<a href="mailto:${c.email}" class="copt">${raw(hid)}<i>${icon('mail')}</i><b>Email us</b><span>Opens your email app. ${c.email}</span></a>`
      : html`<div class="copt" aria-disabled="true" style="opacity:.55">${raw(hid)}<i>${icon('mail')}</i><b>Email</b><span>Not available yet.</span></div>`}
    ${c.phone ? html`<a href="tel:${c.phone_link || String(c.phone).replace(/[^+\\d]/g, '')}" class="copt">${raw(hid)}<i>${icon('phone')}</i><b>Call us</b><span>${c.phone}</span></a>` : ''}
    ${site?.location ? html`<a href="${site.maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location)}`}" class="copt" target="_blank" rel="noopener noreferrer">${raw(hid)}<i>${icon('pin')}</i><b>Our location</b><span>${site.location} · Open in Maps</span></a>` : ''}
  </div>`;
}
