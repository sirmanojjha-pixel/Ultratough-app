const CACHE="ultratough-v1";const FILES=["./","./index.html","./manifest.webmanifest","./assets/icon.svg","./assets/ultratough-logo.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));