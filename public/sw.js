const POSTER_CACHE = "girraj-portfolio-posters-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  if (
    event.request.method !== "GET" ||
    requestUrl.hostname !== "drive.google.com" ||
    requestUrl.pathname !== "/thumbnail"
  ) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(POSTER_CACHE);
    const cached = await cache.match(event.request);
    if (cached) return cached;

    try {
      const response = await fetch(event.request);
      // Google Drive thumbnail responses may be opaque because they are cross-origin.
      // Opaque responses can still be stored and replayed by the service worker.
      if (response.ok || response.type === "opaque") {
        await cache.put(event.request, response.clone());
      }
      return response;
    } catch (error) {
      return new Response("", { status: 504, statusText: "Poster unavailable" });
    }
  })());
});
