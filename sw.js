const CACHE_NAME = "catalogo-v2";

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
});

// Borra cachés viejas cuando se activa una versión nueva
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
});

self.addEventListener("fetch", (evento) => {
  // Para productos.js: primero internet, y si falla, la copia guardada
  if (evento.request.url.includes("productos.js")) {
    evento.respondWith(
      fetch(evento.request)
        .then((respuestaFresca) => {
          // Actualiza la copia guardada con la nueva versión
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(evento.request, respuestaFresca.clone());
          });
          return respuestaFresca;
        })
        .catch(() => caches.match(evento.request))
    );
    return;
  }

  // Para el resto de los archivos: como antes, primero la copia guardada
  evento.respondWith(
    caches.match(evento.request).then((respuestaGuardada) => {
      return respuestaGuardada || fetch(evento.request);
    })
  );
});