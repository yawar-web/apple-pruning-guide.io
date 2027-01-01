// New front page, pruning page, vegetables, spray guide.
// name, sow month, transplant month (0 = direct/tubers), harvest month, spacing, problems. Approximate: confirm locally.
const VEG=[['Potato (plant tubers)',3,0,7,'60×20 cm','late blight, aphids'],['Tomato',3,5,7,'60×45 cm','blight, fruit borer'],['Chilli',3,5,7,'45×45 cm','aphids, wilt'],['Brinjal',3,5,7,'60×45 cm','shoot and fruit borer'],['Cabbage',3,4,6,'45×45 cm','caterpillars, aphids'],['Haakh (collard)',8,9,10,'45×30 cm','aphids, caterpillars'],['Onion',9,11,6,'15×10 cm','thrips, purple blotch'],['Peas',3,0,6,'30×8 cm','powdery mildew'],['Turnip',8,0,10,'30×10 cm','aphids, root rot']];
const mon=m=>new Date(2027,m-1).toLocaleString('en',{month:'long'});
const first=CARE.length;
CARE.push(['Open the centre','Remove crowded upright wood so light and air reach inside. Do not take too much in one year.','🌤️'],['Clean tools between trees','Wipe blades with 70% alcohol, especially after diseased wood.','🧴']);
const vegStart=CARE.length;
VEG.forEach(([n,s,t,h,sp,pr])=>CARE.push([n,`Sow: ${mon(s)}. Transplant: ${t?mon(t):'not needed'}. Harvest from: ${mon(h)}. Spacing: ${sp}. Common problems: ${pr}. Dates are approximate for Kashmir-like hills; confirm locally.`,'🥬']));
const NAMES={en:['Apple pruning','Vegetables','Orchard calendar','Spray guide','Spray calculator','Photo check','Lessons','Ask for help','Your orchard, month by month','Today'],hi:['सेब की छंटाई','सब्ज़ियाँ','बाग कैलेंडर','छिड़काव मार्गदर्शिका','घोल कैलकुलेटर','फ़ोटो जाँच','पाठ','मदद पूछें','आपका बाग, महीने दर महीने','आज'],ur:['سیب کی کٹائی','سبزیاں','باغ کیلنڈر','سپرے رہنما','سپرے کیلکولیٹر','تصویر جانچ','اسباق','مدد پوچھیں','آپ کا باغ، مہینہ بہ مہینہ','آج']};
const SAFE='Read the label. Wear gloves, mask and full sleeves. Do not spray in wind. Keep children and animals away. Respect the waiting period before harvest. Never mix products unless the label allows it. If unsure, ask the local horticulture or agriculture office.';
const vegJobs=m=>VEG.flatMap(([n,s,t,h])=>[s==m&&'Sow '+n,t==m&&'Transplant '+n,h==m&&'Harvest '+n].filter(Boolean)).slice(0,3);
const show3=show;
show=p=>{show3(p);const M=$('#main'),n=E.lessons.length,m=new Date().getMonth()+1,N=NAMES[$('#lang').value]||NAMES.en;
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const withDone=i=>{const d=art(i);if(i>=n){const b=el(`<button>${u('done')}</button>`),done=get('done',[]);if(done.includes(i))b.textContent='✓ '+b.textContent;b.onclick=()=>{put('done',[...new Set([...get('done',[]),i])]);b.textContent='✓ '+u('done')};d.append(b)}return d};
if(p=='home'){const q=$('#q'),res=$('#res'),tip=M.querySelector(':scope>article'),bar=$('#sh').parentElement,fab=M.querySelector('.fab');
 const hero=el(`<div class="hero"><svg viewBox="0 0 320 110" aria-hidden="true"><rect width="320" height="110" fill="#fbe7c0"/><circle cx="270" cy="28" r="16" fill="#f4a72c"/><path d="M0 80Q90 55 180 80T320 75V110H0Z" fill="#7fa864"/>${[45,130,215].map(x=>`<path d="M${x} 90V65" stroke="#7a4b28" stroke-width="7"/><circle cx="${x}" cy="52" r="24" fill="#3f7a35"/><circle cx="${x-9}" cy="50" r="4" fill="#c22"/><circle cx="${x+10}" cy="60" r="4" fill="#c22"/>`).join('')}</svg><b>${N[8]}</b></div>`);
 const jobs=[...MONTHS[m-1].split(';').map(s=>s.trim().replace(/\.$/,'')).filter(Boolean).slice(0,3)],v=vegJobs(m);
 const today=el(`<article dir="ltr"><h2>${N[9]}: ${mon(m)}</h2><b>🍎 Orchard</b><br>${jobs.join('<br>')}<br><b>🥬 Vegetables</b><br>${v.join('<br>')||'Plan beds and order seed.'}</article>`);
 const grid=el('<div class="grid"></div>');['✂️','🥬','📅','🧴','🧮','📷','📚','💬'].forEach((ic,i)=>{const c=el(`<div><button><span>${ic}</span>${N[i]}</button><button aria-label="Listen ${N[i]}">🔊</button></div>`),[a,b]=c.children;a.onclick=()=>i==4?location.href='calculator.html':show(['apple','veg','calendar','spray','','camera','lessons','chat'][i]);b.onclick=()=>say(N[i]);grid.append(c)});
 M.replaceChildren(hero,q,res,today,grid,tip,bar,fab)}
if(p=='apple'){[0,1,2].forEach(i=>M.append(art(i)));M.insertAdjacentHTML('beforeend',diagram);M.append(withDone(n+first),withDone(n+first+1))}
if(p=='veg')VEG.forEach((_,i)=>M.append(art(n+vegStart+i)));
if(p=='veg'||p=='spray')M.insertAdjacentHTML('afterbegin',`<article class="stop" dir="ltr">⚠️ ${SAFE}</article>`);
if(p=='veg')M.insertAdjacentHTML('beforeend','<p>Spray by type only, when a problem is seen: fungicide for diseases, insecticide for insects.</p>');
if(p=='spray')for(let i=6;i<14;i++){const d=art(n+i),b=el('<button class="wide">🧮 Calculator</button>');b.onclick=()=>location.href='calculator.html';d.append(b);M.append(d)}
if(p=='calendar')M.insertAdjacentHTML('beforeend','<h2>Vegetable calendar</h2>'+MONTHS.map((_,i)=>`<p dir="ltr"><b>${mon(i+1)}</b>: ${vegJobs(i+1).join(', ')||'planning'}</p>`).join(''))};
const head=document.querySelector('header');head.querySelector('b').innerHTML='<img src="images/logo.svg" width="40" height="40" alt=""> Apple Pruning Guide';
const sp=document.createElement('button');sp.textContent='🔊';sp.setAttribute('aria-label','Read this page');sp.onclick=()=>say($('#main').innerText.slice(0,1500));head.append(sp);
if(!sessionStorage.splash){sessionStorage.splash=1;const s=document.createElement('div');s.id='splash';s.innerHTML='<img src="images/logo.svg" width="160" height="160" alt="">';document.body.append(s);setTimeout(()=>s.remove(),1200)}
if(T)show(page);
