// Full settings screen. Every control here changes something.
const HEAD={en:['Language and voice','Display','My orchard','Calculator','Assistant','Storage and updates','Data and privacy','Help and about'],hi:['भाषा और आवाज़','दिखावट','मेरा बाग','कैलकुलेटर','सहायक','स्टोरेज और अपडेट','डेटा और निजता','मदद और परिचय'],ur:['زبان اور آواز','ظاہری شکل','میرا باغ','کیلکولیٹر','معاون','ذخیرہ اور اپ ڈیٹ','ڈیٹا اور رازداری','مدد اور تعارف']};
const DATA_KEYS=['done','fav','recent','hist','packv','packprev','lang','lang_seen'];
const show6=show;
show=p=>{show6(p);applyPrefs();const M=$('#main');
 if(p=='home'){const n=pref('orchard','');if(n){const h=document.createElement('h2');h.textContent='🌳 '+n;M.prepend(h)}}
 if(p=='chat'){if(pref('nomic',false))$('#mic').hidden=true;
  new MutationObserver(ms=>{if(pref('auto',false))ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.tagName=='BUTTON'&&n.textContent=='🔊')n.click()}))}).observe($('#log'),{childList:true,subtree:true})}
 if(p=='settings')settings(M)};
function settings(M){const c=$('#lang').value,H=HEAD[c=='ks'?'ur':c];M.innerHTML='<input id="find" aria-label="Search settings" placeholder="🔍 Search settings">';let sec;
 const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
 const group=i=>{sec=el('article');sec.append(el('h2',H[i]));M.append(sec)};
 const row=(text,control,help)=>{const l=el('label',text);l.className='set';l.append(control);if(help)l.append(el('small',help));sec.append(l);return control};
 const check=(k,text,help)=>{const i=el('input');i.type='checkbox';i.checked=!!pref(k,false);i.onchange=()=>{save(k,i.checked);applyPrefs()};row(text,i,help)};
 const pick=(k,text,opts,d)=>{const s=el('select');opts.forEach(([v,t])=>s.add(new Option(t,v)));s.value=pref(k,d);s.onchange=()=>{save(k,isNaN(s.value)||s.value===''?s.value:+s.value);applyPrefs()};return row(text,s)};
 const field=(k,text,type)=>{const i=el('input');i.type=type;if(type=='number')i.min=0;i.value=pref(k,'');i.onchange=()=>save(k,i.value);row(text,i)};
 const button=(text,fn)=>{const b=el('button',text);b.className='wide';b.onclick=fn;sec.append(b);return b};
 group(0);const lg=el('select');LANGS.forEach(l=>lg.add(new Option(l.name,l.code)));lg.value=c;lg.onchange=()=>load(lg.value);row('App language',lg,'Voice follows this language.');
 pick('vrate','Speech speed',[[0.75,'Slow'],[1,'Normal'],[1.3,'Fast']],1);pick('vol','Speech volume',[[0.4,'Low'],[0.7,'Medium'],[1,'Full']],1);
 check('auto','Read assistant answers aloud');check('nomic','Turn off voice input');
 group(1);pick('theme','Theme',[['light','Light'],['dark','Dark'],['auto','Automatic']],'light');pick('green','Accent colour',[[0,'Apple red'],[1,'Leaf green']],0);
 const fs=el('input');fs.type='range';fs.min=90;fs.max=160;fs.value=pref('fs',100);fs.oninput=()=>{save('fs',+fs.value);applyPrefs()};row('Text size',fs);
 check('bold','Bold text');check('wide-lines','More line spacing');pick('serif','Font',[[0,'Standard'],[1,'Serif']],0);check('hc','High contrast');check('still','Reduce motion');check('bigb','Large buttons');check('lefty','Left handed layout');check('simple','Simple mode','Fewer cards on Home.');
 group(2);field('orchard','Orchard name','text');field('trees','Number of trees','number');field('land','Land area','number');pick('landunit','Area unit',[['kanal','kanal'],['marla','marla'],['acre','acre'],['hectare','hectare']],'kanal');field('place','Village or region','text');field('altitude','Altitude in metres','number');
 group(3);field('tank','Default tank size in litres','number');pick('dunit','Default dose unit',[['g 1','g / L'],['ml 1','ml / L'],['g 10','g / 10 L'],['ml 10','ml / 10 L'],['g 100','g / 100 L'],['ml 100','ml / 100 L']],'g 1');check('nohist','Do not save calculation history');
 button('Clear calculation history',e=>{localStorage.removeItem('hist');e.target.textContent='History cleared'});
 group(4);check('offline','Offline answers only');
 group(5);const info=el('p','Content version: '+(ver()??'not downloaded'));sec.append(info);
 navigator.storage?.estimate().then(s=>info.textContent+=` · Storage used: ${(s.usage/1048576).toFixed(1)} MB`);
 button('Check for updates',()=>show('updates'));button('Clear app cache',async e=>{if(!navigator.onLine){e.target.textContent='Connect to the internet first';return}for(const k of await caches.keys())if(k.startsWith('apg-'))await caches.delete(k);location.reload()});
 group(6);sec.append(el('p','Settings and progress stay on this phone. Online assistant questions are sent to an AI service. Weather requests send your town name or approximate location to Open-Meteo. Voice input may use your browser maker’s online service. The camera is used only when you start it.'));
 button('Export my data',()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...localStorage,owmkey:undefined})],{type:'application/json'}));a.download='orchard-backup.json';a.click()});
 const imp=el('input');imp.type='file';imp.accept='.json';imp.onchange=async()=>{try{const d=JSON.parse(await imp.files[0].text());const ok=[...DATA_KEYS.filter(k=>!k.startsWith('pack')),'theme','hc','bold','bigb','lefty','simple','still','green','serif','wide-lines','fs','vrate','vol','auto','nomic','orchard','trees','land','landunit','place','altitude','tank','dunit','nohist','offline'];ok.forEach(k=>{if(typeof d[k]=='string'){JSON.parse(d[k]);localStorage[k]=d[k]}});location.reload()}catch{alert('This is not a valid backup file.')}};row('Restore from a backup',imp);
 button('Delete all my data',()=>{if(confirm('Delete everything saved by this app on this phone?')){localStorage.clear();location.reload()}});
 group(7);sec.append(el('p','Tap a photo card on Home to open a topic. Tap 🔊 to listen.'));
 button('Contact or report a problem',()=>location.href='mailto:yawarabbasdar78@gmail.com?subject=Apple%20Pruning%20Guide');
 button('Share the app',()=>{const url=new URL('./',location.href).href;navigator.share?navigator.share({url}).catch(()=>{}):navigator.clipboard?.writeText(url)});
 sec.append(el('p','Version 8 · © 2026 Yawar Abbas Dar. All rights reserved.'));
 button('Reset all settings',()=>{if(confirm('Reset settings? Progress, favourites and history are kept.')){Object.keys(localStorage).filter(k=>!DATA_KEYS.includes(k)).forEach(k=>localStorage.removeItem(k));location.reload()}});
 $('#find').oninput=e=>{const s=e.target.value.toLowerCase();M.querySelectorAll('article').forEach(a=>{const all=a.querySelector('h2').textContent.toLowerCase().includes(s);let any=false;[...a.children].slice(1).forEach(x=>{const hit=all||x.textContent.toLowerCase().includes(s);x.hidden=!hit;any||=hit});a.hidden=!any})}}
applyPrefs();if(T)show(page);
