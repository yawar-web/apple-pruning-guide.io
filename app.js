const $=s=>document.querySelector(s),get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}},put=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
let T,E,page='home',stream;
const tabs='home lessons camera calendar tools quiz glossary settings'.split(' ');
const u=k=>T.ui?.[k]||E.ui[k];
const say=t=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(t);m.lang=LANGS.find(l=>l.code==$('#lang').value).voice;speechSynthesis.speak(m)};
const lesson=i=>T.lessons?.[i]||E.lessons[i];
function art(i){const d=document.createElement('article'),[h,b]=lesson(i),done=get('done',[]);
d.innerHTML=`<h2>${h} ${done.includes(i)?'✓':''}</h2><p></p><button>🔊 ${u('read')}</button> <button>${u('done')}</button>`;
d.querySelector('p').textContent=b;const[a,c]=d.querySelectorAll('button');a.onclick=()=>say(h+'. '+b);c.onclick=()=>{put('done',[...new Set([...done,i])]);show(page)};return d}
const diagram=`<svg viewBox="0 0 320 200" role="img" aria-label="Branch collar: green cut outside the collar, red flush cut"><rect x="20" width="80" height="200" fill="#8a5a36"/><path d="M100 70Q130 90 145 92L310 40V75L145 130Q125 135 100 155Z" fill="#a8754c"/><path d="M148 75L160 150" stroke="#1a9c3c" stroke-width="6"/><path d="M103 55V170" stroke="#d11" stroke-width="6" stroke-dasharray="8"/><text x="170" y="165" fill="#1a9c3c">✓ collar cut</text><text x="108" y="30" fill="#d11">✗ flush cut</text></svg>`;
function show(p){page=p;stream?.getTracks().forEach(t=>t.stop());stream=null;const M=$('#main');M.innerHTML='';
$('#nav').replaceChildren(...tabs.map(t=>{const b=document.createElement('button');b.textContent=u(t);if(t==p)b.setAttribute('aria-current','page');b.onclick=()=>show(t);return b}));
const add=h=>M.insertAdjacentHTML('beforeend',h),ls=a=>a.forEach(i=>M.append(art(i)));
if(p=='home'){add(`<input id="q" aria-label="${u('search')}" placeholder="${u('search')}"><div id="res"></div>${diagram}<p><button id="sh">${u('share')}</button> <button id="pr">${u('print')}</button></p>`);
$('#q').oninput=e=>{const q=e.target.value.toLowerCase();$('#res').replaceChildren(...E.lessons.map((_,i)=>i).filter(i=>q&&lesson(i).join(' ').toLowerCase().includes(q)).map(art))};
$('#sh').onclick=()=>navigator.share?navigator.share({url:location.href}):navigator.clipboard?.writeText(location.href);
$('#pr').onclick=()=>{M.innerHTML='';ls([1,2]);add(diagram);print()};ls([1])}
if(p=='lessons')ls([0,2,3,4,5,6,8,9]);
if(p=='tools')ls([7]);if(p=='glossary')ls([10,11]);
if(p=='calendar'){const north=['Dormant pruning','Finish dormant pruning','Last cuts before bloom','Bloom: avoid cuts','Thin fruit, rub off shoots','Train and bend branches','Summer prune water sprouts','Light summer pruning','Harvest','Harvest, note problems','Clear leaves, remove mummies','Plan; prune in mild dry spells'];
add('<h2>'+u('calendar')+'</h2><select id="hem" aria-label="Hemisphere"><option value="0">North</option><option value="6">South</option></select><ol id="cal"></ol>');
const f=()=>$('#cal').innerHTML=north.map((_,m)=>`<li>${new Date(2027,m,1).toLocaleString($('#lang').value,{month:'long'})}: ${north[(m+ +$('#hem').value)%12]}</li>`).join('');$('#hem').onchange=f;f()}
if(p=='quiz'){let n=0,s=0;const Q=T.quiz||E.quiz,next=()=>{if(n==Q.length){M.innerHTML=`<h2>${s}/${Q.length}</h2>`;return}const[q,o,a]=Q[n];M.innerHTML=`<h2>${q}</h2>`;o.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>{if(M.dataset.l)return;M.dataset.l=1;const ok=i==a;s+=ok;b.textContent=(ok?'✓ ':'✗ ')+x+(ok?'':' → '+o[a]);setTimeout(()=>{delete M.dataset.l;n++;if(page=='quiz')next()},1500)};M.append(b,' ')})};next()}
if(p=='settings'){add(['dark','hc'].map(c=>`<button data-c="${c}">${c=='hc'?'High contrast':'Dark mode'}</button> `).join('')+'<p><label>Text size <input type="range" id="fs" min="90" max="160"></label></p>');
M.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{document.body.classList.toggle(b.dataset.c);put('cls',document.body.className)});
$('#fs').value=get('fs',100);$('#fs').oninput=e=>{document.documentElement.style.fontSize=e.target.value+'%';put('fs',e.target.value)}}
if(p=='camera')camera(M,add)}
function camera(M,add){const S=T.scen||E.scen;
add(`<select id="sc" aria-label="Scenario">${S.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('')}</select> <button id="go">${u('start')}</button> <button id="cap">${u('capture')}</button> <button id="sv">${u('save')}</button><p id="tip"></p><div id="stage" dir="ltr"><video playsinline muted></video><div id="ov"></div></div><input type="range" id="size" min="30" max="100" value="70" aria-label="Overlay size">`);
const ov=$('#ov'),v=$('video'),st=$('#stage');let cv;
const G=['M40 40L280 180','M150 180V30','M150 120L260 70','M100 100L280 90','M150 190V20M150 100L220 40'];
const draw=()=>{const i=+$('#sc').value;ov.innerHTML=`<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" width="300" height="220" style="width:100%;height:auto"><path d="M60 0V220" stroke="#fff" stroke-width="8" fill="none"/><path d="${G[i]}" stroke="#fff" stroke-width="5" fill="none"/><path d="M60 170L190 95M60 170L135 40" stroke="#fd0" stroke-dasharray="5"/><text x="140" y="35" fill="#fd0">45–60°</text><circle cx="85" cy="150" r="14" fill="none" stroke="#0cf" stroke-width="4"/><text x="100" y="170" fill="#0cf">collar</text><rect x="100" y="115" width="40" height="30" fill="#0c4" opacity=".5"/><rect x="60" y="115" width="20" height="30" fill="#e11" opacity=".6"/><path d="M95 105L110 165" stroke="#0f4" stroke-width="5"/></svg>`;$('#tip').textContent=S[i][1]};
$('#sc').onchange=()=>{draw();say(S[$('#sc').value][1])};draw();
$('#size').oninput=e=>ov.style.width=e.target.value+'%';
ov.onpointerdown=e=>{ov.setPointerCapture(e.pointerId);const x=e.clientX-ov.offsetLeft,y=e.clientY-ov.offsetTop;ov.onpointermove=m=>{ov.style.left=m.clientX-x+'px';ov.style.top=m.clientY-y+'px'};ov.onpointerup=ov.onpointercancel=()=>ov.onpointermove=null};
$('#go').onclick=async()=>{try{stream?.getTracks().forEach(t=>t.stop());const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(!v.isConnected){s.getTracks().forEach(t=>t.stop());return}stream=s;v.srcObject=s;v.hidden=false;ov.hidden=false;cv?.remove();cv=null;v.play()}catch{$('#tip').textContent='Camera unavailable. Allow camera access and use HTTPS.'}};
$('#cap').onclick=()=>{if(!v.videoWidth)return;cv?.remove();const c=document.createElement('canvas');c.id='pad';c.width=v.videoWidth;c.height=v.videoHeight;const x=c.getContext('2d');x.drawImage(v,0,0);
const r=v.getBoundingClientRect(),o=ov.firstChild.getBoundingClientRect(),k=c.width/r.width,img=new Image();
img.onload=()=>{x.drawImage(img,(o.left-r.left)*k,(o.top-r.top)*k,o.width*k,o.height*k);st.append(c);ov.hidden=true};img.src='data:image/svg+xml,'+encodeURIComponent(ov.innerHTML);cv=c;
const pt=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
c.onpointerdown=e=>{x.strokeStyle='#ff0';x.lineWidth=c.width/120;x.beginPath();x.moveTo(...pt(e));c.onpointermove=m=>{x.lineTo(...pt(m));x.stroke()};c.onpointerup=c.onpointercancel=()=>c.onpointermove=null}};
$('#sv').onclick=()=>{if(!cv)return;const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='pruning.png';a.click()}}
async function load(c){const l=LANGS.find(x=>x.code==c)||LANGS[0];E||=await(await fetch('lang/en.json')).json();T=await(await fetch(`lang/${l.code}.json`)).json();put('lang',l.code);$('#lang').value=l.code;document.documentElement.lang=l.code;document.documentElement.dir=l.dir;show(page)}
$('#lang').innerHTML=LANGS.map(l=>`<option value="${l.code}">${l.name}</option>`).join('');$('#lang').onchange=e=>load(e.target.value);
document.body.className=get('cls','');document.documentElement.style.fontSize=get('fs',100)+'%';
load(get('lang','en')).then(()=>{if(!get('lang_seen')){put('lang_seen',1);$('#main').insertAdjacentHTML('afterbegin','<p><b>Choose your language / भाषा / زبان ↑</b></p>')}});
navigator.serviceWorker?.register('sw.js');