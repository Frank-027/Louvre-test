// ========================================
// Service Worker - Paris Explorer
// ========================================

self.addEventListener("install", (event) => {
    console.log("Service worker geïnstalleerd");
});

self.addEventListener("activate", (event) => {
    console.log("Service worker geactiveerd");
});

self.addEventListener("fetch", (event) => {
    console.log("Request:", event.request.url);
});