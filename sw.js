const APP_PREFIX = 'pat-workspace-2027-cache-';
const CACHE_NAME = APP_PREFIX + 'v1'; // nâng v1 -> v2 khi phát hành bản mới
const APP_SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-512-maskable.png'];
// Đường dự phòng của pdf.js (chỉ dùng khi trình duyệt chặn Blob)
const CDN = ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) =>
    c.addAll(APP_SHELL).then(() => c.addAll(CDN).catch(() => {}))
  ));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names.filter((n) => n.startsWith(APP_PREFIX) && n !== CACHE_NAME).map((n) => caches.delete(n))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isShell = APP_SHELL.concat(CDN).some((p) => new URL(p, self.location).href === url.href);
  if (!isShell && req.mode !== 'navigate') return;
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => cache.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).catch(() => {
        if (req.mode === 'navigate') return cache.match('./index.html');
        return Response.error();
      });
    }))
  );
});
