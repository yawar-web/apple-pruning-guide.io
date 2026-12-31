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
function photoCheck(M){M.insertAdjacentHTML('beforeend','<article><h2>📷 Photo check</h2><input type="file" accept="image/*" capture="environment" aria-label="Take photo"><img id="ph" alt=""><p id="ans" aria-live="polite"></p><small>AI advice is a guide, not a replacement for a local expert.</small></article>');
 const f=M.querySelector('input[type=file]'),img=M.querySelector('#ph'),a=M.querySelector('#ans');
 f.onchange=()=>{if(!f.files[0])return;img.onload=async()=>{a.textContent='Checking…';try{const r=await analyseImage(img),n=Math.round(r.score*100);
  const cut=SAFE_CUT.includes(r.label.toLowerCase());a.className=r.score<.7?'':cut?'go':'stop';
  a.textContent=`${r.label}: ${n}% — `+(r.score<.7?'Not sure. Do not cut; ask an expert.':cut?'🟢 ✂ Candidate to cut. Check the collar and the weather first.':'🔴 ✗ Do not cut because of this result.')}catch{a.textContent='Photo check is not ready: no model is installed, or it could not load.'}};img.src=URL.createObjectURL(f.files[0])}}
