// Service Worker QUANTUM RESET — генерируется при сборке (vite.config.js), список файлов подставляется автоматически.
const VERSION = 'a6f6db9fec';
const CACHE = 'qreset-' + VERSION;
const PRECACHE = [
  "/quantum-reset-pwa-live/",
  "/quantum-reset-pwa-live/assets/index-DuQIAzlR.js",
  "/quantum-reset-pwa-live/assets/index-boEK29cx.css",
  "/quantum-reset-pwa-live/audio/music/ambient_complete.m4a",
  "/quantum-reset-pwa-live/audio/music/ambient_home.m4a",
  "/quantum-reset-pwa-live/audio/sfx/complete.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_back.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_play.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_tap.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_toggle.m4a",
  "/quantum-reset-pwa-live/audio/sfx/v2/cut.m4a",
  "/quantum-reset-pwa-live/audio/sfx/v2/fire.m4a",
  "/quantum-reset-pwa-live/audio/sfx/v2/flow.m4a",
  "/quantum-reset-pwa-live/audio/sfx/v2/goodwill.m4a",
  "/quantum-reset-pwa-live/audio/sfx/v2/shield.m4a",
  "/quantum-reset-pwa-live/brand/logo-mark.svg",
  "/quantum-reset-pwa-live/brand/logo.svg",
  "/quantum-reset-pwa-live/fonts/exo2.woff2",
  "/quantum-reset-pwa-live/fonts/manrope.woff2",
  "/quantum-reset-pwa-live/fonts/montserrat-cyrillic-ext.woff2",
  "/quantum-reset-pwa-live/fonts/montserrat-cyrillic.woff2",
  "/quantum-reset-pwa-live/fonts/montserrat-latin-ext.woff2",
  "/quantum-reset-pwa-live/fonts/montserrat-latin.woff2",
  "/quantum-reset-pwa-live/icons/apple-touch-icon.png",
  "/quantum-reset-pwa-live/icons/favicon-48.png",
  "/quantum-reset-pwa-live/icons/icon-192.png",
  "/quantum-reset-pwa-live/icons/icon-512.png",
  "/quantum-reset-pwa-live/icons/maskable-512.png",
  "/quantum-reset-pwa-live/index.html",
  "/quantum-reset-pwa-live/manifest.webmanifest",
  "/quantum-reset-pwa-live/media/cards/blade-anim.webp",
  "/quantum-reset-pwa-live/media/cards/blade.mp4",
  "/quantum-reset-pwa-live/media/cards/blade.webp",
  "/quantum-reset-pwa-live/media/cards/fire-anim.webp",
  "/quantum-reset-pwa-live/media/cards/fire.mp4",
  "/quantum-reset-pwa-live/media/cards/fire.webp",
  "/quantum-reset-pwa-live/media/cards/flow-anim.webp",
  "/quantum-reset-pwa-live/media/cards/flow.mp4",
  "/quantum-reset-pwa-live/media/cards/flow.webp",
  "/quantum-reset-pwa-live/media/cards/goodwill-anim.webp",
  "/quantum-reset-pwa-live/media/cards/goodwill-hero-anim.webp",
  "/quantum-reset-pwa-live/media/cards/goodwill-hero.mp4",
  "/quantum-reset-pwa-live/media/cards/goodwill-hero.webp",
  "/quantum-reset-pwa-live/media/cards/goodwill.mp4",
  "/quantum-reset-pwa-live/media/cards/goodwill.webp",
  "/quantum-reset-pwa-live/media/cards/shield-anim.webp",
  "/quantum-reset-pwa-live/media/cards/shield.mp4",
  "/quantum-reset-pwa-live/media/cards/shield.webp",
  "/quantum-reset-pwa-live/media/splash-orb-v9-anim.webp",
  "/quantum-reset-pwa-live/media/splash-orb-v9.mp4",
  "/quantum-reset-pwa-live/media/splash-orb-v9.webp",
  "/quantum-reset-pwa-live/videos/cut.mp4",
  "/quantum-reset-pwa-live/videos/fire.mp4",
  "/quantum-reset-pwa-live/videos/flow.mp4",
  "/quantum-reset-pwa-live/videos/goodwill.mp4",
  "/quantum-reset-pwa-live/videos/shield.mp4"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter((k) => k.startsWith('qreset-') && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    // Обновление поверх старой версии: старые страницы отданы старым SW из кэша (cache-first)
    // и не умеют перезагружаться сами — перезагружаем открытые вкладки, чтобы они получили свежую сборку.
    if (old.length) {
      const cs = await self.clients.matchAll({ type: 'window' });
      await Promise.all(cs.map((c) => c.navigate(c.url).catch(() => {})));
    }
  })());
});

// iOS Safari запрашивает видео с заголовком Range — отдаём кусок из кэша (206)
async function rangeResponse(req, res) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const size = buf.byteLength;
  const start = m && m[1] ? Number(m[1]) : 0;
  const end = m && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', (e) => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // network-first: всегда свежий index.html (и для URL с query-параметрами), кэш — только офлайн
    e.respondWith((async () => {
      try {
        const res = await fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
        if (res.ok && res.status === 200) { const c = await caches.open(CACHE); await c.put('/quantum-reset-pwa-live/index.html', res.clone()); }
        return res;
      } catch (err) {
        return (await caches.match('/quantum-reset-pwa-live/index.html')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith((async () => {
    const cached = await caches.match(url.pathname);
    if (cached) return req.headers.has('range') ? rangeResponse(req, cached) : cached;
    try {
      const res = await fetch(req);
      if (res.ok && res.status === 200) { const c = await caches.open(CACHE); c.put(url.pathname, res.clone()); }
      return res;
    } catch (err) { return cached || Response.error(); }
  })());
});
