// Player: plays assets/audio/<lang>/lesson-NN.mp3, otherwise the browser voice.
const AU=new Audio();let parts=[],pos=0,mode='',run=0;
function stopAudio(){run++;AU.pause();window.speechSynthesis?.cancel();mode=''}
function speakFrom(voice){const id=++run;speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(parts[pos]||'');m.lang=voice;m.rate=AU.defaultPlaybackRate;m.onend=()=>{if(id==run&&++pos<parts.length)speakFrom(voice)};speechSynthesis.speak(m)}
function player(i,text){const d=document.createElement('div');d.className='player';d.innerHTML='<button aria-label="Play">▶</button><button aria-label="Pause">⏸</button><button aria-label="Back 10 seconds">↺10</button><select aria-label="Speed"><option>0.75</option><option selected>1</option><option>1.25</option><option>1.5</option></select><small></small>';
const[play,pause,back]=d.querySelectorAll('button'),sp=d.querySelector('select'),note=d.querySelector('small');let voice;
play.onclick=async()=>{const c=$('#lang').value;if(d.dataset.on&&mode=='file')return AU.play();if(d.dataset.on&&mode=='tts'&&speechSynthesis.paused)return speechSynthesis.resume();
stopAudio();document.querySelectorAll('.player').forEach(p=>delete p.dataset.on);d.dataset.on=1;const id=run;AU.defaultPlaybackRate=+sp.value;
try{const r=await fetch(`assets/audio/${c}/lesson-${String(i+1).padStart(2,'0')}.mp3`);if(!r.ok)throw 0;const b=await r.blob();if(id!=run)return;AU.src=URL.createObjectURL(b);AU.playbackRate=+sp.value;mode='file';note.textContent='';await AU.play()}
catch{if(id!=run)return;if(!window.speechSynthesis){note.textContent='No audio available on this phone.';return}
let t=text;voice=LANGS.find(l=>l.code==c).voice;
if(c=='ks'){const ur=await(await fetch('ur.json')).json(),x=ur.lessons?.[i];voice=x?'ur-PK':'en-IN';t=x?x.join('. '):text;note.textContent=x?'Kashmiri recording missing: using the Urdu voice.':'Kashmiri recording and Urdu text missing: reading English.'}else note.textContent='Recording missing: using the phone voice.';
parts=t.match(/[^.!?۔।]+[.!?۔।]*/g)||[t];pos=0;mode='tts';speakFrom(voice)}};
pause.onclick=()=>{if(mode=='file')AU.pause();else window.speechSynthesis?.pause()};
back.onclick=()=>{if(!d.dataset.on)return;if(mode=='file')AU.currentTime=Math.max(0,AU.currentTime-10);else if(mode=='tts'){pos=Math.max(0,pos-1);speechSynthesis.resume();speakFrom(voice)}};
sp.onchange=()=>{if(!d.dataset.on)return;AU.defaultPlaybackRate=AU.playbackRate=+sp.value;if(mode=='tts')speakFrom(voice)};return d}
