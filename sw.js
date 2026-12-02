// Newborough Warren Well Logger - Service Worker
// (2026-12-02) a new version fetches its files fresh ({cache:'reload'}): without it, install could copy the
// browser's HTTP-cached old index.html (GitHub Pages keeps it 10 minutes) into the new cache and keep it.
const CACHE_NAME = 'nw-well-logger-v16';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request)).catch(() => caches.match('./index.html'))
  );
});
