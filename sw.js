const CACHE_NAME = "catalogo-v4"; // cambiado de v3 a v4 para que todos los celulares se actualicen

const ARCHIVOS = [
  "index.html",
  "style.css",
  "script.js",
  "productos.js",
  "manifest.json",
  "icon.svg"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((nombres) =>
      Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      )
    )
  );
  self.clients.claim();
});

// Para TODOS los archivos: primero intenta internet (versión nueva),
// y si no hay conexión usa la copia guardada.
self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;

  evento.respondWith(
    fetch(evento.request, { cache: "no-cache" }) // no usar la copia vieja del navegador
      .then((respuestaFresca) => {
        const copia = respuestaFresca.clone(); // se copia ANTES de devolverla
        caches.open(CACHE_NAME).then((cache) => cache.put(evento.request, copia));
        return respuestaFresca;
      })
      .catch(() =>
        caches.match(evento.request, { ignoreSearch: true }).then(
          (guardada) => guardada || caches.match("index.html")
        )
      )
  );
});
