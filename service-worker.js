const CACHE_NAME = "omikuji-v1";
const ASSETS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});

self.addEventListener("activate", (e) => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k) : null)))
        )
    );
});

self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request).then((res) =>
            res ||
            fetch(e.request).then((net) => {
             //HTML以外はキャッシュに保存（CSS/JS/画像など）
             if (e.request.method === "GET" && !e.request.url.endsWith(".html")) {
                 const copy = net.clone();
                 caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
             }
             return net;
            }).catch(() => caches.match("./index.html"))
        )
    );
});