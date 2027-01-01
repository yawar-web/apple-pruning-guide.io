// Prefill from a product page, save and share results.
{const q=new URLSearchParams(location.search),m=$('main'),add=(t,f)=>{const e=document.createElement(t);if(f)e.onclick=f;m.append(e);return e};
if(q.get('dose')){$('#dose').value=q.get('dose');$('#du').value=q.get('unit');const p=document.createElement('p');p.textContent=`Starting value from the product page: ${q.get('name')}. Check it against your printed label.`;$('#out').before(p);run()}
const crop=add('input');crop.placeholder=crop.ariaLabel='Crop';
const hist=()=>{try{return JSON.parse(localStorage.hist)}catch{return[]}},list=document.createElement('ul');
const text=()=>$('#out').innerText&&`${crop.value} | tank ${$('#tank').value}, dose ${$('#dose').value} ${$('#du').value.replace(' ',' per ')} L | ${$('#out').innerText.replace(/\n/g,', ')}`;
const draw=()=>{list.textContent='';hist().forEach(h=>{const li=document.createElement('li');li.textContent=h;list.append(li)})};
add('button',()=>{if(!text()||pref('nohist'))return;try{localStorage.hist=JSON.stringify([new Date().toLocaleDateString()+' | '+text(),...hist()].slice(0,20))}catch{}draw()}).textContent='Save result';
add('button',()=>{const t=text();if(!t)return;navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard?.writeText(t)}).textContent='Share result';
add('button',()=>{try{delete localStorage.hist}catch{}draw()}).textContent='Clear history';
m.append(list);draw()}
applyPrefs();if(pref('tank')&&!$('#tank').value)$('#tank').value=pref('tank');
if(!new URLSearchParams(location.search).get('dose'))$('#du').value=pref('dunit','g 1');run();
// Dilution ratio, and the reverse sum: how much water a given amount of product needs.
{const box=document.createElement('article');box.innerHTML='<p id="ratio"></p><h2>I have this much product</h2><input id="have" type="number" min="0" step="any" aria-label="Product amount in g or ml" placeholder="g or ml"><p id="need"></p>';$('#out').after(box);
const upd=()=>{const d=+$('#dose').value,[u,p]=$('#du').value.split(' '),h=+$('#have').value;$('#ratio').textContent=d>0?(u=='ml'?`Dilution ratio (product : water) 1 : ${Math.round(1000*p/d)}`:`Dilution: 1 g in ${+(p/d).toFixed(2)} L of water`):'';$('#need').textContent=d>0&&h>0?`Water needed: ${+(h*p/d).toFixed(1)} L`:''};
['input','click','change'].forEach(e=>$('main').addEventListener(e,upd));upd()}
