/* POS Pro service worker — lets the app open with no internet */
const VERSION = 'pospro-3.25.10-1';
const SHELL = ['./', './index.html', './firebase.js', './zxing.js', './firebase-config.js', './vendor-config.js', './terms.js', './brand/qyntrix-mark.png', './download/guide-data.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  .then(c => Promise.all(SHELL.map(u => fetch(u, { cache: 'no-cache' }).then(r => r.ok && c.put(u, r)).catch(() => { }))))   // one missing file must not block the update
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;          // Firebase traffic goes straight to the network
  // network first (so updates arrive), cache as fallback when offline
  // always ask the server first (bypassing the browser cache) so a new deploy shows up at once
  const net = req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' });
  e.respondWith(net.then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); }
    return res;
  }).catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
