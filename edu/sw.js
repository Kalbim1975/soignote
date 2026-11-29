/* Soignote édition pédagogique : service worker (page et scripts en réseau d'abord, reste en cache d'abord). */
const VERSION = "soignote-edu-v5";
const CORE = ["./", "index.html", "edu.js", "abbr.js", "resp.js", "smur-med.js", "smur-proto.js", "smur-flows.js", "manifest.webmanifest", "icon-192.png", "icon-180.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("soignote-edu-") && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url), same = url.origin === location.origin;
  if (req.mode === "navigate" || (same && /\.(html|js)$/.test(url.pathname))) {
    e.respondWith(fetch(req).then((res) => { if (res.ok) { const c = res.clone(); caches.open(VERSION).then((ca) => ca.put(req.mode === "navigate" ? "index.html" : req, c)); } return res; })
      .catch(() => caches.match(req.mode === "navigate" ? "index.html" : req, { ignoreSearch: true })));
    return;
  }
  if (!same && !/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(VERSION).then((ca) => ca.put(req, c)); } return res; })));
});
