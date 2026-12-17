const CACHE="seforim-v8.16";
const API_CACHE="seforim-api-v8.5";
const SHELL=["./","index.html","allowlist.js?v=8.16","index-data.json?v=8.16","manifest.webmanifest?v=8.16","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await Promise.all(SHELL.map(async u=>{
    try{const r=await fetch(u,{cache:"reload"});if(r.ok)await c.put(u,r)}catch(_){}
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
    const fresh=e.request.mode==="navigate"||/\/(index\.html|sw\.js|manifest\.webmanifest|allowlist\.js)$/.test(u.pathname)||u.pathname==="/";
    if(fresh){
      e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{
        const cl=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));return r;
      }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match("index.html"))));
      return;
    }
    e.respondWith(caches.match(e.request).then(hit=>{
      const net=fetch(e.request).then(r=>{
        const cl=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));return r;
      }).catch(()=>hit);
      return hit||net;
    }));
  }
});
