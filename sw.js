// Le ponemos un nombre a esta versión de los archivos guardados
const CACHE_NAME = "catalogo-v1";

// Lista de archivos que queremos que funcionen offline
const ARCHIVOS = [
  "index.html",
  "style.css",
  "script.js",
  "productos.js",
  "manifest.json",
  "icon.svg"
];

// Cuando se instala el service worker, guarda una copia de todos los archivos
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARCHIVOS);
    })
  );
});

// Cuando la página pide un archivo, primero busca si ya lo tenemos guardado
self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((respuestaGuardada) => {
      return respuestaGuardada || fetch(evento.request);
    })
  );
});