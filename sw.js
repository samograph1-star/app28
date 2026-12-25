const V='n28-c33af21965',CORE=["./", "a.bin", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "f/cha-ar-500.woff2", "f/cha-la-500.woff2", "f/cha-ar-700.woff2", "f/cha-la-700.woff2", "f/cha-ar-800.woff2", "f/cha-la-800.woff2", "f/ibm-ar-400.woff2", "f/ibm-la-400.woff2", "f/ibm-ar-500.woff2", "f/ibm-la-500.woff2", "f/ibm-ar-700.woff2", "f/ibm-la-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('n28-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* The page and its content come from the network when it answers within 2.5 s, else from the phone. Everything else comes from the phone first. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const nav=r.mode==='navigate',k=nav?'./':r.url.endsWith('/a.bin')?'a.bin':null;
if(!k){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
e.respondWith((async()=>{const c=await caches.open(V),net=fetch(k,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k,x.clone());return x}),hit=await c.match(k);if(!hit)return net;
const first=await Promise.race([net.catch(()=>null),new Promise(s=>setTimeout(s,2500))]);return first&&first.ok?first:hit})())});
