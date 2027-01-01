// Sign-in, simple Home, weather page, apple buttons, voice call, farm book.
DATA_KEYS.push('user','book','shop','voice');
const EMO=['🥔','🍅','🌶️','🍆','🥦','🥬','🧅','🫛','🥕'];
const me=()=>pref('user');
const big=(icon,text,fn)=>{const b=H('button','',fn);b.className='tile';b.append(H('span',icon),H('b',text));return b};
const grid_=(...k)=>{const d=H('div');d.className='tiles';d.append(...k);return d};
const month=()=>new Date().getMonth();
const SEASON=()=>[['❄️ Winter','Dormant pruning and dormant spray','#5c7fa6'],['🌸 Spring','Flowering care: protect bees','#b0587a'],['☀️ Summer','Thinning, water and summer pruning','#3f7a35'],['🍎 Autumn','Harvest and post-harvest care','#a8521f']][[0,0,1,1,1,2,2,2,3,3,3,0][month()]];
let locating=false;
function locate(force){if(locating||!navigator.geolocation||!force&&Date.now()-(pref('wx')?.at||0)<36e5)return;locating=true;
 navigator.geolocation.getCurrentPosition(async p=>{try{await getWeather(p.coords.latitude,p.coords.longitude,'📍');if(page=='home'||page=='weather')show(page)}catch{}locating=false},()=>locating=false,{timeout:15000})}
function login(M){const name=H('input'),place=H('input'),lg=H('select'),boxes=H('div');name.placeholder=name.ariaLabel='Your name';place.placeholder=place.ariaLabel='Village or town';lg.ariaLabel='Language';
 LANGS.forEach(l=>lg.add(new Option(l.name,l.code)));lg.value=$('#lang').value;lg.onchange=()=>load(lg.value);
 ['Apple',...VEG.map(v=>v[0])].forEach((c,i)=>{const l=H('label'),x=H('input');x.type='checkbox';x.value=c;l.className='set';l.append((i?EMO[i-1]:'🍎')+' '+c,x);boxes.append(l)});
 const msg=H('p'),go=H('button','Start ➜',()=>{const crops=[...boxes.querySelectorAll(':checked')].map(x=>x.value);if(!crops.length){msg.textContent='Tick at least one crop.';return}save('user',{name:name.value.trim(),crops});if(place.value.trim())save('place',place.value.trim());show('home')});go.className='wide';
 const logo=H('img');logo.src='logo.svg';logo.alt='';logo.width=120;
 M.replaceChildren(card_(logo,H('h2','Welcome, farmer'),name,place,lg,H('h2','What do you farm?'),boxes,msg,go,H('small','No password. Your details stay on this phone.')))}
function home(M){const u_=me(),[s,todo,col]=SEASON(),m=month()+1;
 const hero=H('div');hero.className='heroph season';hero.style.setProperty('--tint',col);hero.append(H('b','Himalayan Orchard and Farm Assistant'),H('span',s+(u_.name?' · '+u_.name:'')));
 const talk=big('🎙️','Talk to AI assistant',()=>show('chat'));talk.classList.add('talk');
 const now=card_(H('h2','Do now'));if(u_.crops.includes('Apple'))now.append(H('p','🍎 '+todo+'\n'+MONTHS[month()]));
 VEG.forEach((v,i)=>{if(!u_.crops.includes(v[0]))return;const j=[v[1]==m&&'sow',v[2]==m&&'transplant',v[3]==m&&'harvest'].filter(Boolean);const b=H('button',`${EMO[i]} ${v[0]}: ${j.join(', ')||((v[1]<=v[3]?m>=v[1]&&m<=v[3]:m>=v[1]||m<=v[3])?'care and check':'plan and prepare')}`,()=>{crop=i;show('crop')});b.className='wide';now.append(b)});
 const sow=VEG.filter(v=>v[1]==m).map(v=>v[0]);now.append(H('p','🌱 Sow this month: '+(sow.join(', ')||'nothing listed')));
 const g=H('div');g.className='grid';[['pruning','✂️','Apple','apple'],['vegetables','🥬','Vegetables','veg'],['weather','⛅','Weather','weather'],['calculator','🧮','Calculator',''],['lessons','📚','Lessons','lessons'],['calendar','📅','Calendar','calendar'],['spray','💧','Spray guide','spray'],['photo-check','📷','Photo check','camera'],['book','📒','My farm book','book'],['products','🧴','Products','products'],['updates','🔄','Updates','updates'],['settings','⚙️','Settings','settings']].forEach(([f,i,t,to])=>g.append(card(f,i,t,()=>to?show(to):location.href='calculator.html')));
 M.replaceChildren(hero,talk,now,g);locate()}
const APPLE=[['✂️','How to cut',[2]],['🌳','How to shape',[4]],['4️⃣','Remove first',[1]],['📅','When',[0]],['🌿','Branches',[5]],['🦠','Disease',[6]],['🏔️','Kashmir hills',[8]],['⚠️','Mistakes',[9]]];
function apple(M){const out=H('div');M.replaceChildren(H('h2','Apple pruning'),grid_(...APPLE.map(([i,t,l])=>big(i,t,()=>{out.replaceChildren(...l.map(art));if(l[0]==2)out.insertAdjacentHTML('afterbegin',diagram);out.scrollIntoView()}))),out,videoSlot('apple'))}
function book(M){const type=H('select');['Job done','Spray','Expense','Income','Market price'].forEach(t=>type.add(new Option(t)));type.ariaLabel='Type';
 const what=H('input'),where=H('input'),amt=H('input'),date=H('input');what.placeholder=what.ariaLabel='What';where.placeholder=where.ariaLabel='Which plot or market';amt.type='number';amt.min=0;amt.placeholder=amt.ariaLabel='Amount ₹';date.type='date';date.ariaLabel='Date';date.valueAsDate=new Date();
 const add=H('button','Save',()=>{if(!what.value.trim())return;save('book',[{t:type.value,w:what.value.trim(),p:where.value.trim(),a:+amt.value||0,d:date.value},...pref('book',[])]);book(M)});add.className='wide';
 const list=pref('book',[]),sum=t=>list.filter(x=>x.t==t).reduce((s,x)=>s+x.a,0),log=card_(H('p',`Income ₹${sum('Income')} · Expense ₹${sum('Expense')}`));
 list.forEach((x,i)=>log.append(H('p',`${x.d} · ${x.t}: ${x.w}${x.p?' ('+x.p+')':''}${x.a?' ₹'+x.a:''} `),H('button','Delete',()=>{list.splice(i,1);save('book',list);book(M)})));
 const a=H('a','Official mandi prices (India): agmarknet.gov.in');a.href='https://agmarknet.gov.in/';M.replaceChildren(H('h2','My farm book'),card_(type,what,where,amt,date,add),log,a)}
function shop(M){const i=H('input');i.placeholder=i.ariaLabel='Item to buy';const list=pref('shop',[]);
 M.replaceChildren(H('h2','Grocery and farm shopping list'),i,H('button','Add',()=>{if(i.value.trim()){save('shop',[...list,i.value.trim()]);shop(M)}}));
 list.forEach((x,n)=>{const b=H('button','✓ '+x,()=>{list.splice(n,1);save('shop',list);shop(M)});b.className='wide';M.append(b)})}
// Voice call: listen, answer, speak, listen again.
let calling=false,rec;
const vlang=()=>speechSynthesis.getVoices().find(v=>v.name==pref('voice'));
function endCall(){calling=false;rec?.abort();window.speechSynthesis?.cancel()}
function callButton(M){const SR=window.SpeechRecognition||window.webkitSpeechRecognition,state=H('p');state.setAttribute('aria-live','polite');
 const b=big('📞','Start voice call',()=>{if(calling){endCall();b.lastChild.textContent='Start voice call';state.textContent='';return}if(!SR||!window.speechSynthesis){state.textContent='Voice call is not supported on this phone. Please type.';return}calling=true;b.lastChild.textContent='End call';listen()});b.classList.add('talk');
 const app=()=>{const c=$('#lang').value;return c=='ks'?'ur':c},lang=()=>vlang()?.lang||app()+'-IN';
 const listen=()=>{if(!calling||!b.isConnected)return endCall();state.textContent='🎧 Listening…';rec=new SR();rec.lang=lang();let heard=false;
  rec.onresult=async e=>{heard=true;const q=e.results[0][0].transcript,t=TALK[app()];state.textContent='⏳ '+q;let a;
   if(AI_URL&&!pref('offline')&&navigator.onLine&&!DOSE.test(q))try{a=await online(q+'\n(Answer in language: '+lang()+')');if(NUM.test(a))a=t.dose}catch{}
   a||=(await offline(q,t))[0];if(!calling||!b.isConnected)return;state.textContent='🔊 '+a;const m=new SpeechSynthesisUtterance(a);if(vlang())m.voice=vlang();m.lang=lang();m.onend=()=>setTimeout(listen,300);speechSynthesis.speak(m)};
  rec.onend=()=>{if(!heard&&calling){calling=false;b.lastChild.textContent='Start voice call';state.textContent='I did not hear you. Tap to try again.'}};rec.start()};
 M.prepend(b,state)}
const show9=show;
show=p=>{endCall();if(!me()){show9('home');page='home';login($('#main'));$('#nav').hidden=true;return}
 show9(['weather','book','shop'].includes(p)?'':p);page=p;$('#nav').hidden=false;const M=$('#main');
 if(p=='home')home(M);if(p=='apple')apple(M);if(p=='book')book(M);if(p=='shop')shop(M);
 if(p=='veg')M.querySelectorAll('button.wide').forEach((b,i)=>b.textContent=EMO[i]+' '+VEG[i][0]);
 if(p=='weather'){M.replaceChildren(weatherCard());const r=H('button','🔄 Refresh from my location',()=>locate(true));r.className='wide';M.append(r);locate(true)}
 if(p=='chat')callButton(M);
 if(p=='more'){M.replaceChildren(grid_(...[['💬','Assistant','chat'],['🧰','Tools','tools'],['❓','Quiz','quiz'],['📖','Glossary','glossary'],['🛒','Grocery','shop'],['⚙️','Settings','settings']].map(([i,t,to])=>big(i,t,()=>show(to))),big('📲','Install app',async()=>{if(installEvent){installEvent.prompt();installEvent=null}else alert('Open the browser menu and choose Add to Home screen. On iPhone tap Share first.')})),card_(H('p','Made by Yawar Abbas Dar (यावर अब्बास डार)\nyawarabbasdar78@gmail.com\n© 2026 Yawar Abbas Dar. All rights reserved.')))}
 if(p=='settings'){const s=H('select');s.ariaLabel='Voice language';const fill=()=>{s.replaceChildren(new Option('Automatic',''));(window.speechSynthesis?.getVoices()||[]).forEach(v=>s.add(new Option(`${v.lang} · ${v.name}`,v.name)));s.value=pref('voice','')};fill();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=fill;s.onchange=()=>save('voice',s.value);
  M.prepend(card_(H('h2','Voice language (voice call)'),s,H('small','Lists the voices on this phone. Online answers follow it; offline answers are English, Hindi or Urdu.'),H('button','Change my crops and details',()=>{localStorage.removeItem('user');show('home')})))}
 const nav=$('#nav');if(!nav.querySelector('.ai')){const b=H('button','',()=>show('chat'));b.className='ai';b.innerHTML='<span>🎙️</span>AI';nav.children[3]?.before(b)}
 scrollTo(0,0)};
if(T)show(page);
