
// const CACHE_NAME = "japanese-attendance-v3";

// self.addEventListener("install", (event) => {
//     event.waitUntil(
//         (async () => {
//             const response = await fetch("./precache-manifest.json");
//             const manifest = await response.json();

//             const cache = await caches.open(CACHE_NAME);

//             await cache.addAll(manifest.files);
//         })()
//     );

//     self.skipWaiting();
// });

// self.addEventListener("activate", (event) => {
//     event.waitUntil(
//         (async () => {
//             const cacheNames = await caches.keys();

//             await Promise.all(
//                 cacheNames
//                     .filter((name) => name.startsWith("japanese-attendance-") && name !== CACHE_NAME)
//                     .map((name) => caches.delete(name))
//             );

//             await self.clients.claim();
//         })()
//     );
// });

// self.addEventListener("fetch", (event) => {
//     const request = event.request;

//     if (request.method !== "GET") return;

//     const url = new URL(request.url);

//     if (url.origin !== self.location.origin) return;

//     event.respondWith(
//         (async () => {
//             const cached = await caches.match(request);

//             if (cached) return cached;

//             try {
//                 return await fetch(request);
//             } catch {
//                 if (request.mode === "navigate") {
//                     return (await caches.match("./index.html")) ||
//                         new Response("Offline", { status: 503 });
//                 }

//                 return new Response("Offline: File unavailable.", {
//                     status: 503
//                 });
//             }
//         })()
//     );
// });






const CACHE_NAME = "japanese-attendance-v4";

self.addEventListener("install", (event) => {
    self.skipWaiting();

    event.waitUntil(
        (async () => {
            const response = await fetch("./precache-manifest.json", {
                cache: "no-store"
            });

            const manifest = await response.json();

            const cache = await caches.open(CACHE_NAME);

            await cache.addAll(manifest.files);
        })()
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        (async () => {
            const cacheNames = await caches.keys();

            await Promise.all(
                cacheNames
                    .filter(
                        (name) =>
                            name.startsWith("japanese-attendance-") &&
                            name !== CACHE_NAME
                    )
                    .map((name) => caches.delete(name))
            );

            await self.clients.claim();
        })()
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;

    if (request.method !== "GET") return;

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) return;

    event.respondWith(
        (async () => {
            try {
                const response = await fetch(request, {
                    cache: "no-store"
                });

                if (response.ok) {
                    return response;
                }

                const cached = await caches.match(request);

                return cached || response;

            } catch (error) {
                const cached = await caches.match(request);

                if (cached) return cached;

                if (request.mode === "navigate") {
                    return (
                        await caches.match("./index.html")
                    ) || new Response("Offline", { status: 503 });
                }

                return new Response("Offline: File unavailable.", {
                    status: 503
                });
            }
        })()
    );
});
