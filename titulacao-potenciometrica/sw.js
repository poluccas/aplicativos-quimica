/* Mantém o app disponível sem internet. Com internet, sempre busca a versão mais nova. */
const CACHE = 'titulacao-v4';
const ARQUIVOS = [
  './', 'index.html', 'manifest.webmanifest', 'vendor/chart.umd.js', 'logo-unifal.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  '../assets/identidade.css'
];
const ESPERA_MS = 3000;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(ARQUIVOS.map(a => c.add(new Request(a, {cache:'reload'})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const rede = fetch(req, {cache:'no-cache'}).then(r => {
      if (r.ok) cache.put(req, r.clone());
      return r;
    });
    const guardado = await cache.match(req, {ignoreSearch:true})
      || (req.mode === 'navigate' ? await cache.match('index.html') : undefined);
    if (!guardado) return rede;
    // Sinal fraco no laboratório: depois de alguns segundos, usa a cópia guardada.
    const limite = new Promise(ok => setTimeout(() => ok(guardado), ESPERA_MS));
    return Promise.race([rede.catch(() => guardado), limite]);
  })());
});
