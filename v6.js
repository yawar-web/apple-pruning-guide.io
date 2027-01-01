// New home screen, logo and screen transition.
const ICON='<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="23" r="14" fill="#c8281e"/><path d="M20 11Q24 2 33 5Q29 13 20 11" fill="#6abf3a"/></svg>';
const logo=document.querySelector('header img');if(logo){const bad=()=>logo.outerHTML=ICON;logo.onerror=bad;if(logo.complete&&!logo.naturalWidth)bad()}
delete localStorage.key;
let open=0;
const photo=(file,box)=>{const i=new Image();i.loading='lazy';i.alt='';i.onload=()=>box.classList.add('loaded');i.onerror=()=>{i.remove();box.classList.add('none')};i.src='images/'+file+'.webp';box.prepend(i)};
function card(file,icon,title,go){const d=document.createElement('div');d.className='photo';d.innerHTML='<button class="go"><span></span><b></b></button><button class="hear">🔊</button>';
 const[a,s]=d.querySelectorAll('button');a.querySelector('span').textContent=icon;a.querySelector('b').textContent=title;a.onclick=go;s.onclick=()=>say(title);s.setAttribute('aria-label','Listen: '+title);photo(file,d);return d}
const show5=show;
show=p=>{show5(p);const M=$('#main'),c=$('#lang').value,l=c=='ks'?'ur':c,N=NAMES[l],X=L5[l];
 M.classList.remove('slide');void M.offsetWidth;M.classList.add('slide');
 if(p=='settings')$('#key')?.closest('p').remove();
 if(p=='lesson'){M.append(art(open));[2,3].forEach(n=>{const b=document.createElement('div');M.append(b);const i=new Image();i.alt='';i.style.maxWidth='100%';i.onload=()=>b.append(i);i.src=`images/lesson-${String(open+1).padStart(2,'0')}-${n}.webp`})}
 if(p!='home')return;
 const q=$('#q'),res=$('#res'),bar=$('#sh').parentElement;
 const hero=document.createElement('div');hero.className='heroph';const pick=['hero-orchard','hero-orchard-2','hero-orchard-3'][new Date().getDate()%3];
 const h=new Image();h.alt='Apple orchard';h.onload=()=>hero.append(h);h.onerror=()=>{if(!h.src.endsWith('hero-orchard.webp'))h.src='images/hero-orchard.webp'};h.src=`images/${pick}.webp`;
 const go=i=>{open=i;show('lesson')};
 q.oninput=()=>{const s=q.value.toLowerCase();res.textContent='';if(s)allLessons().slice(0,E.lessons.length).forEach((x,i)=>{if(x.join(' ').toLowerCase().includes(s)){const b=document.createElement('button');b.className='wide';b.textContent=x[0];b.onclick=()=>go(i);res.append(b)}})};
 const title=document.createElement('h2');title.textContent=N[6];
 const row=document.createElement('div');row.className='swipe';const done=get('done',[]);
 [0,1,2,3,4,5,6,7,8,9].forEach(i=>row.append(card(`lesson-${String(i+1).padStart(2,'0')}`,done.includes(i)?'✅':'⚪',lesson(i)[0],()=>go(i))));
 const grid=document.createElement('div');grid.className='grid';
 [['pruning','✂️',N[0],'apple'],['vegetables','🥬',N[1],'veg'],['products','🧴',X[0],'products'],['calendar','📅',N[2],'calendar'],['spray','💧',N[3],'spray'],['calculator','🧮',N[4],''],['photo-check','📷',N[5],'camera'],['help','💬',N[7],'chat'],['updates','🔄',X[1]+(ready?' 🔴':''),'updates'],['settings','⚙️',X[2],'settings']].forEach(([f,ic,t,to])=>{const d=card(f,ic,t,()=>to?show(to):location.href='calculator.html');d.dataset.to=to||'calculator';grid.append(d)});
 const today=document.createElement('article'),m=new Date().getMonth();today.dir='auto';today.innerHTML=`<h2>${N[9]}</h2><ul></ul>`;
 MONTHS[m].split(';').slice(0,3).forEach(j=>{const li=document.createElement('li');li.textContent=j.trim();today.querySelector('ul').append(li)});
 M.replaceChildren(hero,q,res,title,row,grid,today,bar)};
if(T)show(page);
