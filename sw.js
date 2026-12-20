// SH-Group service worker: stale-while-revalidate — cache theke instant
// open, background-e notun build cache-e ashe, porer open-e update.
const CACHE='sh-group-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
 if(u.search.includes('buildcheck'))return; // update check always network
 e.respondWith(caches.open(CACHE).then(async cache=>{
  const cached=await cache.match(e.request,{ignoreSearch:e.request.mode==='navigate'});
  const net=fetch(e.request).then(r=>{
   if(r&&r.ok)cache.put(e.request,r.clone()).catch(()=>{});
   return r;
  }).catch(()=>cached);
  return cached||net;
 }));
});
