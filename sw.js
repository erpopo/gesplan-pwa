// V1: cachea únicamente la pantalla de acceso estática; nunca tickets,
// autenticación, fotografías ni respuestas de Apps Script/Google/Firebase.
const CACHE='gesplan-launcher-v1.2.1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./gesplan-icon-180.png','./gesplan-icon-192.png','./gesplan-icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gesplan-launcher-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
  event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
