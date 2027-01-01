// ProjectHub worker: no offline client/API response caches or deferred sends.
// Retire only this app's old legacy cache keys. Queued IndexedDB records are
// deliberately not read, sent, or deleted here; review them separately.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  const retired = new Set(['static-v1', 'images-v1', 'api-v1', 'offline-v1']);
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (retired.has(name)) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
// No fetch, sync or push handler. Real data access is disabled.
