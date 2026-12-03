/* Static data adapter: keeps the original page modules while removing every backend/API dependency. */
import { SERVICES, PROJECTS, PROJECT_CATEGORIES } from '../site-data.js';

const config = () => window.SITE_CONFIG || {};
const lines = (value) => Array.isArray(value) ? value : String(value || '').split(/\r?\n/).map((s) => s.replace(/^\s*[-•]\s*/, '').trim()).filter(Boolean);
const digits = (v) => String(v || '').replace(/[^\d+]/g, '');
const mapsUrl = () => {
  const g = config().coordinates || {};
  if (g.lat && g.lng) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${g.lat},${g.lng}`)}`;
  return config().location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config().location)}` : null;
};
const whatsappUrl = () => {
  const c = config().contact || {};
  const number = String(c.whatsappNumber || '').replace(/\D/g, '');
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(c.whatsappMessage || 'Hello Almuazzin Tech, I would like to discuss a project.')}` : null;
};

export function getSite() {
  const c = config();
  return Promise.resolve({
    site_name: c.siteName || 'Almuazzin Tech',
    tagline: c.tagline || '',
    hero_headline: c.heroHeadline || '',
    hero_description: c.heroDescription || '',
    location: c.location || '',
    maps_url: mapsUrl(),
    footer_text: c.footerText || '',
    seo_title: c.seo?.title || '',
    seo_description: c.seo?.description || '',
    contact: {
      email: c.contact?.email || null,
      phone: c.contact?.phone || null,
      phone_link: c.contact?.phoneLink || digits(c.contact?.phone) || null,
      whatsapp_url: whatsappUrl()
    },
    socials: Object.entries(c.socials || {}).filter(([, url]) => /^https:\/\//i.test(url || '')).map(([key, url]) => ({
      key, url, label: ({ github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', x: 'X', facebook: 'Facebook' })[key] || key
    })),
    has_cv: Boolean(c.founder?.cvPublished && c.founder?.cvUrl),
    options: {
      budgets: ['Not sure yet', 'Under ₦200,000', '₦200,000 – ₦500,000', '₦500,000 – ₦1,000,000', '₦1,000,000 – ₦3,000,000', 'Above ₦3,000,000'],
      timelines: ['Flexible', 'Within 1 month', '1 – 3 months', '3 – 6 months', '6+ months']
    }
  });
}

function founderData() {
  const f = config().founder || {};
  return {
    name: f.name || '', title: f.title || 'Founder & Software Developer', bio: f.bio || '',
    background: f.background || '', education: lines(f.education), institutions: lines(f.institutions),
    experience: lines(f.experience), skills: lines(f.skills), achievements: lines(f.achievements),
    interests: lines(f.interests), links: Array.isArray(f.links) ? f.links : [],
    photo: f.photo ? { src: f.photo } : null, photo_alt: f.photoAlt || f.name || 'Founder',
    photos: Array.isArray(f.photos) ? f.photos.filter((p) => p && p.src).map((p) => ({
      src: p.src, alt: p.alt || f.photoAlt || f.name || 'Founder', caption: p.caption || '',
      width: Number(p.width) || 960, height: Number(p.height) || 720, position: /^[a-z0-9% .-]{1,30}$/i.test(p.position || '') ? p.position : ''
    })) : [], has_cv: Boolean(f.cvPublished && f.cvUrl), cv_url: f.cvPublished && f.cvUrl ? f.cvUrl : ''
  };
}

function projectList(url) {
  const u = new URL(url, location.origin), q = u.searchParams;
  let items = [...PROJECTS];
  const term = (q.get('q') || '').toLowerCase();
  if (term) items = items.filter((p) => `${p.name} ${p.summary}`.toLowerCase().includes(term));
  if (q.get('category')) items = items.filter((p) => p.category?.slug === q.get('category'));
  if (q.get('type')) items = items.filter((p) => p.type === q.get('type'));
  if (q.get('featured') === '1') items = items.filter((p) => p.featured);
  const size = Math.max(1, Math.min(24, Number(q.get('size') || 9)));
  const page = Math.max(1, Number(q.get('page') || 1));
  const total = items.length, pages = Math.max(1, Math.ceil(total / size));
  return { items: items.slice((page - 1) * size, page * size), page, size, total, pages };
}

export const api = {
  async get(path) {
    if (path === '/api/public/site') return getSite();
    if (path === '/api/public/services') return { items: SERVICES.map(({ slug, title, summary, icon }) => ({ slug, title, summary, icon })) };
    if (path.startsWith('/api/public/services/')) {
      const slug = decodeURIComponent(path.split('/').pop());
      const item = SERVICES.find((s) => s.slug === slug);
      if (!item) throw Object.assign(new Error('Service not found.'), { status: 404 });
      return { ...item };
    }
    if (path === '/api/public/categories') return { items: PROJECT_CATEGORIES };
    if (path.startsWith('/api/public/projects?')) return projectList(path);
    if (path === '/api/public/projects') return projectList(path);
    if (path.startsWith('/api/public/projects/')) {
      const slug = decodeURIComponent(path.split('/').pop());
      const item = PROJECTS.find((p) => p.slug === slug);
      if (!item) throw Object.assign(new Error('Project not found.'), { status: 404 });
      return { gallery: [], features: [], technologies: [], related: [], ...item };
    }
    if (path === '/api/public/founder') return founderData();
    if (path.startsWith('/api/public/pages/')) {
      const key = path.split('/').pop();
      if (key === 'about') return { content: config().aboutContent || '', reviewed: false };
      if (key === 'privacy') return { content: config().privacyContent || '', reviewed: false };
      if (key === 'terms') return { content: config().termsContent || '', reviewed: false };
      return { content: '', reviewed: false };
    }
    throw Object.assign(new Error('This feature is not available on the static website.'), { status: 404 });
  },
  async post() {
    throw new Error('This website has no backend. Use the WhatsApp or email enquiry option instead.');
  }
};

export const qs = (obj) => {
  const p = new URLSearchParams();
  Object.entries(obj).forEach(([k, v]) => v !== '' && v != null && p.set(k, v));
  const s = p.toString();
  return s ? `?${s}` : '';
};
let sitePromise;
export const refreshSite = () => { sitePromise = null; };
