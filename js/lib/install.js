/* PWA install state. `beforeinstallprompt` often fires before the app is ready, so this module is imported first. */
import { safe } from './dom.js';
let deferred = null, installed = false;
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
export const onInstallChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; emit(); });
window.addEventListener('appinstalled', () => { installed = true; deferred = null; emit(); safe(() => localStorage.setItem('at.installed', '1')); });

const KEY = 'at.install.dismissed', DAY = 86400000;
const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const safariLike = () => /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios|chrome|android/i.test(navigator.userAgent);

export function installState() {
  const isStandalone = standalone() || installed;
  const canPrompt = !!deferred && !isStandalone;
  const iosHelp = !isStandalone && ios();
  const at = safe(() => Number(localStorage.getItem(KEY) || 0), 0);
  const n = safe(() => Number(localStorage.getItem(KEY + '.n') || 0), 0);
  const cooldown = n >= 2 ? 60 * DAY : 14 * DAY;   // don't nag: 14 days after one dismissal, 60 after two
  return { canPrompt, iosHelp, iosSafari: iosHelp && safariLike(), standalone: isStandalone, available: canPrompt || iosHelp, mayNudge: (canPrompt || iosHelp) && (!at || Date.now() - at > cooldown) };
}
export async function promptInstall() {
  if (!deferred) return 'unavailable';
  const ev = deferred; deferred = null; emit();           // the event can only be used once
  await ev.prompt();
  const { outcome } = await ev.userChoice;                  // real success is confirmed only by `appinstalled`
  return outcome;
}
export function dismissInstall() {
  safe(() => {
    const n = Number(localStorage.getItem(KEY + '.n') || 0);
    localStorage.setItem(KEY, String(Date.now())); localStorage.setItem(KEY + '.n', String(n + 1));
  });
  emit();
}
