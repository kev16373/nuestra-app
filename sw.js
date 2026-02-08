const CACHE = "nuestra-app-v1";

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => {
      return cache.addAll([
        "/nuestra-app/",
        "/nuestra-app/index.html",
        "/nuestra-app/manifest.json",
        "/nuestra-app/voz.mp3",
        "/nuestra-app/icon.png"
      ]);
    })
  );
});
