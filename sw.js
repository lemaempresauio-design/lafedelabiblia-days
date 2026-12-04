const C="lfdb-v2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icono-180.png","icono-512.png","estudios.json","lf/pasajes.json","config.js"])).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||r.headers.has("range"))return;const u=new URL(r.url);
  const propio=u.origin===location.origin,libre=/(^|\.)gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname);if(!propio&&!libre)return;
  e.respondWith((async()=>{const c=await caches.open(C),nav=r.mode==="navigate",hit=await c.match(nav?"./":r);
    const net=fetch(r).then(x=>{if(x&&(x.status===200||x.type==="opaque"))c.put(nav?"./":r,x.clone()).catch(()=>{});return x}).catch(()=>null);
    const fresco=propio&&(nav||/\/(estudios\.json|config\.js|lf\/pasajes\.json)$/.test(u.pathname));
    if(fresco){const x=await Promise.race([net,new Promise(z=>setTimeout(()=>z(null),2500))]);return x||hit||(await net)||Response.error()}
    return hit||(await net)||Response.error()})())});
