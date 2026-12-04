// Bump VERSION whenever any app file changes.
const VERSION = 'trip-v16';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './config.js', './manifest.webmanifest',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
  './vendor/pdf.min.mjs', './vendor/pdf.worker.min.mjs'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// App files: use the newest version when online (so updates show on the next open),
// fall back to the saved copy when offline or the network is slow.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // trip data, weather and rates are handled by the app
  const isPage = req.mode === 'navigate';
  const key = isPage ? './index.html' : req;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const saved = await cache.match(key, { ignoreSearch: true });
    const fresh = fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    if (!saved) return fresh;
    // wait up to 3 seconds for the network, otherwise use the saved copy
    const timeout = new Promise((resolve) => setTimeout(() => resolve(saved), 3000));
    return Promise.race([fresh.catch(() => saved), timeout]);
  })());
});
