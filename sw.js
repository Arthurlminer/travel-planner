const CACHE = "travel-planner-dashboard-2.2";
const ASSETS = ["./","./index.html","./styles.css","./app.js","./dashboard.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (event.request.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(fetch(event.request).then(async response => {
      const html = await response.text();
      const injected = html.includes("dashboard.js") ? html : html.replace("</body>", '<script src="./dashboard.js?v=2.2"></script></body>');
      const result = new Response(injected, {status: response.status, statusText: response.statusText, headers: response.headers});
      caches.open(CACHE).then(cache => cache.put("./index.html", result.clone()));
      return result;
    }).catch(async () => {
      const cached = await caches.match("./index.html");
      if (!cached) return Response.error();
      const html = await cached.text();
      const injected = html.includes("dashboard.js") ? html : html.replace("</body>", '<script src="./dashboard.js?v=2.2"></script></body>');
      return new Response(injected, {headers: cached.headers});
    }));
    return;
  }
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok && url.origin === self.location.origin) {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match(event.request)));
});