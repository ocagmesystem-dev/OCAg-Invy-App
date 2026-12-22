const C='ocag-v5';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png','icon192.png','ocag_logo.png','maasin_seal.png','manifest.webmanifest','supabase.js','b400.woff2','b500.woff2','b600.woff2','bs700.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.hostname.endsWith('supabase.co'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
