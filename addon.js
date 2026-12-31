// Added features wrap the original app.js without replacing it.
const PICS=['🌳','4️⃣','✂️','🌱','🏗️','🌿','🦠','🧰','🏔️','⚠️','📖','❓'];
const allLessons=()=>[...E.lessons.map((_,i)=>lesson(i)),...CARE];
const baseArt=art;
art=i=>{const n=E.lessons.length;let d;if(i<n)d=baseArt(i);else{d=document.createElement('article');d.innerHTML='<h2></h2><p></p>';d.querySelector('h2').textContent=CARE[i-n][0];d.querySelector('p').textContent=CARE[i-n][1];d.dir='ltr'}
d.querySelector(':scope>button')?.remove();const[h,b]=allLessons()[i];d.insertAdjacentHTML('afterbegin',`<div class="pic" aria-hidden="true">${PICS[i]||CARE[i-n][2]}</div>`);d.append(player(i,h+'. '+b));return d};
const baseShow=show;
show=p=>{stopAudio();baseShow(p);const M=$('#main'),n=E.lessons.length,list=a=>a.forEach(i=>M.append(art(i)));
if(p=='lessons')list(CARE.map((_,i)=>n+i));
if(p=='calendar'){M.insertAdjacentHTML('beforeend','<h2>Cold hill orchard year</h2>'+MONTHS.map((t,i)=>`<article dir="ltr"><b>${new Date(2027,i).toLocaleString('en',{month:'long'})}</b><br>${t}</article>`).join('')+'<p>Timing shifts with altitude and weather.</p>');list(CARE.map((_,i)=>n+i).slice(6))}
if(p=='camera')photoCheck(M);
if(p=='chat')chat(M);
if(p=='more')['chat','tools','quiz','glossary','settings'].forEach(t=>{const b=document.createElement('button');b.className='wide';b.textContent={chat:'💬 Assistant',tools:'🧰 ',quiz:'❓ ',glossary:'📖 ',settings:'⚙️ '}[t]+(t=='chat'?'':u(t));b.onclick=()=>show(t);M.append(b)});
if(p=='settings'){M.insertAdjacentHTML('beforeend','<p><label>Your Anthropic API key (optional, stored only on this device; online use may cost money)<input type="password" id="key" autocomplete="off"></label></p>');$('#key').value=get('key','');$('#key').onchange=e=>put('key',e.target.value.trim())}
if(p=='home')M.insertAdjacentHTML('beforeend',`<button class="fab" aria-label="${u('camera')}" onclick="show('camera')">📷</button>`);
const ic={home:'🏠',lessons:'📚',camera:'📷',calendar:'📅',more:'☰'};
$('#nav').replaceChildren(...Object.keys(ic).map(t=>{const b=document.createElement('button');b.innerHTML=`<span>${ic[t]}</span>${t=='more'?'More':u(t)}`;if(t==p)b.setAttribute('aria-current','page');b.onclick=()=>show(t);return b}));scrollTo(0,0)};
if(T)show(page);
