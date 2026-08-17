const CACHE_NAME = "catalogo-v3";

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
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARCHIVOS);
    })
  );
  self.skipWaiting(); // <-- nuevo: activa la versión nueva sin esperar
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((nombres) => {
      return Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      );
    })
  );
  self.clients.claim(); // <-- nuevo: toma control inmediato de las páginas abiertas
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.url.includes("productos.js")) {
    evento.respondWith(
      fetch(evento.request)
        .then((respuestaFresca) => {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(evento.request, respuestaFresca.clone());
          });
          return respuestaFresca;
        })
        .catch(() => caches.match(evento.request))
    );
    return;
  }

  evento.respondWith(
    caches.match(evento.request).then((respuestaGuardada) => {
      return respuestaGuardada || fetch(evento.request);
    })
  );
});