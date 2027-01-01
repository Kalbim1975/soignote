/* Soignote : service worker
   - Page (index.html) en « réseau d'abord » : la dernière version est toujours chargée si le téléphone a du réseau,
     la copie en cache sert hors connexion, ou si le réseau ne répond pas en 3 secondes.
   - Fichiers fixes (manifest, icônes, polices) en « cache d'abord ».
   - À chaque nouvelle version : changer VERSION ci-dessous. Les anciens caches sont supprimés automatiquement. */
const VERSION = "soignote-v34-2027-01-01";
// Indispensable pour ouvrir l'application sans réseau : environ 1 Mo.
const CORE = ["./", "index.html", "boot.js", "saisie.js", "app.js", "prescriptions.js", "cours.js", "smur-med.js", "smur-proto.js", "smur-flows.js", "gds.js", "abbr.js", "resp.js", "resp-modes.js", "ecg-ions.js", "memos.js", "rythmes.js", "train.js", "glasgow.js", "gsap.min.js", "fonts/fonts.css", "fonts/gabarito-latin-wght-normal.woff2", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/atkinson-hyperlegible-latin-400-italic.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-600-normal.woff2", "manifest.webmanifest"];
// Lecture de photo et icônes : plusieurs Mo, chargés ensuite. Ils ne doivent jamais retarder l'usage sans réseau.
const EXTRA = ["ocr/tesseract.min.js", "ocr/worker.min.js", "ocr/tesseract-core-simd-lstm.wasm.js", "ocr/eng.traineddata.gz", "icon-192.png", "icon-180.png", "icon-512.png"];

/* L'application doit s'ouvrir sans réseau. Une nouvelle version ne remplace l'ancienne que si tous ses fichiers
   indispensables sont enregistrés : si le réseau lâche en route, l'ancienne copie complète reste en service. */
const store = (cache, url) => cache.add(new Request(url, { cache: "reload" }));
const ANY = { ignoreSearch: true, ignoreVary: true };
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then(async (cache) => {
        await Promise.all(CORE.map((url) => store(cache, url)));
        for (const url of EXTRA) { // déjà présents dans la version précédente : on les garde
          const old = await caches.match(url, ANY);
          if (old) await cache.put(url, old).catch(() => {});
        }
      })
      .then(() => self.skipWaiting())
      .catch(async (e) => { await caches.delete(VERSION); throw e; })
  );
});

/* La page demande si tout est prêt sans réseau. On répare ce qui manque (iOS peut effacer des fichiers), puis on répond. */
const missing = async (cache, list) => {
  const has = await Promise.all(list.map((url) => cache.match(url, ANY)));
  return list.filter((_, i) => !has[i]);
};
self.addEventListener("message", (event) => {
  const port = event.ports && event.ports[0];
  if (!port || event.data !== "etat") return;
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.all((await missing(cache, CORE)).map((url) => store(cache, url).catch(() => {})));
    port.postMessage({ version: VERSION, manque: (await missing(cache, CORE)).length });
    for (const url of await missing(cache, EXTRA)) await store(cache, url).catch(() => {});
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("soignote-v") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Réseau d'abord, avec une limite de temps : un Wi-Fi connecté mais muet ne doit pas laisser un écran blanc.
   Passé le délai, ou si le serveur répond une erreur, la copie enregistrée est servie ; sans copie, on attend le réseau.
   Dès qu'un fichier vient de la copie, les scripts suivants aussi (pendant une minute) : pas d'attente en chaîne ni de mélange de versions. */
const PAGE_MS = 3000, SCRIPT_MS = 5000, SLOW_MS = 60000;
let slowUntil = 0;
async function networkFirst(req, key, ms, isPage) {
  const saved = async () => (await caches.match(key, ANY)) || (isPage ? caches.match("./", ANY) : undefined);
  if ((!isPage && Date.now() < slowUntil) || self.navigator.onLine === false) {
    const hit = await saved();
    if (hit) return hit;
  }
  const stop = new AbortController();
  let late = false, timer;
  // "no-cache" : revérifie auprès du serveur, sinon une nouvelle version peut rester invisible 10 minutes.
  const net = fetch(req, { cache: "no-cache", signal: stop.signal }).then(async (res) => {
    const copy = res.clone(), body = await copy.blob(); // réponse complète, pas seulement son début
    if (res.ok && !late) {
      const c = await caches.open(VERSION);
      await c.put(key, new Response(body, { status: res.status, headers: res.headers })).catch(() => {});
    }
    return res;
  });
  const quick = await Promise.race([net.catch(() => null), new Promise((ok) => { timer = setTimeout(ok, ms, null); })]);
  clearTimeout(timer);
  if (quick && quick.ok) {
    if (isPage) slowUntil = 0;
    return quick;
  }
  const hit = await saved();
  if (!hit) return net;
  late = true;
  slowUntil = Date.now() + SLOW_MS;
  net.catch(() => {});
  stop.abort(); // libère la connexion bloquée
  return hit;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Page de l'application.
  if (req.mode === "navigate" || (url.origin === location.origin && url.pathname.endsWith(".html"))) {
    event.respondWith(networkFirst(req, "index.html", PAGE_MS, true));
    return;
  }

  // Données et scripts du site (guide SMUR…).
  if (url.origin === location.origin && url.pathname.endsWith(".js")) {
    event.respondWith(networkFirst(req, req, SCRIPT_MS, false));
    return;
  }

  // Fichiers fixes du site (polices comprises, hébergées localement) : cache d'abord, mis en cache au premier passage.
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req, ANY).then((hit) => {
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
