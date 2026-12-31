// Orchard assistant: offline answers from app content first; optional streamed online answer with the user's key.
const words=s=>s.toLowerCase().match(/[\p{L}\p{M}]{3,}/gu)||[];
function findAnswers(q){const w=words(q);return allLessons().map((l,i)=>{const t=(l.join(' ')+' '+(E.lessons[i]||CARE[i-E.lessons.length]||[]).join(' ')).toLowerCase();return{i,l,n:w.filter(x=>t.includes(x)).length+2*w.filter(x=>l[0].toLowerCase().includes(x)).length}}).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,2)}
// Streaming: read server-sent events and pass each new piece of text to onText.
async function onlineAnswer(q,key,ctx,onText){const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:1500,stream:true,system:'You are an apple orchard assistant for cold hill regions. Answer briefly in the language of the question. No pesticide product names or doses. Refer to labels and the local agriculture department. App notes: '+ctx,messages:[{role:'user',content:q}]})});
if(!r.ok)throw 0;const rd=r.body.getReader(),dec=new TextDecoder();let buf='',all='';
for(;;){const{done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();
 for(const l of lines)if(l.startsWith('data:'))try{const j=JSON.parse(l.slice(5));if(j.delta?.text){all+=j.delta.text;onText(all)}}catch{}}
if(!all)throw 0;return all}
function chat(M){const c=$('#lang').value,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
M.insertAdjacentHTML('beforeend','<h2>💬 Orchard assistant</h2><p><small>AI advice is a guide, not a replacement for a local expert.</small></p><label><input type="checkbox" id="talk"> 🔊 Speak replies</label><div id="sug"></div><div id="log" aria-live="polite"></div><div class="row"><input id="ask" aria-label="Question"><button id="mic" aria-label="Voice input">🎤</button><button id="snd" aria-label="Send">➤</button></div>');
const log=M.querySelector('#log'),inp=M.querySelector('#ask'),mic=M.querySelector('#mic'),talk=M.querySelector('#talk');
const line=t=>{const p=document.createElement('p');p.textContent=t;p.dir='auto';log.append(p);return p};
// Browser speech has no Kashmiri, so Kashmiri uses text, suggestions and the recorded-audio player.
const speak=t=>{if(!talk.checked||c=='ks'||!log.isConnected)return;const v=speechSynthesis?.getVoices()||[];if(v.length&&!v.some(x=>x.lang.startsWith(c))){line('No voice for this language on this phone.');return}say(t)};
async function ask(q){if(!q)return;inp.value='';line('🧑‍🌾 '+q);const found=findAnswers(q),text=found.map(f=>f.l[0]+': '+f.l[1]).join('\n\n'),p=line('🍎 '+(text||'Not found in the app. Try words like scab, pruning or spray.'));
 if(found[0])p.after(player(found[0].i,found[0].l.join('. ')));const key=get('key','');let out=text;
 if(key&&navigator.onLine){const o=line('🌐 …');try{out=await onlineAnswer(q,key,text,s=>o.textContent='🌐 '+s)}catch{o.textContent='Online AI failed or stopped. Check your key and connection.'}}speak(out)}
M.querySelector('#snd').onclick=()=>ask(inp.value.trim());inp.onkeydown=e=>{if(e.key=='Enter')ask(inp.value.trim())};
[1,2,6,12].forEach(i=>{const b=document.createElement('button'),t=allLessons()[i][0];b.textContent=t;b.onclick=()=>ask(t);M.querySelector('#sug').append(b,' ')});
if(!SR||c=='ks')mic.hidden=true;else mic.onclick=()=>{const r=new SR();r.lang=c+'-IN';r.onresult=e=>ask(e.results[0][0].transcript);r.onerror=()=>line('Voice input did not work. Please type.');r.start()}}
