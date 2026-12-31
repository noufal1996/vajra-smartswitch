const CACHE_NAME = 'vajra-smartswitch-v20';
const ASSETS = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const u = e.request.url;
  if (u.includes('/api/') || u.includes('version.json') || u.endsWith('.bin') || u.endsWith('.apk')) return;
  const isNav = e.request.mode === 'navigate' || u.endsWith('/') || u.endsWith('index.html');
  e.respondWith(
    fetch(isNav ? new Request(e.request, { cache: 'no-cache' }) : e.request).catch(() => caches.match(e.request))
  );
});
