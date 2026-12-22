// Keeps Kadras working without internet.
const C='kadras-66f5b013',F=['./','index.html','fonts.css','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kadras-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate'){e.respondWith(Promise.race([fetch(q).then(r=>put('index.html',r)),new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r))))});
