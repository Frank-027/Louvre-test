// ========================================
// Service Worker - Paris Explorer
// ========================================

const CACHE_PREFIX = "paris-louvre-";
const CACHE_NAME = CACHE_PREFIX + "v4";

// Bestanden die offline beschikbaar moeten zijn
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./manifest.json",
    "./css/style.css",
    "./js/script.js",
    "./pictures/louvre.jpeg",
    "./audio/louvre.mp3",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/apple-touch-icon.png"
];

// ========================================
// INSTALL - Bestanden lokaal opslaan
// ========================================

self.addEventListener("install", (event) => {

    console.log("Service worker: installeren");

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log("Bestanden opslaan in cache");
                return cache.addAll(FILES_TO_CACHE.map(url => new Request(url, { cache: "reload" })));
            })
            .then(() => self.skipWaiting())
    );
});

// ========================================
// ACTIVATE - Oude caches verwijderen
// ========================================

self.addEventListener("activate", (event) => {

    console.log("Service worker: activeren");

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) =>
                            name.startsWith(CACHE_PREFIX) &&
                            name !== CACHE_NAME
                        )
                        .map((name) => caches.delete(name))
                );
            })
            .then(() => self.clients.claim())
    );
});

// ========================================
// FETCH - Cache First
// ========================================

self.addEventListener("fetch", (event) => {

    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME)
            .then((cache) => cache.match(event.request))
            .then((response) => {

                if (response) {
                    console.log("Uit cache:", event.request.url);
                    return response;
                }

                console.log("Via netwerk:", event.request.url);
                return fetch(event.request);
            })
    );
});