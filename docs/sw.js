const C = 'makaan-hisab-v4'; // only this app's caches are ever touched; other apps on the same site keep theirs
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('makaan-hisab-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if ((r.ok && e.request.url.startsWith(self.location.origin)) || (e.request.url.includes('fonts.g') && (r.ok || r.type === 'opaque'))) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(m => m || c.match('index.html')))));
});
