// Assistant. Online answers go through worker.js (the key stays on the server). Offline answers use app content.
const words=s=>s.toLowerCase().match(/[\p{L}\p{M}]{3,}/gu)||[];
function findAnswers(q){const w=words(q);return allLessons().map((l,i)=>{const t=l.join(' ').toLowerCase();return{l,n:w.filter(x=>t.includes(x)).length+2*w.filter(x=>l[0].toLowerCase().includes(x)).length}}).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,2)}
const TALK={en:{hi:'Hello! Ask me about your orchard.',off:'This is the offline answer.',no:'Sorry, I do not know that yet. Please ask your local horticulture office.',dose:'Please read the dose on the product label, or ask your local horticulture office. I can open the calculator for you.',mix:'Type the tank water and the dose from your label into the calculator. It works out the amount.',chips:['When should I prune?','How do I mix a spray?','Which vegetables can I sow now?'],nw:'New chat'},
hi:{hi:'नमस्ते! अपने बाग के बारे में पूछें।',off:'यह ऑफ़लाइन जवाब है।',no:'माफ़ कीजिए, मुझे यह अभी नहीं पता। स्थानीय बागवानी कार्यालय से पूछें।',dose:'मात्रा उत्पाद के लेबल पर पढ़ें या बागवानी कार्यालय से पूछें। मैं कैलकुलेटर खोल सकता हूँ।',mix:'कैलकुलेटर में टंकी का पानी और लेबल की मात्रा लिखें। वह कुल दवा बता देगा।',chips:['छंटाई कब करें?','छिड़काव घोल कैसे बनाएँ?','अभी कौन सी सब्ज़ी बोएँ?'],nw:'नई बातचीत'},
ur:{hi:'السلام علیکم! اپنے باغ کے بارے میں پوچھیں۔',off:'یہ آف لائن جواب ہے۔',no:'معاف کیجیے، مجھے یہ ابھی معلوم نہیں۔ مقامی باغبانی دفتر سے پوچھیں۔',dose:'مقدار دوا کے لیبل پر پڑھیں یا باغبانی دفتر سے پوچھیں۔ میں کیلکولیٹر کھول سکتا ہوں۔',mix:'کیلکولیٹر میں ٹینک کا پانی اور لیبل کی مقدار لکھیں۔ وہ کل دوا بتا دے گا۔',chips:['کٹائی کب کریں؟','سپرے محلول کیسے بنائیں؟','ابھی کون سی سبزی بوئیں؟'],nw:'نئی گفتگو'}};
const DOSE=/dose|dosage|how much|मात्रा|कितनी|مقدار|کتنی/i,NUM=/\d\s*(g|ml|gram|millilit|ग्राम|मिली|گرام|ملی)/i;
async function offline(q,t){if(DOSE.test(q))return[t.dose,true];
 if(/mix|calculator|घोल|कैलकुलेटर|محلول|کیلکولیٹر/i.test(q))return[t.mix,true];
 if(/vegetable|सब्ज़|سبزی/i.test(q)&&/sow|बो|بو/i.test(q)){const m=new Date().getMonth()+1,v=VEG.filter(x=>x[1]==m).map(x=>x[0]);return[v.length?v.join(', '):'No sowing is listed for this month. Check locally.']}
 try{const p=(await(await readPack('data/products.json')).json()).products.find(x=>!x.sample&&q.toLowerCase().includes(x.name.toLowerCase()));if(p)return[`${p.name}: ${p.type}, ${p.problem}. Read the printed label.`]}catch{}
 const f=findAnswers(q);return[f.length?f.map(x=>x.l[0]+': '+x.l[1]).join('\n\n'):t.no]}
async function online(q){const c=new AbortController(),timer=setTimeout(()=>c.abort(),20000);try{const r=await fetch(AI_URL,{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({q,context:findAnswers(q).map(x=>x.l.join(': ')).join(' | ')})});const a=(await r.json()).answer;if(!r.ok||!a)throw 0;return a}finally{clearTimeout(timer)}}
function chat(M){const c=$('#lang').value,t=TALK[c=='ks'?'ur':c],voice={en:'en-IN',hi:'hi-IN'}[c]||'ur-PK',SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 M.innerHTML=`<div class="row"><button id="new">＋ ${t.nw}</button><select id="rate" aria-label="Voice speed"><option value="0.75">Slow</option><option value="1" selected>Normal</option><option value="1.35">Fast</option></select></div>${c=='ks'?'<p><small>Kashmiri: Urdu text and voice, needs native review.</small></p>':''}<div id="log" aria-live="polite"></div><div id="sug"></div><div class="row"><input id="ask" aria-label="Question"><button id="mic" aria-label="Voice input">🎤</button><button id="snd" aria-label="Send">➤</button></div><small>AI advice is a guide, not a replacement for a local expert.</small>`;
 const q=s=>M.querySelector(s),log=q('#log'),inp=q('#ask'),mic=q('#mic');
 const bubble=(text,me)=>{const d=document.createElement('div');d.className='bubble'+(me?' me':'');d.dir='auto';d.textContent=text;log.append(d);d.scrollIntoView({block:'nearest'});return d};
 const extra=(d,label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;d.append(document.createElement('br'),b)};
 async function ask(text){if(!text)return;inp.value='';q('#sug').hidden=true;bubble(text,1);const d=bubble('● ● ●');d.classList.add('typing');
  let a,calc,on=false;
  if(AI_URL&&!pref('offline')&&navigator.onLine&&!DOSE.test(text))try{a=await online(text);on=true;if(NUM.test(a)){a=t.dose;calc=true}}catch{}
  if(!on){[a,calc]=await offline(text,t);a=t.off+'\n'+a}
  d.classList.remove('typing');d.textContent=(on?'🟢 Online':'⚪ Offline')+'\n'+a;
  extra(d,'🔊',()=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(a);m.lang=voice;m.rate=+q('#rate').value;speechSynthesis.speak(m)});
  if(calc)extra(d,'🧮 Calculator',()=>location.href='calculator.html')}
 bubble(t.hi);t.chips.forEach(x=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>ask(x);q('#sug').append(b)});
 q('#snd').onclick=()=>ask(inp.value.trim());inp.onkeydown=e=>{if(e.key=='Enter')ask(inp.value.trim())};q('#new').onclick=()=>show('chat');
 if(!SR)mic.hidden=true;else mic.onclick=()=>{const r=new SR();r.lang=voice;r.onresult=e=>ask(e.results[0][0].transcript);r.onerror=()=>bubble('🎤 ✗');r.start()}}
