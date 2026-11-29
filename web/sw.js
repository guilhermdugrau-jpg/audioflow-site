/**
 * AudioFlow Service Worker v3
 * - App shell (HTML/JS/CSS/config): network-first, cache só como fallback offline
 * - API: sempre rede (nunca cacheia respostas com sessão/arquivos)
 * - Fontes: stale-while-revalidate
 *
 * v3 troca o SWR do app shell por network-first. O v2 servia um config.js
 * antigo do cache e o site ficava preso em uma API que não existe mais.
 */

const CACHE_NAME = 'audioflow-v3';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/config.js',
];

const SHELL_FILES = ['style.css', 'app.js', 'config.js'];
const HTML_FILES = ['index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        STATIC_ASSETS.map(async (url) => {
          try {
            const response = await fetch(new Request(url, { cache: 'reload' }));
            if (response.ok) await cache.put(url, response);
          } catch {
            /* offline: segue com o que já existir */
          }
        })
      );
    })()
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return;
  if (url.pathname.startsWith('/api/')) return;

  const sameOrigin = url.origin === location.origin;
  const isFont =
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com');

  if (!sameOrigin && !isFont) return;

  if (sameOrigin && SHELL_FILES.some((file) => url.pathname.endsWith(file))) {
    // config.js nunca pode vir do cache HTTP: ele define a URL da API.
    const noStore = url.pathname.endsWith('config.js');
    event.respondWith(networkFirst(event.request, noStore));
    return;
  }

  if (sameOrigin && (HTML_FILES.some((file) => url.pathname.endsWith(file)) || url.pathname === '/')) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  if (isFont) {
    event.respondWith(staleWhileRevalidate(event.request));
  }
});

async function networkFirst(request, noStore = false) {
  try {
    const response = await fetch(noStore ? new Request(request, { cache: 'no-store' }) : request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || new Response('Offline', { status: 503 });
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => null);

  if (cached) {
    network.catch(() => {});
    return cached;
  }

  const response = await network;
  return response || new Response('Offline', { status: 503 });
}
