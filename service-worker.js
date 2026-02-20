const CACHE_NAME = 'lokomotiv-v4'; // Сменяме версията, за да се изчисти стария кеш
const STATIC_FILES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Ако заявката е към API-то на Локо, НЕ я взимай от кеша, а директно от интернет
  if (url.hostname.includes('fclokomotivsofia.bg') || url.hostname.includes('allorigins')) {
    event.respondWith(fetch(event.request));
  } else {
    // За картинките и дизайна - ползвай кеша
    event.respondWith(
      caches.match(event.request).then(response => response || fetch(event.request))
    );
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => key !== CACHE_NAME ? caches.delete(key) : null)
    ))
  );
});