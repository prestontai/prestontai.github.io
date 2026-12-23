// Cleanup service worker for old /boggleparty/ scope: unregisters itself and redirects open clients to /poggleparty/.
const TARGET_URL = "https://prestontai.github.io/poggleparty/";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      await self.registration.unregister();
    } catch (_) {}
    try {
      const clients = await self.clients.matchAll({ type: "window" });
      await Promise.all(
        clients.map((client) => {
          try {
            const url = new URL(client.url);
            return client.navigate(TARGET_URL + url.search + url.hash);
          } catch (_) {
            return client.navigate(TARGET_URL);
          }
        })
      );
    } catch (_) {}
  })());
});
