// Platform layer: new name, nested crops, pruning section, calendar, spray log, own products.
const APP='Himalayan Orchard and Farm Assistant';document.title=APP;
const hb=document.querySelector('header b');if(hb)hb.lastChild.textContent=' '+APP;
DATA_KEYS.push('spraylog','myprod','owmkey');
// Remedies: field hygiene first, then biological, a chemical TYPE last.
const REMEDY=['Blight: certified seed, rotate, remove infected leaves, then a labelled fungicide. Aphids: natural enemies, then soap or insecticide.','Blight: stake, water at the base, then fungicide. Fruit borer: pick damaged fruit, use traps, then insecticide.','Aphids: yellow traps, then soap or insecticide. Wilt: drain well and rotate; remove sick plants.','Borer: cut and destroy bored shoots and fruit, use traps, then insecticide.','Caterpillars: hand pick, use nets, then a biological spray. Aphids: soap spray.','Aphids and caterpillars: check leaf undersides, hand pick, soap spray. Keep the label waiting period before picking leaves.','Thrips: blue traps, then insecticide. Purple blotch: rotate, avoid wet leaves, then fungicide.','Powdery mildew: wider spacing, resistant seed, then sulfur or another labelled fungicide.','Aphids: soap spray. Root rot: improve drainage and rotate.'];
const STAGES=[['Green tip','Protective fungicide for scab and powdery mildew.',3],['Pink bud','Fungicide. Insecticide only if pests are seen.',4],['Bloom','No insecticide and no routine spraying: protect bees. Ask your department about disease warnings.',4],['Petal fall','Fungicide and insecticide (scab, codling moth), after bees have finished.',5],['Spring to summer','As needed after scouting: fungicide, miticide or insecticide. Watch the weather.',6]];
const H=(tag,text,on)=>{const e=document.createElement(tag);e.textContent=text||'';if(on)e.onclick=on;return e};
const card_=(...k)=>{const a=H('article');a.dir='auto';a.append(...k);return a};
let crop=0;
const rainSoon=()=>{const w=pref('wx');return w&&Date.now()-w.at<432e5&&w.daily.precipitation_sum.slice(0,2).some(x=>x>=1)};
const due=()=>pref('spraylog',[]).slice(0,1).filter(x=>x.next&&new Date(x.next)-Date.now()<3*864e5);
function ics(x){const d=x.next.replace(/-/g,''),t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:orchard','BEGIN:VEVENT','UID:'+Date.now()+'@orchard','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),`DTSTART:${d}T070000`,'DURATION:PT1H','SUMMARY:Check weather and spray plan: '+x.stage,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Spray check','TRIGGER:-PT12H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n'),a=H('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='spray-reminder.ics';a.click()}
function sprayPage(M){M.replaceChildren(card_(H('b','⚠️ '+NOTE)),H('p','Exact timing depends on local weather. Follow the horticulture department schedule.'));
 if(rainSoon())M.append(card_(H('b','🌧️ Rain expected. Check the label drying time before any spray.')));
 STAGES.forEach(([s,t])=>M.append(card_(H('h2',s),H('p',t),H('button','🧮 Calculator',()=>location.href='calculator.html'))));
 const st=H('select'),date=H('input'),gap=H('input');STAGES.forEach(s=>st.add(new Option(s[0])));st.ariaLabel='Stage';date.type='date';date.ariaLabel='Date sprayed';date.valueAsDate=new Date();gap.type='number';gap.min=1;gap.placeholder=gap.ariaLabel='Days until next spray (from label or schedule)';gap.style.width='100%';
 const log=card_(H('h2','📌 Log a spray'),st,date,gap,H('button','Save',()=>{if(!date.value)return;let next='';if(+gap.value>0){const d=new Date(date.value);d.setUTCDate(d.getUTCDate()+ +gap.value);next=d.toISOString().slice(0,10)}save('spraylog',[{stage:st.value,date:date.value,next},...pref('spraylog',[])].slice(0,30));window.Notification?.requestPermission();sprayPage(M)}));
 pref('spraylog',[]).forEach(x=>{const p=H('p',`${x.date} · ${x.stage}${x.next?' · next '+x.next:''} `);if(x.next)p.append(H('button','⏰ Add to phone calendar',()=>ics(x)));log.append(p)});M.append(log)}
function myProducts(M){const box=card_(H('h2','My products'));const cat=H('select');['Equipment','Seeds','Fertilizer','Pesticide'].forEach(c=>cat.add(new Option(c)));cat.ariaLabel='Category';
 const name=H('input'),price=H('input'),img=H('input');name.placeholder=name.ariaLabel='Name';price.placeholder=price.ariaLabel='Price in ₹';price.type='number';price.min=0;img.type='file';img.accept='image/*';img.ariaLabel='Photo';
 const msg=H('p'),list=H('div');
 const draw=()=>{list.textContent='';pref('myprod',[]).forEach((p,i)=>{const pic=p.img?H('img'):H('p','🖼️ No photo');if(p.img){pic.src=p.img;pic.alt=p.name;pic.style.maxWidth='100%'}list.append(card_(pic,H('b',`${p.name} · ${p.cat} · ${p.price?'₹'+p.price:'price not set'}`),H('button','Remove',()=>{const a=pref('myprod',[]);a.splice(i,1);save('myprod',a);draw()})))})};
 const add=H('button','Add product',async()=>{if(!name.value.trim())return;let data='';if(img.files[0])try{const b=await createImageBitmap(img.files[0]),c=H('canvas'),k=Math.min(1,480/b.width);c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);data=c.toDataURL('image/jpeg',.7)}catch{msg.textContent='Photo could not be read.'}
  try{localStorage.myprod=JSON.stringify([...pref('myprod',[]),{cat:cat.value,name:name.value.trim(),price:price.value,img:data}]);name.value=price.value=img.value='';draw()}catch{msg.textContent='Storage is full.'}});
 box.append(cat,name,price,img,add,msg,list);M.append(box);draw()}
const show8=show;
show=p=>{show8(p==='crop'?'':p);page=p;const M=$('#main');
 if(p=='apple'){M.replaceChildren(...[0,1,2,4,5,6,8,9].map(i=>art(i)),videoSlot('apple'))}
 if(p=='lesson')M.append(videoSlot('lesson-'+open));
 if(p=='veg'){M.replaceChildren(H('h2','Vegetables'));VEG.forEach((v,i)=>{const b=H('button','🌱 '+v[0],()=>{crop=i;show('crop')});b.className='wide';M.append(b)})}
 if(p=='crop'){const[n,s,t,h,sp,pr]=VEG[crop];M.replaceChildren(H('button','← Vegetables',()=>show('veg')),card_(H('h2',n),H('p',`Sow: ${mon(s)}\nTransplant: ${t?mon(t):'not needed'}\nHarvest from: ${mon(h)}\nSpacing: ${sp}`),H('p','Prepare well drained soil with rotted manure. Feed as a soil test advises. Water regularly without waterlogging. Weed early.')),card_(H('h2','Problems and remedies'),H('p',pr+'\n\n'+REMEDY[crop]),H('small','Dates are approximate for Kashmir-like hills. Confirm locally.')),videoSlot('crop-'+n))}
 if(p=='calendar'){M.replaceChildren(...MONTHS.map((t,i)=>card_(H('h2',mon(i+1)),H('p','🍎 '+t),H('p','🥬 '+(vegJobs(i+1).join(', ')||'Planning')),H('p','💧 '+(STAGES.filter(x=>x[2]==i+1).map(x=>x[0]).join(', ')||(i<2?'Dormant spray when weather allows':'Spray only as needed'))))))}
 if(p=='spray')sprayPage(M);
 if(p=='products')myProducts(M);
 if(p=='home'&&(due().length||due().length&&rainSoon()))M.prepend(card_(H('b',`⏰ Spray check due ${due()[0].next}${rainSoon()?'. Rain is expected.':''}`)));
 if(p=='settings'){const k=H('input');k.type='password';k.value=pref('owmkey','');k.ariaLabel='OpenWeatherMap key';k.onchange=()=>save('owmkey',k.value.trim());M.append(card_(H('h2','OpenWeatherMap key (optional)'),k,H('small','Stored on this phone. Without a key, Open-Meteo is used.')))}};
// OpenWeatherMap when the user has added a key; same shape as the Open-Meteo data.
const meteo=getWeather;
getWeather=async(lat,lon,name)=>{const key=pref('owmkey');if(!key)return meteo(lat,lon,name);
 const r=await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat.toFixed(2)}&lon=${lon.toFixed(2)}&units=metric&appid=${encodeURIComponent(key)}`,{cache:'no-store'});if(!r.ok)return meteo(lat,lon,name);const j=await r.json(),days=[0,1,2].map(i=>j.list.slice(i*8,i*8+8)),sum=(a,k)=>a.reduce((s,x)=>s+(x[k]?.['3h']||0),0);
 save('wx',{lat,lon,name,at:Date.now(),temp:j.list[0].main.temp,daily:{temperature_2m_min:days.map(d=>Math.min(...d.map(x=>x.main.temp_min))),temperature_2m_max:days.map(d=>Math.max(...d.map(x=>x.main.temp_max))),precipitation_sum:days.map(d=>sum(d,'rain')+sum(d,'snow')),precipitation_probability_max:days.map(d=>Math.max(...d.map(x=>x.pop*100))),snowfall_sum:days.map(d=>sum(d,'snow')),wind_speed_10m_max:days.map(d=>Math.max(...d.map(x=>x.wind.speed*3.6)))}})};
if(due().length&&window.Notification?.permission=='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification(APP,{body:'Spray check due '+due()[0].next}));
if(T)show(page);
