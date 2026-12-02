import { html } from '../lib/dom.js';

const COPY = {
  404: ['Page not found', "The page you're looking for doesn't exist or has been moved."],
  403: ['Access denied', "You don't have permission to view this page."],
  500: ['Something went wrong', 'An unexpected problem occurred on our side. Please try again in a moment.'],
};
export function errorPage(code = 404, message) {
  const [title, text] = COPY[code] || COPY[500];
  return {
    title: `${code} ${title}`, noindex: true,
    html: html`<div class="errpage"><div><div class="code" aria-hidden="true">${code}</div><h1>${title}</h1><p>${message || text}</p>
      <div class="btn-row"><a href="/" class="btn">Back to home</a><a href="/contact" class="btn btn--ghost">Contact us</a></div></div></div>`,
  };
}
export default () => errorPage(404);
