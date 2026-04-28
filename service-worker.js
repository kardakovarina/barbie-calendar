const CACHE_NAME = "barbie-calendar-v1";

const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png"
];

// установка
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES);
    })
  );
});

// офлайн загрузка
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cacheRes => {
      return cacheRes || fetch(e.request);
    })
  );
});