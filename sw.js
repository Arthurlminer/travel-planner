const CACHE="travel-planner-dashboard-2.3";
const ASSETS=["./","./index.html","./styles.css","./app.js","./dashboard.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(e.request.mode==="navigate"&&u.origin===self.location.origin){
  e.respondWith(fetch(e.request).then(async r=>{
   const html=await r.text();
   const body=html.includes("dashboard.js")?html:html.replace("</body>",'<script src="./dashboard.js?v=2.3"></script></body>');
   const out=new Response(body,{status:r.status,statusText:r.statusText,headers:r.headers});
   caches.open(CACHE).then(c=>c.put("./index.html",out.clone()));return out;
  }).catch(async()=>{const c=await caches.match("./index.html");if(!c)return Response.error();let h=await c.text();if(!h.includes("dashboard.js"))h=h.replace("</body>",'<script src="./dashboard.js?v=2.3"></script></body>');return new Response(h,{headers:c.headers})}));
  return;
 }
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.origin===self.location.origin){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)));
});