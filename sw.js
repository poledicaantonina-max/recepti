// Prvo mreža (da stižu nove verzije), a bez interneta ono što je sačuvano.
const C = "plan-ishrane-v12";
const CORE = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || r.url.includes("/rest/v1/")) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && (r.url.startsWith(self.location.origin) || r.url.includes("fonts.")||r.url.includes("images.unsplash.com"))) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
});
