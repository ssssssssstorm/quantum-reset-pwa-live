// Service Worker QUANTUM RESET — генерируется при сборке (vite.config.js), список файлов подставляется автоматически.
const VERSION = '7e2c9bed14';
const BASE_SLUG = '/quantum-reset-pwa-live/preview/'.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'root';
const CACHE_PREFIX = 'qreset-' + BASE_SLUG + '-';
const CACHE = CACHE_PREFIX + VERSION;
const PRECACHE = [
  "/quantum-reset-pwa-live/preview/",
  "/quantum-reset-pwa-live/preview/assets/index-BJOTTvBo.css",
  "/quantum-reset-pwa-live/preview/assets/index-Bj0e8JPg.js",
  "/quantum-reset-pwa-live/preview/brand/logo-mark.svg",
  "/quantum-reset-pwa-live/preview/brand/logo.svg",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-500-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-500-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-600-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-600-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-700-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/cormorant-garamond-700-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/exo2.woff2",
  "/quantum-reset-pwa-live/preview/fonts/fonts-v31.css",
  "/quantum-reset-pwa-live/preview/fonts/manrope-400-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-400-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-500-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-500-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-600-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-600-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-700-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope-700-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/manrope.woff2",
  "/quantum-reset-pwa-live/preview/fonts/montserrat-cyrillic-ext.woff2",
  "/quantum-reset-pwa-live/preview/fonts/montserrat-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/montserrat-latin-ext.woff2",
  "/quantum-reset-pwa-live/preview/fonts/montserrat-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-500-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-500-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-600-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-600-latin.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-700-cyrillic.woff2",
  "/quantum-reset-pwa-live/preview/fonts/unbounded-700-latin.woff2",
  "/quantum-reset-pwa-live/preview/icons/apple-touch-icon.png",
  "/quantum-reset-pwa-live/preview/icons/favicon-48.png",
  "/quantum-reset-pwa-live/preview/icons/icon-192.png",
  "/quantum-reset-pwa-live/preview/icons/icon-512.png",
  "/quantum-reset-pwa-live/preview/icons/maskable-512.png",
  "/quantum-reset-pwa-live/preview/index.html",
  "/quantum-reset-pwa-live/preview/manifest.webmanifest",
  "/quantum-reset-pwa-live/preview/media/splash-orb-v24-anim.webp",
  "/quantum-reset-pwa-live/preview/media/splash-orb-v24.webp"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.startsWith('/quantum-reset-pwa-live/preview/')) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const c = await caches.open(CACHE);
          c.put(req, fresh.clone()).catch(() => {});
        }
        return fresh;
      } catch {
        const c = await caches.open(CACHE);
        return (await c.match(req)) || (await c.match('/quantum-reset-pwa-live/preview/index.html')) || (await c.match('/quantum-reset-pwa-live/preview/'));
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok && fresh.status === 200) {
        c.put(req, fresh.clone()).catch(() => {});
      }
      return fresh;
    } catch {
      return new Response('', { status: 503, statusText: 'Offline' });
    }
  })());
});
