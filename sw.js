const CACHE_NAME = "finanzas-2027-v1.0.4";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png"
];

// Instalación: guarda en caché los archivos principales
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activación: elimina cachés anteriores para que se vea la versión nueva
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: primero red (para datos frescos en Firebase), y caché si no hay conexión
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  // No cachear peticiones a Firebase / APIs externas
  if (
    req.url.includes("firestore.googleapis.com") ||
    req.url.includes("firebase") ||
    req.url.includes("gstatic.com")
  ) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone));
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
