const CACHE_NAME = "basmat-almaerifa-pwa-v2";
const CORE_ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./game-engine.js", "./config.js",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png",
  "./assets/logo.png", "./assets/logo-ajyal.png", "./assets/logo-siraj.jpg",
  "./assets/magazine-cover.png", "./assets/intro-sound.mp3"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("./", copy));
        }
        return response;
      }).catch(async () => (await caches.match(request)) || (await caches.match("./")) || Response.error())
    );
    return;
  }

  const isStatic = /\.(?:css|js|png|jpg|jpeg|webp|svg|woff2?|ttf|mp3|pdf|webmanifest)$/i.test(url.pathname);
  if (!isStatic) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    const network = fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => cached);
    return cached || await network || Response.error();
  })());
});
