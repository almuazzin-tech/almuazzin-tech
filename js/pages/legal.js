import { html } from '../lib/dom.js';
import { api } from '../lib/api.js';
import { markdown } from '../components/markdown.js';
import { pageHero } from '../components/cards.js';

const DEFAULTS = {
  privacy: `## Privacy Policy\n\nThis is a static information website. It does not create user accounts, run a database, or store enquiry form submissions.\n\n## Messages you choose to send\nIf you use an enquiry option, the website may prepare a message in WhatsApp or your email application. You review and send that message yourself. Once sent, the information is handled by the relevant messaging or email provider under its own privacy policy.\n\n## Website data\nThe static website may be delivered through its hosting provider, which may process basic technical information such as request logs for security and service operation. No analytics or advertising tracker is intentionally included in this version.\n\n## Contact\nFor privacy questions, use the contact details published on this website. This policy should be reviewed and updated to reflect the actual hosting configuration and applicable law.`,
  terms: `## Terms of Use\n\nThis website provides general information about Almuazzin Tech and its services. Content may be updated without notice.\n\n## Enquiries and projects\nUsing a contact link or preparing a message does not create a contract or an obligation for either side. Any project scope, price, timeline, deliverables and support arrangements must be agreed separately in writing.\n\n## External services\nLinks to WhatsApp, email providers, social networks and other third-party services are provided for convenience. Those services operate under their own terms and privacy policies.\n\n## Review\nThese terms should be reviewed against the company's actual practices and applicable law before being relied upon as final legal terms.`,
};

export async function legal(kind) {
  const data = await api.get(`/api/public/pages/${kind}`).catch(() => null);
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms of Use';
  return { title, description: `${title} for Almuazzin Tech.`, html: html`${pageHero({ title })}<section class="section"><div class="container">${markdown(data?.content || DEFAULTS[kind])}</div></section>` };
}
export default () => legal('privacy');
