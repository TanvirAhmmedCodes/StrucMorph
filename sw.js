/* StrucMorph Offline Service Worker (PWA) */
var CACHE_NAME = "strucmorph-v3";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./site.webmanifest",
  "./assets/logo.svg",
  "./assets/favicon.svg",
  "./css/tokens.css",
  "./css/base.css",
  "./css/layout.css",
  "./css/components.css",
  "./css/visualizers.css",
  "./css/presenter.css",
  "./css/premium.css",
  "./css/ui2.css",
  "./css/graphics.css",
  "./css/board-draw.css",
  "./css/mobile.css",
  "./js/app.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).catch(function () {});
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      return cached || fetch(e.request).then(function (resp) {
        if (resp && resp.status === 200 && resp.type === "basic") {
          var copy = resp.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(e.request, copy); }).catch(function () {});
        }
        return resp;
      }).catch(function () { return cached; });
    })
  );
});
