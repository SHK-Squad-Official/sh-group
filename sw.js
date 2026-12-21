// SH-Group APK download helper. Everything else is network-only (no app caching).
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(!u.pathname.endsWith('/SH-Group-Client.apk'))return;
 e.respondWith((async()=>{
  const r=await fetch(new URL('SH-Group-Client.apk.b64',u.href).href,{cache:'no-store'});
  if(!r.ok)throw new Error('apk fetch failed');
  const t=(await r.text()).replace(/\s+/g,'');
  const bin=atob(t);const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return new Response(bytes,{headers:{'Content-Type':'application/vnd.android.package-archive','Content-Disposition':'attachment; filename="SH-Group-Client.apk"','Content-Length':String(bytes.length)}});
 })());
});
