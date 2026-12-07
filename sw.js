// Keeps the app opening when offline: fresh from the network when possible, cached copy otherwise.
const C = 'pocket-ledger-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin !== location.origin && u.hostname !== 'www.gstatic.com' && !u.hostname.endsWith('googleapis.com')) return;
  if (u.hostname.endsWith('googleapis.com') && u.hostname !== 'fonts.googleapis.com') return; // live data: never cache
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
