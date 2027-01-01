const C='apg-v5',F=['./','index.html','manifest.json','style.css','add.css','config.js','app.js','care.js','audio.js','ai-vision.js','ai-chat.js','addon.js','v3.js','v4.js','calc.js','calculator.html','images/logo.svg','v3.css','en.json','hi.json','ur.json','ks.json','192.png','512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('apg-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.status==200){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})))};
