import { esc, raw } from '../lib/dom.js';

/* Safe, minimal markdown: paragraphs, ## / ### headings, - bullets, **bold**, [text](https://...). Never injects raw HTML. */
function inline(t) {
  let out = '', last = 0, m;
  const re = /(\*\*[^*]+\*\*)|(\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;
  while ((m = re.exec(t))) {
    out += esc(t.slice(last, m.index));
    if (m[1]) out += `<strong>${esc(m[1].slice(2, -2))}</strong>`;
    else out += `<a href="${esc(m[3])}" target="_blank" rel="noopener noreferrer">${esc(m[2].slice(1, m[2].indexOf(']')))}</a>`;
    last = m.index + m[0].length;
  }
  return out + esc(t.slice(last));
}
function blocks(text) {
  return text.replace(/\r\n/g, '\n').split(/\n{2,}/).map((block) => {
    const lines = block.split('\n'), first = lines[0];
    if (/^###\s/.test(first)) return `<h3>${inline(first.slice(4))}</h3>`;
    if (/^##\s/.test(first)) return `<h2>${inline(first.slice(3))}</h2>` + (lines.length > 1 ? blocks(lines.slice(1).join('\n')) : '');
    if (lines.every((l) => /^[-*]\s/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p>${lines.map(inline).join('<br>')}</p>`;
  }).join('');
}
export function markdown(text, cls = 'prose') {
  if (!text) return raw('');
  return raw(`<div class="${cls}">${blocks(text)}</div>`);
}
