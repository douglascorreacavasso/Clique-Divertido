'use strict';
const CACHE='clique-divertido-v3.1.0-grafo1',FILES=['./index.html','./manifest.webmanifest','./icone/android-icon-192x192.png','./icone/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('clique-divertido-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const scope=self.registration.scope;if(!e.request.url.startsWith(scope))return;if(e.request.mode==='navigate'&&(e.request.url===scope||new URL(e.request.url).pathname===new URL('index.html',scope).pathname)){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;}if(FILES.some(p=>new URL(p,scope).href===e.request.url))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
