// The previous service-worker cache could store opaque Google Drive error/redirect
// responses and then replay them forever as broken poster images. Clear those caches
// and let the browser manage normal HTTP image caching instead.
const OLD_CACHE_PREFIX = "girraj-portfolio-posters-";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(OLD_CACHE_PREFIX))
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});
