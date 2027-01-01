// Products, updates, extra settings. Product names and doses come ONLY from data/products.json.
const NOTE='Read the label. Wear gloves, mask and full sleeves. Do not spray in wind. Do not spray open flowers: bees need them. Keep children and animals away. Respect the waiting period before harvest. Never mix products unless the label allows it. If unsure, ask the local horticulture or agriculture office.';
const L5={en:['Products','Updates','Settings'],hi:['उत्पाद','अपडेट','सेटिंग'],ur:['مصنوعات','اپ ڈیٹ','ترتیبات']};
let cur,ready=false;
const node=(tag,text,on)=>{const e=document.createElement(tag);e.textContent=text;if(on)e.onclick=on;return e};
const show4=show;
show=p=>{show4(p);const M=$('#main'),N=L5[$('#lang').value]||L5.en;
 if(p=='home'){['🧴','🔄','⚙️'].forEach((ic,i)=>{const d=node('div','');d.append(node('button',`${ic} ${N[i]}${i==1&&ready?' 🔴':''}`,()=>show(['products','updates','settings'][i])),node('button','🔊',()=>say(N[i])));M.querySelector('.grid')?.append(d)});
  const f=M.querySelector('.fab');if(f){f.textContent='💬';f.setAttribute('aria-label','Assistant');f.onclick=()=>show('chat')}}
 if(p=='chat')M.querySelector('.row')?.prepend(node('button','📎',()=>show('camera')));
 if(p=='products'||p=='product')products(M,p);
 if(p=='updates')updates(M);
 if(p=='settings')extra(M)};
async function products(M,p){const box=node('div','');box.dir='auto';M.append(box);let all;
 try{all=(await(await readPack('data/products.json')).json()).products.filter(x=>!x.sample)}catch{box.textContent='Products could not load. Connect to the internet once.';return}
 box.append(node('p','⚠️ '+NOTE),node('p','Always read the printed label on your pack. It overrides this page.'));
 const fav=get('fav',[]);
 if(p=='product'){const x=all.find(y=>y.id==cur);if(!x)return;put('recent',[x.id,...get('recent',[]).filter(i=>i!=x.id)].slice(0,5));
  box.append(node('h2',x.name));
  if(x.photo){const im=node('img','');im.alt='Label of '+x.name;im.style.maxWidth='100%';box.append(im);readPack(x.photo).then(r=>r.blob()).then(b=>im.src=URL.createObjectURL(b)).catch(()=>{})}
  [['Brand','brand'],['Type','type'],['Problem','problem'],['Crops','crops'],['Stages','stages'],['Form','form'],['Pack sizes','packs'],['Label dose','labelDose'],['Waiting period','waiting'],['Re-entry time','reentry'],['Safety','safety'],['Source','source']].forEach(([n,k])=>box.append(node('p',n+': '+([].concat(x[k]||'Not given, check the label').join(', ')))));
  const f=node('button',fav.includes(x.id)?'★ Remove favourite':'☆ Add favourite',()=>{put('fav',fav.includes(x.id)?fav.filter(i=>i!=x.id):[...fav,x.id]);show('product')});f.className='wide';box.append(f);
  if(x.calc?.amount>0){const b=node('button','🧮 Open in calculator',()=>location.href='calculator.html?'+new URLSearchParams({dose:x.calc.amount,unit:x.calc.unit+' '+x.calc.per,name:x.name}));b.className='wide';box.append(b)}return}
 const q=node('input',''),ty=node('select',''),cr=node('select',''),list=node('div','');q.placeholder=q.ariaLabel='Search products';ty.ariaLabel='Type';cr.ariaLabel='Crop';
 ['All types','fungicide','insecticide','miticide','herbicide','fertiliser','growth regulator','dormant oil','other'].forEach(t=>ty.add(new Option(t)));
 ['All crops',...new Set(all.flatMap(x=>x.crops))].forEach(t=>cr.add(new Option(t)));
 const draw=()=>{list.textContent='';const rec=get('recent',[]),s=q.value.toLowerCase();
  const found=all.filter(x=>(ty.selectedIndex==0||x.type==ty.value)&&(cr.selectedIndex==0||x.crops.includes(cr.value))&&(x.name+' '+x.brand+' '+x.problem).toLowerCase().includes(s)).sort((a,b)=>fav.includes(b.id)-fav.includes(a.id));
  found.forEach(x=>{const b=node('button',`${fav.includes(x.id)?'★ ':''}${rec.includes(x.id)?'🕘 ':''}${x.name} · ${x.type} · wait: ${x.waiting}`,()=>{cur=x.id;show('product')});b.className='wide';list.append(b)});
  if(!found.length)list.textContent=all.length?'No match.':'No products yet. The owner has not added any.'};
 q.oninput=ty.onchange=cr.onchange=draw;box.append(q,ty,cr,list);draw()}
function updates(M){const s=node('p','Content version: '+(ver()??'not downloaded yet')),go=node('button','Update now'),chk=node('button','Check for updates'),back=node('button','Go back to previous version',()=>{s.textContent=rollback()?'Restored version '+ver():'No previous version.'});let m;go.hidden=true;
 chk.onclick=async()=>{try{m=await remote();ready=go.hidden=false;ready=m.version!=ver();go.hidden=!ready;const c=$('#lang').value;s.textContent=ready?`Version ${m.version} is ready. What is new: ${m.new?.[c]||m.new?.en||''}`:'You are up to date.'}catch{s.textContent='Could not check. Connect to the internet.'}};
 go.onclick=async()=>{s.textContent='Downloading…';try{await installPack(m);ready=false;go.hidden=true;s.textContent='Updated to version '+ver()}catch{s.textContent='Update failed. Your previous version is still in use.'}};
 M.append(s,chk,' ',go,' ',back)}
const auto=matchMedia('(prefers-color-scheme: dark)');
function theme(){const t=get('theme','');if(t){document.body.classList.toggle('dark',t=='dark'||t=='auto'&&auto.matches)}document.body.classList.toggle('still',get('still',false))}
auto.addEventListener('change',theme);
function extra(M){const d=node('div','');d.innerHTML='<input id="find" aria-label="Search settings" placeholder="Search settings"><p><label>Theme <select id="th"><option value="light">Light</option><option value="dark">Dark</option><option value="auto">Automatic</option></select></label></p><p><label><input type="checkbox" id="still"> Reduce motion</label></p><p><button id="upd">Check for updates</button></p><p><button id="wipe">Delete all my data</button></p><p>About: © 2026 Yawar Abbas Dar. All rights reserved.</p>';M.prepend(d);
 $('#th').value=get('theme','light');$('#th').onchange=e=>{put('theme',e.target.value);theme()};$('#still').checked=get('still',false);$('#still').onchange=e=>{put('still',e.target.checked);theme()};
 $('#upd').onclick=()=>show('updates');$('#wipe').onclick=()=>{if(confirm('Delete progress, favourites, history and settings on this phone?')){localStorage.clear();location.reload()}};
 $('#find').oninput=e=>{const s=e.target.value.toLowerCase();[...M.querySelectorAll(':scope>p,:scope>div>p,:scope>button')].forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(s))}}
theme();
// First run installs the content; later runs only mark that an update is ready.
remote().then(async m=>{if(ver()==null)await installPack(m);else if(m.version!=ver()){ready=true;if(page=='home'&&T)show('home')}}).catch(()=>{});
if(navigator.serviceWorker?.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{const b=node('button','New version ready. Tap to restart.',()=>location.reload());b.className='wide';document.body.prepend(b)});
if(T)show(page);
