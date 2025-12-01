const CACHE_NAME = 'eduio-cleanup-v2';

self.addEventListener('install', (event) => {
    // Force this new SW to become active immediately
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        Promise.all([
            // Delete all caches
            caches.keys().then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        return caches.delete(cacheName);
                    })
                );
            }),
            // Take control of all clients immediately
            self.clients.claim()
        ])
    );
});

self.addEventListener('fetch', (event) => {
    // Network-only strategy to bypass any potential broken cache
    event.respondWith(fetch(event.request));
});
