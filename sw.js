const CACHE="seforim-v8.20";
const API_CACHE="seforim-api-v8.5";
const SHELL=["./","index.html","allowlist.js?v=8.20","index-data.json?v=8.20","manifest.webmanifest?v=8.20","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await Promise.all(SHELL.map(async u=>{
    try{
      /* versioned assets may come from the HTTP cache; only the page
         itself is force-reloaded so a new version is never stale */
      const r=await fetch(u,(u==="./"||u==="index.html")?{cache:"reload"}:undefined);
      if(r.ok)await c.put(u,r);
    }catch(_){}
  }));
  await self.skipWaiting();
})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();
  const old=ks.filter(k=>k!==CACHE&&k!==API_CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  if(old.length){
    const cs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    await Promise.all(cs.map(c=>{try{return c.navigate(c.url)}catch(_){return null}}));
  }
})())});
async function trim(cacheName,max){
  try{
    const c=await caches.open(cacheName);
    const keys=await c.keys();
    for(let i=0;i<keys.length-max;i++)await c.delete(keys[i]);
  }catch(_){}
}
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(u.hostname.endsWith("sefaria.org")){
    /* never cache the 4MB full index; cache texts/calendars/versions
       stale-while-revalidate so repeat opens are instant and offline
       still shows what was read */
    if(/\/api\/index\/?$/.test(u.pathname))return;
    e.respondWith((async()=>{
      const c=await caches.open(API_CACHE);
      const hit=await c.match(e.request);
      const net=fetch(e.request).then(async r=>{
        if(r.ok){await c.put(e.request,r.clone());trim(API_CACHE,160)}
        return r;
      }).catch(()=>hit);
      return hit||net;
    })());
    return;
  }
  if(u.origin===location.origin){
    /* v8.20 speed: cache-first with background refresh for EVERYTHING,
       including the page itself. Repeat opens paint from cache with no
       network wait; the background fetch (ETag revalidation for the
       page, long-lived cache for versioned files) keeps the cache
       current, and a new service worker still takes over and reloads
       open pages on activate, so updates are not delayed. */
    e.respondWith((async()=>{
      const c=await caches.open(CACHE);
      const hit=await c.match(e.request,{ignoreSearch:false})||
        (e.request.mode==="navigate"?await c.match("index.html"):null);
      const net=fetch(e.request).then(r=>{
        if(r.ok){const cl=r.clone();c.put(e.request,cl).catch(()=>{})}
        return r;
      }).catch(()=>hit);
      return hit||net;
    })());
  }
});
