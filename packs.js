// Content packs. A new version is downloaded into its own cache and used only when every file passed.
const ver=()=>get('packv',null);
const fresh=async f=>{const r=await fetch(f+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;return r};
async function readPack(f){const v=ver();if(v!=null){const h=await(await caches.open('pack-'+v)).match(f);if(h)return h}return fetch(f,{cache:'no-store'})}
const remote=async()=>(await fresh('data/manifest.json')).json();
async function installPack(m){if(m.version==ver())return;const old=ver()!=null?await caches.open('pack-'+ver()):null,om=old?await(await old.match('data/manifest.json')).json():{files:{}},name='pack-'+m.version,c=await caches.open(name);
 try{for(const[f,v]of Object.entries(m.files)){let r=old&&om.files[f]===v?await old.match(f):null;if(!r)r=await fresh(f);if(f.endsWith('.json')){const j=await r.clone().json();if(f=='data/products.json'&&!Array.isArray(j.products))throw 0}await c.put(f,r)}
 await c.put('data/manifest.json',new Response(JSON.stringify(m)))}catch(e){await caches.delete(name);throw e}
 const prev=ver();put('packprev',prev);put('packv',m.version);
 for(const k of await caches.keys())if(k.startsWith('pack-')&&k!=name&&k!='pack-'+prev)await caches.delete(k)}
function rollback(){const p=get('packprev',null);if(p==null)return false;put('packprev',ver());put('packv',p);return true}
