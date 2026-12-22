// Service Worker QUANTUM RESET — генерируется при сборке (vite.config.js), список файлов подставляется автоматически.
const VERSION = '4bfe603e22';
const CACHE = 'qreset-' + VERSION;
const PRECACHE = [
  "/quantum-reset-pwa-live/",
  "/quantum-reset-pwa-live/assets/index-BvBie2QP.css",
  "/quantum-reset-pwa-live/assets/index-yzcbQbxl.js",
  "/quantum-reset-pwa-live/audio/music/ambient_complete.m4a",
  "/quantum-reset-pwa-live/audio/music/ambient_home.m4a",
  "/quantum-reset-pwa-live/audio/sfx/complete.m4a",
  "/quantum-reset-pwa-live/audio/sfx/cut_v1.m4a",
  "/quantum-reset-pwa-live/audio/sfx/cut_v2.m4a",
  "/quantum-reset-pwa-live/audio/sfx/dispose_v1.m4a",
  "/quantum-reset-pwa-live/audio/sfx/dispose_v2.m4a",
  "/quantum-reset-pwa-live/audio/sfx/goodwill.m4a",
  "/quantum-reset-pwa-live/audio/sfx/protect_v1.m4a",
  "/quantum-reset-pwa-live/audio/sfx/protect_v2.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_back.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_play.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_tap.m4a",
  "/quantum-reset-pwa-live/audio/sfx/ui_toggle.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/burn_v1.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/burn_v2.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v11.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v12.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v13.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v14.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v15.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v17.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v22.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v7.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/cut_v9.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/dispose_motion_v1.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/dispose_motion_v2.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/dispose_motion_v3.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/protect_v6.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v10.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v11.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v12.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v13.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v15.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v16.m4a",
  "/quantum-reset-pwa-live/audio/sfx/variants/wash_v17.m4a",
  "/quantum-reset-pwa-live/audio/sfx/wash.m4a",
  "/quantum-reset-pwa-live/brand/logo-mark.svg",
  "/quantum-reset-pwa-live/brand/logo.svg",
  "/quantum-reset-pwa-live/fonts/exo2.woff2",
  "/quantum-reset-pwa-live/fonts/manrope.woff2",
  "/quantum-reset-pwa-live/icons/apple-touch-icon.png",
  "/quantum-reset-pwa-live/icons/favicon-48.png",
  "/quantum-reset-pwa-live/icons/icon-192.png",
  "/quantum-reset-pwa-live/icons/icon-512.png",
  "/quantum-reset-pwa-live/icons/maskable-512.png",
  "/quantum-reset-pwa-live/index.html",
  "/quantum-reset-pwa-live/manifest.webmanifest",
  "/quantum-reset-pwa-live/media/core-loop.mp4",
  "/quantum-reset-pwa-live/media/core-poster.jpg",
  "/quantum-reset-pwa-live/media/cut-v2/bg_core.webp",
  "/quantum-reset-pwa-live/media/cut-v2/cloud.webp",
  "/quantum-reset-pwa-live/media/cut-v2/meta.json",
  "/quantum-reset-pwa-live/media/cut-v2/sword.webp",
  "/quantum-reset-pwa-live/media/cut-v3/core_plate.webp",
  "/quantum-reset-pwa-live/media/cut-v3/core_plate_sphere.webp",
  "/quantum-reset-pwa-live/media/cut-v3/katana_q.webp",
  "/quantum-reset-pwa-live/media/cut-v3/meta.json",
  "/quantum-reset-pwa-live/media/cut-v3/qsword_plasma_h.webp",
  "/quantum-reset-pwa-live/media/cut-v3/shards_burst.webp",
  "/quantum-reset-pwa-live/media/cut-v3/tentacles_left.webp",
  "/quantum-reset-pwa-live/media/cut-v4/katana_plasma.webp",
  "/quantum-reset-pwa-live/media/cut-v4/katana_plasma_h.webp",
  "/quantum-reset-pwa-live/media/cut-v4/storm_overlay.webp",
  "/quantum-reset-pwa-live/media/cut-v4/tentacles_heavy.webp",
  "/quantum-reset-pwa-live/media/cut-v7/cut_blade.mp4",
  "/quantum-reset-pwa-live/media/dispose-v4/collapse_flare.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/meta.json",
  "/quantum-reset-pwa-live/media/dispose-v4/storm_violet.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_0.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_1.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_2.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_3.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_4.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_5.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_6.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/struct_7.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/vortex.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/wraith_0.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/wraith_1.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/wraith_2.webp",
  "/quantum-reset-pwa-live/media/dispose-v4/wraith_3.webp",
  "/quantum-reset-pwa-live/media/dispose-v5/dispose_void.mp4",
  "/quantum-reset-pwa-live/media/goodwill-v2/goodwill_888.mp4",
  "/quantum-reset-pwa-live/media/protect-v4/dome.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_0.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_1.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_2.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_3.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_4.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_5.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_6.webp",
  "/quantum-reset-pwa-live/media/protect-v4/impulse_7.webp",
  "/quantum-reset-pwa-live/media/protect-v4/meta.json",
  "/quantum-reset-pwa-live/media/protect-v4/sparks_burst.webp",
  "/quantum-reset-pwa-live/media/protect-v4/storm_shield.webp",
  "/quantum-reset-pwa-live/media/protect-v6/protect_shield.mp4",
  "/quantum-reset-pwa-live/media/ui/bg_home.webp",
  "/quantum-reset-pwa-live/media/ui/bg_onboarding.webp",
  "/quantum-reset-pwa-live/media/ui/bg_splash.webp",
  "/quantum-reset-pwa-live/media/ui/ftr_cut.webp",
  "/quantum-reset-pwa-live/media/ui/ftr_flow.webp",
  "/quantum-reset-pwa-live/media/ui/ftr_shield.webp",
  "/quantum-reset-pwa-live/media/ui/ftr_void.webp",
  "/quantum-reset-pwa-live/media/ui/hdr_cut.webp",
  "/quantum-reset-pwa-live/media/ui/hdr_flow.webp",
  "/quantum-reset-pwa-live/media/ui/hdr_shield.webp",
  "/quantum-reset-pwa-live/media/ui/hdr_void.webp",
  "/quantum-reset-pwa-live/media/variants/burn/v1.mp4",
  "/quantum-reset-pwa-live/media/variants/burn/v2.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v11.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v12.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v13.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v14.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v17.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v22.mp4",
  "/quantum-reset-pwa-live/media/variants/cut/v9.mp4",
  "/quantum-reset-pwa-live/media/variants/dispose/motion_v1.mp4",
  "/quantum-reset-pwa-live/media/variants/dispose/motion_v2.mp4",
  "/quantum-reset-pwa-live/media/variants/dispose/motion_v3.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v10.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v11.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v13.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v15.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v16.mp4",
  "/quantum-reset-pwa-live/media/variants/wash/v17.mp4",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_0.webp",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_1.webp",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_2.webp",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_3.webp",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_4.webp",
  "/quantum-reset-pwa-live/media/wash-v3/cloud_5.webp",
  "/quantum-reset-pwa-live/media/wash-v3/lid.webp",
  "/quantum-reset-pwa-live/media/wash-v3/lotus.webp",
  "/quantum-reset-pwa-live/media/wash-v3/meta.json",
  "/quantum-reset-pwa-live/media/wash-v3/plate_bg.webp",
  "/quantum-reset-pwa-live/media/wash-v3/plate_closed.webp",
  "/quantum-reset-pwa-live/media/wash-v3/plate_open.webp",
  "/quantum-reset-pwa-live/media/wash-v3/ribbons.webp",
  "/quantum-reset-pwa-live/media/wash-v4/meta.json",
  "/quantum-reset-pwa-live/media/wash-v4/sludge_ring.webp",
  "/quantum-reset-pwa-live/media/wash-v4/sludge_swirl.webp",
  "/quantum-reset-pwa-live/media/wash-v4/storm.webp",
  "/quantum-reset-pwa-live/media/wash-v4/vortex.webp",
  "/quantum-reset-pwa-live/media/wash-v4/wave.webp",
  "/quantum-reset-pwa-live/media/wash-v5/wash_flow.mp4",
  "/quantum-reset-pwa-live/media/wash/body_base.webp",
  "/quantum-reset-pwa-live/media/wash/body_blue.webp",
  "/quantum-reset-pwa-live/media/wash/cloud_0.webp",
  "/quantum-reset-pwa-live/media/wash/cloud_1.webp",
  "/quantum-reset-pwa-live/media/wash/cloud_2.webp",
  "/quantum-reset-pwa-live/media/wash/cloud_3.webp",
  "/quantum-reset-pwa-live/media/wash/layers.json",
  "/quantum-reset-pwa-live/media/wash/lid_00.webp",
  "/quantum-reset-pwa-live/media/wash/lid_01.webp",
  "/quantum-reset-pwa-live/media/wash/lid_02.webp",
  "/quantum-reset-pwa-live/media/wash/lid_03.webp",
  "/quantum-reset-pwa-live/media/wash/lid_04.webp",
  "/quantum-reset-pwa-live/media/wash/lid_05.webp",
  "/quantum-reset-pwa-live/media/wash/lid_06.webp",
  "/quantum-reset-pwa-live/media/wash/lid_07.webp",
  "/quantum-reset-pwa-live/media/wash/lid_08.webp",
  "/quantum-reset-pwa-live/media/wash/lid_09.webp",
  "/quantum-reset-pwa-live/media/wash/lid_10.webp",
  "/quantum-reset-pwa-live/media/wash/lid_11.webp",
  "/quantum-reset-pwa-live/media/wash/lid_12.webp",
  "/quantum-reset-pwa-live/media/wash/lid_13.webp",
  "/quantum-reset-pwa-live/media/wash/lid_14.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_00.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_01.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_02.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_03.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_04.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_05.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_06.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_07.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_08.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_09.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_10.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_11.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_12.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_13.webp",
  "/quantum-reset-pwa-live/media/wash/lotus_14.webp"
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
