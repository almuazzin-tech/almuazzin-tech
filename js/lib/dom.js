/* Tiny safe-templating helpers. Every interpolated value is HTML-escaped unless it is already a Safe
   fragment (produced by html``, raw() or a component). This is what keeps user/DB content XSS-safe. */
const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = (s) => new Safe(String(s));
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => MAP[c]);
const part = (v) => (v instanceof Safe ? v.s : Array.isArray(v) ? v.map(part).join('') : v === false || v == null ? '' : esc(v));
export function html(strings, ...vals) {
  let out = strings[0];
  vals.forEach((v, i) => { out += part(v) + strings[i + 1]; });
  return new Safe(out);
}
/** Only allow http(s), mailto, tel and same-site paths in href/src attributes. */
export const safeUrl = (u) => (/^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(String(u || '')) ? u : '#');
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const setHTML = (el, s) => { el.innerHTML = s instanceof Safe ? s.s : esc(s); };
export const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
export const safe = (fn, fallback) => { try { return fn(); } catch { return fallback; } };
export const label = (s) => String(s || '').replace(/_/g, ' ');
export const fmtDate = (iso) => (iso ? new Date(/Z|[+-]\d\d:?\d\d$/.test(iso) ? iso : iso + 'Z').toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '');
export const fmtMonth = (d) => (d ? new Date(d + 'T00:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long' }) : '');
