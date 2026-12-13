const V='nq-v5.6';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(['./','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x.startsWith('nq-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
  const net=fetch(r).then(x=>{if(x&&(x.ok||x.type=='opaque')){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>m||(r.mode=='navigate'?caches.match('./'):Response.error()));
  return m||net}))});
