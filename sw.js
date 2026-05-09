const CACHE_NAME = 'notes-v1';
const ASSETS = ['./index.html'];

// Install: Cache the files
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

// Fetch: Serve from cache if offline
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
// Basic Service Worker (sw.js)
self.addEventListener('fetch', (event) => {
  // This allows the app to intercept network requests
  event.respondWith(fetch(event.request));
});
