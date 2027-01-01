// Network first, so a new upload shows when online; the saved copy is used offline or on a slow link.
const C='apg-v13',F=['./','index.html','manifest.json','calculator.html','logo.svg','images/hero.svg','192.png','512.png','style.css','add.css','v3.css','config.js','app.js','care.js','audio.js','ai-vision.js','ai-chat.js','addon.js','v3.js','v4.js','v5.js','v6.js','v7.js','v8.js','v9.js','v10.js','prefs.js','packs.js','calc.js','calc-extra.js','weather.js','video.js','en.json','hi.json','ur.json','ks.json'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('apg-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.includes('/data/'))return;
 const saved=()=>caches.match(q,{ignoreSearch:q.mode=='navigate'});
 const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.status==200){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r});
 e.respondWith(Promise.race([net,new Promise((ok,no)=>setTimeout(no,3000))]).catch(async()=>await saved()||net))};
