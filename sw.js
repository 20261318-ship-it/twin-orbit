/* 쌍성 궤도 설치용: 인터넷이 있으면 새 버전을 받고, 없으면 저장해 둔 게임을 엶 */
const CACHE='twin-orbit-v143-2822c4a1',FONT='twin-orbit-font';
const FILES=['./','./index.html','./manifest.webmanifest','./jszip.min.js','./ogg-vorbis-decoder.min.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('twin-orbit-')&&n!==CACHE&&n!==FONT).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(FONT).then(async c=>{const m=await c.match(r);if(m)return m;const p=await fetch(r);if(p.ok||p.type==='opaque')c.put(r,p.clone());return p;}));return;}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(p=>{if(p.ok){const q=p.clone();caches.open(CACHE).then(c=>c.put('./',q));}return p;}).catch(()=>caches.open(CACHE).then(c=>c.match('./'))));return;}
 e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(m=>m||fetch(r)));});
