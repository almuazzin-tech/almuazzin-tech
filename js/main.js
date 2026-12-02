import './lib/install.js';                 // registers beforeinstallprompt before anything else
import { startRouter } from './lib/router.js';
import { initChrome } from './components/chrome.js';

document.documentElement.classList.add('js');

/* Chrome (header/footer) and the first page render in parallel. */
initChrome();
// If a page module fails to load, never leave the visitor trapped on the splash screen.
startRouter().then(dismissSplash).catch((error) => {
  console.error('Almuazzin Tech could not start:', error);
  const main = document.getElementById('main');
  if (main) main.innerHTML = '<section style="max-width:720px;margin:4rem auto;padding:2rem;color:#fff;font:16px/1.6 system-ui"><h1>We could not load the website</h1><p>Please open this static website through a local web server or its deployed website address. Then refresh the page.</p></section>';
  dismissSplash();
});
// Last-resort safety: even an unexpected startup error must not leave the splash forever.
setTimeout(() => document.getElementById('splash')?.classList.add('done'), 8000);

/* ---- Splash: keep the logo animation on screen long enough to be seen (first visit of a session),
        but never delay the real content longer than necessary. ---- */
function dismissSplash() {
  const el = document.getElementById('splash');
  if (!el) return;
  let seen = false;
  try { seen = sessionStorage.getItem('at.splash') === '1'; sessionStorage.setItem('at.splash', '1'); } catch { /* ignore */ }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const min = reduced ? 300 : seen ? 450 : 2300;
  setTimeout(() => {
    el.classList.add('ready');
    setTimeout(() => { el.classList.add('done'); setTimeout(() => el.remove(), 800); }, 380);
  }, Math.max(0, min - performance.now()));
}

/* ---- Service worker with a polite update flow ---- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      const notify = (worker) => {
        const t = document.createElement('div');
        t.className = 'toast'; t.setAttribute('role', 'status');
        t.innerHTML = '<span>A new version is ready.</span> <button style="margin-left:.8rem;background:none;border:0;color:#19d3ff;font-weight:800;cursor:pointer;font:inherit">Refresh</button>';
        t.querySelector('button').onclick = () => worker.postMessage('SKIP_WAITING');
        document.body.appendChild(t);
      };
      if (reg.waiting && navigator.serviceWorker.controller) notify(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) notify(w); });
      });
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
      setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
    } catch { /* SW unsupported or blocked; the site still works */ }
  });
}
