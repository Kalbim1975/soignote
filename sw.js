/* Soignote : service worker
   - Page (index.html) en « réseau d'abord » : la dernière version est toujours chargée si le téléphone a du réseau,
     la copie en cache ne sert qu'hors connexion.
   - Fichiers fixes (manifest, icônes, polices) en « cache d'abord ».
   - À chaque nouvelle version : changer VERSION ci-dessous. Les anciens caches sont supprimés automatiquement. */
const VERSION = "soignote-v28-2026-12-25";
const CORE = ["./", "index.html", "boot.js", "saisie.js", "app.js", "prescriptions.js", "smur-med.js", "smur-proto.js", "smur-flows.js", "gds.js", "abbr.js", "resp.js", "resp-modes.js", "ecg-ions.js", "memos.js", "rythmes.js", "train.js", "glasgow.js", "gsap.min.js", "ocr/tesseract.min.js", "ocr/worker.min.js", "ocr/tesseract-core-simd-lstm.wasm.js", "ocr/eng.traineddata.gz", "fonts/fonts.css", "fonts/gabarito-latin-wght-normal.woff2", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/atkinson-hyperlegible-latin-400-italic.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-600-normal.woff2", "manifest.webmanifest", "icon-192.png", "icon-180.png", "icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => Promise.all(CORE.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => {}))))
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
  // "no-cache" : revérifie auprès du serveur, sinon une nouvelle version peut rester invisible 10 minutes.
  if (req.mode === "navigate" || (url.origin === location.origin && url.pathname.endsWith(".html"))) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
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
      fetch(req, { cache: "no-cache" })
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

  // Fichiers fixes du site (polices comprises, hébergées localement) : cache d'abord, mis en cache au premier passage.
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
