// Offline support: the app shell is saved on install; site data is fresh when online,
// last copy when offline; pictures are kept after the first view.
const SHELL = 'alhikmah-shell-v1';
const PICS = 'alhikmah-pics-v1';
const FILES = ['./', 'index.html', 'styles.css?v=1', 'app.js?v=1', 'manifest.webmanifest', 'data/site.json',
  'img/logo-wide.png', 'img/logo-wide-dark.png', 'img/logo-square.png', 'icons/apple-touch-icon.png', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => ![SHELL, PICS].includes(k)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Network first, so updates show at once; saved copy when offline.
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: url.pathname.endsWith('site.json') }).then((r) => r || caches.match('index.html'))));
  } else if (req.destination === 'image') {
    e.respondWith(caches.open(PICS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      c.put(req, res.clone()); return res;
    }))));
  }
});
