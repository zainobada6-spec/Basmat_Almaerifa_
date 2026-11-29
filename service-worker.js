const CACHE_NAME = "basmat-almaerifa-pwa-v3";
const CORE_ASSETS = [
  "./", "./index.html", "./styles.css", "./app.js", "./game-engine.js", "./config.js",
  "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png",
  "./assets/logo.png", "./assets/logo-ajyal.png", "./assets/logo-siraj.jpg",
  "./assets/magazine-cover.png", "./assets/magazine-issue-1.pdf", "./assets/intro-sound.mp3"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith("basmat-almaerifa-") && key !== CACHE_NAME).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Always fetch HTML fresh so users receive the latest deployed page.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put("./index.html", response.clone()));
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match("./index.html")) || Response.error()));
    return;
  }

  const path = url.pathname;
  const isCodeOrStyle = /\.(?:css|js)$/i.test(path);
  const isStatic = /\.(?:png|jpg|jpeg|webp|svg|woff2?|ttf|mp3|pdf|webmanifest)$/i.test(path);
  if (!isCodeOrStyle && !isStatic) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (isCodeOrStyle) {
      try {
        const fresh = await fetch(request, { cache: "no-store" });
        if (fresh.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, fresh.clone()));
        return fresh;
      } catch (_) { return cached || Response.error(); }
    }
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, fresh.clone()));
      return fresh;
    } catch (_) { return Response.error(); }
  })());
});
