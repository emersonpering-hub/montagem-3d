// Guarda o app no celular para abrir sem internet (só em endereços https).
const CACHE = 'montagem3d-v1';
const ARQS = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.endsWith('projeto.json')) return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
