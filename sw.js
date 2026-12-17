const CACHE="seforim-v8.3";
const SHELL=["./","index.html","allowlist.js","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  /* bypass HTTP cache so a stale phone can never precache the old page */
  await Promise.all(SHELL.map(async u=>{
    try{const r=await fetch(u,{cache:"reload"});if(r.ok)await c.put(u,r)}catch(_){}
  }));
  await self.skipWaiting();
})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();
  const old=ks.filter(k=>k!==CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  /* v8.2: if this replaced an older version, reload open pages once so
     nobody stays stuck looking at the old cached home screen */
  if(old.length){
    const cs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    await Promise.all(cs.map(c=>{try{return c.navigate(c.url)}catch(_){return null}}));
  }
})())});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET")return;
 if(u.hostname.endsWith("sefaria.org")){
   e.respondWith(caches.open(CACHE).then(async c=>{
     const hit=await c.match(e.request);
     const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
     return hit||net;
   }));return;
 }
 if(u.origin===location.origin){
   const fresh=e.request.mode==="navigate"||/\/(index\.html|sw\.js|manifest\.webmanifest|allowlist\.js)$/.test(u.pathname)||u.pathname==="/";
   if(fresh){
     /* network-first: the page itself is never served stale when online */
     e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{
       const cl=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));return r;
     }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match("index.html"))));
     return;
   }
   e.respondWith(caches.match(e.request).then(hit=>{
     const net=fetch(e.request).then(r=>{const cl=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));return r}).catch(()=>hit);
     return hit||net;
   }));
 }
});
