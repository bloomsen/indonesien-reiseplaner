// Service Worker: App offline verfügbar machen, besuchte Kartenkacheln zwischenspeichern.
const VERSION = 'v23';
const APP_CACHE = 'reiseplan-app-' + VERSION;
const TILE_CACHE = 'reiseplan-tiles';
const APP_FILES = [
  './', 'index.html', 'styles.css', 'data.js', 'app.js', 'manifest.webmanifest',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts/main_font.woff',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];
const MAX_TILES = 1500;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(APP_CACHE);
    // cache: 'reload' umgeht den HTTP-Cache des Browsers (GitHub Pages cached Dateien ca. 10 Minuten)
    await c.addAll(APP_FILES.map(f => new Request(f, { cache: 'reload' })));
    // Fotos aus data.js zusätzlich vorab laden (Fehler hier sollen die Installation nicht stoppen)
    try {
      const txt = await (await fetch('data.js', { cache: 'reload' })).text();
      const imgs = [...new Set(txt.match(/img\/[\w-]+\.jpg/g) || [])];
      await Promise.all(imgs.map(u => c.add(u).catch(() => {})));
    } catch (err) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith('reiseplan-app-') && k !== APP_CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

async function trimTiles() {
  const c = await caches.open(TILE_CACHE);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Ortssuche immer live
  if (url.hostname.includes('nominatim')) return;

  // Kartenkacheln: Cache zuerst, sonst Netz und merken
  if (url.hostname.endsWith('tile.openstreetmap.org')) {
    e.respondWith(caches.open(TILE_CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); trimTiles(); }
      return res;
    }));
    return;
  }

  // App-Dateien: Netz zuerst (damit Updates ankommen), offline aus dem Cache
  e.respondWith(
    fetch(req, url.origin === location.origin ? { cache: 'no-cache' } : undefined).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(APP_CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
