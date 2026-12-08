// Service worker: guarda o app para funcionar offline. Mude a versão ao atualizar os arquivos.
const CACHE = "neonurse-v10";
const FILES = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "data/farmacos.js", "data/farmacos-aps.js", "data/prescricao.js", "data/filtros.js", "data/calculos.js", "data/escalas.js", "data/biblioteca.js", "data/biblioteca-2.js", "data/biblioteca-3.js", "data/biblioteca-4.js", "data/biblioteca-5.js", "data/imagens.js", "data/biblioteca-6.js", "data/doencas.js", "data/diagnosticos.js", "data/diagnosticos-2.js", "data/nicnoc.js", "data/nicnoc-2.js", "data/nicnoc-3.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // rede primeiro (pega atualizações), cache se estiver offline
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
