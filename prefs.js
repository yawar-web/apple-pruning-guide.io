// Saved preferences, applied on the app and the calculator.
const pref=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}};
const save=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}};
if(pref('theme')==null&&String(pref('cls','')).includes('dark'))save('theme','dark');
if(pref('hc')==null&&String(pref('cls','')).includes('hc'))save('hc',true);
save('cls','');
function applyPrefs(){const b=document.body.classList,t=pref('theme','light');
 b.toggle('dark',t=='dark'||t=='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
 ['hc','bold','bigb','lefty','simple','still','green','serif','wide-lines'].forEach(k=>b.toggle(k,!!pref(k,false)));
 document.documentElement.style.fontSize=pref('fs',100)+'%'}
if(window.speechSynthesis){const speak=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=m=>{m.rate*=pref('vrate',1);m.volume=pref('vol',1);speak(m)}}
