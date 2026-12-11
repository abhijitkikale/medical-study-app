// Offline shell. Bump VERSION when any file changes so phones pick up the update.
<<<<<<< HEAD
const VERSION = 'rounds-v8';
=======
const VERSION = 'rounds-v10';
>>>>>>> main
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/app.js', 'js/content.js', 'js/pages.js', 'js/ink.js',
  'img/icon.svg', 'img/icon-192.png', 'img/icon-512.png', 'img/fig-titration.png', 'img/lynn-141.jpg', 'img/lynn-143.jpg', 'img/lynn-144.jpg', 'img/lynn-145.jpg', 'img/lynn-146.jpg', 'img/jewish-02-ladder.jpg', 'img/jewish-03.jpg',
  'assets/fonts/bricolage-grotesque-latin.woff2', 'assets/fonts/bricolage-grotesque-latin-ext.woff2', 'assets/fonts/patrick-hand-400-latin.woff2', 'assets/fonts/patrick-hand-400-latin-ext.woff2',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first so a pushed update shows up right away; cache is the offline fallback.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(VERSION).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((m) => m || caches.match('index.html')))
  );
});
