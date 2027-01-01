// Cloudflare Worker. Add a secret named ANTHROPIC_API_KEY. Never put the key in the app or on GitHub.
const ORIGIN='https://yawar-web.github.io';
export default{async fetch(req,env){const h={'access-control-allow-origin':ORIGIN,'access-control-allow-headers':'content-type','content-type':'application/json'};
 if(req.method=='OPTIONS')return new Response(null,{headers:h});
 if(req.method!='POST'||req.headers.get('origin')!=ORIGIN)return new Response('{}',{status:403,headers:h});
 const{q='',context=''}=await req.json();
 const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:1500,system:'You help farmers in cold hill regions. Answer warmly and briefly, in spoken style, in the language of the question (English, Hindi, Urdu or Kashmiri). Topics: orchard, vegetables, spray types, seasons, safety, and the app calculator. Never give product names or doses: tell them to read the label or ask the local horticulture office. Say when you do not know. App notes: '+String(context).slice(0,3000),messages:[{role:'user',content:String(q).slice(0,600)}]})});
 const j=await r.json();return new Response(JSON.stringify({answer:(j.content||[]).filter(c=>c.type=='text').map(c=>c.text).join('')}),{status:r.ok?200:502,headers:h})}};
