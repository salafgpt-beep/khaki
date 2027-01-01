/* خاکی من: لەسەر شاشەی مۆبایل یەکسەر لە هەڵگیراوەوە دەکرێتەوە، وەشانی نوێ لە پشتەوە دادەبەزێت */
const C='khakimin-13',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
/* تەنها هەڵگیراوی خۆی دەسڕێتەوە، نەک هی یاری و ماڵپەڕەکانی تر */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^(khaki-\d+|khakimin-13\d+)$/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const page=q.mode==='navigate',key=page?'./':q,net=()=>fetch(q).then(r=>{if(r.status===200&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(key,k)).catch(()=>{})}return r});
 e.respondWith(caches.open(C).then(c=>c.match(key,{ignoreSearch:page})).catch(()=>null).then(h=>{if(!h)return net();if(page){e.waitUntil(fetch('./',{cache:'no-cache'}).then(r=>r.ok&&caches.open(C).then(c=>c.put('./',r))).catch(()=>{}))}return h}))});
