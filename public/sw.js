const POSTER_CACHE = "girraj-portfolio-posters-v2";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Remove the earlier cache version so old failed entries are not reused.
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith("girraj-portfolio-posters-") && key !== POSTER_CACHE)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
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
    let cache = null;

    try {
      cache = await caches.open(POSTER_CACHE);
      const cached = await cache.match(event.request);
      if (cached) return cached;
    } catch (error) {
      // Cache access is an enhancement; never block the original image request.
    }

    let response;
    try {
      response = await fetch(event.request);
    } catch (error) {
      // If the network fails, make one last attempt to use an older cached copy.
      if (cache) {
        try {
          const cached = await cache.match(event.request);
          if (cached) return cached;
        } catch (cacheError) {
          // Ignore cache failures and return a normal network error response.
        }
      }
      return new Response("", { status: 504, statusText: "Poster unavailable" });
    }

    // Store successful or opaque cross-origin image responses when possible.
    // A storage failure must not prevent the fetched poster from displaying.
    if (cache && (response.ok || response.type === "opaque")) {
      try {
        await cache.put(event.request, response.clone());
      } catch (error) {
        // Keep using the network response even when persistent caching is unavailable.
      }
    }

    return response;
  })());
});
