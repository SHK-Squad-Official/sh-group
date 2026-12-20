// SH-Group: service worker removed (restore 6-8pm era network behaviour).
// Clear old caches and unregister; network only from now on.
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
 try{await self.registration.unregister()}catch(_){}
 try{const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.navigate(c.url)}catch(_){}})}catch(_){}
})())});
self.addEventListener('fetch',()=>{});
