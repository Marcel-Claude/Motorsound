// Minimaler Service Worker: nur damit die Seite als App installierbar ist.
// Cacht nichts, holt alles frisch vom Server (am Zwischenspeicher des Browsers vorbei),
// damit Updates sofort ankommen.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', e => {
  // Videos lädt der Browser stückweise (Range-Anfragen); die gehen direkt an den Server
  if (e.request.headers.has('range') || /\.(mp4|webm|mov)$/i.test(new URL(e.request.url).pathname)) return;
  let p;
  try { p = fetch(e.request, { cache: 'no-cache' }); } catch (err) { p = fetch(e.request); }
  e.respondWith(p.catch(() => caches.match(e.request)));
});
