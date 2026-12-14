'use strict';
/* ================= Catálogo de provedores ================= */
const PROVIDERS=[
 {id:'gemini',name:'Google Gemini',type:'gemini',base:'https://generativelanguage.googleapis.com/v1beta',keyUrl:'https://aistudio.google.com/apikey',
  models:['gemini-2.5-flash','gemini-2.5-flash-lite','gemini-2.5-pro','gemma-3-27b-it'],vision:true,ctx:1000000,defReq:0,cors:'y',
  free:'Plano gratuito sem cartão. Cota por modelo, mostrada no AI Studio (Flash-Lite tem a maior cota; Pro, a menor).',best:'Contexto enorme (até 1M tokens), lê imagens e PDFs.'},
 {id:'groq',name:'Groq',type:'openai',base:'https://api.groq.com/openai/v1',keyUrl:'https://console.groq.com/keys',
  models:['openai/gpt-oss-120b','openai/gpt-oss-20b','llama-3.3-70b-versatile','meta-llama/llama-4-scout-17b-16e-instruct','qwen/qwen3-32b'],ctx:128000,defReq:1000,defTok:200000,cors:'y',
  free:'Sem cartão. Cerca de 1.000 pedidos e 200 mil tokens por dia em cada modelo, 30 por minuto.',best:'Respostas muito rápidas. Como a cota é por modelo, dá para trocar de modelo e ganhar mais cota.'},
 {id:'cerebras',name:'Cerebras',type:'openai',base:'https://api.cerebras.ai/v1',keyUrl:'https://cloud.cerebras.ai',
  models:['gpt-oss-120b','llama-3.3-70b','qwen-3-32b'],ctx:64000,defTok:1000000,cors:'y',
  free:'Por volta de 1 milhão de tokens por dia. Fontes divergem sobre exigir cartão no cadastro.',best:'O mais rápido do mercado em tokens por segundo.'},
 {id:'openrouter',name:'OpenRouter (modelos :free)',type:'openai',base:'https://openrouter.ai/api/v1',keyUrl:'https://openrouter.ai/keys',
  models:['openrouter/free','openai/gpt-oss-120b:free','meta-llama/llama-3.3-70b-instruct:free','qwen/qwen3-coder:free','deepseek/deepseek-chat-v3-0324:free'],ctx:64000,defReq:50,cors:'y',freeFilter:true,
  free:'Sem cartão. 50 pedidos por dia somando todos os modelos :free (1.000 por dia depois de comprar US$ 10 de crédito). 20 por minuto.',best:'Dezenas de modelos grátis num só lugar (DeepSeek, Qwen, Llama, GLM…). "openrouter/free" escolhe um sozinho.'},
 {id:'zai',name:'Z.ai (GLM Flash)',type:'openai',base:'https://api.z.ai/api/paas/v4',keyUrl:'https://z.ai/manage-apikey/apikey-list',
  models:['glm-4.5-flash','glm-4.7-flash'],ctx:128000,cors:'m',
  free:'Modelos "Flash" gratuitos. Limites mostrados só no painel.',best:'Bom em código e em português.'},
 {id:'sambanova',name:'SambaNova',type:'openai',base:'https://api.sambanova.ai/v1',keyUrl:'https://cloud.sambanova.ai/apis',
  models:['gpt-oss-120b','Meta-Llama-3.3-70B-Instruct','DeepSeek-V3.1'],ctx:32000,defReq:20,defTok:200000,cors:'m',
  free:'Por volta de 20 pedidos e 200 mil tokens por dia, ou crédito de teste. Fontes divergem.',best:'Modelos grandes (DeepSeek) com boa velocidade.'},
 {id:'mistral',name:'Mistral (plano Experiment)',type:'openai',base:'https://api.mistral.ai/v1',keyUrl:'https://console.mistral.ai/api-keys',
  models:['mistral-small-latest','mistral-medium-latest','codestral-latest','pixtral-12b-2409'],ctx:32000,cors:'y',
  free:'Plano Experiment gratuito com limites baixos por segundo e cota mensal alta. Pede verificação por telefone; disponibilidade varia.',best:'Codestral para código; Pixtral lê imagens.'},
 {id:'cohere',name:'Cohere (chave trial)',type:'openai',base:'https://api.cohere.ai/compatibility/v1',keyUrl:'https://dashboard.cohere.com/api-keys',
  models:['command-a-03-2025','command-r-plus-08-2024','command-r7b-12-2024'],ctx:128000,defReq:33,cors:'y',
  free:'Chave trial grátis: cerca de 1.000 chamadas por mês (o app divide em ~33 por dia), 20 por minuto. Só para testes.',best:'Bom com documentos longos.'},
 {id:'hf',name:'Hugging Face',type:'openai',base:'https://router.huggingface.co/v1',keyUrl:'https://huggingface.co/settings/tokens',
  models:['openai/gpt-oss-120b','meta-llama/Llama-3.3-70B-Instruct','Qwen/Qwen3-32B','deepseek-ai/DeepSeek-V3.1'],ctx:32000,cors:'y',
  free:'Pequeno crédito mensal grátis para os provedores de inferência. Também gera imagens (FLUX).',best:'Milhares de modelos abertos; serve de reserva.'},
 {id:'pollinations',name:'Pollinations (sem chave)',type:'openai',base:'https://text.pollinations.ai/openai',chatUrlIsBase:true,keyUrl:'https://pollinations.ai',noKey:true,
  models:['openai','mistral','qwen-coder'],ctx:16000,cors:'y',
  free:'Não precisa de chave. Bem limitado (um pedido a cada poucos segundos) e pode ser lento ou instável.',best:'Última reserva da fila e gerador de imagens grátis.'},
 {id:'nvidia',name:'NVIDIA NIM',type:'openai',base:'https://integrate.api.nvidia.com/v1',keyUrl:'https://build.nvidia.com',
  models:['meta/llama-3.3-70b-instruct','deepseek-ai/deepseek-v3.1','qwen/qwen3-coder-480b-a35b-instruct'],ctx:32000,cors:'n',
  free:'Créditos grátis para protótipos, até ~40 pedidos por minuto. Não aceita chamadas direto do navegador: precisa de proxy.',best:'Modelos enormes de graça para testar.'},
 {id:'cloudflare',name:'Cloudflare Workers AI',type:'openai',base:'https://api.cloudflare.com/client/v4/accounts/SEU_ACCOUNT_ID/ai/v1',keyUrl:'https://dash.cloudflare.com/profile/api-tokens',
  models:['@cf/openai/gpt-oss-120b','@cf/meta/llama-3.3-70b-instruct-fp8-fast','@cf/qwen/qwen3-30b-a3b-fp8'],ctx:24000,cors:'n',
  free:'10 mil "neurons" por dia grátis. Precisa do ID da conta na URL e de proxy (não aceita chamadas direto do navegador).',best:'Cota renovada todo dia.'},
 {id:'custom',name:'Personalizado / Ollama local',type:'openai',base:'http://localhost:11434/v1',keyUrl:'',noKey:true,
  models:['llama3.2','qwen2.5-coder'],ctx:32000,cors:'m',
  free:'Qualquer API compatível com OpenAI, inclusive o Ollama no seu PC (rode com OLLAMA_ORIGINS=*).',best:'Ilimitado e offline, se você tiver o modelo instalado.'}
];
const P=id=>PROVIDERS.find(p=>p.id===id);
const NO_FREE='OpenAI, Anthropic (Claude), xAI (Grok), DeepSeek (API oficial), Together, Fireworks e Perplexity não têm cota diária grátis na API. Um levantamento de nov/2026 indica que o GitHub Models foi encerrado em julho/2026.';

/* ================= Utilidades ================= */
const $=s=>document.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36);
const today=()=>new Date().toLocaleDateString('sv-SE');
const est=s=>Math.ceil(((s||'')+'').length/3.6);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(t,ms=3500){const d=document.createElement('div');d.textContent=t;$('#toast').appendChild(d);setTimeout(()=>d.remove(),ms)}
const blobToDataURL=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
function resizeImage(file,max=1280){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{let {width:w,height:h}=img;const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(img.src);res(c.toDataURL('image/jpeg',.85))};img.onerror=()=>rej(new Error('Imagem inválida'));img.src=URL.createObjectURL(file)})}

/* ================= Armazenamento (IndexedDB) ================= */
const DB={db:null,
 open(){return new Promise((res,rej)=>{const r=indexedDB.open('ia-revezamento',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
 get(k){return new Promise((res,rej)=>{const q=this.db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})},
 set(k,v){return new Promise((res,rej)=>{const q=this.db.transaction('kv','readwrite').objectStore('kv').put(v,k);q.onsuccess=()=>res();q.onerror=()=>rej(q.error)})}};
let S,saveT;
function save(){clearTimeout(saveT);saveT=setTimeout(()=>DB.set('state',JSON.parse(JSON.stringify(S,(k,v)=>k==='pending'?undefined:v))).catch(e=>toast('Erro ao salvar: '+e.message)),250)}
function provDefaults(d){return {enabled:!!d.noKey&&d.id==='pollinations',key:'',model:d.models[0],models:d.models.slice(),base:d.base,limitReq:d.defReq||0,limitTok:d.defTok||0}}
function newChat(){return {id:uid(),title:'Nova conversa',messages:[]}}
function newProject(name){const c=newChat();return {id:uid(),name,sys:'',files:[],chats:[c],cur:c.id}}
function defaultState(){const p={};PROVIDERS.forEach(d=>p[d.id]=provDefaults(d));const pr=newProject('Meu projeto');
 return {v:1,settings:{providers:p,order:PROVIDERS.map(d=>d.id),system:'Você é um assistente útil e preciso. Responda em português do Brasil.',maxCtx:60000,imgProv:'pollinations'},usage:{date:today(),by:{}},projects:[pr],cur:pr.id}}
function migrate(s){const d=defaultState();s.settings=Object.assign({},d.settings,s.settings||{});
 PROVIDERS.forEach(p=>{if(!s.settings.providers[p.id])s.settings.providers[p.id]=provDefaults(p);if(!s.settings.order.includes(p.id))s.settings.order.push(p.id)});
 s.settings.order=s.settings.order.filter(P);if(!s.usage)s.usage={date:today(),by:{}};if(!s.projects?.length){s.projects=d.projects;s.cur=d.cur}
 s.projects.forEach(p=>{if(!p.chats.length)p.chats.push(newChat());if(!p.chats.find(c=>c.id===p.cur))p.cur=p.chats[0].id;p.files=p.files||[];p.sys=p.sys||''});return s}
const proj=()=>S.projects.find(p=>p.id===S.cur)||S.projects[0];
const chat=()=>{const p=proj();return p.chats.find(c=>c.id===p.cur)||p.chats[0]};

/* ================= Cotas e disponibilidade ================= */
function U(id){if(S.usage.date!==today())S.usage={date:today(),by:{}};return S.usage.by[id]||(S.usage.by[id]={req:0,tok:0,exhausted:false,cool:0,err:''})}
function availability(id){const d=P(id),c=S.settings.providers[id],u=U(id);
 if(!c.enabled)return {ok:false,lvl:'off',why:'desligada'};
 if(!d.noKey&&!c.key)return {ok:false,lvl:'off',why:'sem chave'};
 if(u.exhausted)return {ok:false,lvl:'bad',why:'cota do dia esgotada'};
 if(c.limitReq&&u.req>=c.limitReq)return {ok:false,lvl:'bad',why:'limite diário de pedidos'};
 if(c.limitTok&&u.tok>=c.limitTok)return {ok:false,lvl:'bad',why:'limite diário de tokens'};
 if(u.cool>Date.now())return {ok:false,lvl:'warn',why:'pausa de '+Math.ceil((u.cool-Date.now())/1000)+'s'};
 return {ok:true,lvl:'ok',why:'disponível'}}
function nextAvailable(){return S.settings.order.find(id=>availability(id).ok)}

/* ================= Montagem do contexto ================= */
function isVision(d,model){return !!d.vision||/vision|[-_/]vl|llama-4|scout|maverick|gemma-3|gemma-4|gemini|gpt-4o|pixtral|omni|openai$/i.test(model)}
function buildContext(p,ch,d,c,shrink=1){
 const vision=isVision(d,c.model);
 const budget=Math.max(3000,Math.floor(Math.min(d.ctx||32000,S.settings.maxCtx||60000)*shrink)-2500);
 let sys=(S.settings.system||'').trim();
 if(p.sys?.trim())sys+='\n\n## Instruções do projeto "'+p.name+'"\n'+p.sys.trim();
 const tf=p.files.filter(f=>f.kind==='text'),imf=p.files.filter(f=>f.kind==='image');
 if(tf.length||imf.length){sys+='\n\n## Arquivos do projeto';let fb=Math.floor(budget*.5);
  for(const f of tf){let t=f.text||'';if(est(t)>fb){t=t.slice(0,Math.max(0,Math.floor(fb*3.6)))+'\n[...arquivo cortado pelo limite de contexto desta IA...]'}fb-=est(t);sys+=`\n\n### ${f.name}\n${t}`}
  imf.forEach(f=>sys+=`\n[Imagem do projeto: ${f.name}${vision?' — anexada à última mensagem':' — esta IA não lê imagens'}]`)}
 sys+='\n\nObservação: esta conversa pode ter sido iniciada por outro modelo de IA. Continue naturalmente a partir do histórico, sem comentar a troca.';
 let left=budget-est(sys);const all=ch.messages.filter(m=>!m.pending&&!m.error&&(m.content||m.images?.length));const msgs=[];
 for(let i=all.length-1;i>=0;i--){const m=all[i];let text=m.content||'';
  if(m.images?.length&&(m.role==='assistant'||!vision))text+=m.images.map(()=>m.role==='assistant'?`\n[imagem gerada${m.imgPrompt?' a partir de: "'+m.imgPrompt+'"':''}]`:'\n[o usuário anexou uma imagem]').join('');
  const imgs=(vision&&m.role==='user')?(m.images||[]):[];const cost=est(text)+imgs.length*400;
  if(cost>left&&msgs.length)break;left-=cost;msgs.unshift({role:m.role,text,images:imgs})}
 while(msgs.length&&msgs[0].role!=='user')msgs.shift();
 if(vision&&imf.length){const last=[...msgs].reverse().find(m=>m.role==='user');if(last)last.images=[...imf.map(f=>f.data),...last.images]}
 const dropped=all.length-msgs.length;if(dropped>0)sys+=`\n(${dropped} mensagens antigas ficaram de fora por limite de contexto.)`;
 return {sys,msgs,dropped}}

/* ================= Chamadas às APIs ================= */
async function httpErr(r){let body='';try{body=await r.text()}catch{}let msg=body;try{const j=JSON.parse(body);const e=Array.isArray(j)?j[0]?.error:j.error;msg=e?.message||j.message||j.detail||e||body;if(typeof msg!=='string')msg=JSON.stringify(msg)}catch{}
 const e=new Error(`HTTP ${r.status}: ${String(msg).slice(0,280)}`);e.status=r.status;e.body=body;e.retryAfter=parseFloat(r.headers.get('retry-after'))||0;return e}
async function readStream(r,handle,onDelta){
 const ct=r.headers.get('content-type')||'';
 if(!ct.includes('event-stream')){const txt=await r.text();let j;try{j=JSON.parse(txt)}catch{if(txt.trim())onDelta(txt);return 0}
  if(Array.isArray(j)){let tok=0;j.forEach(x=>{const u=handle(x);if(u)tok=u});return tok}
  const t=j.choices?.[0]?.message?.content;if(t)onDelta(t);else handle(j);return j.usage?.total_tokens||j.usageMetadata?.totalTokenCount||0}
 const rd=r.body.getReader(),dec=new TextDecoder();let buf='',tok=0;
 for(;;){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
  while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!line.startsWith('data:'))continue;const data=line.slice(5).trim();if(!data||data==='[DONE]')continue;
   let j;try{j=JSON.parse(data)}catch{continue}
   if(j.error){const e=new Error(j.error.message||JSON.stringify(j.error));e.status=+(j.error.code)||(/quota|rate/i.test(e.message)?429:500);e.body=data;throw e}
   const u=handle(j);if(u)tok=u}}
 return tok}
async function callOpenAI(d,c,ctx,onDelta,signal){
 const base=c.base.replace(/\/+$/,'');const url=(d.chatUrlIsBase&&c.base===d.base)?base:base+'/chat/completions';
 const messages=[{role:'system',content:ctx.sys},...ctx.msgs.map(m=>m.images.length?{role:m.role,content:[{type:'text',text:m.text||'(imagem)'},...m.images.map(u=>({type:'image_url',image_url:{url:u}}))]}:{role:m.role,content:m.text})];
 const h={'Content-Type':'application/json'};if(c.key)h.Authorization='Bearer '+c.key;
 if(d.id==='openrouter'){h['HTTP-Referer']=location.href.startsWith('http')?location.origin:'https://ia-revezamento.local';h['X-Title']='IA Revezamento'}
 const r=await fetch(url,{method:'POST',headers:h,body:JSON.stringify({model:c.model,messages,stream:true}),signal});
 if(!r.ok)throw await httpErr(r);
 return readStream(r,j=>{const t=j.choices?.[0]?.delta?.content??j.choices?.[0]?.message?.content;if(t)onDelta(t);return j.usage?.total_tokens},onDelta)}
async function callGemini(d,c,ctx,onDelta,signal){
 const gemma=/^gemma/i.test(c.model);
 const contents=ctx.msgs.map((m,i)=>({role:m.role==='assistant'?'model':'user',parts:[{text:(gemma&&i===0?ctx.sys+'\n\n---\n\n':'')+(m.text||'(imagem)')},...m.images.filter(u=>u.startsWith('data:')).map(u=>{const k=u.indexOf(',');return {inline_data:{mime_type:u.slice(5,u.indexOf(';')),data:u.slice(k+1)}}})]}));
 const body={contents};if(!gemma)body.systemInstruction={parts:[{text:ctx.sys}]};
 const url=`${c.base.replace(/\/+$/,'')}/models/${encodeURIComponent(c.model)}:streamGenerateContent?alt=sse`;
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':c.key},body:JSON.stringify(body),signal});
 if(!r.ok)throw await httpErr(r);
 return readStream(r,j=>{const t=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(t)onDelta(t);return j.usageMetadata?.totalTokenCount},onDelta)}
async function listModels(id){const d=P(id),c=S.settings.providers[id];const base=c.base.replace(/\/+$/,'');
 if(d.type==='gemini'){const r=await fetch(base+'/models?pageSize=200',{headers:{'x-goog-api-key':c.key}});if(!r.ok)throw await httpErr(r);const j=await r.json();return (j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace(/^models\//,''))}
 if(d.id==='pollinations'){const r=await fetch('https://text.pollinations.ai/models');if(!r.ok)throw await httpErr(r);const j=await r.json();return j.map(m=>m.name||m.id).filter(Boolean)}
 const h={};if(c.key)h.Authorization='Bearer '+c.key;const r=await fetch(base+'/models',{headers:h});if(!r.ok)throw await httpErr(r);const j=await r.json();
 let ids=(j.data||j.models||j).map(m=>m.id||m.name).filter(Boolean);
 if(d.freeFilter)ids=ids.filter(x=>x.endsWith(':free')||x==='openrouter/free');
 if(d.id==='groq')ids=ids.filter(x=>!/whisper|tts|guard|prompt-guard|orpheus/i.test(x));
 return ids.sort()}

/* ================= Classificação de erros e revezamento ================= */
function classify(e){const s=e.status||0,b=((e.body||'')+' '+e.message).toLowerCase();
 if(e.name==='AbortError')return 'abort';
 if((s===400||s===413||s===422)&&/context|too long|maximum.*(token|length)|token limit|reduce the length|too large|exceeds/.test(b))return 'ctx';
 if(s===402||/insufficient|credit|balance|payment/.test(b)&&s!==400)return 'daily';
 if(s===429||/quota|rate.?limit|resource_exhausted|too many requests/.test(b)){if(/per.?day|daily|perday|rpd|tpd|requests per day|tokens per day|exceeded your current quota|free.?tier|limit: 0/.test(b))return 'daily';return 'rate'}
 if(s===401||s===403)return 'auth';
 if(s===404||(s===400&&/model/.test(b)))return 'model';
 if(!s)return 'net';
 return 'server'}
const LABEL={daily:'cota do dia acabou',rate:'limite por minuto',auth:'chave recusada',model:'modelo indisponível',net:'falha de rede ou bloqueio do navegador (CORS)',server:'erro no servidor',ctx:'contexto grande demais'};
let ctrl=null,busy=false;
async function runChain(p,ch,am){
 const forced=$('#provSel').value;const order=forced==='auto'?S.settings.order:[forced];const trail=[];
 for(const id of order){const d=P(id),c=S.settings.providers[id];const av=availability(id);
  if(!av.ok){if(forced!=='auto')throw new Error(`${d.name}: ${av.why}`);continue}
  let shrink=1;
  for(let attempt=0;attempt<3;attempt++){
   const ctx=buildContext(p,ch,d,c,shrink);am.provider=id;am.model=c.model;am.content='';am.status=`${d.name} · ${c.model} respondendo…`;renderMsgs();renderChips(id);
   ctrl=new AbortController();
   try{const fn=d.type==='gemini'?callGemini:callOpenAI;
    const tok=await fn(d,c,ctx,t=>{am.content+=t;live(am)},ctrl.signal);
    if(!am.content.trim()){const e=new Error('Resposta vazia');e.status=500;throw e}
    const u=U(id);u.req++;u.tok+=tok||(est(ctx.sys)+ctx.msgs.reduce((a,m)=>a+est(m.text),0)+est(am.content));u.err='';
    am.status='';am.trail=trail;am.dropped=ctx.dropped;return}
   catch(e){const k=classify(e);
    if(k==='abort'){am.status='';am.content+=(am.content?'\n\n':'')+'_(interrompido)_';am.trail=trail;return}
    const u=U(id);u.err=e.message;
    if(k==='ctx'&&attempt<2){shrink*=.5;continue}
    if(k==='rate'&&attempt===0&&(e.retryAfter||0)>0&&e.retryAfter<=8&&forced!=='auto'){await new Promise(r=>setTimeout(r,e.retryAfter*1000));continue}
    trail.push(`${d.name}: ${LABEL[k]}`);
    if(k==='daily')u.exhausted=true;
    else if(k==='rate')u.cool=Date.now()+1000*Math.max(20,e.retryAfter||60);
    else if(k==='auth')u.cool=Date.now()+3600e3;
    else if(k==='model')u.cool=Date.now()+600e3;
    else u.cool=Date.now()+30e3;
    console.warn(d.name,e);toast(`${d.name}: ${LABEL[k]}. Passando a conversa para a próxima IA…`);save();break}}
  if(forced!=='auto')break}
 const e=new Error('Nenhuma IA disponível agora.'+(trail.length?'\n'+trail.join('\n'):'')+'\n\nCadastre mais chaves em ⚙️ ou espere a cota renovar.');throw e}

/* ================= Imagens ================= */
async function genImage(prompt){
 const tries=S.settings.imgProv==='hf'?['hf','pollinations']:['pollinations','hf'];let last;
 for(const t of tries){try{
  if(t==='hf'){const c=S.settings.providers.hf;if(!c.key)continue;
   const r=await fetch('https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',{method:'POST',headers:{Authorization:'Bearer '+c.key,'Content-Type':'application/json'},body:JSON.stringify({inputs:prompt})});
   if(!r.ok)throw await httpErr(r);return {data:await blobToDataURL(await r.blob()),via:'Hugging Face · FLUX.1-schnell'}}
  const url=`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true&seed=${Math.floor(Math.random()*1e9)}`;
  const r=await fetch(url);if(!r.ok)throw await httpErr(r);const b=await r.blob();if(!b.type.startsWith('image'))throw new Error('Resposta não é imagem');
  return {data:await blobToDataURL(b),via:'Pollinations'}}catch(e){last=e;toast('Imagem: '+t+' falhou, tentando outra…')}}
 throw last||new Error('Nenhum gerador de imagem disponível (cadastre a chave da Hugging Face).')}

/* ================= Markdown simples ================= */
function md(src){const blocks=[];
 src=String(src||'').replace(/```([\w+#.-]*)[^\n]*\n?([\s\S]*?)(```|$)/g,(_,l,code)=>{blocks.push(`<div class="code"><div class="codebar"><span>${esc(l||'código')}</span><button class="cp">Copiar</button></div><pre><code>${esc(code.replace(/\n$/,''))}</code></pre></div>`);return `\u0001${blocks.length-1}\u0001`});
 let h=esc(src).replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])[*_]([^*_\n]+)[*_](?=[\s).,!?:;]|$)/gm,'$1<i>$2</i>')
  .replace(/!\[([^\]]*)\]\((https?:[^)\s]+)\)/g,'<img src="$2" alt="$1">').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
 h=h.split('\n').map(l=>{let m;if(/^\u0001\d+\u0001$/.test(l.trim()))return l;if(m=l.match(/^(#{1,4})\s+(.*)/))return `<h${m[1].length+2}>${m[2]}</h${m[1].length+2}>`;if(m=l.match(/^\s*[-*•]\s+(.*)/))return `<li>${m[1]}</li>`;if(m=l.match(/^\s*\d+[.)]\s+(.*)/))return `<li class="ol">${m[1]}</li>`;if(/^\s*(---|\*\*\*)\s*$/.test(l))return '<hr>';return l+'<br>'}).join('');
 return h.replace(/\u0001(\d+)\u0001/g,(_,i)=>blocks[i])}

/* ================= Interface ================= */
let pendImgs=[],imgMode=false;
function renderChips(active){const el=$('#chips');el.innerHTML='';
 S.settings.order.forEach(id=>{const d=P(id),c=S.settings.providers[id];if(!c.enabled)return;const a=availability(id),u=U(id);
  const lim=c.limitReq?`${u.req}/${c.limitReq}`:`${u.req} hoje`;const s=document.createElement('span');s.className='chip';s.title=`${d.name}: ${a.why}${u.err?'\nÚltimo erro: '+u.err:''}`;
  s.innerHTML=`<span class="dot ${a.lvl==='ok'?'ok':a.lvl==='warn'?'warn':'bad'} ${active===id?'on':''}"></span>${esc(d.name.split(' (')[0])} <span style="opacity:.6">${lim}</span>`;s.onclick=openSettings;el.appendChild(s)});
 if(!el.children.length)el.innerHTML='<span class="chip" id="noAiChip"><span class="dot bad"></span>Nenhuma IA ligada. Toque aqui para cadastrar chaves grátis.</span>';const n=el.querySelector('#noAiChip');if(n)n.onclick=openSettings}
function renderSide(){const p=proj();
 $('#projSel').innerHTML=S.projects.map(x=>`<option value="${x.id}" ${x.id===p.id?'selected':''}>${esc(x.name)}</option>`).join('');
 $('#chatList').innerHTML=p.chats.slice().reverse().map(c=>`<div class="item ${c.id===p.cur?'act':''}" data-chat="${c.id}"><span class="nm">💬 ${esc(c.title)}</span><button class="x" data-delchat="${c.id}" title="Apagar">✕</button></div>`).join('');
 $('#fileList').innerHTML=p.files.length?p.files.map(f=>`<div class="item"><span class="nm" title="${esc(f.name)}">${f.kind==='image'?'🖼️':'📄'} ${esc(f.name)} <span style="opacity:.55;font-size:12px">${f.kind==='text'?'~'+est(f.text).toLocaleString('pt-BR')+' tokens':''}</span></span><button class="x" data-delfile="${f.id}">✕</button></div>`).join(''):'<div class="note">Nenhum arquivo ainda.</div>';
 $('#projSys').value=p.sys||'';
 const sel=$('#provSel'),cur=sel.value||'auto';sel.innerHTML='<option value="auto">Automático (revezamento)</option>'+S.settings.order.filter(id=>S.settings.providers[id].enabled).map(id=>`<option value="${id}">${esc(P(id).name)}</option>`).join('');sel.value=[...sel.options].some(o=>o.value===cur)?cur:'auto'}
function msgHTML(m,i){
 if(m.role==='user')return `<div class="msg user" data-i="${i}"><div class="bub">${esc(m.content)}${(m.images||[]).map(u=>`<img src="${u}" alt="">`).join('')}</div><div class="meta"><button data-edit="${i}">✏️ editar</button><button data-copy="${i}">copiar</button></div></div>`;
 const d=P(m.provider);
 return `<div class="msg bot" data-i="${i}"><div class="bub">${m.status?`<div class="status">⏳ ${esc(m.status)}</div>`:''}<div class="body">${m.error?`<div class="err">⚠️ ${esc(m.error)}</div>`:md(m.content)}</div>${(m.images||[]).map(u=>`<img src="${u}" alt="${esc(m.imgPrompt||'')}"><a download="imagem.png" href="${u}">⬇️ baixar</a>`).join('')}</div>
 <div class="meta">${d?`<span>🤖 ${esc(d.name)} · ${esc(m.model)}</span>`:''}${m.imgVia?`<span>🎨 ${esc(m.imgVia)}</span>`:''}${m.trail?.length?`<span title="${esc(m.trail.join('\n'))}">🔁 trocou ${m.trail.length}× (${esc(m.trail.map(t=>t.split(':')[0]).join(' → '))})</span>`:''}${m.dropped?`<span>✂️ ${m.dropped} msgs antigas fora do contexto</span>`:''}${!m.pending?`<button data-copy="${i}">copiar</button><button data-regen="${i}">↻ refazer</button>`:''}</div></div>`}
function renderMsgs(){const ch=chat(),w=$('#msgWrap');
 if(!ch.messages.length){w.innerHTML=`<div class="empty"><h2>${esc(proj().name)}</h2><p>Comece a conversa. Se a IA atual chegar no limite, a próxima da fila (${esc(S.settings.order.filter(id=>availability(id).ok).map(id=>P(id).name.split(' (')[0]).join(' → ')||'cadastre chaves em ⚙️')}) continua com todo o contexto.</p></div>`;return}
 const box=$('#msgs'),atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<120;
 w.innerHTML=ch.messages.map(msgHTML).join('');if(atBottom)box.scrollTop=box.scrollHeight;updateCtxInfo()}
let liveRaf=0;function live(m){if(liveRaf)return;liveRaf=requestAnimationFrame(()=>{liveRaf=0;const i=chat().messages.indexOf(m);const el=document.querySelector(`.msg[data-i="${i}"] .body`);if(!el){renderMsgs();return}el.innerHTML=md(m.content);const st=el.parentElement.querySelector('.status');if(st)st.remove();const box=$('#msgs');if(box.scrollHeight-box.scrollTop-box.clientHeight<160)box.scrollTop=box.scrollHeight})}
function updateCtxInfo(){const id=nextAvailable();if(!id){$('#ctxInfo').textContent='';return}const d=P(id),c=S.settings.providers[id];const ctx=buildContext(proj(),chat(),d,c);$('#ctxInfo').textContent=`Próxima: ${d.name.split(' (')[0]} · contexto ~${(est(ctx.sys)+ctx.msgs.reduce((a,m)=>a+est(m.text),0)).toLocaleString('pt-BR')} tokens`}
function renderAll(){renderChips();renderSide();renderMsgs();updateCtxInfo()}
function renderThumbs(){$('#thumbs').innerHTML=pendImgs.map((u,i)=>`<div><img src="${u}"><button data-rmimg="${i}">✕</button></div>`).join('')}

/* ================= Envio ================= */
async function send(textOverride){
 if(busy){ctrl?.abort();return}
 const text=(textOverride??$('#inp').value).trim();if(!text&&!pendImgs.length)return;
 const p=proj(),ch=chat();
 ch.messages.push({role:'user',content:text,images:pendImgs.slice(),ts:Date.now()});
 if(ch.title==='Nova conversa')ch.title=(text||'Imagem').slice(0,40);
 $('#inp').value='';autoGrow();pendImgs=[];renderThumbs();
 const am={role:'assistant',content:'',pending:true,ts:Date.now()};ch.messages.push(am);
 busy=true;$('#sendBtn').textContent='Parar';renderAll();
 try{
  if(imgMode||/^\/(imagem|img)\s/i.test(text)){const prompt=text.replace(/^\/(imagem|img)\s+/i,'');am.status='Gerando imagem…';am.imgPrompt=prompt;renderMsgs();
   const r=await genImage(prompt);am.images=[r.data];am.imgVia=r.via;am.content='';am.status=''}
  else await runChain(p,ch,am)}
 catch(e){am.error=e.message;am.status=''}
 finally{delete am.pending;busy=false;ctrl=null;$('#sendBtn').textContent='Enviar';save();renderAll()}}
function autoGrow(){const t=$('#inp');t.style.height='auto';t.style.height=Math.min(200,t.scrollHeight)+'px'}

/* ================= Configurações ================= */
function openSettings(){const b=$('#setBody'),st=S.settings;
 b.innerHTML=`<div class="grid2" style="margin-top:0">
  <label>Instrução geral para todas as IAs<textarea id="gSys" rows="3" class="full">${esc(st.system)}</textarea></label>
  <div style="display:flex;flex-direction:column;gap:8px"><label class="lab">Contexto máximo enviado (tokens)<input id="gCtx" type="number" min="4000" step="1000" value="${st.maxCtx}" class="full"></label>
  <label class="lab">Gerador de imagens<select id="gImg" class="full"><option value="pollinations">Pollinations (sem chave)</option><option value="hf" ${st.imgProv==='hf'?'selected':''}>Hugging Face FLUX (usa a chave HF)</option></select></label></div></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0"><button class="btn sm" id="exp">⬇️ Exportar backup (JSON)</button><label class="btn sm">⬆️ Importar backup<input type="file" id="imp" accept=".json" hidden></label><button class="btn sm" id="resetUse">Zerar contadores de hoje</button><button class="btn sm danger" id="wipe">Apagar tudo</button></div>
  <p class="note">A fila abaixo é a ordem do revezamento: a primeira IA disponível responde; se a cota dela acabar, a próxima recebe a conversa inteira. Os limites diários servem para trocar <b>antes</b> do erro (0 = sem limite; o app também detecta o erro da própria API).</p>
  <div id="plist"></div>`;
 $('#plist').innerHTML=st.order.map((id,idx)=>{const d=P(id),c=st.providers[id],u=U(id),a=availability(id);
  return `<div class="pcard" data-p="${id}"><div class="top"><input type="checkbox" data-f="enabled" ${c.enabled?'checked':''}><b>${idx+1}. ${esc(d.name)}</b>
   <span class="tag ${d.cors==='y'?'y':d.cors==='n'?'n':'m'}">${d.cors==='y'?'funciona no navegador':d.cors==='n'?'precisa de proxy':'navegador: testar'}</span>
   <button class="btn sm" data-mv="-1">↑</button><button class="btn sm" data-mv="1">↓</button>${d.keyUrl?`<a class="btn sm" href="${d.keyUrl}" target="_blank" rel="noopener noreferrer">🔑 pegar chave</a>`:''}</div>
   <div class="grid2">${d.noKey&&d.id!=='custom'?'<label>Chave<input disabled placeholder="não precisa"></label>':`<label>Chave de API<input type="password" data-f="key" value="${esc(c.key)}" placeholder="cole a chave aqui" autocomplete="off"></label>`}
   <label>Modelo <span style="display:flex;gap:4px"><input data-f="model" list="dl-${id}" value="${esc(c.model)}"><button class="btn sm" data-refresh title="Buscar todos os modelos desta conta">↻</button></span><datalist id="dl-${id}">${(c.models||[]).map(m=>`<option value="${esc(m)}">`).join('')}</datalist></label>
   <label>Limite de pedidos por dia<input type="number" min="0" data-f="limitReq" value="${c.limitReq}"></label><label>Limite de tokens por dia<input type="number" min="0" step="1000" data-f="limitTok" value="${c.limitTok}"></label>
   <label style="grid-column:1/-1">URL base (troque para usar um proxy)<input data-f="base" value="${esc(c.base)}"></label></div>
   <div class="usage">Hoje: <b>${u.req}</b> pedidos · ~<b>${u.tok.toLocaleString('pt-BR')}</b> tokens · <span style="color:var(--${a.lvl==='ok'?'ok':a.lvl==='warn'?'warn':'muted'})">${a.why}</span> ${(u.exhausted||u.cool>Date.now())?`<button class="btn sm" data-unblock>liberar</button>`:''} ${c.key||d.noKey?`<button class="btn sm" data-test>testar</button>`:''}</div>
   ${u.err?`<div class="note err">Último erro: ${esc(u.err)}</div>`:''}<div class="note">${esc(d.free)}</div></div>`}).join('');
 $('#setDlg').showModal()}
$('#setBody').addEventListener('input',e=>{const t=e.target,card=t.closest('[data-p]');const st=S.settings;
 if(t.id==='gSys')st.system=t.value;else if(t.id==='gCtx')st.maxCtx=+t.value||60000;else if(t.id==='gImg')st.imgProv=t.value;
 else if(card&&t.dataset.f){const c=st.providers[card.dataset.p],f=t.dataset.f;c[f]=t.type==='checkbox'?t.checked:t.type==='number'?(+t.value||0):t.value.trim();if(f==='key'&&t.value&&!c.enabled){c.enabled=true;card.querySelector('[data-f=enabled]').checked=true}}
 save();renderChips();renderSide()});
$('#setBody').addEventListener('click',async e=>{const t=e.target.closest('button,label');if(!t)return;const card=t.closest('[data-p]');const id=card?.dataset.p;const st=S.settings;
 if(t.dataset.mv){const i=st.order.indexOf(id),j=i+(+t.dataset.mv);if(j<0||j>=st.order.length)return;[st.order[i],st.order[j]]=[st.order[j],st.order[i]];save();openSettings();renderAll()}
 else if('unblock' in t.dataset){const u=U(id);u.exhausted=false;u.cool=0;u.err='';save();openSettings();renderChips()}
 else if('refresh' in t.dataset){t.textContent='…';try{const ms=await listModels(id);if(!ms.length)throw new Error('lista vazia');st.providers[id].models=ms;save();toast(`${P(id).name}: ${ms.length} modelos encontrados`);openSettings()}catch(err){toast('Erro ao listar modelos: '+err.message,6000);t.textContent='↻'}}
 else if('test' in t.dataset){t.textContent='testando…';const d=P(id),c=st.providers[id];let out='';try{await (d.type==='gemini'?callGemini:callOpenAI)(d,c,{sys:'Responda só "ok".',msgs:[{role:'user',text:'Diga ok',images:[]}]},x=>out+=x);toast(`✅ ${d.name} respondeu: ${out.slice(0,60)}`)}catch(err){toast(`❌ ${d.name}: ${LABEL[classify(err)]} — ${err.message}`,8000)}t.textContent='testar'}
 else if(t.id==='exp'){const blob=new Blob([JSON.stringify(S)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ia-revezamento-backup-${today()}.json`;a.click()}
 else if(t.id==='resetUse'){S.usage={date:today(),by:{}};save();openSettings();renderChips()}
 else if(t.id==='wipe'){if(confirm('Apagar todos os projetos, conversas e chaves deste navegador?')){S=defaultState();save();$('#setDlg').close();renderAll()}}});
$('#setBody').addEventListener('change',async e=>{if(e.target.id!=='imp')return;const f=e.target.files[0];if(!f)return;try{const s=JSON.parse(await f.text());if(!s.projects||!s.settings)throw new Error('arquivo não é um backup do IA Revezamento');S=migrate(s);save();renderAll();openSettings();toast('Backup importado')}catch(err){toast('Erro: '+err.message,6000)}});

function openCatalog(){
 $('#catBody').innerHTML=`<p class="note" style="margin-top:0">Levantamento feito em 14/12/2026 com base em comparativos publicados entre set. e dez. de 2026 e na documentação dos provedores. Os limites mudam com frequência: confira no painel de cada um. Use ↻ na tela de chaves para puxar a lista atual de modelos da sua conta.</p>
 <table class="cat"><tr><th>Provedor</th><th>Cota grátis</th><th>Modelos de destaque</th><th>Por que usar</th></tr>
 ${PROVIDERS.map(d=>`<tr><td><b>${esc(d.name)}</b><br><span class="tag ${d.cors==='y'?'y':d.cors==='n'?'n':'m'}">${d.cors==='y'?'navegador ok':d.cors==='n'?'precisa proxy':'testar no navegador'}</span>${d.noKey?'<span class="tag y">sem chave</span>':''}${isVision(d,d.models[0])?'<span class="tag">lê imagens</span>':''}${d.keyUrl?`<br><a href="${d.keyUrl}" target="_blank" rel="noopener noreferrer">pegar chave</a>`:''}</td><td>${esc(d.free)}</td><td>${d.models.map(m=>`<code>${esc(m)}</code>`).join('<br>')}</td><td>${esc(d.best)}</td></tr>`).join('')}
 </table><p class="note"><b>Sem cota grátis na API:</b> ${esc(NO_FREE)}</p>
 <p class="note"><b>Imagens grátis:</b> Pollinations (sem chave) e FLUX.1-schnell pela Hugging Face (usa o crédito mensal grátis). A geração de imagens do Gemini (Nano Banana) e o Veo não têm cota grátis.</p>
 <p class="note"><b>Dica para render mais:</b> no Groq e no Gemini a cota é por modelo. Coloque o mesmo provedor duas vezes na prática trocando o modelo quando a cota acabar (↻ e escolha outro), ou deixe vários provedores ligados para o revezamento automático.</p>`;
 $('#catDlg').showModal()}

/* ================= Eventos ================= */
document.addEventListener('click',async e=>{const t=e.target;
 if(t.matches('[data-close]'))t.closest('dialog').close();
 else if(t.matches('.cp')){navigator.clipboard.writeText(t.closest('.code').querySelector('code').textContent);t.textContent='Copiado!';setTimeout(()=>t.textContent='Copiar',1200)}
 else if(t.dataset.copy){navigator.clipboard.writeText(chat().messages[+t.dataset.copy].content||'');toast('Copiado')}
 else if(t.dataset.edit){if(busy)return;const ch=chat(),i=+t.dataset.edit,m=ch.messages[i];$('#inp').value=m.content;pendImgs=(m.images||[]).slice();ch.messages.splice(i);renderThumbs();autoGrow();save();renderMsgs();$('#inp').focus()}
 else if(t.dataset.regen){if(busy)return;const ch=chat(),i=+t.dataset.regen;const u=ch.messages[i-1];if(!u||u.role!=='user')return;ch.messages.splice(i-1);pendImgs=(u.images||[]).slice();send(u.content)}
 else if(t.dataset.rmimg){pendImgs.splice(+t.dataset.rmimg,1);renderThumbs()}
 else if(t.dataset.delchat){e.stopPropagation();const p=proj();if(!confirm('Apagar esta conversa?'))return;p.chats=p.chats.filter(c=>c.id!==t.dataset.delchat);if(!p.chats.length)p.chats.push(newChat());if(!p.chats.find(c=>c.id===p.cur))p.cur=p.chats.at(-1).id;save();renderAll()}
 else if(t.closest('[data-chat]')){proj().cur=t.closest('[data-chat]').dataset.chat;save();renderAll();$('#side').classList.remove('open')}
 else if(t.dataset.delfile){const p=proj();p.files=p.files.filter(f=>f.id!==t.dataset.delfile);save();renderSide();updateCtxInfo()}});
$('#sendBtn').onclick=()=>send();
$('#inp').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}});
$('#inp').addEventListener('input',autoGrow);
$('#inp').addEventListener('paste',async e=>{const fs=[...(e.clipboardData?.files||[])].filter(f=>f.type.startsWith('image/'));if(!fs.length)return;e.preventDefault();for(const f of fs)pendImgs.push(await resizeImage(f));renderThumbs()});
$('#imgIn').onchange=async e=>{for(const f of e.target.files){try{pendImgs.push(await resizeImage(f))}catch(err){toast(err.message)}}e.target.value='';renderThumbs()};
$('#imgMode').onclick=()=>{imgMode=!imgMode;$('#imgMode').classList.toggle('on',imgMode);$('#inp').placeholder=imgMode?'Descreva a imagem que quer gerar…':'Escreva sua mensagem… (Enter envia, Shift+Enter quebra linha)'};
$('#fileIn').onchange=async e=>{const p=proj();for(const f of e.target.files){try{
  if(f.type.startsWith('image/'))p.files.push({id:uid(),name:f.name,kind:'image',data:await resizeImage(f,1024)});
  else{if(f.size>2e6){toast(f.name+': arquivo grande demais (máx. 2 MB)');continue}p.files.push({id:uid(),name:f.name,kind:'text',text:await f.text()})}}catch(err){toast(f.name+': '+err.message)}}
 e.target.value='';save();renderSide();updateCtxInfo()};
$('#projSel').onchange=e=>{S.cur=e.target.value;save();renderAll()};
$('#newProj').onclick=()=>{const n=prompt('Nome do novo projeto:','Projeto '+(S.projects.length+1));if(!n)return;const p=newProject(n.trim());S.projects.push(p);S.cur=p.id;save();renderAll()};
$('#renProj').onclick=()=>{const p=proj();const n=prompt('Novo nome:',p.name);if(!n)return;p.name=n.trim();save();renderAll()};
$('#delProj').onclick=()=>{if(S.projects.length<2)return toast('Crie outro projeto antes de apagar este.');if(!confirm(`Apagar o projeto "${proj().name}" com todas as conversas e arquivos?`))return;S.projects=S.projects.filter(p=>p.id!==S.cur);S.cur=S.projects[0].id;save();renderAll()};
$('#newChat').onclick=()=>{const p=proj();const c=newChat();p.chats.push(c);p.cur=c.id;save();renderAll();$('#side').classList.remove('open');$('#inp').focus()};
$('#projSys').addEventListener('input',e=>{proj().sys=e.target.value;save()});
$('#setBtn').onclick=openSettings;$('#catBtn').onclick=openCatalog;
$('#menuBtn').onclick=()=>$('#side').classList.toggle('open');
setInterval(()=>{if(!busy)renderChips()},15000);

(async()=>{try{await DB.open();const s=await DB.get('state');S=migrate(s||defaultState())}catch(e){console.error(e);S=defaultState();toast('Armazenamento indisponível: os dados não serão salvos.')}
 renderAll();if(!S.settings.order.some(id=>{const c=S.settings.providers[id];return c.enabled&&c.key}))setTimeout(()=>toast('Comece cadastrando chaves grátis em ⚙️ (Gemini e Groq são as melhores).',6000),600)})();
