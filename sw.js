const CACHE_NAME = "astrolinke-v7";
const ROOT = new URL("./", self.location.href);
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./site.css?v=7", "./site.js?v=7", "./language.js"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("astrolinke-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  if (request.mode === "navigate") {
    if (url.pathname !== ROOT.pathname && url.pathname !== new URL("index.html", ROOT).pathname) return;
    event.respondWith(fetch(request).then(response => {
      if (response.ok && (url.pathname === ROOT.pathname || url.pathname === new URL("index.html", ROOT).pathname)) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(new URL("index.html", ROOT), copy)));
      }
      return response;
    }).catch(async () => (await caches.match(new URL("index.html", ROOT))) || Response.error()));
    return;
  }
  if (!ASSETS.some(asset => new URL(asset, ROOT).href === url.href)) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
