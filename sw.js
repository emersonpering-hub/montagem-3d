// Guarda o app no celular para abrir sem internet (só em endereços https).
const CACHE = 'montagem3d-v3';
const ARQS = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== 'montagem3d-recebido').map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  // Android: arquivo compartilhado com o app (WhatsApp, Drive…).
  if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/receber-arquivo')) {
    e.respondWith((async () => {
      const dados = await e.request.formData();
      const arq = dados.get('arquivo');
      if (arq && arq.text) {
        const c = await caches.open('montagem3d-recebido');
        await c.put('recebido.json', new Response(await arq.text(), { headers: { 'Content-Type': 'application/json' } }));
      }
      return Response.redirect('./?recebido=1', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET' || e.request.url.endsWith('projeto.json')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
