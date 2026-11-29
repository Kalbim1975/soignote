/* Soignote : service worker
   - Page (index.html) en « réseau d'abord » : la dernière version est toujours chargée si le téléphone a du réseau,
     la copie en cache ne sert qu'hors connexion.
   - Fichiers fixes (manifest, icônes, polices) en « cache d'abord ».
   - À chaque nouvelle version : changer VERSION ci-dessous. Les anciens caches sont supprimés automatiquement. */
const VERSION = "soignote-v14-2026-11-29";
const CORE = ["./", "index.html", "smur-med.js", "smur-proto.js", "smur-flows.js", "gds.js", "abbr.js", "resp.js", "ocr/tesseract.min.js", "ocr/worker.min.js", "ocr/tesseract-core-simd-lstm.wasm.js", "ocr/eng.traineddata.gz", "manifest.webmanifest", "icon-192.png", "icon-180.png", "icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("soignote-v") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Page de l'application : réseau d'abord, cache en secours hors connexion.
  if (req.mode === "navigate" || (url.origin === location.origin && url.pathname.endsWith(".html"))) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put("index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Données et scripts du site (guide SMUR…) : réseau d'abord aussi, cache en secours.
  if (url.origin === location.origin && url.pathname.endsWith(".js")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  // Fichiers fixes du site et polices Google : cache d'abord, mis en cache au premier passage.
  const sameOrigin = url.origin === location.origin;
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !fonts) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok || res.type === "opaque") {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
