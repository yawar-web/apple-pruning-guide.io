// Tutorial video slot. Videos stay in this phone's IndexedDB; they are not uploaded anywhere.
const vdb=()=>new Promise((ok,no)=>{const r=indexedDB.open('videos',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>ok(r.result);r.onerror=no});
const vop=async(mode,fn)=>{const d=await vdb();return new Promise((ok,no)=>{const t=d.transaction('v',mode),r=fn(t.objectStore('v'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=no})};
function videoSlot(key){const a=document.createElement('article');a.innerHTML='<h2>🎥 Tutorial video</h2><video controls playsinline hidden></video><label class="big">Add a video<input type="file" accept="video/*" hidden></label><button hidden>Remove video</button><p></p><small>Saved on this phone only.</small>';
 const v=a.querySelector('video'),f=a.querySelector('input'),del=a.querySelector('button'),msg=a.querySelector('p');v.style.width='100%';
 const show_=b=>{v.hidden=del.hidden=!b;if(b)v.src=URL.createObjectURL(b)};vop('readonly',s=>s.get(key)).then(show_).catch(()=>{});
 f.onchange=async()=>{const x=f.files[0];if(!x)return;try{await vop('readwrite',s=>s.put(x,key));msg.textContent='';show_(x)}catch{msg.textContent='Could not save. The phone may be low on space.'}};
 del.onclick=async()=>{await vop('readwrite',s=>s.delete(key));show_()};return a}
