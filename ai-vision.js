// On-device photo check with TensorFlow.js. No model is included: train one (e.g. Teachable Machine
// image project) and put model.json, weights.bin and metadata.json in assets/model/.
let visionModel,visionLabels;
const SAFE_CUT=['water sprout','dead wood','crossing branch','fire blight','powdery mildew'];
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function analyseImage(img){
 if(!visionModel){const meta=await(await fetch('assets/model/metadata.json')).json();
  if(!window.tf)await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
  visionModel=await tf.loadLayersModel('assets/model/model.json');visionLabels=meta.labels}
 const out=tf.tidy(()=>visionModel.predict(tf.image.resizeBilinear(tf.browser.fromPixels(img),[224,224]).toFloat().div(127.5).sub(1).expandDims()));
 const p=await out.data();out.dispose();const i=p.indexOf(Math.max(...p));return{label:visionLabels[i],score:p[i]}}
// Three inputs: camera, gallery, video. Tapping the picture analyses a square around the tap.
const CAM={en:['📸 Take photo','🖼️ Upload photo','🎥 Record or choose video'],hi:['📸 फ़ोटो लें','🖼️ फ़ोटो चुनें','🎥 वीडियो बनाएँ या चुनें'],ur:['📸 تصویر لیں','🖼️ تصویر چنیں','🎥 ویڈیو بنائیں یا چنیں']};
function photoCheck(M){const t=CAM[$('#lang').value]||CAM.en,d=document.createElement('article');
d.innerHTML=t.map((x,i)=>`<label class="big">${x}<input type="file" hidden accept="${i<2?'image/*':'video/*'}" ${i==0?'capture="environment"':''}></label>`).join('')+'<video id="vid" controls playsinline hidden></video><button id="frame" class="wide" hidden>Analyse this frame</button><canvas id="pic" hidden></canvas><p id="ans" aria-live="polite"></p><button id="toai" class="wide">💬 AI Assistant</button><small>AI advice is a guide, not a replacement for a local expert.</small>';
M.prepend(d);const q=s=>d.querySelector(s),vid=q('#vid'),c=q('#pic'),x=c.getContext('2d'),a=q('#ans'),fr=q('#frame'),base=document.createElement('canvas');let job=0;
const show_=(src,w,h)=>{const k=Math.min(1,900/w);base.width=c.width=w*k;base.height=c.height=h*k;base.getContext('2d').drawImage(src,0,0,c.width,c.height);x.drawImage(base,0,0);c.hidden=false;a.className='';a.textContent='Tap the branch, leaf or fruit.';
 fetch('assets/model/metadata.json').then(r=>{if(!r.ok)throw 0}).catch(()=>a.textContent='Model not installed yet.')};
d.querySelectorAll('input').forEach((f,i)=>f.onchange=()=>{const file=f.files[0];if(!file)return;job++;const url=URL.createObjectURL(file);vid.hidden=fr.hidden=i<2;
 if(i<2){vid.pause();const img=new Image();img.onload=()=>show_(img,img.width,img.height);img.onerror=()=>a.textContent='Could not open this photo.';img.src=url}else{c.hidden=true;vid.src=url;a.textContent='Pause where the branch is clear, then tap Analyse this frame.'}f.value=''});
fr.onclick=()=>{if(!vid.videoWidth)return;vid.pause();job++;show_(vid,vid.videoWidth,vid.videoHeight)};
c.onclick=async e=>{const id=++job,r=c.getBoundingClientRect(),px=(e.clientX-r.left)*c.width/r.width,py=(e.clientY-r.top)*c.height/r.height,n=Math.min(c.width,c.height)*.4,crop=document.createElement('canvas');crop.width=crop.height=224;
 crop.getContext('2d').drawImage(base,Math.max(0,Math.min(c.width-n,px-n/2)),Math.max(0,Math.min(c.height-n,py-n/2)),n,n,0,0,224,224);x.drawImage(base,0,0);a.className='';a.textContent='Checking…';
 try{if(!(await fetch('assets/model/metadata.json')).ok)throw 'none'}catch{a.textContent='Model not installed yet.';return}
 try{const res=await analyseImage(crop);if(id!=job)return;const sure=res.score>=.7,cut=SAFE_CUT.includes(res.label.toLowerCase());
  a.textContent=`${res.label}: ${Math.round(res.score*100)}%. `+(!sure?'Not sure. Do not cut; ask an expert.':cut?'Green: candidate to cut. Check the collar and the weather.':'Red: do not cut because of this result.');
  if(sure){a.className=cut?'go':'stop';x.strokeStyle=cut?'#1a9c3c':'#d11';x.lineWidth=c.width/50;x.beginPath();const z=n/4;x.moveTo(px-z,py-z);x.lineTo(px+z,py+z);if(!cut){x.moveTo(px+z,py-z);x.lineTo(px-z,py+z)}x.stroke()}
 }catch{a.textContent='The model could not load. Connect once and try again.'}};
q('#toai').onclick=()=>show('chat')}
