/* =====================================================================
   ÍCONES
   ===================================================================== */
const ICONS = {
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/></svg>',
  ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
  starf:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
  otp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
};
function paintIcons(root=document){ root.querySelectorAll('[data-i]').forEach(e=>{ if(!e.dataset.painted){ e.innerHTML=ICONS[e.dataset.i]; e.dataset.painted=1; } }); }

/* =====================================================================
   UTIL
   ===================================================================== */
const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const e = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})){
    if (v===false || v==null) continue;
    if (k==='class') e.className=v;
    else if (k==='html') e.innerHTML=v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k==='value') e.value=v;
    else e.setAttribute(k, v===true?'':v);
  }
  for (const k of kids.flat()){ if(k==null||k===false) continue; e.append(k.nodeType?k:document.createTextNode(String(k))); }
  return e;
}
function toast(msg,act){ document.querySelectorAll('.toast').forEach(x=>x.remove()); const t=h('div',{class:'toast'},msg); if(act) t.append(h('button',{class:'tact',onclick:()=>{ t.remove(); act.run(); }},act.label)); document.body.append(t); setTimeout(()=>t.remove(),act?6000:2200); }
function uid(){ const a=crypto.getRandomValues(new Uint8Array(10)); return Array.from(a,b=>b.toString(36).padStart(2,'0')).join('').slice(0,16); }
function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function daysAgo(ts){ return ts ? Math.floor((Date.now()-ts)/864e5) : null; }
function fmtAge(ts){ const d=daysAgo(ts); if(d==null) return ''; if(d<1) return 'hoje'; if(d<31) return `há ${d} dia${d>1?'s':''}`; const m=Math.floor(d/30.4); if(m<12) return `há ${m} ${m>1?'meses':'mês'}`; const y=(d/365).toFixed(1).replace('.0','').replace('.',','); return `há ${y} ano${y==='1'?'':'s'}`; }

/* =====================================================================
   BACKEND: Google Apps Script (planilha) ou modo de teste local
   ===================================================================== */
const HAS_GAS = typeof google!=='undefined' && google.script && google.script.run;
const PWA = window.COFRE_PWA || null; // app instalado (pwa/pwa.js)
const soGoogle=async()=>{ throw new Error('Isso só dá para fazer pelo link do Google.'); };
const api = PWA ? {
  getMeta:async()=>META, listItems:async()=>(await PWA.call('sync')).items, getLook:async()=>({}), getSheetUrl:async()=>null,
  setLook:look=>PWA.call('look',{look}), saveMany:items=>PWA.call('saveMany',{items,check:META.check}),
  backupAuto:()=>PWA.call('backup'), backupAgora:soGoogle, listarBackups:soGoogle, lerBackup:soGoogle,
  initVault:soGoogle, replaceAll:soGoogle, getExtensionCode:soGoogle, saveItem:soGoogle, deleteItem:soGoogle,
} : HAS_GAS
  ? new Proxy({}, {get:(_,fn)=>(...a)=>new Promise((res,rej)=>google.script.run
        .withSuccessHandler(res).withFailureHandler(e=>rej(new Error(e&&e.message||String(e))))[fn](...a))})
  : (()=>{ // mock em localStorage para testar sem o Google
      const L=k=>JSON.parse(localStorage.getItem('cofre_mock_'+k)||'null'), S=(k,v)=>localStorage.setItem('cofre_mock_'+k,JSON.stringify(v));
      const items=()=>L('items')||[];
      const delay=v=>new Promise(r=>setTimeout(()=>r(v),120));
      return {
        getMeta:()=>delay(L('meta')),
        initVault:m=>{ if(L('meta')) throw new Error('Já existe'); S('meta',m); return delay(true); },
        listItems:()=>delay(items()),
        saveItem:(id,d)=>{ const a=items(); const i=a.findIndex(x=>x.id===id); if(i>=0)a[i].d=d; else a.push({id,d}); S('items',a); return delay(new Date().toISOString()); },
        saveMany:list=>{ S('items',items().concat(list)); return delay(list.length); },
        deleteItem:id=>{ S('items',items().filter(x=>x.id!==id)); return delay(true); },
        replaceAll:(m,list)=>{ S('meta',m); S('items',list); return delay(true); },
        getSheetUrl:()=>delay(null),
        getLook:()=>delay(L('look')||{}),
        setLook:l=>{ S('look',l); return delay(l); },
        backupAuto:()=>delay({quando:L('bkpq'),itens:0,feito:false}),
        backupAgora:()=>{ const b=L('bkp')||[]; b.unshift({nome:new Date().toISOString().slice(0,10)+' 12h00m'+String(b.length).padStart(2,'0'),meta:L('meta'),items:items()}); S('bkp',b.slice(0,8)); S('bkpq',new Date().toISOString()); return delay({quando:L('bkpq'),itens:items().length,feito:true}); },
        listarBackups:()=>delay({url:null,lista:(L('bkp')||[]).map(b=>({nome:b.nome,itens:b.items.length}))}),
        lerBackup:n=>delay((L('bkp')||[]).find(b=>b.nome===n)),
        getAppCode:()=>delay({app:null}),
        getExtensionCode:renew=>{ let t=L('ext'); if(!t||renew){ t=uid()+uid(); S('ext',t); } return delay({url:location.origin+'/mock-exec.json',token:t}); },
      };
    })();

/* =====================================================================
   CRIPTOGRAFIA  (AES-256-GCM + PBKDF2-SHA256, tudo no navegador)
   ===================================================================== */
const TE=new TextEncoder(), TD=new TextDecoder();
const ITER = 600000; // recomendação OWASP para PBKDF2-SHA256
function b64(u8){ let s=''; for(let i=0;i<u8.length;i+=0x8000) s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(s); }
function unb64(s){ const b=atob(s); const u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
async function deriveKey(pw, salt, iter){
  const base=await crypto.subtle.importKey('raw',TE.encode(pw),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function seal(key,obj){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(obj))));
  return 'v1.'+b64(iv)+'.'+b64(ct);
}
async function unseal(key,s){
  const [v,iv,ct]=String(s).split('.');
  if(v!=='v1') throw new Error('formato desconhecido');
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(iv)},key,unb64(ct));
  return JSON.parse(TD.decode(pt));
}

/* =====================================================================
   GERADOR DE SENHAS + FORÇA
   ===================================================================== */
function rnd(n){ const a=new Uint32Array(1), lim=Math.floor(4294967296/n)*n; let x; do{ crypto.getRandomValues(a); x=a[0]; }while(x>=lim); return x%n; }
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=rnd(i+1); [arr[i],arr[j]]=[arr[j],arr[i]]; } return arr; }
function genPassword(o){
  const amb=/[Il1O0o]/g;
  let sets=[];
  if(o.lower) sets.push('abcdefghijkmnopqrstuvwxyz');
  if(o.upper) sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if(o.digits) sets.push('23456789');
  if(o.symbols) sets.push('!@#$%&*?-_=+');
  if(!o.noAmbig) sets=sets.map(s=>s==='abcdefghijkmnopqrstuvwxyz'?'abcdefghijklmnopqrstuvwxyz':s==='23456789'?'0123456789':s==='ABCDEFGHJKLMNPQRSTUVWXYZ'?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':s);
  if(!sets.length) sets=['abcdefghijkmnopqrstuvwxyz'];
  const all=sets.join('');
  const out=sets.map(s=>s[rnd(s.length)]);
  while(out.length<o.len) out.push(all[rnd(all.length)]);
  return shuffle(out).join('').slice(0,o.len);
}
const WORDS=('abacaxi abelha abrigo acerto agulha alegre alface algodao alpaca amora ancora anel antena apito areia arara arco armario asfalto atleta aurora avental azeite bacia bala balde baleia bambu banana banco barco batata bigode bisnaga boneca borracha bota brisa broto bule cabana cacau cadeira cafe caju calor camelo caneca canela canoa capim caqui carvao casaco castelo cebola cenoura cereja chave chuva cinema circo cobra coelho cometa coruja cristal cuia dado dente diamante disco doce dragao duna eclipse elefante enxada escada esfera espelho estrela faca farol fava feijao ferro figo flauta floresta foguete folha formiga fruta fumaca gaivota galho garfo gato gaveta geleia girafa girassol goiaba gorila grama granito grilo guitarra harpa hipopotamo horta iate iglu ilha imbu janela jardim jarra jiboia joia jujuba lagoa lama lanterna lapis laranja leao leque lima limao lobo lontra lua macaco madeira manga mapa martelo meia melancia mel mesa milho mochila moeda montanha morango mosca motor navio neblina neve ninho noz nuvem oceano oliva onda orvalho ostra ouro ovelha padaria palha panela papel pato pedra peixe pena pepino pera peteca piano pimenta pinha pipa pirata planeta pneu polvo pomar ponte porta prato praia queijo quiabo radio raposa regua relogio remo rio rocha roda rosa sabao sacola salsa sapato sereia sino sofa sol sorvete tamanco tambor tatu teia telha tigre tijolo tomate trator trem trigo trovao tucano tulipa uva vaca vela veleiro vento vidro viola vulcao xadrez xicara zebra').split(' ');
function genPhrase(o){
  const w=[]; for(let i=0;i<o.words;i++){ let x=WORDS[rnd(WORDS.length)]; if(o.cap) x=x[0].toUpperCase()+x.slice(1); w.push(x); }
  if(o.num) w.push(String(rnd(90)+10));
  return w.join(o.sep);
}
const COMMON=['123456','12345','senha','password','qwerty','abc123','111111','000000','admin','iloveyou','brasil','flamengo','corinthians','palmeiras','saopaulo','vasco','gremio','asdf','zxcv','teste','mudar','amor','deus','jesus'];
function strength(p){
  if(!p) return {score:-1,bits:0,label:''};
  let pool=0;
  if(/[a-z]/.test(p)) pool+=26; if(/[A-Z]/.test(p)) pool+=26; if(/\d/.test(p)) pool+=10;
  if(/[^a-zA-Z0-9]/.test(p)) pool+=33;
  let bits=p.length*Math.log2(pool||1);
  const lp=norm(p);
  if(/(.)\1\1/.test(p)) bits*=.8;
  if(/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(p)) bits-=12;
  if(/^[a-z]+\d{1,4}[^a-z0-9]?$/i.test(p) && p.length<12) bits=Math.min(bits,30); // palavra+123
  if(COMMON.some(c=>lp.includes(c))) bits=Math.min(bits,22);
  // frase-senha gerada (Palavra-Palavra-...): conta pela lista
  // frase-senha (Palavra-Palavra-...): conta por palavra, não por letra (estimativa honesta)
  const parts=p.split(/[-_. ]/).filter(Boolean), wordsN=parts.filter(x=>/^[a-zà-ú]{3,}$/i.test(x)).length;
  if(wordsN>=3 && wordsN>=parts.length-1) bits=Math.min(bits, wordsN*Math.log2(WORDS.length)+(parts.length>wordsN?6.6:0)+2);
  const score = bits<28?0 : bits<40?1 : bits<60?2 : bits<80?3 : 4;
  return {score,bits:Math.round(bits),label:['Muito fraca','Fraca','Razoável','Forte','Muito forte'][score]};
}
const METER_COLORS=['#ff6b6b','#ff9a5a','#f5b84b','#7bd88f','#3ecf8e'];
function paintMeter(el,labelEl,p){
  const s=strength(p);
  el.style.width = s.score<0 ? '0' : ((s.score+1)*20)+'%';
  el.style.background = METER_COLORS[Math.max(s.score,0)];
  if(labelEl) labelEl.textContent = s.score<0 ? '' : `${s.label} · ~${s.bits} bits`;
}

/* =====================================================================
   SITES CONHECIDOS (nome → domínio + categoria) e categorias
   ===================================================================== */
const CATS=[['banco','Bancos','🏦'],['email','E-mail','✉️'],['social','Redes sociais','💬'],['streaming','Streaming','🎬'],['compras','Compras','🛒'],['jogos','Jogos','🎮'],['trabalho','Trabalho','💼'],['governo','Governo','🏛️'],['cartoes','Cartões','💳'],['documentos','Documentos','🪪'],['outros','Outros','📁']];
/* pessoal x profissional: itens antigos (sem espaço) seguem a categoria */
const SPACES=[['pessoal','Pessoal','👤'],['prof','Profissional','💼']];
function spaceOf(it){ return it.space==='prof'||it.space==='pessoal'?it.space:(it.cat==='trabalho'?'prof':'pessoal'); }
function inSpace(){ return PREFS.space==='all'?ITEMS:ITEMS.filter(i=>spaceOf(i)===PREFS.space); }
function spaceSeg(get,set){ const s=h('div',{class:'seg'}); const draw=()=>[...s.children].forEach(b=>{ const on=b.dataset.v===get(); b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); });
  SPACES.forEach(([k,l,e])=>s.append(h('button',{type:'button','data-v':k,onclick:()=>{ set(k); draw(); }},e+' '+l))); draw(); s.redraw=draw; return s; }
function setSpace(k){ PREFS.space=k; savePrefs(); if(!['all','fav','risk','venc'].includes(FILTER)&&!inSpace().some(i=>i.cat===FILTER)) FILTER='all'; render(); }
function openOrganize(){ // separa tudo de uma vez
  const ch=new Map(), list=h('div'), q=h('input',{type:'search',placeholder:'Filtrar…',oninput:()=>draw()});
  const go=h('button',{class:'btn primary',disabled:true,onclick:async()=>{ go.disabled=true; let n=0; const now=Date.now();
    for(const [id,sp] of ch){ const i=ITEMS.findIndex(x=>x.id===id); if(i<0) continue; const next=Object.assign({},ITEMS[i],{space:sp,updated:now}); ITEMS[i]=next; await persist(next); n++; }
    m.close(); render(); toast(`${n} item(ns) separado(s) ✔`); }},'Salvar');
  const shown=()=>{ const t=norm(q.value).trim(); return ITEMS.filter(i=>!t||norm([i.name,i.url,CAT_NAME[i.cat],...ids(i).map(x=>x[1])].join(' ')).includes(t)).sort((a,b)=>norm(a.name).localeCompare(norm(b.name))); };
  const put=(it,v)=>{ if(v===spaceOf(it)) ch.delete(it.id); else ch.set(it.id,v); go.disabled=!ch.size; go.textContent=ch.size?`Salvar ${ch.size}`:'Salvar'; };
  const draw=()=>{ list.innerHTML=''; shown().forEach(it=>list.append(h('div',{class:'orgrow'},avatar(it),h('div',{class:'grow',style:'min-width:0'},h('div',{style:'font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},it.name),h('div',{class:'small muted',style:'overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},(ids(it)[0]||[])[1]||CAT_NAME[it.cat]||'')),
    (()=>{ const g=()=>ch.get(it.id)||spaceOf(it), s=spaceSeg(g,v=>put(it,v)); [...s.children].forEach((b,i)=>{ b.title=SPACES[i][1]; b.setAttribute('aria-label',SPACES[i][1]+': '+it.name); if(innerWidth<600) b.textContent=SPACES[i][2]; }); return s; })()))); };
  const all=v=>{ shown().forEach(it=>put(it,v)); draw(); };
  draw();
  const m=modal({title:'Separar pessoal e profissional',wide:true,body:h('div',{},h('p',{class:'small muted'},'👤 Pessoal · 💼 Profissional. Só muda quando você tocar em Salvar.'),q,h('div',{class:'row wrap',style:'margin:8px 0'},h('span',{class:'small muted'},'Marcar os que estão na lista:'),h('button',{class:'chip',onclick:()=>all('pessoal')},'👤 todos'),h('button',{class:'chip',onclick:()=>all('prof')},'💼 todos')),list),
    foot:[h('button',{class:'btn ghost',onclick:()=>m.close()},'Cancelar'),go]});
}
const CAT_NAME=Object.fromEntries(CATS.map(c=>[c[0],c[2]+' '+c[1]]));
const KNOWN={
  nubank:['nubank.com.br','banco'],itau:['itau.com.br','banco'],bradesco:['bradesco.com.br','banco'],santander:['santander.com.br','banco'],caixa:['caixa.gov.br','banco'],bancodobrasil:['bb.com.br','banco'],bb:['bb.com.br','banco'],inter:['bancointer.com.br','banco'],c6:['c6bank.com.br','banco'],picpay:['picpay.com','banco'],mercadopago:['mercadopago.com.br','banco'],paypal:['paypal.com','banco'],sicoob:['sicoob.com.br','banco'],sicredi:['sicredi.com.br','banco'],xp:['xpi.com.br','banco'],rico:['rico.com.vc','banco'],binance:['binance.com','banco'],
  gmail:['gmail.com','email'],google:['google.com','email'],outlook:['outlook.com','email'],hotmail:['outlook.com','email'],yahoo:['yahoo.com','email'],proton:['proton.me','email'],icloud:['icloud.com','email'],
  facebook:['facebook.com','social'],instagram:['instagram.com','social'],twitter:['x.com','social'],x:['x.com','social'],tiktok:['tiktok.com','social'],linkedin:['linkedin.com','social'],reddit:['reddit.com','social'],discord:['discord.com','social'],whatsapp:['whatsapp.com','social'],telegram:['telegram.org','social'],pinterest:['pinterest.com','social'],threads:['threads.net','social'],
  netflix:['netflix.com','streaming'],spotify:['spotify.com','streaming'],primevideo:['primevideo.com','streaming'],disney:['disneyplus.com','streaming'],disneyplus:['disneyplus.com','streaming'],hbo:['max.com','streaming'],max:['max.com','streaming'],globoplay:['globoplay.globo.com','streaming'],youtube:['youtube.com','streaming'],crunchyroll:['crunchyroll.com','streaming'],deezer:['deezer.com','streaming'],twitch:['twitch.tv','streaming'],paramount:['paramountplus.com','streaming'],appletv:['tv.apple.com','streaming'],
  amazon:['amazon.com.br','compras'],mercadolivre:['mercadolivre.com.br','compras'],shopee:['shopee.com.br','compras'],aliexpress:['aliexpress.com','compras'],magalu:['magazineluiza.com.br','compras'],magazineluiza:['magazineluiza.com.br','compras'],americanas:['americanas.com.br','compras'],ifood:['ifood.com.br','compras'],shein:['shein.com','compras'],temu:['temu.com','compras'],olx:['olx.com.br','compras'],uber:['uber.com','compras'],
  steam:['steampowered.com','jogos'],epic:['epicgames.com','jogos'],epicgames:['epicgames.com','jogos'],riot:['riotgames.com','jogos'],playstation:['playstation.com','jogos'],psn:['playstation.com','jogos'],xbox:['xbox.com','jogos'],battlenet:['battle.net','jogos'],blizzard:['battle.net','jogos'],roblox:['roblox.com','jogos'],nintendo:['nintendo.com','jogos'],ea:['ea.com','jogos'],ubisoft:['ubisoft.com','jogos'],
  govbr:['gov.br','governo'],gov:['gov.br','governo'],receita:['gov.br','governo'],detran:['gov.br','governo'],inss:['meu.inss.gov.br','governo'],
  github:['github.com','trabalho'],slack:['slack.com','trabalho'],notion:['notion.so','trabalho'],microsoft:['microsoft.com','trabalho'],office:['office.com','trabalho'],zoom:['zoom.us','trabalho'],canva:['canva.com','trabalho'],dropbox:['dropbox.com','trabalho'],chatgpt:['chatgpt.com','trabalho'],claude:['claude.ai','trabalho'],
};
const DOMAIN_CAT=[[/(bank|banco|invest|cartao|card)/,'banco'],[/(^|\.)(mail|webmail)\./,'email'],[/(stream|tv|play|music|video|filme)/,'streaming'],[/(shop|loja|store|compra)/,'compras'],[/(game|jogo|idle|baiak|exori|mmo)/,'jogos'],[/(^|\.)gov\.br$/,'governo']];
function domainOf(u){ u=String(u||'').trim(); if(!u) return ''; if(!/^[a-z]+:\/\//i.test(u)){ if(!/\.[a-z]{2,}/i.test(u)) return ''; u='https://'+u; } try{ return new URL(u).hostname.replace(/^www\./,''); }catch{ return ''; } }
function guessFromName(name){ const k=norm(name).replace(/[^a-z0-9]/g,''); return KNOWN[k]||null; }
function guessCat(domain){
  if(!domain) return '';
  for(const [,v] of Object.entries(KNOWN)) if(domain===v[0]||domain.endsWith('.'+v[0])) return v[1];
  const labels=domain.split('.');
  for(const l of labels){ const k=KNOWN[l.replace(/[^a-z0-9]/g,'')]; if(k && l.length>2) return k[1]; }
  for(const [re,c] of DOMAIN_CAT) if(re.test(domain)) return c;
  return '';
}
function prettyName(domain){ const k=Object.entries(KNOWN).find(([,v])=>v[0]===domain); const base=domain.split('.').filter(p=>!/^(com|br|net|org|gov|co|io|me|app|tv)$/.test(p)); let n=(base[base.length-1]||domain); if(k) n=k[0]; return n.charAt(0).toUpperCase()+n.slice(1); }
function fullUrl(u){ u=String(u||'').trim(); if(!u) return ''; return /^[a-z]+:\/\//i.test(u)?u:'https://'+u; }
function favUrl(domain){ return 'https://www.google.com/s2/favicons?domain='+encodeURIComponent(domain)+'&sz=128'; }
function hue(s){ let x=0; for(const c of String(s)) x=(x*31+c.charCodeAt(0))>>>0; return x%360; }
function avatar(it, big){
  const box=h('div',{class:'av'+(big?' lg':'')});
  const letter=()=>{ box.innerHTML=''; box.style.background=`hsl(${hue(it.name||'?')} 55% 42%)`; box.textContent=(it.name||'?').trim().charAt(0).toUpperCase(); };
  const d=domainOf(it.url) || (guessFromName(it.name)||[])[0];
  if(it.img){ box.append(h('img',{src:it.img,class:'full',alt:'',onerror:letter})); }
  else if(d){ box.append(h('img',{src:favUrl(d),alt:'',loading:'lazy',referrerpolicy:'no-referrer',onerror:letter})); }
  else letter();
  return box;
}

/* =====================================================================
   LOGIN SEPARADO (e-mail / usuário / CPF) + CAMPOS EXTRAS
   ===================================================================== */
const FIELD_SUGGEST=['Agência','Conta','Assinatura eletrônica','Senha do cartão','Telefone','PIN','Pergunta de segurança','Resposta','Código de recuperação','CNPJ','Nº do cliente','Matrícula','Data de nascimento'];
const SECRET_LABEL=/(senha|assinatura|pin|token|c[oó]digo|resposta|cvv|chave)/i;
const TEMPLATES={
  banco:[{label:'Agência'},{label:'Conta'},{label:'Assinatura eletrônica',secret:true}],
  cartoes:[{label:'Número do cartão'},{label:'Nome no cartão'},{label:'Validade'},{label:'CVV',secret:true},{label:'Senha do cartão',secret:true}],
  documentos:[{label:'Número'},{label:'Órgão emissor'},{label:'Data de emissão'},{label:'Validade'}],
};
function fmtCpf(d){ let s=d.slice(0,3); if(d.length>3) s+='.'+d.slice(3,6); if(d.length>6) s+='.'+d.slice(6,9); if(d.length>9) s+='-'+d.slice(9,11); return s; }
function classifyId(v){
  v=String(v||'').trim(); if(!v) return null;
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'email';
  if(/^[\d.\-\s]+$/.test(v) && v.replace(/\D/g,'').length===11) return 'cpf';
  return 'login';
}
/** converte itens antigos (campo único "user") para e-mail / usuário / CPF */
function migrate(it){
  if(it.user!=null){ const v=String(it.user).trim(), k=classifyId(v); if(k && !it[k]) it[k]=k==='cpf'?fmtCpf(v.replace(/\D/g,'')):v; delete it.user; }
  it.fields=it.fields||[];
  if(!it.cat) it.cat=guessCat(domainOf(it.url))||'outros'; // salvo pela extensão, sem categoria
  return it;
}
/* ---------- vencimento de cartões e documentos ---------- */
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
/** último dia em que ainda vale, à meia-noite local; null se não for uma data completa */
function parseVenc(v){
  const t=norm(v).trim(), ano=a=>a.length===2?2000+ +a:+a;
  const dia=(y,m,d)=>{ if(y<1990||y>2100||m<1||m>12) return null; const fim=new Date(y,m,0).getDate(); if(d==null) d=fim; return d<1||d>fim?null:new Date(y,m-1,d); };
  let x;
  if(x=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)) return dia(+x[1],+x[2],+x[3]);
  if(x=t.match(/^(\d{1,2})\s*[\/.\- ]\s*(\d{1,2})\s*[\/.\- ]\s*(\d{4}|\d{2})$/)) return dia(ano(x[3]),+x[2],+x[1]);
  if(x=t.match(/^(\d{1,2})\s*[\/.\- ]\s*(\d{4}|\d{2})$/)) return dia(ano(x[2]),+x[1]);      // cartão: vale até o fim do mês
  if(x=t.match(/^(\d{2})(\d{2})(\d{4})$/)) return dia(+x[3],+x[2],+x[1]);
  if(x=t.match(/^(\d{2})(\d{4}|\d{2})$/)) return dia(ano(x[2]),+x[1]);
  if(x=t.match(/^(?:(\d{1,2})\s*(?:de\s+|[\/.\- ]\s*))?([a-z]{3,9})\.?\s*(?:de\s+|[\/.\- ]\s*)?(\d{4}|\d{2})$/)){ const m=MESES.indexOf(x[2].slice(0,3)); return m<0?null:dia(ano(x[3]),m+1,x[1]?+x[1]:null); }
  return null;
}
function ehVenc(label){ const l=norm(label); return /validade|vencimento|\bvence|expira|valido ate/.test(l)&&!/fatura|boleto|parcela|\bdia\b/.test(l); }
function vencTxt(n){ if(n===0) return 'vence hoje'; if(n===1) return 'vence amanhã'; if(n===-1) return 'venceu ontem'; const a=Math.abs(n), p=a<60?a+' dias':a<730?Math.floor(a/30.4)+' meses':Math.floor(a/365.25)+' anos'; return n<0?'venceu há '+p:'vence em '+p; }
/** a data mais próxima do item: {date,dias,val,txt,avisa}. Documento avisa 60 dias antes, o resto 30 */
function venc(it){
  let r=null; const hoje=new Date(); hoje.setHours(0,0,0,0);
  for(const x of it.fields||[]){ if(x.secret||!ehVenc(x.label)) continue; const d=parseVenc(x.value); if(d&&(!r||d<r.date)) r={date:d,val:x.value}; }
  if(!r) return null;
  r.dias=Math.round((r.date-hoje)/864e5); r.txt=vencTxt(r.dias);
  r.avisa=r.dias<=(it.cat==='documentos'?60:30)&&it.vencOk!==r.val; // vencOk: data que você mandou não avisar mais
  return r;
}
function vencTag(it){ const v=venc(it); return v&&v.avisa?h('span',{class:'tag '+(v.dias<0?'bad':'warn')},'📅 '+v.txt):null; }
function vencendo(list){ return list.filter(i=>{ const v=venc(i); return v&&v.avisa; }).sort((a,b)=>venc(a).date-venc(b).date); }
function vencTick(){ // ao abrir, no máximo um aviso por dia, contando os dois espaços
  const l=vencendo(ITEMS), dia=new Date().toDateString(); if(!l.length) return;
  try{ if(localStorage.getItem('cofre_venc')===dia) return; localStorage.setItem('cofre_venc',dia); }catch{}
  toast('📅 '+(l.length===1?(l[0].name||'Um item')+' '+venc(l[0]).txt:l.length+' itens vencidos ou perto de vencer'),{label:'Ver',run:()=>{ if(l.length===1) return openView(l[0]); PREFS.space='all'; savePrefs(); FILTER='venc'; $('#q').value=''; render(); }});
}
async function vencSilenciar(it){
  const next=Object.assign({},it,{vencOk:venc(it).val,updated:Date.now()});
  await persist(next); const i=ITEMS.findIndex(x=>x.id===next.id); if(i>=0) ITEMS[i]=next; render();
}
/** lista [rótulo, como mostrar, o que copiar] dos logins preenchidos */
function ids(it){
  const a=[];
  if(it.email) a.push(['E-mail',it.email,it.email]);
  if(it.login) a.push(['Usuário',it.login,it.login]);
  if(it.cpf) a.push(['CPF',it.cpf,it.cpf.replace(/\D/g,'')]);
  return a;
}

/* =====================================================================
   AUTENTICADOR (TOTP, igual Google Authenticator) + leitura de QR
   ===================================================================== */
function base32Decode(s){
  const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  s=String(s).toUpperCase().replace(/[\s=-]/g,'');
  if(!s || /[^A-Z2-7]/.test(s)) throw new Error('a chave só pode ter letras A–Z e números 2–7');
  let bits=0,val=0; const out=[];
  for(const c of s){ val=(val<<5)|A.indexOf(c); bits+=5; if(bits>=8){ out.push((val>>>(bits-8))&255); bits-=8; } }
  if(out.length<10) throw new Error('chave curta demais');
  return new Uint8Array(out);
}
function parseOtp(input){
  input=String(input||'').trim();
  if(/^otpauth-migration:/i.test(input)) throw new Error('esse é o QR de exportação do Google Authenticator; use o QR do site');
  if(/^otpauth:\/\//i.test(input)){
    const u=new URL(input), p=u.searchParams;
    if(/hotp/i.test(u.host||u.pathname)) throw new Error('tipo HOTP não suportado');
    return {secret:(p.get('secret')||''),digits:+(p.get('digits')||6),period:+(p.get('period')||30),algo:(p.get('algorithm')||'SHA1').toUpperCase()};
  }
  return {secret:input,digits:6,period:30,algo:'SHA1'};
}
async function totp(o,now=Date.now()){
  const hash={SHA1:'SHA-1',SHA256:'SHA-256',SHA512:'SHA-512'}[o.algo]||'SHA-1';
  const key=await crypto.subtle.importKey('raw',base32Decode(o.secret),{name:'HMAC',hash},false,['sign']);
  const ctr=Math.floor(now/1000/o.period);
  const buf=new ArrayBuffer(8), dv=new DataView(buf);
  dv.setUint32(0,Math.floor(ctr/4294967296)); dv.setUint32(4,ctr>>>0);
  const hm=new Uint8Array(await crypto.subtle.sign('HMAC',key,buf));
  const off=hm[hm.length-1]&15;
  const bin=((hm[off]&127)<<24)|(hm[off+1]<<16)|(hm[off+2]<<8)|hm[off+3];
  return String(bin%(10**o.digits)).padStart(o.digits,'0');
}
async function readQR(file){
  if(!('BarcodeDetector' in window)) throw new Error('Este navegador não lê QR code. Use o Chrome do celular Android ou cole a chave em texto.');
  const det=new BarcodeDetector({formats:['qr_code']});
  const r=await det.detect(await createImageBitmap(file));
  if(!r.length) throw new Error('Não encontrei QR code na imagem. Tente uma foto mais de perto.');
  const v=r[0].rawValue;
  parseOtp(v); // valida (avisa se for exportação do Google Authenticator)
  return v;
}

/* =====================================================================
   ESTADO
   ===================================================================== */
let KEY=null, META=null, ITEMS=[], FILTER='all', LAST_ACT=Date.now();
const PREFS=Object.assign({lockMin:10, sort:'az', space:'all', gen:{mode:'pw',len:16,upper:true,lower:true,digits:true,symbols:true,noAmbig:true,words:5,sep:'-',cap:true,num:true}}, JSON.parse(localStorage.getItem('cofre_prefs')||'{}'));
function savePrefs(){ localStorage.setItem('cofre_prefs',JSON.stringify(PREFS)); }

/* =====================================================================
   APARÊNCIA (nome, ícone, cor, tema, tamanho) — vale em todos os aparelhos
   ===================================================================== */
const ICON_CHOICES=[['1f510','Cadeado com chave'],['1f512','Cadeado'],['1f5dd','Chave antiga'],['1f511','Chave'],['1f6e1','Escudo'],['1f48e','Diamante'],['1f989','Coruja'],['1f409','Dragão'],['1f98a','Raposa'],['1f431','Gato'],['1f680','Foguete'],['2b50','Estrela'],['1f340','Trevo'],['1f451','Coroa'],['1f3ae','Controle'],['1f9e0','Cérebro'],['1f525','Fogo'],['1f308','Arco-íris']];
const ACCENTS=[['#6c8cff','Azul'],['#9b6cff','Roxo'],['#e45cbc','Rosa'],['#ff5a5f','Vermelho'],['#ff8a3d','Laranja'],['#f5b301','Amarelo'],['#2fbf71','Verde'],['#14b8c4','Ciano']];
const CAT_COLOR={banco:'#2fbf71',email:'#4c8dff',social:'#e05dc2',streaming:'#ff5a5f',compras:'#ff9f1c',jogos:'#8b5cf6',trabalho:'#14b8a6',governo:'#7c8aa5',cartoes:'#e0a100',documentos:'#3fa7d6',outros:'#94a3b8'};
const LOOK_DEFAULT={name:'',icon:'1f510',accent:'#6c8cff',theme:'dark',density:'comfy',favTop:true};
let LOOK=Object.assign({},LOOK_DEFAULT,(()=>{ try{ return JSON.parse(localStorage.getItem('cofre_look')||'{}'); }catch{ return {}; } })());
function iconUrl(c){ return 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/72x72/'+c+'.png'; }
function applyLook(){
  const r=document.documentElement;
  r.style.setProperty('--accent',LOOK.accent);
  r.dataset.theme=LOOK.theme;
  document.body.classList.toggle('compact',LOOK.density==='compact');
  document.querySelectorAll('.logo').forEach(el=>{
    el.innerHTML='';
    const img=h('img',{src:iconUrl(LOOK.icon),alt:''});
    img.onerror=()=>{ el.innerHTML=ICONS.lock; };
    el.append(img);
  });
  const nm=LOOK.name||'Cofre';
  $('#brandName').textContent=nm;
  document.title=LOOK.name||'Cofre de Senhas';
  if(!NEW_VAULT) $('#lockTitle').textContent=LOOK.name||'Cofre de Senhas';
  const light=LOOK.theme==='light'||(LOOK.theme==='auto'&&matchMedia('(prefers-color-scheme: light)').matches);
  document.querySelector('meta[name=theme-color]').content=light?'#f3f5fa':'#0f1115';
  try{ localStorage.setItem('cofre_look',JSON.stringify(LOOK)); }catch{}
  if(KEY) render();
}
let lookTimer=null;
function saveLook(){
  applyLook();
  clearTimeout(lookTimer);
  lookTimer=setTimeout(async()=>{ try{ LOOK=Object.assign({},LOOK_DEFAULT,await api.setLook(LOOK)); toast('Aparência salva ✔ (vale no celular e no PC)'); }catch(e){ toast('Não salvei a aparência: '+e.message); } },700);
}
function lookPanel(){
  const seg=(opts,key)=>{ const s=h('div',{class:'seg'}); const draw=()=>[...s.children].forEach(b=>b.classList.toggle('on',b.dataset.v===String(LOOK[key])));
    opts.forEach(([v,t])=>s.append(h('button',{type:'button','data-v':v,onclick:()=>{ LOOK[key]=v; draw(); saveLook(); }},t))); draw(); return s; };
  const name=h('input',{value:LOOK.name,placeholder:'Cofre de Senhas',maxlength:40,oninput:e=>{ LOOK.name=e.target.value; saveLook(); }});
  const icons=h('div',{class:'icons'});
  const drawIcons=()=>{ icons.innerHTML=''; ICON_CHOICES.forEach(([c,t])=>icons.append(h('button',{type:'button',class:'icobtn'+(LOOK.icon===c?' on':''),title:t,onclick:()=>{ LOOK.icon=c; drawIcons(); saveLook(); }},h('img',{src:iconUrl(c),alt:t,loading:'lazy'})))); };
  drawIcons();
  const sw=h('div',{class:'swatches'});
  const drawSw=()=>{ sw.innerHTML=''; ACCENTS.forEach(([c,t])=>sw.append(h('button',{type:'button',class:'sw'+(LOOK.accent===c?' on':''),title:t,style:'background:'+c,onclick:()=>{ LOOK.accent=c; drawSw(); saveLook(); }}))); };
  drawSw();
  const fav=h('input',{type:'checkbox',onchange:e=>{ LOOK.favTop=e.target.checked; saveLook(); }}); fav.checked=LOOK.favTop;
  return h('div',{},
    h('label',{class:'f'},'Nome do cofre'),name,
    h('label',{class:'f'},'Ícone (aparece na aba do navegador e na tela inicial do celular)'),icons,
    h('label',{class:'f'},'Cor'),sw,
    h('label',{class:'f'},'Tema'),seg([['dark','🌙 Escuro'],['light','☀️ Claro'],['auto','🌓 Automático']],'theme'),
    h('label',{class:'f'},'Tamanho da lista'),seg([['comfy','Confortável'],['compact','Compacta']],'density'),
    h('label',{class:'chk',style:'margin-top:12px'},fav,'Mostrar favoritas em destaque no topo'),
    h('p',{class:'small muted'},'O ícone da aba e o nome mudam na próxima vez que você abrir o cofre. No celular, remova o atalho da tela inicial e adicione de novo para pegar o ícone novo.'));
}

/* ---------- topo: saudação, nota de saúde e favoritas ---------- */
function renderHero(show){
  const hero=$('#hero'), favs=$('#favs');
  hero.innerHTML=''; favs.innerHTML='';
  const SC=inSpace();
  if(!show||!SC.length){ hero.classList.add('hidden'); favs.classList.add('hidden'); return; }
  const inf=analyze(), risk=SC.filter(i=>inf[i.id].weak||inf[i.id].reused).length;
  const score=Math.round(100*(1-risk/SC.length));
  const hr=new Date().getHours(), hi=hr<5?'Boa noite':hr<12?'Bom dia':hr<18?'Boa tarde':'Boa noite';
  const vs=vencendo(SC), nv=vs.length, nvc=vs.filter(i=>venc(i).dias<0).length;
  const n2fa=SC.filter(i=>i.otp).length, nfav=SC.filter(i=>i.fav).length;
  const ring=h('button',{class:'ring',title:'Saúde das senhas',style:`--p:${score};--ringc:${score>=80?'var(--ok)':score>=50?'var(--warn)':'var(--bad)'}`,onclick:()=>openHealth()},h('span',{},score+'%'));
  hero.append(ring,h('div',{class:'grow'},
    h('h2',{},hi+' 👋'),
    h('div',{class:'small muted'},`${SC.length} senha${SC.length>1?'s':''} ${PREFS.space==='prof'?(SC.length>1?'profissionais':'profissional'):PREFS.space==='pessoal'?(SC.length>1?'pessoais':'pessoal'):(SC.length>1?'guardadas':'guardada')} com segurança`),
    h('div',{class:'hstats'},
      risk?h('button',{class:'hstat',style:'color:var(--bad)',onclick:()=>{FILTER='risk';render();}},`⚠️ ${risk} precisa${risk>1?'m':''} de atenção`):h('span',{class:'hstat',style:'color:var(--ok)'},nv?'✔ Senhas em ordem':'✔ Tudo em ordem'),
      nv?h('button',{class:'hstat',style:'color:var('+(nvc?'--bad':'--warn')+')',onclick:()=>{FILTER='venc';render();}},'📅 '+[nvc?nvc+' vencido'+(nvc>1?'s':''):'',nv-nvc?(nv-nvc)+' perto de vencer':''].filter(Boolean).join(' · ')):null,
      n2fa?h('span',{class:'hstat'},`⏱ ${n2fa} com 2FA`):null,
      nfav?h('button',{class:'hstat',onclick:()=>{FILTER='fav';render();}},`⭐ ${nfav} favorita${nfav>1?'s':''}`):null)));
  hero.classList.remove('hidden');
  const favList=SC.filter(i=>i.fav).sort((a,b)=>norm(a.name).localeCompare(norm(b.name)));
  if(LOOK.favTop && favList.length){
    favList.forEach(it=>favs.append(h('button',{class:'fav',title:it.name,onclick:()=>openView(it)},avatar(it),h('span',{},it.name))));
    favs.classList.remove('hidden');
  }else favs.classList.add('hidden');
}

/* =====================================================================
   VELOCIDADE: dados já vêm embutidos na página + cache + salvar em 2º plano
   ===================================================================== */
let BOOT=null; try{ BOOT=JSON.parse(document.getElementById('bootData').textContent); }catch{ BOOT=null; }
const CIPHER=new Map();   // id -> texto criptografado (espelho da planilha)
let RAW=null, TRASH=[], LOADED_AT=0, LAST_LIST=[];
async function deriveRaw(pw,salt,iter){
  const base=await crypto.subtle.importKey('raw',TE.encode(pw),'PBKDF2',false,['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,256));
}
function keyFromRaw(raw){ return crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']); }
async function decryptAll(rows){
  const out=await Promise.all(rows.map(async r=>{ try{ return migrate(Object.assign(await unseal(KEY,r.d),{id:r.id})); }catch{ console.warn('item ilegível',r.id); return null; } }));
  const now=Date.now(); ITEMS=[]; TRASH=[];
  for(const it of out){ if(!it) continue;
    if(!it.deleted) ITEMS.push(it);
    else if(now-it.deleted>30*864e5) queueDelete(it.id); // lixeira: some depois de 30 dias
    else TRASH.push(it); }
}
function cipherRows(){ return [...CIPHER].map(([id,d])=>({id,d})); }
async function loadItems(){
  if(!CIPHER.size){
    const rows=(BOOT&&BOOT.items)||await api.listItems();
    if(BOOT) BOOT.items=null;
    rows.forEach(r=>CIPHER.set(r.id,r.d)); LOADED_AT=Date.now();
  }
  await decryptAll(cipherRows());
}
let MUT=0; // muda a cada gravação: uma lista pedida antes dela não pode sobrescrever
async function refreshFromServer(){ // pega o que você mudou em outro aparelho, sem travar a tela
  if(PWA) return pwaSync();
  try{
    const g=MUT, rows=await api.listItems(); LOADED_AT=Date.now();
    if(!KEY||PENDING.size||g!==MUT) return;
    if(rows.length===CIPHER.size && rows.every(r=>CIPHER.get(r.id)===r.d)) return;
    CIPHER.clear(); rows.forEach(r=>CIPHER.set(r.id,r.d));
    await decryptAll(rows); render();
  }catch{}
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden && KEY && Date.now()-LOADED_AT>60000) refreshFromServer(); });

/* ---------- fila de salvamento (a tela não espera o Google) ---------- */
const PENDING=new Map(); let SYNC_BUSY=false, SYNC_ERR='', SYNC_OFF=false;
function queueOp(id,op){ const p=PENDING.get(id); op.base=p?p.base:(CIPHER.get(id)||null); MUT++; PENDING.set(id,op); if(op.del) CIPHER.delete(id); else CIPHER.set(id,op.d); const ok=pwaStore(); flush(); return ok; }
function queueSave(id,d){ return queueOp(id,{d}); }
function queueDelete(id){ return queueOp(id,{del:true}); }

/* ---------- app instalado: cópia criptografada no aparelho + fila sem internet ---------- */
let PWA_BUSY=null;
function pwaStore(){
  if(!PWA||!META) return Promise.resolve();
  return Promise.all([PWA.put('state',{meta:META,items:cipherRows(),look:LOOK}),PWA.put('pending',[...PENDING])])
    .catch(()=>toast('⚠️ Não consegui guardar no aparelho. Fique com o app aberto até salvar.'));
}
async function pwaSend(id,op){
  const check=op.check||META.check;
  const r=await PWA.call(op.del?'del':'save',{id,d:op.d,base:op.base,check});
  if(!r.conflict) return;
  if(!KEY) throw Object.assign(new Error('Abra o cofre para terminar de salvar.'),{wait:true});
  // outro aparelho mudou o mesmo item: fica a versão dele, e a deste aparelho vira uma cópia (nada se perde)
  if(PENDING.get(id)!==op) { PENDING.get(id).base=r.d; return; }
  const mine=op.del?null:migrate(await unseal(KEY,op.d));
  if(r.d) CIPHER.set(id,r.d); else CIPHER.delete(id);
  if(mine && !mine.deleted){
    const nid=uid(); mine.name=(mine.name||'')+' (cópia deste aparelho)'; const d=await seal(KEY,mine);
    CIPHER.set(nid,d); PENDING.set(nid,{d,base:null});
    toast('Esse item também foi mudado em outro aparelho. Guardei as duas versões.');
  } else toast('Esse item foi mudado em outro aparelho. Mantive a versão de lá.');
  MUT++; await decryptAll(cipherRows()); render();
}
function pwaSync(){ return PWA_BUSY||(PWA_BUSY=pwaSync_().finally(()=>{ PWA_BUSY=null; })); }
async function pwaSync_(){
  if(!PWA.conf) return;
  try{
    if(PENDING.size) await flush();
    const g=MUT, s=await PWA.call('sync'); LOADED_AT=Date.now();
    if(!s.meta||g!==MUT) return;
    if(s.look&&Object.keys(s.look).length&&JSON.stringify(s.look)!==JSON.stringify(LOOK)){ LOOK=Object.assign({},LOOK_DEFAULT,s.look); applyLook(); }
    if(s.meta.check!==META.check){ // senha mestra trocada em outro aparelho
      const lost=PENDING.size; PENDING.clear(); paintSync(); pinClear(); bioClear();
      META=s.meta; CIPHER.clear(); s.items.forEach(r=>CIPHER.set(r.id,r.d)); await pwaStore(); lock();
      $('#lockErr').textContent='A senha mestra foi trocada em outro aparelho. Use a nova.'+(lost?` ${lost} alteração(ões) feita(s) aqui antes disso não puderam ser salvas: refaça.`:'');
      return;
    }
    if(PENDING.size) return;
    if(s.items.length===CIPHER.size&&s.items.every(r=>CIPHER.get(r.id)===r.d)) return;
    CIPHER.clear(); s.items.forEach(r=>CIPHER.set(r.id,r.d)); await pwaStore();
    if(KEY){ await decryptAll(s.items); render(); }
  }catch(e){ if(e.code==='TOKEN') await pwaRevoked(e); else if(!e.offline) console.warn(e); }
}
async function pwaRevoked(e){ // chave trocada no cofre = este aparelho perde a cópia
  pinClear(); bioClear(); CIPHER.clear(); PENDING.clear(); paintSync(); await PWA.forget(); await PWA.put('pending');
  lock(); pwaLinkScreen(e.message);
}
function pwaLinkScreen(msg){
  ['lockFields','pinFields','bioBtn'].forEach(i=>$('#'+i).classList.add('hidden')); $('#linkFields').classList.remove('hidden');
  $('#lockTitle').textContent='Conectar ao seu cofre';
  $('#lockSub').textContent='Abra o Cofre pelo link do Google, vá em ⚙ → "App no aparelho", copie o código e cole aqui. É uma vez só neste aparelho.';
  $('#linkErr').textContent=msg||'';
}
$('#linkBtn').onclick=async()=>{
  const c=PWA.parse($('#linkCode').value), b=$('#linkBtn'); if(!c){ $('#linkErr').textContent='Código incompleto. Copie ele inteiro e tente de novo.'; return; }
  b.disabled=true; b.innerHTML='<span class="spinner"></span> Conectando…'; $('#linkErr').textContent='';
  try{ await PWA.connect(c); $('#linkCode').value=''; $('#linkFields').classList.add('hidden'); await boot(); }
  catch(e){ $('#linkErr').textContent=e.message; } finally{ b.disabled=false; b.textContent='Conectar'; }
};
if(PWA){ window.addEventListener('online',()=>pwaSync()); document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&!KEY&&Date.now()-LOADED_AT>60000) pwaSync(); }); }
async function flush(){
  if(SYNC_BUSY) return; SYNC_BUSY=true; SYNC_ERR=''; paintSync();
  try{
    while(PENDING.size){
      const [id,op]=PENDING.entries().next().value;
      try{ if(PWA) await pwaSend(id,op); else if(op.del) await api.deleteItem(id); else await api.saveItem(id,op.d); }
      catch(e){ SYNC_ERR=e.message||String(e); SYNC_OFF=!!(e.offline||e.wait);
        if(e.code==='TOKEN') await pwaRevoked(e); else if(e.code==='SENHA_TROCADA') setTimeout(()=>pwaSync(),0); break; }
      const now=PENDING.get(id); if(now===op) PENDING.delete(id); else if(PWA&&now&&now.base===op.base) now.base=op.del?null:op.d;
      if(PWA) await pwaStore();
    }
  }finally{ SYNC_BUSY=false; paintSync(); }
}
function paintSync(){
  const el=$('#sync'); if(!el) return; el.innerHTML='';
  if(SYNC_ERR&&SYNC_OFF&&PWA&&PENDING.size){ el.className='sync'; el.append(`📴 ${PENDING.size} guardada(s) aqui, falta enviar`,h('button',{class:'tact',onclick:flush},'Enviar')); }
  else if(SYNC_ERR&&PENDING.size){ el.className='sync bad'; el.append(`⚠️ ${PENDING.size} alteração(ões) ainda não salva(s) no Google`,h('button',{class:'tact',onclick:flush},'Tentar de novo')); }
  else if(PENDING.size){ el.className='sync'; el.append(h('span',{class:'spinner sm'}),' Salvando…'); }
  else el.className='sync hidden';
}
window.addEventListener('beforeunload',e=>{ if(PENDING.size&&!PWA){ e.preventDefault(); e.returnValue=''; } });

/* ---------- mais usadas (contagem fica só neste aparelho) ---------- */
const USE=(()=>{ try{ return JSON.parse(localStorage.getItem('cofre_use')||'{}'); }catch{ return {}; } })();
function used(id){ const u=USE[id]||(USE[id]={n:0,t:0}); u.n++; u.t=Date.now(); try{ localStorage.setItem('cofre_use',JSON.stringify(USE)); }catch{} }
function frec(id){ const u=USE[id]; return u ? u.n/(1+(Date.now()-u.t)/(14*864e5)) : 0; }
if(!PREFS.v){ PREFS.sort='used'; PREFS.v=2; savePrefs(); }

/* ---------- lixeira ---------- */
async function moveToTrash(it){
  const next=Object.assign({},it,{deleted:Date.now()});
  ITEMS=ITEMS.filter(x=>x.id!==it.id); TRASH.push(next);
  await persist(next); render();
  toast('Movida para a lixeira',{label:'Desfazer',run:()=>restore(next)});
}
async function restore(it){
  const next=Object.assign({},it); delete next.deleted;
  TRASH=TRASH.filter(x=>x.id!==it.id); ITEMS.push(next);
  await persist(next); render(); toast('Restaurada ✔');
}
function openTrash(){
  const list=h('div');
  const draw=()=>{ list.innerHTML='';
    if(!TRASH.length){ list.append(h('p',{class:'muted'},'Lixeira vazia.')); return; }
    TRASH.slice().sort((a,b)=>b.deleted-a.deleted).forEach(it=>{
      const left=Math.max(0,30-daysAgo(it.deleted));
      list.append(h('div',{class:'vl',style:'cursor:default'},avatar(it),
        h('div',{class:'grow',style:'min-width:0'},h('div',{style:'font-weight:600'},it.name||domainOf(it.url)||'(sem nome)'),h('div',{class:'small muted'},`some em ${left} dia${left!==1?'s':''}`)),
        h('button',{class:'btn',onclick:async()=>{ await restore(it); draw(); }},'Restaurar'),
        h('button',{class:'ib',title:'Apagar para sempre',html:ICONS.x,onclick:()=>{ if(!confirm(`Apagar "${it.name}" para sempre? Não dá para desfazer.`)) return; TRASH=TRASH.filter(x=>x!==it); queueDelete(it.id); draw(); render(); }})));
    });
  };
  draw();
  const m=modal({title:'🗑 Lixeira',body:h('div',{},h('p',{class:'small muted'},'O que você exclui fica aqui por 30 dias e depois some sozinho.'),list),foot:[
    h('button',{class:'btn ghost danger',onclick:()=>{ if(!TRASH.length||!confirm(`Apagar os ${TRASH.length} itens da lixeira para sempre?`)) return; TRASH.forEach(x=>queueDelete(x.id)); TRASH=[]; draw(); render(); }},'Esvaziar lixeira'),
    h('div',{class:'grow'}),h('button',{class:'btn',onclick:()=>m.close()},'Fechar')]});
  paintIcons(m.dlg);
}

/* =====================================================================
   PIN: desbloqueio rápido só neste aparelho
   A chave do cofre fica trancada 2 vezes: pelo PIN e por uma chave do
   aparelho que o navegador não deixa copiar. 5 erros = PIN apagado.
   ===================================================================== */
const PIN_KEY='cofre_pin';
function idb(op,val){ return new Promise(res=>{ try{
  const r=indexedDB.open('cofre',1); r.onupgradeneeded=()=>r.result.createObjectStore('k'); r.onerror=()=>res(null);
  r.onsuccess=()=>{ try{ const st=r.result.transaction('k',op==='get'?'readonly':'readwrite').objectStore('k');
    const q=op==='get'?st.get('dev'):op==='put'?st.put(val,'dev'):st.delete('dev'); q.onsuccess=()=>res(op==='get'?(q.result||null):true); q.onerror=()=>res(null); }catch{ res(null); } };
}catch{ res(null); } }); }
function pinData(){ try{ const p=JSON.parse(localStorage.getItem(PIN_KEY)||'null'); if(p&&p.exp>Date.now()) return p; if(p) pinClear(); }catch{} return null; }
function pinClear(){ localStorage.removeItem(PIN_KEY); idb('del'); }
async function pinKey(pin,salt){ const base=await crypto.subtle.importKey('raw',TE.encode(pin),'PBKDF2',false,['deriveKey']); return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']); }
async function aesEnc(key,u8){ const iv=crypto.getRandomValues(new Uint8Array(12)); return b64(iv)+'.'+b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,u8))); }
async function aesDec(key,s){ const [iv,ct]=String(s).split('.'); return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(iv)},key,unb64(ct))); }
async function pinSet(pin,days){
  if(!RAW) throw new Error('Bloqueie e abra de novo com a senha mestra para ativar o PIN.');
  const dev=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  if(!(await idb('put',dev))) throw new Error('Este navegador não deixou guardar a chave do aparelho.');
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const inner=await aesEnc(await pinKey(pin,salt),RAW);
  const blob=await aesEnc(dev,TE.encode(inner));
  localStorage.setItem(PIN_KEY,JSON.stringify({salt:b64(salt),blob,len:pin.length,exp:Date.now()+days*864e5,tries:0}));
}
async function pinOpen(pin){
  const p=pinData(); if(!p) throw new Error('PIN vencido. Use a senha mestra.');
  const dev=await idb('get'); if(!dev){ pinClear(); throw new Error('PIN indisponível neste navegador. Use a senha mestra.'); }
  let raw;
  try{ const inner=TD.decode(await aesDec(dev,p.blob)); raw=await aesDec(await pinKey(pin,unb64(p.salt)),inner); }
  catch{ p.tries=(p.tries||0)+1;
    if(p.tries>=5){ pinClear(); throw new Error('PIN errado 5 vezes: por segurança ele foi apagado. Use a senha mestra.'); }
    localStorage.setItem(PIN_KEY,JSON.stringify(p)); const r=5-p.tries; throw new Error(`PIN incorreto. Resta${r>1?'m':''} ${r} tentativa${r>1?'s':''}.`); }
  const k=await keyFromRaw(raw);
  try{ const c=await unseal(k,META.check); if(c.ok!=='cofre') throw 0; }catch{ pinClear(); throw new Error('A senha mestra foi trocada. Use a senha mestra nova.'); }
  p.tries=0; localStorage.setItem(PIN_KEY,JSON.stringify(p));
  return {k,raw};
}
function pinMode(on){
  $('#lockFields').classList.toggle('hidden',on); $('#pinFields').classList.toggle('hidden',!on);
  $('#pinErr').textContent=''; $('#pin').value='';
  if(on){ const p=pinData(); $('#pin').maxLength=p?p.len:8; $('#lockSub').textContent='Digite seu PIN.'; setTimeout(()=>$('#pin').focus(),30); }
  else { $('#lockSub').textContent='Digite sua senha mestra para abrir.'; setTimeout(()=>$('#mp1').focus(),30); }
}
let PIN_BUSY=false;
async function tryPin(){
  if(PIN_BUSY) return; const v=$('#pin').value; if(!v) return; PIN_BUSY=true;
  $('#pinErr').textContent=''; $('#pinSpin').classList.remove('hidden');
  try{ const {k,raw}=await pinOpen(v); await afterUnlock(k,raw); }
  catch(e){ $('#pin').value=''; if(!pinData()){ pinMode(false); $('#lockErr').textContent=e.message; } else { $('#pinErr').textContent=e.message; $('#pin').focus(); } }
  finally{ PIN_BUSY=false; $('#pinSpin').classList.add('hidden'); }
}
function pinPanel(){
  const box=h('div');
  const draw=()=>{ box.innerHTML=''; const p=pinData();
    if(p){ box.append(h('p',{class:'small muted'},`✔ PIN ativo neste aparelho até ${new Date(p.exp).toLocaleDateString('pt-BR')}. Depois pede a senha mestra de novo.`),
      h('button',{class:'btn danger',onclick:()=>{ pinClear(); draw(); toast('PIN desativado neste aparelho'); }},'Desativar PIN')); return; }
    const pin=h('input',{type:'password',inputmode:'numeric',maxlength:8,placeholder:'4 a 8 números',autocomplete:'off',style:'max-width:170px'});
    const days=h('select',{style:'width:auto'},...[[1,'vale 1 dia'],[7,'vale 7 dias'],[30,'vale 30 dias']].map(([v,t])=>h('option',{value:v},t))); days.value='7';
    const go=async()=>{ const v=pin.value; if(!/^\d{4,8}$/.test(v)){ toast('Use de 4 a 8 números'); return; } try{ await pinSet(v,+days.value); toast('PIN ativado ✔'); draw(); }catch(e){ toast(e.message); } };
    pin.addEventListener('keydown',e=>{ if(e.key==='Enter') go(); });
    box.append(h('p',{class:'small muted'},'Abra o cofre com um PIN curto, sem digitar a senha mestra toda vez. Vale só neste aparelho, é apagado após 5 erros e vence no prazo escolhido.'),
      h('div',{class:'row wrap'},pin,days,h('button',{class:'btn primary',onclick:go},'Ativar PIN')));
  };
  draw(); return box;
}

/* ---------- digital / rosto (só no app instalado) ----------
   O sensor devolve um segredo que só sai com a sua digital; ele tranca a chave do cofre. */
const BIO_KEY='cofre_bio', BIO_DAYS=30;
function bioData(){ try{ const b=JSON.parse(localStorage.getItem(BIO_KEY)||'null'); if(b&&b.exp>Date.now()) return b; if(b) bioClear(); }catch{} return null; }
function bioClear(){ localStorage.removeItem(BIO_KEY); }
async function bioKey(secret){ const k=await crypto.subtle.importKey('raw',secret,'HKDF',false,['deriveKey']); return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:TE.encode('cofre-digital-v1')},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']); }
async function bioAsk(cid,salt){
  const c=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:cid,transports:['internal']}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
  const p=c.getClientExtensionResults().prf; return p&&p.results&&p.results.first;
}
async function bioSet(){
  if(!RAW) throw new Error('Abra o cofre antes.');
  const raw=RAW.slice(), salt=crypto.getRandomValues(new Uint8Array(32)), nao='Este aparelho ainda não deixa proteger o cofre com a digital. Use o PIN.';
  if(!window.PublicKeyCredential) throw new Error(nao);
  const c=await navigator.credentials.create({publicKey:{rp:{name:'Cofre de Senhas'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'Cofre de Senhas',displayName:'Cofre de Senhas'},challenge:crypto.getRandomValues(new Uint8Array(32)),
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},timeout:60000,extensions:{prf:{eval:{first:salt}}}}});
  const p=c.getClientExtensionResults().prf; if(!p||!p.enabled) throw new Error(nao);
  const cid=new Uint8Array(c.rawId), sec=(p.results&&p.results.first)||await bioAsk(cid,salt); if(!sec) throw new Error(nao);
  localStorage.setItem(BIO_KEY,JSON.stringify({cid:b64(cid),salt:b64(salt),blob:await aesEnc(await bioKey(sec),raw),exp:Date.now()+BIO_DAYS*864e5}));
}
let BIO_BUSY=false;
async function tryBio(quiet){
  const b=bioData(); if(!b||BIO_BUSY) return; BIO_BUSY=true;
  const err=m=>{ const pin=!$('#pinFields').classList.contains('hidden'); $(pin?'#pinErr':'#lockErr').textContent=m; };
  try{
    const sec=await bioAsk(unb64(b.cid),unb64(b.salt)); if(!sec) throw new Error('A digital não funcionou. Use a senha mestra.');
    const raw=await aesDec(await bioKey(sec),b.blob), k=await keyFromRaw(raw);
    try{ const c=await unseal(k,META.check); if(c.ok!=='cofre') throw 0; }catch{ bioClear(); $('#bioBtn').classList.add('hidden'); throw new Error('A senha mestra foi trocada. Use a nova.'); }
    if(!KEY) await afterUnlock(k,raw);
  }catch(e){ if(!quiet) err(e.name==='NotAllowedError'?'Digital cancelada. Tente de novo ou use outra forma.':e.message); }
  finally{ BIO_BUSY=false; }
}
$('#bioBtn').onclick=()=>tryBio(false);
function appPanel(){ // ⚙ no app instalado
  const box=h('div');
  const draw=()=>{ box.innerHTML=''; const b=bioData();
    if(PWA.install) box.append(h('p',{class:'small muted'},'Coloque o Cofre na tela inicial, com ícone próprio e tela cheia.'),h('button',{class:'btn primary',onclick:async()=>{ const e=PWA.install; PWA.install=null; await e.prompt(); draw(); }},'📲 Instalar o app'));
    else if(!matchMedia('(display-mode:standalone)').matches&&!navigator.standalone) box.append(h('p',{class:'small muted'},'Para instalar: no Chrome, menu ⋮ → "Instalar app" (ou "Adicionar à tela inicial"). No iPhone, abra no Safari → Compartilhar → "Adicionar à Tela de Início".'),/iPhone|iPad/.test(navigator.userAgent)?h('button',{class:'btn',onclick:()=>copy('cofreapp1.'+btoa(JSON.stringify({u:PWA.conf.u,t:PWA.conf.t})),'Código copiado: cole ao abrir pelo ícone',true)},'Copiar código para o ícone'):null);
    box.append(h('h3',{style:'margin-top:14px'},'👆 Digital ou rosto'));
    if(b) box.append(h('p',{class:'small muted'},`✔ Ativo neste aparelho até ${new Date(b.exp).toLocaleDateString('pt-BR')}. Depois pede a senha mestra uma vez, para você não esquecer dela.`),h('button',{class:'btn danger',onclick:()=>{ bioClear(); draw(); toast('Digital desativada neste aparelho'); }},'Desativar'));
    else { const go=h('button',{class:'btn primary',onclick:async()=>{ go.disabled=true; try{ await bioSet(); toast('Digital ativada ✔'); draw(); }catch(e){ go.disabled=false; toast(e.name==='NotAllowedError'?'Cancelado':e.message); } }},'Ativar digital ou rosto');
      box.append(h('p',{class:'small muted'},'Abra o cofre com o sensor do aparelho. Quem tiver a digital ou o PIN de tela cadastrados neste aparelho também consegue abrir.'),go); }
    box.append(h('h3',{style:'margin-top:14px'},'📴 Este aparelho'),h('p',{class:'small muted'},'Uma cópia criptografada fica aqui para abrir rápido e sem internet.'),
      h('button',{class:'btn ghost danger',onclick:async()=>{ if(PENDING.size){ toast('Ainda há alterações para enviar. Conecte à internet antes.'); return; } if(!confirm('Tirar o cofre deste aparelho? As senhas continuam na planilha; para voltar, conecte de novo.')) return; await pwaRevoked({message:''}); }},'Desconectar este aparelho'));
  };
  draw(); document.addEventListener('cofre-install',()=>{ if(box.isConnected) draw(); }); return box;
}
/* ---------- QR code (feito aqui, sem site de fora) — texto em bytes, correção nível L, versões 1 a 20 ---------- */
function qrMatrix(text){
  const EC=[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28], NB=[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8];
  const data=TE.encode(text), raw=v=>{ let r=(16*v+128)*v+64; if(v>=2){ const n=Math.floor(v/7)+2; r-=(25*n-10)*n-55; if(v>=7) r-=36; } return r>>3; };
  let v=1; while(v<=20&&raw(v)-EC[v-1]*NB[v-1]<data.length+(v<10?2:3)) v++; if(v>20) throw new Error('texto grande demais para QR');
  const cap=raw(v)-EC[v-1]*NB[v-1], bits=[], put=(x,n)=>{ for(let i=n-1;i>=0;i--) bits.push(x>>>i&1); };
  put(4,4); put(data.length,v<10?8:16); data.forEach(b=>put(b,8)); put(0,Math.min(4,cap*8-bits.length)); while(bits.length%8) bits.push(0);
  const cw=[]; for(let i=0;i<bits.length;i+=8) cw.push(parseInt(bits.slice(i,i+8).join(''),2)); for(let p=236;cw.length<cap;p^=253) cw.push(p);
  // Reed-Solomon
  const mul=(a,b)=>{ let z=0; for(let i=7;i>=0;i--){ z=(z<<1)^((z>>>7)*285); z^=(b>>>i&1)*a; } return z; };
  const el=EC[v-1], nb=NB[v-1], gen=Array(el).fill(0); gen[el-1]=1; let root=1;
  for(let i=0;i<el;i++){ for(let j=0;j<el;j++){ gen[j]=mul(gen[j],root); if(j+1<el) gen[j]^=gen[j+1]; } root=mul(root,2); }
  const tot=raw(v), short=nb-tot%nb, sl=Math.floor(tot/nb), D=[], C=[]; let k=0;
  for(let i=0;i<nb;i++){ const d=cw.slice(k,k+=sl-el+(i<short?0:1)), r=Array(el).fill(0); d.forEach(b=>{ const f=b^r.shift(); r.push(0); gen.forEach((g,j)=>r[j]^=mul(g,f)); }); D.push(d); C.push(r); }
  const out=[]; for(let i=0;i<=sl-el;i++) D.forEach(d=>{ if(i<d.length) out.push(d[i]); }); for(let i=0;i<el;i++) C.forEach(c=>out.push(c[i]));
  // desenho
  const n=17+4*v, M=Array.from({length:n},()=>Array(n).fill(0)), F=Array.from({length:n},()=>Array(n).fill(0)), set=(x,y,b)=>{ M[y][x]=b?1:0; F[y][x]=1; };
  for(let i=0;i<n;i++){ set(6,i,i%2===0); set(i,6,i%2===0); }
  [[3,3],[n-4,3],[3,n-4]].forEach(([cx,cy])=>{ for(let dy=-4;dy<=4;dy++) for(let dx=-4;dx<=4;dx++){ const m=Math.max(Math.abs(dx),Math.abs(dy)), x=cx+dx, y=cy+dy; if(x>=0&&x<n&&y>=0&&y<n) set(x,y,m!==2&&m!==4); } });
  const al=[]; if(v>1){ const c=Math.floor(v/7)+2, st=Math.ceil((v*4+4)/(c*2-2))*2; for(let i=0,p=n-7;i<c-1;i++,p-=st) al.unshift(p); al.unshift(6); }
  al.forEach((y,i)=>al.forEach((x,j)=>{ if((i===0&&j===0)||(i===0&&j===al.length-1)||(i===al.length-1&&j===0)) return; for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++) set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1); }));
  const fmt=mask=>{ const d=1<<3|mask; let r=d; for(let i=0;i<10;i++) r=(r<<1)^((r>>>9)*0x537); const b=(d<<10|r)^0x5412, g=i=>b>>>i&1;
    for(let i=0;i<=5;i++) set(8,i,g(i)); set(8,7,g(6)); set(8,8,g(7)); set(7,8,g(8)); for(let i=9;i<15;i++) set(14-i,8,g(i));
    for(let i=0;i<8;i++) set(n-1-i,8,g(i)); for(let i=8;i<15;i++) set(8,n-15+i,g(i)); set(8,n-8,1); };
  fmt(0);
  if(v>=7){ let r=v; for(let i=0;i<12;i++) r=(r<<1)^((r>>>11)*0x1F25); const b=v<<12|r; for(let i=0;i<18;i++){ const a=n-11+i%3, c=Math.floor(i/3); set(a,c,b>>>i&1); set(c,a,b>>>i&1); } }
  let i=0; for(let right=n-1;right>=1;right-=2){ if(right===6) right=5; for(let vt=0;vt<n;vt++) for(let j=0;j<2;j++){ const x=right-j, y=(right+1&2)===0?n-1-vt:vt; if(!F[y][x]&&i<out.length*8){ M[y][x]=out[i>>3]>>>(7-(i&7))&1; i++; } } }
  const MK=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
  const flip=m=>{ for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(!F[y][x]&&MK[m](x,y)===0) M[y][x]^=1; };
  const score=()=>{ let s=0, dark=0; for(const get of [(a,b)=>M[a][b],(a,b)=>M[b][a]]) for(let a=0;a<n;a++){ let run=0, l=''; for(let b=0;b<n;b++){ const c=get(a,b); l+=c; if(b&&c===get(a,b-1)){ run++; if(run===5) s+=3; else if(run>5) s++; } else run=1; } s+=40*((l.match(/(?=10111010000)/g)||[]).length+(l.match(/(?=00001011101)/g)||[]).length); }
    for(let y=0;y<n;y++) for(let x=0;x<n;x++){ dark+=M[y][x]; if(x&&y&&M[y][x]===M[y-1][x]&&M[y][x]===M[y][x-1]&&M[y][x]===M[y-1][x-1]) s+=3; } return s+Math.floor(Math.abs(dark*20/(n*n)-10))*10; };
  let best=0, bs=1e9; for(let m=0;m<8;m++){ flip(m); fmt(m); const s=score(); if(s<bs){ bs=s; best=m; } flip(m); } flip(best); fmt(best); return M;
}
function qrCanvas(text,px){
  const M=qrMatrix(text), n=M.length+8, s=Math.max(3,Math.floor(px/n)), c=h('canvas',{width:n*s,height:n*s,role:'img','aria-label':'QR code para conectar o celular',style:'max-width:100%;height:auto;border-radius:12px;display:block;margin:12px auto'}), x=c.getContext('2d');
  x.fillStyle='#fff'; x.fillRect(0,0,n*s,n*s); x.fillStyle='#000'; M.forEach((r,j)=>r.forEach((b,i)=>{ if(b) x.fillRect((i+4)*s,(j+4)*s,s,s); })); return c;
}

function appCodeBox(){ // ⚙ no link do Google: conecta aparelhos ao app instalado
  const box=h('div');
  const show=async renew=>{ box.innerHTML=''; box.append(h('span',{class:'spinner'}));
    try{ const r=await api.getAppCode(!!renew); box.innerHTML='';
      if(!r.app){ box.append(h('p',{class:'small muted'},'O app ainda não foi publicado.')); return; }
      let ok=null; try{ ok=await fetch(r.url,{method:'POST',credentials:'omit',body:JSON.stringify(r.ligar)}).then(x=>x.json()); }catch{}
      if(!ok||!ok.ok){ box.innerHTML=''; box.append(h('p',{class:'small',style:'color:var(--warn)'},(ok&&ok.error)||'A ponte com a planilha não respondeu. Falta clicar em "Permitir" no Google, ou a internet falhou.'),h('button',{class:'btn',onclick:()=>show(false)},'Tentar de novo')); return; }
      const c=btoa(JSON.stringify({u:r.url,t:r.token}));
      const qrBox=h('div'); let qrT=null;
      const qrBtn=h('button',{class:'btn primary',onclick:()=>{ clearTimeout(qrT); const abre=!qrBox.firstChild; qrBox.innerHTML=''; qrBtn.textContent=abre?'Esconder QR code':'📷 Mostrar QR code'; if(!abre) return;
        qrBox.append(qrCanvas(r.app+'#c='+encodeURIComponent(c),340),h('p',{class:'small muted',style:'text-align:center'},'Aponte a câmera do celular e toque no link. Some sozinho em 2 minutos.'));
        qrBox.scrollIntoView({block:'nearest'}); qrT=setTimeout(()=>{ if(qrBox.firstChild) qrBtn.click(); },120000); }},'📷 Mostrar QR code');
      box.append(h('p',{class:'small muted'},'Para o celular: toque em "Mostrar QR code" e aponte a câmera dele. Para este aparelho: "Abrir e conectar". Não mostre nem mande isso para ninguém.'),h('div',{class:'row wrap'},
        qrBtn,
        h('a',{class:'btn',href:r.app+'#c='+encodeURIComponent(c),target:'_blank',rel:'noopener noreferrer'},'Abrir e conectar'),
        h('button',{class:'btn',onclick:()=>copy('cofreapp1.'+c,'Código copiado',true)},'Copiar código'),
        h('button',{class:'btn ghost danger',onclick:()=>{ if(confirm('Desconectar TODOS os aparelhos do app? Use se perder o celular. A cópia deles é apagada quando abrirem com internet.')) show(true); }},'Desconectar todos')),qrBox);
    }catch(e){ box.innerHTML=''; box.append(h('p',{class:'small',style:'color:var(--bad)'},'Erro: '+e.message)); } };
  box.append(h('button',{class:'btn',onclick:()=>show(false)},'Conectar um aparelho')); return box;
}

/* ---------- depois de abrir (senha, PIN ou digital) ---------- */
async function afterUnlock(k,raw){
  KEY=k; RAW=raw;
  const stale=!!PWA || (CIPHER.size>0 && Date.now()-LOADED_AT>30000);
  await loadItems();
  if(KEY!==k) return; // bloqueou enquanto abria
  $('#mp1').value=''; $('#mp2').value=''; $('#pin').value='';
  $('#lock').classList.add('hidden'); $('#app').classList.remove('hidden');
  LAST_ACT=Date.now(); render();
  if(!matchMedia('(pointer:coarse)').matches) $('#q').focus();
  if(stale) refreshFromServer();
  setTimeout(bkpTick,5000);
  setTimeout(vencTick,900);
}

/* ---------- análise de senhas só recalcula quando algo muda ---------- */
let AN_SIG='', AN_VAL=null;
function analyzeCached(){
  const sig=ITEMS.length+'|'+ITEMS.map(i=>i.id+':'+(i.updated||0)).join(',');
  if(sig!==AN_SIG||!AN_VAL){ AN_VAL=analyzeRaw(); AN_SIG=sig; }
  return AN_VAL;
}

/* =====================================================================
   TELA DE BLOQUEIO
   ===================================================================== */
let NEW_VAULT=false;
async function boot(){
  paintIcons(); applyLook();
  if(PWA){
    let d=null; try{ d=await PWA.load(); }catch(e){ PWA.connectError=PWA.connectError||e.message; }
    if(!d||!d.state){ pwaLinkScreen(PWA.connectError); return; }
    META=d.state.meta; BOOT={meta:META,look:d.state.look,items:null};
    CIPHER.clear(); d.state.items.forEach(r=>CIPHER.set(r.id,r.d)); d.pending.forEach(([k,v])=>PENDING.set(k,v));
    paintSync(); pwaSync();
  }
  const lk=l=>{ if(l&&Object.keys(l).length){ LOOK=Object.assign({},LOOK_DEFAULT,l); applyLook(); } };
  if(BOOT&&!BOOT.err) lk(BOOT.look); else api.getLook().then(lk).catch(()=>{});
  if(!HAS_GAS&&!PWA) $('#demo').classList.remove('hidden');
  if(!(window.crypto&&crypto.subtle)){ $('#lockSub').textContent='Este navegador não liberou a criptografia (a página precisa abrir por https). Abra pelo link do Apps Script.'; return; }
  try{ META=(BOOT&&!BOOT.err)?BOOT.meta:await api.getMeta(); }catch(e){ $('#lockSub').textContent='Erro ao acessar a planilha: '+e.message; return; }
  NEW_VAULT=!META;
  $('#lockFields').classList.remove('hidden');
  if(NEW_VAULT){
    $('#lockTitle').textContent='Criar seu cofre';
    $('#lockSub').textContent='Escolha uma senha mestra. Ela é a única que você vai precisar decorar. Dica: use uma frase, ex.: "Meu-Gato-Come-Pipoca-Azul-27".';
    $('#newFields').classList.remove('hidden');
    $('#mp1').autocomplete='new-password';
    $('#lockBtn').textContent='Criar cofre';
  }else{
    $('#lockTitle').textContent=LOOK.name||'Cofre de Senhas';
    $('#lockSub').textContent='Digite sua senha mestra para abrir.';
    if(PWA&&bioData()){ $('#bioBtn').classList.remove('hidden'); tryBio(true); }
    if(pinData()){ pinMode(true); return; }
  }
  $('#mp1').focus();
}
$('#pin').addEventListener('input',()=>{ const p=pinData(); $('#pin').value=$('#pin').value.replace(/\D/g,''); if(p&&$('#pin').value.length>=p.len) tryPin(); });
$('#pin').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); tryPin(); } });
$('#usePw').onclick=()=>pinMode(false);
$('#mp1').addEventListener('input',()=>{ if(NEW_VAULT) paintMeter($('#mpMeter'),$('#mpLabel'),$('#mp1').value); });
document.addEventListener('click',e=>{ const b=e.target.closest('[data-eye]'); if(!b) return; const i=document.getElementById(b.dataset.eye); i.type=i.type==='password'?'text':'password'; });
$('#lockForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const pw=$('#mp1').value, err=$('#lockErr'), btn=$('#lockBtn'); err.textContent='';
  if(NEW_VAULT){
    if(pw.length<10){ err.textContent='Use pelo menos 10 caracteres.'; return; }
    if(strength(pw).score<2){ err.textContent='Senha mestra fraca demais. Tente uma frase com 4+ palavras.'; return; }
    if(pw!==$('#mp2').value){ err.textContent='As duas senhas não são iguais.'; return; }
  }
  btn.disabled=true; const old=btn.textContent; btn.innerHTML='<span class="spinner"></span> Abrindo…';
  try{
    if(NEW_VAULT){
      const salt=crypto.getRandomValues(new Uint8Array(16));
      RAW=await deriveRaw(pw,salt,ITER); KEY=await keyFromRaw(RAW);
      META={v:'1',salt:'s.'+b64(salt),iter:String(ITER),check:await seal(KEY,{ok:'cofre'})};
      await api.initVault(META);
    }else{
      const raw=await deriveRaw(pw,unb64(META.salt.slice(2)),Number(META.iter)), k=await keyFromRaw(raw);
      try{ const c=await unseal(k,META.check); if(c.ok!=='cofre') throw 0; }catch{ throw new Error('Senha mestra incorreta.'); }
      KEY=k; RAW=raw;
    }
    await afterUnlock(KEY,RAW);
    if(NEW_VAULT && !ITEMS.length) setTimeout(()=>openImport(true),300);
    else if(PWA && !bioData() && !PREFS.bioAsked && window.PublicKeyCredential){ PREFS.bioAsked=1; savePrefs(); setTimeout(()=>toast('Quer abrir com a digital?',{label:'Ativar',run:()=>openSettings('app')}),800); }
    else if(!pinData() && !bioData() && !PREFS.pinAsked){ PREFS.pinAsked=1; savePrefs(); setTimeout(()=>toast('Quer abrir mais rápido?',{label:'Ativar PIN',run:()=>openSettings('pin')}),800); }
    NEW_VAULT=false;
  }catch(ex){ err.textContent=ex.message||String(ex); }
  finally{ btn.disabled=false; btn.textContent=old; }
});
function lock(){
  KEY=null; RAW=null; ITEMS=[]; TRASH=[]; closeAllModals();
  $('#list').innerHTML=''; $('#q').value='';
  $('#app').classList.add('hidden'); $('#lock').classList.remove('hidden');
  $('#lockErr').textContent=''; $('#lockSub').textContent='Cofre bloqueado. Digite sua senha mestra.';
  $('#newFields').classList.add('hidden'); $('#lockBtn').textContent='Desbloquear'; $('#lockTitle').textContent=LOOK.name||'Cofre de Senhas';
  $('#lockFields').classList.remove('hidden');
  $('#bioBtn').classList.toggle('hidden',!(PWA&&bioData()));
  if(pinData()) pinMode(true); else { $('#pinFields').classList.add('hidden'); $('#mp1').focus(); }
}
['click','keydown','touchstart','scroll','mousemove'].forEach(ev=>document.addEventListener(ev,()=>{ LAST_ACT=Date.now(); },{passive:true}));
function checkIdle(){ if(KEY && PREFS.lockMin>0 && Date.now()-LAST_ACT>PREFS.lockMin*60000) lock(); }
setInterval(checkIdle,10000);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) checkIdle(); });

/* =====================================================================
   SALVAR
   ===================================================================== */
async function persist(it){
  const {id,...data}=it;
  await queueSave(id, await seal(KEY,data));
}

/* =====================================================================
   LISTA
   ===================================================================== */
function analyze(){ return analyzeCached(); }
function analyzeRaw(){
  const byPass={};
  ITEMS.forEach(i=>{ if(i.pass) (byPass[i.pass]=byPass[i.pass]||[]).push(i.id); });
  const info={};
  ITEMS.forEach(i=>{
    const s=strength(i.pass);
    info[i.id]={ weak:i.pass && s.score<=1, reused:i.pass && byPass[i.pass].length>1, old:i.pass && daysAgo(i.passChanged||i.created)>365, score:s.score };
  });
  return info;
}
function renderChips(){
  const sp=$('#spaces'); sp.innerHTML='';
  [['all','Tudo',''],...SPACES].forEach(([k,l,e])=>{ const on=PREFS.space===k, n=k==='all'?ITEMS.length:ITEMS.filter(i=>spaceOf(i)===k).length; sp.append(h('button',{type:'button',class:on?'on':'','aria-pressed':String(on),onclick:()=>setSpace(k)},(e?e+' ':'')+l,h('b',{},n))); });
  const SC=inSpace(), c=$('#chips'); c.innerHTML='';
  const count=k=>SC.filter(i=>k==='all'||(k==='fav'?i.fav:i.cat===k)).length;
  const chip=(k,label)=>{ const n=count(k); if(k!=='all'&&k!=='fav'&&!n) return null; return h('button',{class:'chip'+(FILTER===k?' on':''),onclick:()=>{FILTER=k;render();}},label,h('b',{},n)); };
  c.append(...[chip('all','Todas'),chip('fav','⭐ Favoritas'),...CATS.map(([k,l,e])=>chip(k,e+' '+l))].filter(Boolean));
  const inf=analyze(), bad=SC.filter(i=>inf[i.id].weak||inf[i.id].reused).length;
  if(bad) c.append(h('button',{class:'chip'+(FILTER==='risk'?' on':''),style:FILTER==='risk'?'':'color:var(--bad)',onclick:()=>{FILTER='risk';render();}},'⚠️ Precisam de atenção',h('b',{},bad)));
  const nv=vencendo(SC).length;
  if(nv) c.append(h('button',{class:'chip'+(FILTER==='venc'?' on':''),style:FILTER==='venc'?'':'color:var(--warn)',onclick:()=>{FILTER='venc';render();}},'📅 Vencimentos',h('b',{},nv)));
  if(TRASH.length) c.append(h('button',{class:'chip',onclick:openTrash},'🗑 Lixeira',h('b',{},TRASH.length)));
}
function render(){
  if(FILTER==='venc'&&!vencendo(inSpace()).length) FILTER='all'; // resolveu o último
  renderChips();
  const q=norm($('#q').value).trim();
  renderHero(FILTER==='all'&&!q);
  const inf=analyze();
  const hit=i=>norm([i.name,i.url,i.email,i.login,i.cpf,i.recEmail,i.notes,CAT_NAME[i.cat],...(i.fields||[]).map(x=>x.label+' '+(x.secret?'':x.value))].join(' ')).includes(q);
  const SC=inSpace();
  let list=SC.filter(i=>{
    if(FILTER==='fav' && !i.fav) return false;
    if(FILTER==='risk' && !(inf[i.id].weak||inf[i.id].reused)) return false;
    if(FILTER==='venc'){ const v=venc(i); if(!v||!v.avisa) return false; }
    if(!['all','fav','risk','venc'].includes(FILTER) && i.cat!==FILTER) return false;
    return !q||hit(i);
  });
  const fora=q&&PREFS.space!=='all'?ITEMS.filter(i=>spaceOf(i)!==PREFS.space&&hit(i)).length:0; // achou no outro espaço
  const sort=$('#sort').value=PREFS.sort;
  list.sort((a,b)=>{
    if(q){ const r=x=>{ const n=norm(x.name); return n.startsWith(q)?0:(n.includes(q)||norm(x.url).includes(q))?1:2; }; const d=r(a)-r(b); if(d) return d; } // nome do site vem antes
    if(FILTER==='venc') return venc(a).date-venc(b).date;
    if(sort==='recent') return (b.updated||0)-(a.updated||0);
    if(sort==='old') return (a.passChanged||a.created||0)-(b.passChanged||b.created||0);
    if(sort==='used') return frec(b.id)-frec(a.id) || (b.fav?1:0)-(a.fav?1:0) || norm(a.name).localeCompare(norm(b.name));
    return (b.fav?1:0)-(a.fav?1:0) || norm(a.name).localeCompare(norm(b.name));
  });
  LAST_LIST=list;
  const L=$('#list'); L.innerHTML='';
  $('#count').textContent = SC.length ? `${list.length} de ${SC.length} senha${SC.length>1?'s':''}` : '';
  if(fora) $('#count').append(' · ',h('button',{class:'chip',onclick:()=>{ FILTER='all'; setSpace('all'); }},`+${fora} em ${PREFS.space==='prof'?'Pessoal':'Profissional'}`));
  const empty=$('#empty');
  if(!list.length){
    empty.classList.remove('hidden');
    empty.innerHTML='';
    if(!ITEMS.length) empty.append(h('div',{class:'big'},'🔐'),h('p',{},'Seu cofre está vazio.'),h('div',{class:'row',style:'justify-content:center'},h('button',{class:'btn primary',onclick:()=>openEdit()},'Adicionar senha'),h('button',{class:'btn',onclick:()=>openImport()},'Importar em lote')));
    else if(!SC.length&&!q) empty.append(h('div',{class:'big'},PREFS.space==='prof'?'💼':'👤'),h('p',{},'Nada neste espaço ainda.'),h('div',{class:'row',style:'justify-content:center'},h('button',{class:'btn primary',onclick:()=>openEdit()},'Adicionar senha'),h('button',{class:'btn',onclick:()=>openOrganize()},'Separar as que já tenho')));
    else empty.append(h('div',{class:'big'},'🔎'),h('p',{},'Nada encontrado.'),q?h('button',{class:'btn primary',onclick:()=>openEdit({name:$('#q').value})},`Adicionar "${$('#q').value}"`):null);
    return;
  }
  empty.classList.add('hidden');
  for(const it of list){
    const x=inf[it.id];
    const tags=[]; if(PREFS.space==='all'&&spaceOf(it)==='prof') tags.push(h('span',{class:'tag'},'💼 profissional')); const vt=vencTag(it); if(vt) tags.push(vt); if(x.weak) tags.push(h('span',{class:'tag bad'},'fraca')); if(x.reused) tags.push(h('span',{class:'tag warn'},'repetida')); if(x.old) tags.push(h('span',{class:'tag warn'},'antiga'));
    const url=fullUrl(it.url);
    L.append(h('div',{class:'card',style:'--cat:'+(CAT_COLOR[it.cat]||'var(--accent)'),onclick:()=>openView(it)},
      avatar(it),
      h('div',{class:'info'},
        h('div',{class:'nm'},it.name||domainOf(it.url)||'(sem nome)',it.fav?h('span',{class:'star'},'★'):null),
        h('div',{class:'sub',title:CAT_NAME[it.cat]||''},h('span',{class:'catdot'}),ids(it).map(x=>x[1]).join(' · ')||h('span',{style:'opacity:.6'},'sem login')),
        tags.length?h('div',{style:'margin-top:3px'},...tags):null),
      h('div',{class:'acts'},
        ids(it).length?h('button',{class:'ib',title:'Copiar login',html:ICONS.user,onclick:e=>{ e.stopPropagation(); used(it.id); const a=ids(it);
          if(a.length===1) copy(a[0][2],a[0][0]+' copiado');
          else popMenu(e.currentTarget,a.map(([lab,show,val])=>({label:lab,sub:show,run:()=>copy(val,lab+' copiado')}))); }}):null,
        it.otp?h('button',{class:'ib',title:'Copiar código 2FA',html:ICONS.otp,onclick:async e=>{ e.stopPropagation(); used(it.id); try{ copy(await totp(parseOtp(it.otp)),'Código 2FA copiado'); }catch(err){ toast('Chave 2FA inválida'); } }}):null,
        it.pass?h('button',{class:'ib',title:'Copiar senha',html:ICONS.key,onclick:e=>{e.stopPropagation();used(it.id);copy(it.pass,'Senha copiada (some da área de transferência em 30s)',true);}}):null,
        url?h('button',{class:'ib open',title:'Abrir site',html:ICONS.ext,onclick:e=>{e.stopPropagation();window.open(url,'_blank','noopener');}}):null)
    ));
  }
}
$('#q').addEventListener('input',render);
$('#q').addEventListener('keydown',e=>{ if(e.key==='Enter'&&LAST_LIST[0]){ e.preventDefault(); openView(LAST_LIST[0]); } else if(e.key==='Escape'){ $('#q').value=''; render(); $('#q').blur(); } });
if(matchMedia('(max-width:600px)').matches) $('#q').placeholder='Buscar site, usuário, nota…';
$('#sort').addEventListener('change',e=>{ PREFS.sort=e.target.value; savePrefs(); render(); });
$('#fab').onclick=()=>openEdit();
$('#btnLock').onclick=lock;
$('#btnMenu').onclick=()=>openSettings();
$('#btnHealth').onclick=()=>openHealth();
document.addEventListener('keydown',e=>{
  if(!KEY) return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); $('#q').focus(); $('#q').select(); }
  else if(e.key==='Escape' && document.querySelector('.ov')) closeTopModal();
  else if(!document.querySelector('.ov') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey && !e.altKey){
    if(e.key==='+'){ e.preventDefault(); openEdit(); }
    else if(e.key.length===1 && e.key!==' '){ $('#q').focus(); } // a letra cai direto na busca
  }
});

/* =====================================================================
   COPIAR
   ===================================================================== */
let clipTimer=null;
async function copy(text,msg,sensitive){
  let ok=false;
  try{ await navigator.clipboard.writeText(text); ok=true; }catch{}
  if(!ok){ const t=h('textarea',{style:'position:fixed;opacity:0;top:0'}); t.value=text; document.body.append(t); t.select(); try{ ok=document.execCommand('copy'); }catch{} t.remove(); }
  toast(ok?msg:'Não consegui copiar. Toque em 👁 e copie manualmente.');
  if(ok&&sensitive){ clearTimeout(clipTimer); clipTimer=setTimeout(()=>{ navigator.clipboard&&navigator.clipboard.writeText('').catch(()=>{}); },30000); }
}

/* =====================================================================
   MODAIS
   ===================================================================== */
function modal({title,body,foot,wide,onclose}){
  const ov=h('div',{class:'ov'});
  const close=()=>{ ov.remove(); onclose&&onclose(); };
  ov._close=close;
  ov.addEventListener('mousedown',e=>{ if(e.target===ov) close(); });
  const dlg=h('div',{class:'dlg'+(wide?' wide':'')},
    h('div',{class:'hd'},h('h2',{},title),h('button',{class:'ib',title:'Fechar (Esc)',html:ICONS.x,onclick:close})),
    h('div',{class:'bd'},body),
    foot?h('div',{class:'ft'},foot):null);
  ov.append(dlg); document.body.append(ov);
  return {ov,close,dlg};
}
function closeTopModal(){ const all=document.querySelectorAll('.ov'); if(all.length) all[all.length-1]._close(); }
function closeAllModals(){ document.querySelectorAll('.ov').forEach(o=>o._close?o._close():o.remove()); document.querySelectorAll('.pop').forEach(o=>o.remove()); }
function popMenu(anchor,items){
  document.querySelectorAll('.pop').forEach(o=>o.remove());
  const r=anchor.getBoundingClientRect();
  const pop=h('div',{class:'pop'},...items.map(x=>h('button',{onclick:e=>{ e.stopPropagation(); pop.remove(); x.run(); }},h('b',{},x.label),h('span',{},x.sub))));
  document.body.append(pop);
  const w=pop.offsetWidth;
  pop.style.top=(r.bottom+window.scrollY+4)+'px';
  pop.style.left=Math.max(8,Math.min(r.right-w,window.innerWidth-w-8))+'px';
  setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0);
}

/* ---------- Gerador (componente reutilizável) ---------- */
function generatorPanel(onUse){
  const g=PREFS.gen;
  const out=h('div',{class:'out mono'});
  const meter=h('i'), lbl=h('span',{class:'small muted'});
  const opts=h('div');
  const regen=()=>{ out.textContent = g.mode==='pw'?genPassword(g):genPhrase(g); paintMeter(meter,lbl,out.textContent); savePrefs(); };
  const drawOpts=()=>{
    opts.innerHTML='';
    if(g.mode==='pw'){
      const lenLbl=h('b',{},g.len);
      opts.append(
        h('div',{class:'row'},h('span',{class:'small muted'},'Tamanho'),h('input',{type:'range',min:8,max:40,value:g.len,class:'grow',oninput:e=>{g.len=+e.target.value;lenLbl.textContent=g.len;regen();}}),lenLbl),
        h('div',{style:'margin-top:6px'},
          ...[['upper','A-Z'],['lower','a-z'],['digits','0-9'],['symbols','!@#'],['noAmbig','sem l/1/O/0']].map(([k,t])=>{
            const cb=h('input',{type:'checkbox',onchange:e=>{g[k]=e.target.checked;regen();}}); cb.checked=!!g[k];
            return h('label',{class:'chk'},cb,t);
          })));
    }else{
      const nLbl=h('b',{},g.words);
      const cap=h('input',{type:'checkbox',onchange:e=>{g.cap=e.target.checked;regen();}}); cap.checked=g.cap;
      const num=h('input',{type:'checkbox',onchange:e=>{g.num=e.target.checked;regen();}}); num.checked=g.num;
      const sep=h('select',{style:'width:auto;padding:4px 8px',onchange:e=>{g.sep=e.target.value;regen();}},...[['-','hífen -'],['.','ponto .'],['_','sublinhado _'],[' ','espaço']].map(([v,t])=>h('option',{value:v},t))); sep.value=g.sep;
      opts.append(
        h('div',{class:'row'},h('span',{class:'small muted'},'Palavras'),h('input',{type:'range',min:3,max:8,value:g.words,class:'grow',oninput:e=>{g.words=+e.target.value;nLbl.textContent=g.words;regen();}}),nLbl),
        h('div',{class:'row wrap',style:'margin-top:6px'},h('label',{class:'chk'},cap,'Maiúscula'),h('label',{class:'chk'},num,'Número no fim'),sep),
        h('p',{class:'small muted',style:'margin:6px 0 0'},'Frase-senha: fácil de digitar na TV/celular e de ditar.'));
    }
  };
  const seg=h('div',{class:'seg'});
  const setMode=m=>{ g.mode=m; [...seg.children].forEach(b=>b.classList.toggle('on',b.dataset.m===m)); drawOpts(); regen(); };
  seg.append(h('button',{type:'button','data-m':'pw',onclick:()=>setMode('pw')},'Aleatória'),h('button',{type:'button','data-m':'ph',onclick:()=>setMode('ph')},'Frase-senha'));
  const panel=h('div',{class:'gen'},
    h('div',{class:'row'},seg,h('div',{class:'grow'}),h('button',{type:'button',class:'ib',title:'Gerar outra',html:ICONS.dice,onclick:regen}),h('button',{type:'button',class:'ib',title:'Copiar',html:ICONS.copy,onclick:()=>copy(out.textContent,'Copiada',true)})),
    out,h('div',{class:'meter',style:'margin-top:0'},meter),lbl,
    h('div',{style:'margin-top:10px'},opts),
    onUse?h('div',{style:'margin-top:10px'},h('button',{type:'button',class:'btn primary',style:'width:100%',onclick:()=>onUse(out.textContent)},'Usar esta senha')):null);
  setMode(g.mode);
  return panel;
}

/* ---------- Ver (consulta rápida: toque na linha para copiar) ---------- */
function openView(it){
  used(it.id);
  const HIDE='••••••••••';
  const line=(label,value,{secret=false,copyVal,mono=false,msg}={})=>{
    if(!value) return null;
    let shown=!secret;
    const val=h('div',{class:'vv'+(mono||secret?' mono':'')},shown?value:HIDE);
    return h('div',{class:'vl',title:'Toque para copiar',onclick:()=>copy(copyVal||value,msg||label+' copiado',secret)},
      h('div',{class:'grow'},h('div',{class:'vk'},label),val),
      secret?h('button',{class:'ib',title:'Mostrar/ocultar',html:ICONS.eye,onclick:e=>{ e.stopPropagation(); shown=!shown; val.textContent=shown?value:HIDE; }}):null,
      h('span',{class:'ib',html:ICONS.copy}));
  };
  // código 2FA ao vivo
  let otpTimer=null, otpLine=null;
  if(it.otp){
    const code=h('div',{class:'otp-code mono'},'…'), left=h('span',{class:'otp-left small'});
    let cur='';
    otpLine=h('div',{class:'vl',title:'Toque para copiar',onclick:()=>{ if(cur) copy(cur,'Código 2FA copiado'); }},
      h('div',{class:'grow'},h('div',{class:'vk'},'Código 2FA'),code),left,h('span',{class:'ib',html:ICONS.copy}));
    const tick=async()=>{ try{ const o=parseOtp(it.otp); cur=await totp(o); code.textContent=cur.length===6?cur.slice(0,3)+' '+cur.slice(3):cur; const s=o.period-Math.floor(Date.now()/1000)%o.period; left.textContent=s+'s'; left.classList.toggle('low',s<=5); }catch(e){ code.textContent='chave inválida'; } };
    tick(); otpTimer=setInterval(tick,1000);
  }
  const url=fullUrl(it.url), d=domainOf(it.url);
  const x=analyze()[it.id]||{};
  const v=venc(it), tags=[]; if(v&&v.avisa) tags.push(vencTag(it)); if(x.weak) tags.push(h('span',{class:'tag bad'},'senha fraca')); if(x.reused) tags.push(h('span',{class:'tag warn'},'repetida')); if(x.old) tags.push(h('span',{class:'tag warn'},'antiga'));
  const body=h('div',{},
    h('div',{class:'vhead'},avatar(it,true),h('div',{class:'grow',style:'min-width:0'},
      h('div',{style:'font-weight:700;font-size:18px'},it.name||d||'(sem nome)'),
      d?h('div',{class:'small muted'},d):null,
      it.passChanged?h('div',{class:'small muted'},'Senha alterada '+fmtAge(it.passChanged)):null,
      tags.length?h('div',{style:'margin-top:4px'},...tags):null)),
    h('div',{class:'vhint'},'Toque numa linha para copiar'),
    line('E-mail',it.email),
    line('Usuário',it.login),
    line('CPF',it.cpf,{copyVal:String(it.cpf||'').replace(/\D/g,''),msg:'CPF copiado (só números)'}),
    line(it.cat==='banco'?'Senha de acesso':'Senha',it.pass,{secret:true,msg:'Senha copiada'}),
    otpLine,
    ...(it.fields||[]).map(f=>line(f.label||'Campo',f.value,{secret:!!f.secret})),
    v&&v.avisa?h('div',{class:'small muted',style:'margin-top:8px'},'Quando renovar, toque em Editar e troque a data. ',h('button',{class:'btn ghost small',onclick:async e=>{ e.target.disabled=true; try{ await vencSilenciar(it); m.close(); toast('Não aviso mais sobre esta data'); }catch(err){ e.target.disabled=false; toast('Erro ao salvar: '+err.message); } }},'Não avisar mais')):null,
    line('E-mail de recuperação',it.recEmail),
    it.notes?h('div',{class:'vnotes'},it.notes):null);
  const m=modal({title:(CAT_NAME[it.cat]||'Senha')+' · '+(spaceOf(it)==='prof'?'Profissional':'Pessoal'),body,onclose:()=>clearInterval(otpTimer),foot:[
    url?h('button',{class:'btn',onclick:()=>window.open(url,'_blank','noopener')},h('span',{html:ICONS.ext}),'Abrir site'):null,
    h('div',{class:'grow'}),
    h('button',{class:'btn primary',onclick:()=>{ m.close(); openEdit(it); }},'Editar')]});
  paintIcons(m.dlg);
}

/* ---------- Adicionar / editar ---------- */
function openEdit(orig){
  const isNew=!orig||!orig.id;
  const it=Object.assign({name:'',url:'',email:'',login:'',cpf:'',recEmail:'',pass:'',otp:'',fields:[],cat:'',notes:'',fav:false,img:'',history:[]}, orig||{});
  const uniq=a=>[...new Set(a.filter(Boolean))];
  const dls=h('div',{},
    h('datalist',{id:'dlEmails'},...uniq(ITEMS.flatMap(i=>[i.email,i.recEmail])).map(v=>h('option',{value:v}))),
    h('datalist',{id:'dlLogins'},...uniq(ITEMS.map(i=>i.login)).map(v=>h('option',{value:v}))),
    h('datalist',{id:'dlCpfs'},...uniq(ITEMS.map(i=>i.cpf)).map(v=>h('option',{value:v}))),
    h('datalist',{id:'dlLabels'},...uniq([...FIELD_SUGGEST,...ITEMS.flatMap(i=>(i.fields||[]).map(x=>x.label))]).map(v=>h('option',{value:v}))));
  const avBox=h('div');
  const drawAv=()=>{ avBox.innerHTML=''; avBox.append(avatar({name:f.name.value||'?',url:f.url.value,img:it.img},true)); };
  const f={
    url:h('input',{placeholder:'netflix.com  ou cole o link',value:it.url,autocomplete:'off',inputmode:'url'}),
    name:h('input',{placeholder:'Ex.: Netflix',value:it.name,autocomplete:'off'}),
    email:h('input',{type:'email',placeholder:'voce@gmail.com',value:it.email,list:'dlEmails',autocomplete:'off'}),
    login:h('input',{placeholder:'apelido, nº do cliente, @perfil…',value:it.login,list:'dlLogins',autocomplete:'off'}),
    cpf:h('input',{placeholder:'000.000.000-00',value:it.cpf,list:'dlCpfs',autocomplete:'off',inputmode:'numeric'}),
    recEmail:h('input',{type:'email',placeholder:'e-mail que recebe o "esqueci a senha"',value:it.recEmail,list:'dlEmails',autocomplete:'off'}),
    pass:h('input',{type:isNew?'text':'password',class:'mono',value:it.pass,autocomplete:'off',spellcheck:'false'}),
    otp:h('input',{type:it.otp?'password':'text',class:'mono',placeholder:'Chave (ex.: JBSW Y3DP EHPK 3PXP) ou link otpauth://',value:it.otp,autocomplete:'off',spellcheck:'false'}),
    cat:h('select',{},h('option',{value:''},'— escolher —'),...CATS.map(([k,l,e])=>h('option',{value:k},e+' '+l))),
    notes:h('textarea',{placeholder:'Qualquer outra coisa: perguntas de segurança, códigos de recuperação…'}),
  };
  f.cat.value=it.cat||''; f.notes.value=it.notes||'';
  f.cpf.addEventListener('input',()=>{ const v=f.cpf.value; if(/^[\d.\-\s]*$/.test(v)){ const d=v.replace(/\D/g,''); if(d.length<=11) f.cpf.value=fmtCpf(d); } });

  // campo com botão copiar (e olho, se for secreto)
  const row=(label,input,{copyVal,msg,secret}={})=>{
    if(!input.id) input.id='f_'+uid();
    return [h('label',{class:'f',for:input.id},label),
      h('div',{class:'inp'},input,h('div',{class:'tools'},
        secret?h('button',{type:'button',class:'ib',title:'Mostrar/ocultar','data-eye':input.id,html:ICONS.eye}):null,
        h('button',{type:'button',class:'ib',title:'Copiar',html:ICONS.copy,onclick:()=>{ const v=copyVal?copyVal():input.value; if(v) copy(v,msg||label+' copiado',secret); }})))];
  };

  // senha
  const meter=h('i'), lbl=h('div',{class:'small muted',style:'margin-top:4px'});
  const updMeter=()=>paintMeter(meter,lbl,f.pass.value);
  f.pass.addEventListener('input',updMeter);
  const passLabel=h('span',{},'Senha');
  const genWrap=h('div');
  const toggleGen=()=>{ if(genWrap.firstChild){ genWrap.innerHTML=''; return; } genWrap.append(generatorPanel(p=>{ f.pass.value=p; f.pass.type='text'; updMeter(); genWrap.innerHTML=''; toast('Senha nova aplicada. Lembre de trocá-la também no site!'); })); };
  f.pass.id='pf_'+uid();

  // campos extras (agência, conta, assinatura eletrônica, PIN…)
  const fieldsBox=h('div');
  const fieldRows=[];
  const addField=(x={label:'',value:'',secret:false},focus)=>{
    const lab=h('input',{placeholder:'Nome do campo (ex.: Agência)',value:x.label,list:'dlLabels',class:'small',style:'padding:7px 10px'});
    const val=h('input',{type:x.secret?'password':'text',value:x.value,class:x.secret?'mono':'',autocomplete:'off',spellcheck:'false'});
    val.id='cf_'+uid();
    const sec=h('input',{type:'checkbox'}); sec.checked=!!x.secret;
    sec.onchange=()=>{ val.type=sec.checked?'password':'text'; val.classList.toggle('mono',sec.checked); };
    lab.addEventListener('change',()=>{ if(SECRET_LABEL.test(lab.value)&&!val.value){ sec.checked=true; sec.onchange(); } });
    const r={lab,val,sec}, dica=h('div',{class:'small muted',style:'margin-top:4px'});
    const verData=()=>{ const on=ehVenc(lab.value)&&!sec.checked; if(on) val.placeholder=f.cat.value==='documentos'?'DD/MM/AAAA':'MM/AA'; else val.removeAttribute('placeholder'); const d=on&&val.value.trim()?parseVenc(val.value):undefined;
      dica.textContent=d===undefined?'':d?'📅 Vale até '+d.toLocaleDateString('pt-BR')+'. O Cofre avisa antes de vencer.':'Não reconheci a data. Use MM/AA ou DD/MM/AAAA.'; dica.style.color=d===null?'var(--warn)':''; };
    [lab,val].forEach(e=>e.addEventListener('input',verData)); sec.addEventListener('change',verData);
    const box=h('div',{class:'cf'},
      h('div',{class:'row'},lab,h('label',{class:'chk',title:'Esconder como senha'},sec,'secreto'),
        h('button',{type:'button',class:'ib',title:'Remover campo',html:ICONS.x,onclick:()=>{ box.remove(); fieldRows.splice(fieldRows.indexOf(r),1); }})),
      h('div',{class:'inp',style:'margin-top:6px'},val,h('div',{class:'tools'},
        h('button',{type:'button',class:'ib',title:'Mostrar/ocultar','data-eye':val.id,html:ICONS.eye}),
        h('button',{type:'button',class:'ib',title:'Copiar',html:ICONS.copy,onclick:()=>{ if(val.value) copy(val.value,(lab.value||'Campo')+' copiado',sec.checked); }}))),dica);
    verData(); fieldRows.push(r); fieldsBox.append(box);
    if(focus) (x.label?val:lab).focus();
  };
  (it.fields||[]).forEach(x=>addField(x));
  const applyTemplate=()=>{
    const cat=f.cat.value;
    passLabel.textContent = cat==='banco' ? 'Senha de acesso (internet banking / app)' : 'Senha';
    const tpl=TEMPLATES[cat]; if(!tpl) return;
    const have=new Set(fieldRows.map(r=>norm(r.lab.value)));
    tpl.forEach(t=>{ if(!have.has(norm(t.label))) addField({label:t.label,value:'',secret:!!t.secret}); });
  };
  const quick=h('div',{class:'row wrap',style:'gap:6px;margin-top:8px'},
    ...['Agência','Conta','Assinatura eletrônica','Telefone','PIN','Pergunta de segurança'].map(l=>h('button',{type:'button',class:'chip',onclick:()=>addField({label:l,value:'',secret:SECRET_LABEL.test(l)},true)},'+ '+l)),
    h('button',{type:'button',class:'chip',onclick:()=>addField(undefined,true)},'+ Outro campo'));

  // 2 fatores (código do autenticador)
  const otpCode=h('span',{class:'otp-code mono'}), otpLeft=h('span',{class:'otp-left small'}), otpErr=h('div',{class:'small',style:'color:var(--bad)'});
  const otpBox=h('div',{class:'otp hidden'},h('div',{class:'grow'},h('div',{class:'small muted'},'Código agora'),otpCode),otpLeft,
    h('button',{type:'button',class:'btn primary',onclick:async()=>{ try{ copy(await totp(parseOtp(f.otp.value)),'Código 2FA copiado'); }catch(e){} }},h('span',{html:ICONS.copy}),'Copiar código'));
  const tickOtp=async()=>{
    const v=f.otp.value.trim();
    if(!v){ otpBox.classList.add('hidden'); otpErr.textContent=''; return; }
    try{ const o=parseOtp(v); const c=await totp(o); otpCode.textContent=c.length===6?c.slice(0,3)+' '+c.slice(3):c; const left=o.period-Math.floor(Date.now()/1000)%o.period; otpLeft.textContent=left+'s'; otpLeft.classList.toggle('low',left<=5); otpBox.classList.remove('hidden'); otpErr.textContent=''; }
    catch(e){ otpBox.classList.add('hidden'); otpErr.textContent=e.message; }
  };
  f.otp.addEventListener('input',tickOtp);
  const otpTimer=setInterval(tickOtp,1000);
  const qrIn=h('input',{type:'file',accept:'image/*',class:'hidden',onchange:async e=>{ const file=e.target.files[0]; e.target.value=''; if(!file) return; try{ f.otp.value=await readQR(file); tickOtp(); toast('QR code lido ✔'); }catch(err){ toast(err.message); } }});

  // categoria / site / nome
  let sp=it.id||it.space?spaceOf(it):(PREFS.space==='prof'?'prof':'pessoal'), spTouched=!!it.id||PREFS.space!=='all';
  const spSeg=spaceSeg(()=>sp,v=>{ sp=v; spTouched=true; });
  const autoSpace=()=>{ if(!spTouched){ sp=f.cat.value==='trabalho'?'prof':'pessoal'; spSeg.redraw(); } };
  let nameTouched=!!it.name, catTouched=!!it.cat;
  f.name.addEventListener('input',()=>{ nameTouched=true; const g=guessFromName(f.name.value); if(g&&!f.url.value&&!catTouched){ f.cat.value=g[1]; applyTemplate(); autoSpace(); } drawAv(); });
  f.cat.addEventListener('change',()=>{ catTouched=true; applyTemplate(); autoSpace(); });
  f.url.addEventListener('input',()=>{
    const d=domainOf(f.url.value);
    if(d){ if(!nameTouched) f.name.value=prettyName(d); if(!catTouched){ const c=guessCat(d); if(c){ f.cat.value=c; applyTemplate(); autoSpace(); } } }
    drawAv();
  });
  const favBtn=h('button',{type:'button',class:'ib'+(it.fav?' on':''),title:'Favorita',html:it.fav?ICONS.starf:ICONS.star,onclick:()=>{ it.fav=!it.fav; favBtn.classList.toggle('on',it.fav); favBtn.innerHTML=it.fav?ICONS.starf:ICONS.star; }});

  // imagem
  const fileIn=h('input',{type:'file',accept:'image/*',class:'hidden',onchange:async e=>{ const file=e.target.files[0]; if(!file) return; it.img=await resizeImage(file,96); drawAv(); }});
  const imgRow=h('div',{class:'row wrap small',style:'margin-top:6px'},
    h('button',{type:'button',class:'btn ghost small',onclick:()=>fileIn.click()},'📷 Trocar imagem'),
    h('button',{type:'button',class:'btn ghost small',onclick:()=>{ const u=prompt('Cole o endereço (URL) de uma imagem:'); if(u){ it.img=u.trim(); drawAv(); } }},'🔗 Imagem por link'),
    h('button',{type:'button',class:'btn ghost small',onclick:()=>{ it.img=''; drawAv(); }},'↺ Ícone do site'),fileIn);

  // histórico
  const hist=(it.history||[]);
  const histBox = hist.length ? h('details',{class:'hist'},h('summary',{class:'muted',style:'cursor:pointer'},`Senhas anteriores (${hist.length})`),
      ...hist.map(x=>h('div',{},h('span',{class:'mono grow',style:'filter:blur(4px)',onclick:e=>e.target.style.filter=''},x.p),h('span',{class:'muted'},new Date(x.d).toLocaleDateString('pt-BR')),h('button',{type:'button',class:'ib',html:ICONS.copy,title:'Copiar',onclick:()=>copy(x.p,'Senha antiga copiada',true)})))) : null;

  const section=(title,...kids)=>h('div',{class:'sec'},h('h3',{},title),...kids);
  const body=h('div',{},dls,
    h('div',{class:'row',style:'margin-top:12px'},avBox,h('div',{class:'grow'},h('div',{class:'small muted'},isNew?'Nova senha':'Editando'),h('div',{style:'font-weight:600'},it.name||'—'),!isNew&&it.passChanged?h('div',{class:'small muted'},'Senha alterada '+fmtAge(it.passChanged)):null),favBtn),
    imgRow,
    h('label',{class:'f'},'Espaço'),spSeg,
    h('label',{class:'f'},'Site / link'),f.url,
    h('div',{class:'two'},h('div',{},h('label',{class:'f'},'Nome'),f.name),h('div',{},h('label',{class:'f'},'Categoria'),f.cat)),
    section('Login',h('p',{class:'small muted',style:'margin:0'},'Preencha só o que o site usa. Pode ser um, dois ou os três.'),
      ...row('E-mail',f.email,{msg:'E-mail copiado'}),
      ...row('Usuário',f.login,{msg:'Usuário copiado'}),
      ...row('CPF',f.cpf,{copyVal:()=>f.cpf.value.replace(/\D/g,''),msg:'CPF copiado (só números)'})),
    section('Senha',
      h('label',{class:'f',for:f.pass.id},passLabel),
      h('div',{class:'inp'},f.pass,h('div',{class:'tools'},
        h('button',{type:'button',class:'ib',title:'Mostrar/ocultar','data-eye':f.pass.id,html:ICONS.eye}),
        h('button',{type:'button',class:'ib',title:'Copiar',html:ICONS.copy,onclick:()=>copy(f.pass.value,'Senha copiada',true)}))),
      h('div',{class:'meter'},meter),lbl,
      h('button',{type:'button',class:'btn',style:'margin-top:10px',onclick:toggleGen},h('span',{html:ICONS.dice}),'Gerar senha forte'),
      genWrap,histBox),
    section('Verificação em 2 etapas (autenticador)',
      h('p',{class:'small muted',style:'margin:0 0 6px'},'Quando o site mostrar o QR code para ativar o autenticador, procure "não consegue ler? digite a chave" e cole a chave aqui. Ou tire foto/print do QR e use o botão abaixo (funciona no celular Android).'),
      ...row('Chave do autenticador',f.otp,{secret:true,msg:'Chave copiada'}),otpErr,
      h('button',{type:'button',class:'btn',style:'margin-top:8px',onclick:()=>qrIn.click()},'📷 Ler QR code de uma foto'),qrIn,
      otpBox),
    section('Dados extras',
      h('p',{class:'small muted',style:'margin:0'},'Agência, conta, assinatura eletrônica, PIN… cada um com seu botão de copiar.'),
      fieldsBox,quick),
    section('Recuperação',...row('E-mail de recuperação',f.recEmail,{msg:'E-mail de recuperação copiado'})),
    h('label',{class:'f'},'Notas'),f.notes);

  const save=async()=>{
    const name=f.name.value.trim()||prettyName(domainOf(f.url.value)||'')||'';
    if(!name && !f.url.value.trim()){ toast('Preencha pelo menos o nome ou o site'); f.url.focus(); return; }
    const otp=f.otp.value.trim();
    if(otp){ try{ await totp(parseOtp(otp)); }catch(e){ toast('Chave do autenticador inválida: '+e.message); f.otp.focus(); return; } }
    let url=f.url.value.trim();
    if(!url){ const g=guessFromName(name); if(g) url=g[0]; }
    const now=Date.now();
    const fields=fieldRows.map(r=>({label:r.lab.value.trim(),value:r.val.value,secret:r.sec.checked})).filter(x=>x.value);
    const next=Object.assign({},it,{name,url,email:f.email.value.trim(),login:f.login.value.trim(),cpf:f.cpf.value.trim(),recEmail:f.recEmail.value.trim(),
      pass:f.pass.value,otp,fields,cat:f.cat.value||(guessCat(domainOf(url))||'outros'),notes:f.notes.value,space:sp,updated:now});
    delete next.user;
    if(isNew){ next.id=uid(); next.created=now; next.passChanged=now; next.history=[]; }
    else if(orig.pass!==next.pass){ next.history=[{p:orig.pass,d:orig.passChanged||orig.created||now},...(orig.history||[])].filter(x=>x.p).slice(0,10); next.passChanged=now; }
    saveBtn.disabled=true; saveBtn.innerHTML='<span class="spinner"></span> Salvando…';
    try{
      await persist(next);
      const i=ITEMS.findIndex(x=>x.id===next.id); if(i>=0) ITEMS[i]=next; else ITEMS.push(next);
      m.close(); render(); toast(isNew?'Senha salva no cofre ✔':'Alterações salvas ✔');
    }catch(e){ toast('Erro ao salvar: '+e.message); saveBtn.disabled=false; saveBtn.textContent='Salvar'; }
  };
  const del=async()=>{
    m.close(); await moveToTrash(it);
  };
  const saveBtn=h('button',{class:'btn primary',onclick:save},'Salvar');
  const url0=fullUrl(it.url);
  const m=modal({title:isNew?'Adicionar senha':(it.name||'Editar'),body,onclose:()=>clearInterval(otpTimer),foot:[
    !isNew?h('button',{class:'btn ghost danger',onclick:del},'Excluir'):null,
    h('div',{class:'grow'}),
    !isNew&&url0?h('button',{class:'btn',onclick:()=>window.open(url0,'_blank','noopener')},h('span',{html:ICONS.ext}),'Abrir site'):null,
    saveBtn]});
  m.dlg.addEventListener('keydown',e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)) save(); });
  paintIcons(m.dlg); drawAv(); updMeter(); tickOtp();
  passLabel.textContent = f.cat.value==='banco' ? 'Senha de acesso (internet banking / app)' : 'Senha';
  if(f.cat.value) applyTemplate(); // banco: já mostra agência, conta e assinatura
  setTimeout(()=>(isNew?f.url:f.pass).focus(),50);
  if(isNew && !it.pass){ f.pass.value=genPassword(PREFS.gen); updMeter(); } // já sugere uma senha forte
}
function resizeImage(file,size){
  return new Promise((res,rej)=>{
    const img=new Image(); const url=URL.createObjectURL(file);
    img.onload=()=>{ const c=document.createElement('canvas'); c.width=c.height=size; const x=c.getContext('2d');
      const s=Math.min(img.width,img.height); x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,size,size);
      URL.revokeObjectURL(url); res(c.toDataURL('image/png')); };
    img.onerror=rej; img.src=url;
  });
}

/* ---------- Importar (Keep / texto colado) ---------- */
function parseImport(text){
  const LBL_USER=/^(login|usu[aá]rio|user(name)?|e-?mail|email|cpf|conta)\s*[:=\-–]\s*/i;
  const LBL_PASS=/^(senha|password|pass|pw|pwd|sen)\s*[:=\-–]\s*/i;
  const LBL_SITE=/^(site|url|link|app)\s*[:=\-–]\s*/i;
  const blocks=text.replace(/\r/g,'').split(/\n\s*\n/).map(b=>b.split('\n').map(l=>l.trim().replace(/^[-•*☐☑✓]\s+/,'')).filter(Boolean)).filter(b=>b.length);
  const out=[];
  for(const b of blocks){
    const labelled=b.some(l=>LBL_PASS.test(l)||LBL_USER.test(l));
    if(labelled){
      const e={name:'',url:'',user:'',pass:'',notes:[]};
      for(const l of b){
        if(LBL_PASS.test(l)) e.pass=l.replace(LBL_PASS,'');
        else if(LBL_USER.test(l)) e.user=l.replace(LBL_USER,'');
        else if(LBL_SITE.test(l)) e.url=l.replace(LBL_SITE,'');
        else if(!e.name) e.name=l.replace(/[:\-–]\s*$/,'');
        else e.notes.push(l);
      }
      out.push(e); continue;
    }
    for(const l of b){
      let parts=l.split(/\s*(?:\t|\s\|\s|\||;|\s[-–—]\s|\s\/\s)\s*/).map(s=>s.trim()).filter(Boolean);
      if(parts.length<2){ const m=l.match(/^(.+?)\s*[:=]\s*(.+)$/); if(m) parts=[m[1],m[2]]; }
      if(parts.length===2){ const sp=parts[1].split(/\s+/); if(sp.length===2) parts=[parts[0],sp[0],sp[1]]; }
      const e={name:'',url:'',user:'',pass:'',notes:[]};
      if(parts.length>=3){ [e.name,e.user]=parts; e.pass=parts.slice(2).join(' '); }
      else if(parts.length===2){ [e.name,e.pass]=parts; }
      else { e.name=l; }
      out.push(e);
    }
  }
  return out.map(e=>{
    let name=e.name.trim(), url=e.url.trim();
    const d=domainOf(url||name);
    if(!url && d){ url=name; name=prettyName(d); }
    if(!url){ const g=guessFromName(name); if(g) url=g[0]; }
    // se o "usuário" parece senha e a senha parece e-mail, troca
    if(/@/.test(e.pass) && e.user && !/@/.test(e.user)) [e.user,e.pass]=[e.pass,e.user];
    return {name,url,user:e.user.trim(),pass:e.pass.trim(),notes:e.notes.join('\n'),ok:!!(name&&(e.pass||e.user))};
  });
}
/* =====================================================================
   PLANILHA MODELO (.xlsx) — lida e criada aqui mesmo, sem enviar a ninguém
   ===================================================================== */
// [coluna do modelo, destino, largura, apelidos aceitos (Chrome, Bitwarden, exportação do Cofre)]
const COLS=[
  ['Espaço','space',14,'space,pessoal ou profissional,tipo'],['Categoria','cat',16,'category'],['Nome','name',24,'name,titulo,title,servico'],['Site','url',28,'url,link,login_uri,website,endereco'],
  ['E-mail','email',28,'email'],['Usuário','login',20,'login'],['CPF','cpf',17,''],['Senha','pass',22,'password,login_password,senha de acesso'],
  ['Chave 2FA','otp',22,'totp,login_totp,otpauth,2fa,chave do autenticador'],['E-mail de recuperação','recEmail',28,'recovery_email'],
  ['Agência','#',11,''],['Conta','#',14,''],['Assinatura eletrônica','#*',20,''],
  ['Número do cartão','#',22,''],['Nome no cartão','#',22,''],['Validade','#',12,''],['CVV','#*',8,''],['Senha do cartão','#*',16,''],
  ['Número do documento','#Número',20,''],['Órgão emissor','#',15,''],['Data de emissão','#',16,''],
  ['Telefone','#',17,''],['PIN','#*',10,''],['Favorita','fav',10,'favorite'],['Notas','notes',40,'note,notes,observacao,observacoes']];
const COL_IGNORE=new Set(['folder','type','reprompt','fields']); // colunas técnicas do Bitwarden
const colKey=s=>norm(s).replace(/[^a-z0-9]/g,'');
const COL_MAP=(()=>{ const m={}; COLS.forEach(c=>[c[0],...c[3].split(',')].filter(Boolean).forEach(a=>m[colKey(a)]=c)); ['username','loginusername'].forEach(a=>m[a]=['','user']); return m; })();

function xmlEsc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function colName(i){ let s=''; for(i++;i>0;i=Math.floor((i-1)/26)) s=String.fromCharCode(65+(i-1)%26)+s; return s; }
function crc32(u8){ let c=~0; for(const b of u8){ c^=b; for(let k=0;k<8;k++) c=c&1?(c>>>1)^0xEDB88320:c>>>1; } return ~c>>>0; }
function zipStore(files){
  const parts=[], dir=[]; let off=0;
  for(const [name,text] of files){
    const n=TE.encode(name), d=TE.encode(text), crc=crc32(d);
    const head=(sig,extra)=>{ const b=new DataView(new ArrayBuffer(extra?46:30)); let p=0; const w2=v=>{b.setUint16(p,v,true);p+=2;}, w4=v=>{b.setUint32(p,v,true);p+=4;};
      w4(sig); if(extra) w2(20); w2(20); w2(0x800); w2(0); w2(0); w2(0x5C21); w4(crc); w4(d.length); w4(d.length); w2(n.length); w2(0); if(extra){ w2(0); w2(0); w2(0); w4(0); w4(off); } return new Uint8Array(b.buffer); };
    dir.push(head(0x02014b50,true),n); const l=head(0x04034b50,false); parts.push(l,n,d); off+=l.length+n.length+d.length;
  }
  const size=dir.reduce((a,x)=>a+x.length,0), e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,size,true); e.setUint32(16,off,true);
  return new Blob([...parts,...dir,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function templateXlsx(){
  // '<'+'?' separado: junto, o Google trataria como código dele
  const X='<'+'?xml version="1.0" encoding="UTF-8" standalone="yes"?'+'>\n', PR='xmlns="http://schemas.openxmlformats.org/package/2006/relationships"', NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', RT='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const cell=(c,r,v,s)=>v===''?`<c r="${colName(c)}${r}" s="${s}"/>`:`<c r="${colName(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
  const row=(r,vals,s)=>`<row r="${r}">${vals.map((v,c)=>cell(c,r,v,s)).join('')}</row>`;
  const heads=COLS.map(c=>c[0]), last=colName(COLS.length-1), vazio=heads.map(()=>'');
  const dv=(col,list)=>`<dataValidation type="list" allowBlank="1" showErrorMessage="0" sqref="${col}2:${col}1000"><formula1>"${list}"</formula1></dataValidation>`;
  const at=k=>colName(COLS.findIndex(c=>c[1]===k));
  const senhas=X+`<worksheet ${NS}><sheetViews><sheetView workbookViewId="0" tabSelected="1"><pane xSplit="3" ySplit="1" topLeftCell="D2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>${COLS.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${c[2]}" style="1" customWidth="1"/>`).join('')}</cols><sheetData>${row(1,heads,2)}${Array.from({length:200},(_,i)=>row(i+2,vazio,1)).join('')}</sheetData><autoFilter ref="A1:${last}201"/><dataValidations count="3">${dv(at('space'),'Pessoal,Profissional')}${dv(at('cat'),CATS.map(c=>c[1]).join(','))}${dv(at('fav'),'Sim')}</dataValidations></worksheet>`;
  const ajuda=[['Como preencher',3],['Uma linha para cada senha, na aba "Senhas". Só o Nome (ou o Site) é obrigatório; deixe em branco o que não usar.',1],['Espaço: Pessoal ou Profissional. Em branco, vale o que você escolher na hora de importar.',1],['Categoria: escolha na lista. Em branco, o Cofre descobre pelo site.',1],['E-mail, Usuário e CPF: preencha só o que o site usa. Pode ser um, dois ou os três.',1],['Chave 2FA: a chave do autenticador (letras e números) ou o link otpauth://.',1],['Agência, Conta e Assinatura eletrônica: para bancos. Número do cartão até Senha do cartão: para cartões.',1],['Número do documento, Órgão emissor e Data de emissão: para documentos. Validade serve para cartões e documentos.',1],['Precisa de outro dado? Crie uma coluna nova com o nome que quiser: ela vira um campo extra no Cofre.',1],['Pode mudar a ordem das colunas ou apagar as que não usa. Só não mude o nome delas.',1],['',1],['Como importar',3],['No Cofre: ⚙ → Importar em lote → Escolher planilha. Você confere tudo antes de salvar.',1],['',1],['⚠ Este arquivo mostra as senhas abertas. Depois de importar, apague o arquivo e esvazie a lixeira.',4],['Evite salvar em pasta da empresa ou mandar por e-mail/WhatsApp.',4],['',1],['Exemplos',3]];
  const ex=[['Espaço','Categoria','Nome','Site','E-mail','Usuário','Senha'],['Pessoal','Streaming','Netflix','netflix.com','voce@exemplo.com','','Exemplo#1'],['Profissional','Trabalho','Sistema da empresa','sistema.exemplo.com','','seu.usuario','Exemplo#2']];
  const como=X+`<worksheet ${NS}><cols><col min="1" max="7" width="22" customWidth="1"/></cols><sheetData>${ajuda.map(([t,s],i)=>row(i+1,[t],s)).join('')}${ex.map((v,i)=>row(ajuda.length+1+i,v,i?1:2)).join('')}</sheetData></worksheet>`;
  return zipStore([
    ['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
    ['_rels/.rels',X+`<Relationships ${PR}><Relationship Id="rId1" Type="${RT}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',X+`<workbook ${NS} xmlns:r="${RT}"><sheets><sheet name="Senhas" sheetId="1" r:id="rId1"/><sheet name="Como preencher" sheetId="2" r:id="rId2"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Senhas!$A$1:$${last}$201</definedName></definedNames></workbook>`],
    ['xl/_rels/workbook.xml.rels',X+`<Relationships ${PR}><Relationship Id="rId1" Type="${RT}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${RT}/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="${RT}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml',X+`<styleSheet ${NS}><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFC0392B"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF4A63D8"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="5"><xf xfId="0"/><xf numFmtId="49" xfId="0" applyNumberFormat="1"/><xf numFmtId="49" fontId="1" fillId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"/><xf fontId="2" xfId="0" applyFont="1"/><xf fontId="3" xfId="0" applyFont="1"/></cellXfs></styleSheet>`],
    ['xl/worksheets/sheet1.xml',senhas],['xl/worksheets/sheet2.xml',como]]);
}
async function unzip(buf){
  const b=new Uint8Array(buf), v=new DataView(buf); let e=b.length-22; while(e>=0&&v.getUint32(e,true)!==0x06054b50) e--;
  if(e<0) throw new Error('Esse arquivo não é uma planilha .xlsx. Se for .xls antigo, salve de novo como .xlsx.');
  const out={}; let p=v.getUint32(e+16,true);
  for(let i=v.getUint16(e+10,true);i>0;i--){
    const m=v.getUint16(p+10,true), cs=v.getUint32(p+20,true), nl=v.getUint16(p+28,true), o=v.getUint32(p+42,true), name=TD.decode(b.subarray(p+46,p+46+nl));
    const st=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true), d=b.subarray(st,st+cs);
    out[name.replace(/\\/g,'/')]=async()=>m===0?TD.decode(d):new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true);
  }
  return out;
}
async function readXlsx(buf){
  const z=await unzip(buf), xml=async f=>{ const k=Object.keys(z).find(n=>n.toLowerCase()===f.toLowerCase()); return k?new DOMParser().parseFromString(await z[k](),'application/xml'):null; };
  const all=(n,t)=>[...n.getElementsByTagNameNS('*',t)], txt=n=>all(n,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('');
  const wb=await xml('xl/workbook.xml'), rels=await xml('xl/_rels/workbook.xml.rels'); if(!wb||!rels) throw new Error('Não consegui abrir essa planilha (ela tem senha?).');
  const sheets=all(wb,'sheet'), sh=sheets.find(s=>norm(s.getAttribute('name'))==='senhas')||sheets[0];
  const rid=[...sh.attributes].find(a=>a.localName==='id'&&a.name!=='id').value, target=all(rels,'Relationship').find(r=>r.getAttribute('Id')===rid).getAttribute('Target');
  const doc=await xml(target.startsWith('/')?target.slice(1):'xl/'+target), ss=await xml('xl/sharedStrings.xml'), shared=ss?all(ss,'si').map(txt):[];
  return all(doc,'row').map(r=>{ const o=[]; let next=0; for(const c of all(r,'c')){
    const ref=(c.getAttribute('r')||'').replace(/\d/g,''), i=ref?[...ref].reduce((a,x)=>a*26+x.charCodeAt(0)-64,0)-1:next; next=i+1;
    const t=c.getAttribute('t'), vn=all(c,'v')[0], val=vn?vn.textContent:'';
    o[i]=t==='s'?(shared[+val]||''):t==='inlineStr'?txt(c):t==='b'?(val==='1'?'Sim':''):t==='e'?'':(!t||t==='n')&&/e/i.test(val)&&Number.isInteger(+val)?BigInt(+val).toString():val;
  } return Array.from(o,x=>x||''); });
}
function readCsv(text){
  text=text.replace(/^\uFEFF/,''); const head=text.split(/\r?\n/,1)[0], sep=['\t',';',','].map(s=>[s,head.split(s).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const rows=[]; let r=[], c='', q=false;
  for(let i=0;i<text.length;i++){ const x=text[i];
    if(q){ if(x==='"'){ if(text[i+1]==='"'){ c+='"'; i++; } else q=false; } else c+=x; }
    else if(x==='"'&&c==='') q=true; else if(x===sep){ r.push(c); c=''; } else if(x==='\n'){ r.push(c.replace(/\r$/,'')); rows.push(r); r=[]; c=''; } else c+=x; }
  r.push(c.replace(/\r$/,'')); rows.push(r); return rows;
}
/** linhas da planilha → itens; devolve null se não achar o cabeçalho do modelo */
function tableItems(rows){
  const hi=rows.slice(0,10).findIndex(r=>{ const k=r.map(c=>(COL_MAP[colKey(c)]||[])[1]).filter(Boolean); return k.length>=2&&(k.includes('name')||k.includes('url')); });
  if(hi<0) return null;
  const heads=rows[hi].map(x=>String(x||'').trim()), catOf={}; CATS.forEach(([k,l])=>{ catOf[colKey(l)]=k; catOf[k]=k; });
  return rows.slice(hi+1).filter(r=>r.some(c=>String(c||'').trim())).map(r=>{
    const it={name:'',url:'',email:'',login:'',cpf:'',recEmail:'',otp:'',pass:'',notes:'',cat:'',space:'',fav:false,fields:[]}, warn=[];
    heads.forEach((hd,i)=>{
      const raw=String(r[i]==null?'':r[i]), v=raw.trim(); if(!hd||!v) return; const key=colKey(hd), c=COL_MAP[key]; if(COL_IGNORE.has(key)) return;
      if(!c||c[1][0]==='#'){ const dest=c?c[1].replace(/^#\*?/,''):'', label=dest||(c?c[0]:hd);
        const val=/^(validade|datadeemissao)$/.test(key)&&/^\d{5}$/.test(v)?new Date(Date.UTC(1899,11,30+ +v)).toLocaleDateString('pt-BR',{timeZone:'UTC'}):v; // data que o Excel transformou em número
        it.fields.push({label,value:val,secret:c?c[1][1]==='*':SECRET_LABEL.test(hd)||/secret/i.test(hd)}); return; }
      const k=c[1];
      if(k==='space'){ const n=norm(v); it.space=/^(prof|trab|empresa|corp)/.test(n)?'prof':/^pes/.test(n)?'pessoal':''; if(!it.space) warn.push('espaço não reconhecido'); }
      else if(k==='cat'){ it.cat=catOf[colKey(v)]||''; if(!it.cat) warn.push('categoria não reconhecida'); }
      else if(k==='fav') it.fav=/^(s|sim|1|x|true|yes)$/i.test(v);
      else if(k==='user'){ const t=classifyId(v); if(!it[t]) it[t]=t==='cpf'?fmtCpf(v.replace(/\D/g,'')):v; }
      else if(k==='cpf'){ const d=v.replace(/\D/g,''); if(d.length>=9&&d.length<=11) it.cpf=fmtCpf(d.padStart(11,'0')); else { it.cpf=v; warn.push('confira o CPF'); } }
      else if(k==='otp'){ try{ base32Decode(parseOtp(v).secret); it.otp=v; }catch{ it.fields.push({label:'Chave 2FA (conferir)',value:v,secret:true}); warn.push('chave 2FA inválida: foi para um campo extra'); } }
      else it[k]=k==='pass'?raw:v;
    });
    const d=domainOf(it.url||it.name); if(!it.url&&d){ it.url=it.name; it.name=''; } if(!it.name) it.name=prettyName(domainOf(it.url)||'')||it.url;
    if(!it.url){ const g=guessFromName(it.name); if(g) it.url=g[0]; }
    if(!it.name) warn.push('sem nome e sem site');
    return Object.assign(it,{warn});
  });
}
async function readTableFile(file){
  if(file.size>5e6) throw new Error('Arquivo grande demais (máximo 5 MB).');
  const buf=await file.arrayBuffer(), b=new Uint8Array(buf);
  let rows; if(b[0]===0x50&&b[1]===0x4B) rows=await readXlsx(buf);
  else if(b[0]===0xD0&&b[1]===0xCF) throw new Error('Esse é o formato antigo (.xls) ou a planilha tem senha. Salve como .xlsx sem senha.');
  else { let t; try{ t=new TextDecoder('utf-8',{fatal:true}).decode(b); }catch{ t=new TextDecoder('windows-1252').decode(b); } rows=readCsv(t); }
  const its=tableItems(rows); if(!its) throw new Error('Não achei as colunas do modelo. A primeira linha precisa ter pelo menos Nome (ou Site) e Senha.');
  if(!its.length) throw new Error('A planilha está vazia: preencha a aba "Senhas" a partir da linha 2.');
  return its;
}
function saveBlob(blob,name){ const u=URL.createObjectURL(blob), a=h('a',{href:u,download:name}); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),30000); }

/* ---------- Importar em lote ---------- */
function sameItem(a,b){
  const da=domainOf(a.url), site=(da&&da===domainOf(b.url))||(norm(a.name).trim()&&norm(a.name).trim()===norm(b.name).trim());
  if(!site) return false; const L=x=>ids(x).map(y=>norm(y[2]).trim()), x=L(a), y=L(b);
  return x.length&&y.length ? x.some(v=>y.includes(v)) : !x.length&&!y.length;
}
/** junta a linha importada ao item existente: só o que veio preenchido; nunca apaga nada */
function mergeItem(old,r,now){
  const n=Object.assign({},old,{fields:(old.fields||[]).map(x=>Object.assign({},x))}); let ch=false;
  for(const k of ['url','email','login','cpf','recEmail','otp','notes','cat','space']) if(r[k]&&r[k]!==(k==='space'?spaceOf(old):old[k])){ n[k]=r[k]; ch=true; }
  if(r.fav&&!old.fav){ n.fav=true; ch=true; }
  r.fields.forEach(f=>{ const e=n.fields.find(x=>norm(x.label)===norm(f.label)); if(!e){ n.fields.push(f); ch=true; } else if(e.value!==f.value){ e.value=f.value; ch=true; } });
  if(r.pass&&r.pass!==old.pass){ if(old.pass) n.history=[{p:old.pass,d:old.passChanged||old.created||now},...(old.history||[])].slice(0,10); n.pass=r.pass; n.passChanged=now; ch=true; }
  if(ch) n.updated=now; return ch?n:null;
}
function openImport(first){
  let rows=[], busy=false;
  const prev=h('div'), err=h('div',{class:'err'});
  let space=PREFS.space==='prof'?'prof':'pessoal';
  const spSeg=spaceSeg(()=>space,v=>{ space=v; draw(); });
  const setRows=its=>{ rows=its.map((it,i)=>{
      const r={it,id:uid()}; const dupF=its.slice(0,i).some(x=>sameItem(x,it)&&x.pass===it.pass); const old=ITEMS.find(x=>sameItem(x,it));
      if(!it.name){ r.st='sem nome'; r.no=true; } else if(dupF) r.st='repetida no arquivo';
      else if(old){ r.old=old; if(mergeItem(old,it,0)) r.st='já existe, com dados diferentes: marque para atualizar'; else { r.st='já está no cofre'; r.no=true; } }
      r.ok=!r.st; return r; }); err.textContent=''; draw(); };
  const count=()=>{ const s=rows.filter(r=>r.ok), up=s.filter(r=>r.old).length, nw=s.length-up; goBtn.disabled=!s.length||busy;
    goBtn.textContent=s.length?[nw?`Importar ${nw}`:'',up?`${nw?'atualizar':'Atualizar'} ${up}`:''].filter(Boolean).join(' e '):'Importar'; };
  const draw=()=>{
    prev.innerHTML=''; count(); if(!rows.length) return;
    const nn=rows.filter(r=>!r.st).length, ex=rows.filter(r=>r.old).length;
    const tb=h('tbody');
    rows.forEach(r=>{ const it=r.it, cb=h('input',{type:'checkbox',disabled:!!r.no,'aria-label':'Importar '+it.name,onchange:e=>{ r.ok=e.target.checked; count(); }}); cb.checked=r.ok;
      const inp=(k,cls)=>h('input',{value:it[k],class:cls||'',oninput:e=>{ it[k]=e.target.value; if(k==='name'&&r.st==='sem nome'&&it.name){ r.st=''; r.no=false; r.ok=true; draw(); } }});
      const n=it.fields.length+(it.otp?1:0)+(it.recEmail?1:0)+(it.notes?1:0), sp=it.space||space;
      tb.append(h('tr',{},h('td',{},cb),h('td',{},avatar(it)),
        h('td',{},inp('name'),h('div',{class:'small muted'},`${sp==='prof'?'💼 Profissional':'👤 Pessoal'} · ${CAT_NAME[it.cat||autoCat(it)]}${n?` · +${n} dado${n>1?'s':''}`:''}`),
          r.st?h('div',{class:'small',style:'color:var(--warn)'},r.st):null,(it.warn||[]).length?h('div',{class:'small',style:'color:var(--warn)'},'⚠️ '+it.warn.join('; ')):null),
        h('td',{class:'small'},ids(it).map(x=>x[1]).join(' · ')||'—'),h('td',{},inp('pass','mono')))); });
    prev.append(h('p',{class:'small'},`Encontrei ${rows.length}: ${nn} nova${nn!==1?'s':''}${ex?`, ${ex} que já existe${ex!==1?'m':''}`:''}. Confira antes de importar:`),
      h('div',{style:'overflow:auto'},h('table',{class:'imp'},h('thead',{},h('tr',{},...['','','Nome','Login','Senha'].map(t=>h('th',{},t)))),tb)));
  };
  const autoCat=it=>{ const tem=l=>it.fields.some(x=>x.label===l); return tem('Número do cartão')||tem('CVV')?'cartoes':tem('Órgão emissor')||tem('Número')?'documentos':tem('Agência')?'banco':autoCatSite(it); };
  const autoCatSite=it=>guessCat(domainOf(it.url))||(guessFromName(it.name)||[])[1]||'outros';
  const fileIn=h('input',{type:'file',accept:'.xlsx,.csv,.tsv,.txt',class:'hidden',onchange:async e=>{ const f=e.target.files[0]; e.target.value=''; if(f) load(f); }});
  const load=async f=>{ try{ setRows(await readTableFile(f)); prev.scrollIntoView({block:'nearest'}); }catch(ex){ rows=[]; draw(); err.textContent=ex.message||'Não consegui ler esse arquivo.'; } };
  const ta=h('textarea',{rows:6,'aria-label':'Texto para importar',placeholder:`Cole linhas copiadas do Excel ou Google Planilhas (com o cabeçalho), ou uma nota do Keep:\n\nNetflix - meuemail@gmail.com - minhaSenha123\nSteam: usuario123 senha456`,oninput:()=>{
    const t=ta.value; if(!t.trim()){ rows=[]; draw(); return; }
    const tab=/[\t;,]/.test(t.split('\n',1)[0])?tableItems(readCsv(t)):null;
    setRows(tab||parseImport(t).map(e=>{ const it={name:e.name,url:e.url,email:'',login:'',cpf:'',recEmail:'',otp:'',pass:e.pass,notes:e.notes,cat:'',space:'',fav:false,fields:[],warn:[]}; const k=classifyId(e.user); if(k) it[k]=k==='cpf'?fmtCpf(e.user.replace(/\D/g,'')):e.user.trim(); return it; })); }});
  const goBtn=h('button',{class:'btn primary',disabled:true,onclick:async()=>{
    const sel=rows.filter(r=>r.ok&&!r.no&&(r.it.name||r.it.url)); if(!sel.length||busy) return;
    busy=true; goBtn.disabled=true; goBtn.innerHTML='<span class="spinner"></span> Criptografando…';
    try{
      const now=Date.now(), news=[], ups=[];
      for(const r of sel){ const {warn,...d}=r.it; d.space=d.space||space; 
        if(r.old){ const cur=ITEMS.find(x=>x.id===r.old.id), n=cur&&mergeItem(cur,r.it,now); if(n) ups.push(n); }
        else news.push(Object.assign(d,{id:r.id,cat:d.cat||autoCat(d),img:'',history:[],created:now,updated:now,passChanged:now})); }
      const payload=[]; for(const it of news){ const {id,...data}=it, d=await seal(KEY,data); if(d.length>49000) throw new Error(`"${it.name}" tem texto demais. Encurte as notas.`); payload.push({id,d}); }
      if(payload.length){ await api.saveMany(payload); MUT++; payload.forEach(p=>CIPHER.set(p.id,p.d)); pwaStore(); ITEMS.push(...news); }
      for(const n of ups){ await persist(n); ITEMS[ITEMS.findIndex(x=>x.id===n.id)]=n; }
      m.close(); render();
      toast([news.length?`${news.length} importada(s)`:'',ups.length?`${ups.length} atualizada(s)`:''].filter(Boolean).join(' e ')+' ✔ Agora apague o arquivo ou a nota!',{label:'Ok',run(){}});
    }catch(e){ err.textContent='Erro: '+e.message; busy=false; count(); }
  }},'Importar');
  const step=(t,...k)=>h('div',{class:'sec'},h('h3',{},t),...k);
  const body=h('div',{},
    first?h('p',{},'🎉 Cofre criado! Quer trazer suas senhas de uma vez?'):null,
    step('1. Baixe o modelo',h('p',{class:'small muted'},'Planilha com todas as colunas: login, 2FA, banco, cartão, documento… Preencha só o que usar. As instruções vão na segunda aba.'),
      h('div',{class:'row wrap'},h('button',{class:'btn',onclick:()=>{ try{ saveBlob(templateXlsx(),'modelo-cofre.xlsx'); toast('Modelo baixado ✔'); }catch{ toast('Download bloqueado: use "Copiar colunas"'); } }},'⬇ Baixar modelo (Excel)'),
        h('button',{class:'btn ghost',onclick:()=>copy(COLS.map(c=>c[0]).join('\t'),'Colunas copiadas: cole na célula A1 do Google Planilhas')},'Copiar colunas'))),
    step('2. Traga de volta',h('div',{class:'row wrap',style:'margin-bottom:10px'},h('button',{class:'btn primary',onclick:()=>fileIn.click()},'📂 Escolher planilha'),fileIn,h('span',{class:'small muted'},'Também aceita o CSV do Chrome e do Bitwarden')),
      ta,h('label',{class:'f'},'Quando a linha não disser o espaço, guardar em'),spSeg),
    err,prev,
    h('p',{class:'small',style:'color:var(--warn)'},'O arquivo é lido só neste aparelho. Ele mostra as senhas abertas: depois de importar, apague o arquivo (ou a nota do Keep) e esvazie a lixeira.'));
  const m=modal({title:'Importar em lote',wide:true,body,foot:[h('button',{class:'btn ghost',onclick:()=>m.close()},first?'Agora não':'Cancelar'),goBtn]});
  body.addEventListener('dragover',e=>e.preventDefault()); body.addEventListener('drop',e=>{ e.preventDefault(); const f=e.dataTransfer.files[0]; if(f) load(f); });
}

/* ---------- Saúde das senhas ---------- */
async function sha1Hex(s){ const b=await crypto.subtle.digest('SHA-1',TE.encode(s)); return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase(); }
function openHealth(){
  const inf=analyze();
  const SC=inSpace(), weak=SC.filter(i=>inf[i.id].weak), reused=SC.filter(i=>inf[i.id].reused), old=SC.filter(i=>inf[i.id].old), noPass=SC.filter(i=>!i.pass);
  const total=SC.length||1;
  const score=Math.round(100*(1-(new Set([...weak,...reused].map(i=>i.id)).size)/total));
  const listOf=(arr,why)=>arr.length?h('div',{},...arr.map(it=>h('div',{class:'card',style:'margin-top:6px',onclick:()=>{m.close();openEdit(it);}},avatar(it),h('div',{class:'info'},h('div',{class:'nm'},it.name),h('div',{class:'sub'},why(it))),h('span',{class:'btn small'},'Trocar')))):h('p',{class:'muted small'},'Nenhuma 🎉');
  const pwnBox=h('div');
  const pwnBtn=h('button',{class:'btn',onclick:async()=>{
    pwnBtn.disabled=true; pwnBtn.innerHTML='<span class="spinner"></span> Verificando…';
    const hit=[]; const cache={};
    try{
      for(const it of SC){ if(!it.pass) continue;
        const hx=await sha1Hex(it.pass), pre=hx.slice(0,5), suf=hx.slice(5);
        if(!cache[pre]) cache[pre]=await fetch('https://api.pwnedpasswords.com/range/'+pre,{headers:{'Add-Padding':'true'}}).then(r=>r.text());
        const line=cache[pre].split('\n').find(l=>l.startsWith(suf));
        if(line){ const n=+line.split(':')[1]; if(n>0) hit.push([it,n]); }
      }
      pwnBox.innerHTML='';
      pwnBox.append(hit.length?listOf(hit.map(x=>x[0]), it=>{ const n=hit.find(x=>x[0]===it)[1]; return `apareceu ${n.toLocaleString('pt-BR')}× em vazamentos`; }):h('p',{class:'small',style:'color:var(--ok)'},'✔ Nenhuma das suas senhas aparece em vazamentos conhecidos.'));
      pwnBtn.textContent='Verificar de novo';
    }catch(e){ pwnBox.textContent='Não consegui consultar agora: '+e.message; pwnBtn.textContent='Tentar de novo'; }
    pwnBtn.disabled=false;
  }},'Verificar vazamentos');
  const m=modal({title:'Saúde das senhas'+(PREFS.space==='prof'?' · Profissional':PREFS.space==='pessoal'?' · Pessoal':''),body:h('div',{},
    h('div',{class:'stats'},
      h('div',{class:'stat'},h('div',{class:'n',style:`color:${score>=80?'var(--ok)':score>=50?'var(--warn)':'var(--bad)'}`},score+'%'),h('div',{class:'small muted'},'nota geral')),
      h('div',{class:'stat'},h('div',{class:'n'},weak.length),h('div',{class:'small muted'},'fracas')),
      h('div',{class:'stat'},h('div',{class:'n'},reused.length),h('div',{class:'small muted'},'repetidas')),
      h('div',{class:'stat'},h('div',{class:'n'},old.length),h('div',{class:'small muted'},'+1 ano sem trocar'))),
    h('div',{class:'sec'},h('h3',{},'🔴 Fracas'),listOf(weak,it=>strength(it.pass).label)),
    h('div',{class:'sec'},h('h3',{},'🟠 Repetidas'),h('p',{class:'small muted',style:'margin:0'},'Se um site vaza, todos com a mesma senha ficam expostos.'),listOf(reused,it=>'igual a: '+ITEMS.filter(x=>x.pass===it.pass&&x.id!==it.id).map(x=>x.name).join(', '))),
    h('div',{class:'sec'},h('h3',{},'🟡 Antigas'),listOf(old,it=>'trocada '+fmtAge(it.passChanged||it.created))),
    noPass.length?h('div',{class:'sec'},h('h3',{},'⚪ Sem senha preenchida'),listOf(noPass,()=>'só usuário')):null,
    h('div',{class:'sec'},h('h3',{},'🕵️ Vazamentos (Have I Been Pwned)'),
      h('p',{class:'small muted'},'Confere se suas senhas aparecem em vazamentos públicos. Só os 5 primeiros caracteres do "hash" da senha saem do aparelho — a senha nunca é enviada.'),
      pwnBtn,pwnBox))});
}

/* ---------- Backup automático ---------- */
const BKP_KEY='cofre_bkp';
function bkpInfo(){ try{ return JSON.parse(localStorage.getItem(BKP_KEY)||'{}'); }catch{ return {}; } }
function bkpSet(o){ try{ localStorage.setItem(BKP_KEY,JSON.stringify(Object.assign(bkpInfo(),o))); }catch{} }
async function bkpTick(){ // em 2º plano, no máximo 1 consulta por dia; quem decide se já faz 7 dias é o servidor
  const b=bkpInfo(); if(!KEY||navigator.onLine===false||(!b.erro&&Date.now()-(b.visto||0)<20*36e5)) return;
  try{ const r=await api.backupAuto(); bkpSet({visto:Date.now(),quando:r.quando||null,itens:r.itens,erro:''}); }
  catch(e){ if(e.offline||e.code==='TOKEN') return; bkpSet({erro:e.message||String(e)}); if(!b.erro) toast('⚠️ O backup automático falhou',{label:'Ver',run:()=>openSettings('bkp')}); }
}
function bkpPanel(){
  const box=h('div'), draw=()=>{ box.innerHTML=''; const b=bkpInfo(), d=b.quando?daysAgo(Date.parse(b.quando)):null;
    box.append(h('p',{class:'small',style:d!=null&&d<=10&&!b.erro?'color:var(--ok)':''},b.quando?`${b.erro?'⚠️':'✔'} Última cópia: ${new Date(b.quando).toLocaleDateString('pt-BR')} (${fmtAge(Date.parse(b.quando))})${b.itens?`, ${b.itens} itens`:''}`:'Ainda não há cópia. A primeira é feita sozinha quando você usar o cofre com internet.'));
    if(b.erro) box.append(h('p',{class:'small',style:'color:var(--bad)'},'Último erro: '+b.erro));
    box.append(h('p',{class:'small muted'},'Uma vez por semana de uso, o cofre inteiro é copiado, ainda criptografado, para a planilha "Cofre - backups" no seu Drive. Ficam as 8 últimas cópias.'));
    if(PWA){ box.append(h('p',{class:'small muted'},'Para ver ou restaurar uma cópia, use o link do Google.')); return; }
    const go=h('button',{class:'btn',onclick:async()=>{ go.disabled=true; go.innerHTML='<span class="spinner"></span> Copiando…'; try{ if(PENDING.size) await flush(); if(PENDING.size) throw new Error('ainda há alterações sem salvar'); const r=await api.backupAgora(); bkpSet({visto:Date.now(),quando:r.quando||null,itens:r.itens,erro:''}); toast(r.vazio?'O cofre está vazio: nada para copiar':r.igual?'Nada mudou desde a última cópia ✔':'Backup feito e conferido ✔'); }catch(e){ toast('Não consegui: '+e.message); } draw(); }},'Fazer backup agora');
    box.append(h('div',{class:'row wrap'},go,h('button',{class:'btn',onclick:()=>openBackups()},'Ver e restaurar'))); };
  draw(); return box;
}
function bkpNome(n){ const m=n.match(/^(\d+)-(\d+)-(\d+) (\d+)h(\d+)/); return m?`${m[3]}/${m[2]}/${m[1]} às ${m[4]}:${m[5]}`:n; }
async function openBackups(){
  const box=h('div',{},h('span',{class:'spinner'})), foot=h('div',{class:'row',style:'margin-left:auto'});
  const m=modal({title:'🛟 Backups',wide:true,body:box,foot:[foot]});
  const lista=async()=>{ foot.innerHTML=''; box.innerHTML='<span class="spinner"></span>';
    try{ const r=await api.listarBackups(); box.innerHTML='';
      box.append(h('p',{class:'small muted'},r.lista.length?'Abra uma cópia para ver o que ela tem de diferente do cofre de hoje. Nada muda sem você confirmar.':'Ainda não há cópias.'));
      r.lista.forEach(b=>box.append(h('div',{class:'orgrow'},h('div',{class:'grow'},h('div',{style:'font-weight:600'},bkpNome(b.nome)),h('div',{class:'small muted'},b.itens+' itens')),h('button',{class:'btn',onclick:()=>abrir(b)},'Abrir'))));
      if(r.url) box.append(h('p',{class:'small'},h('a',{href:r.url,target:'_blank',rel:'noopener'},'Abrir a planilha de backups no Drive ↗'))); }
    catch(e){ box.innerHTML=''; box.append(h('p',{class:'err'},'Erro: '+e.message)); } };
  const abrir=async b=>{ box.innerHTML='<span class="spinner"></span>';
    try{ const c=await api.lerBackup(b.nome); if(c.meta.check===META.check) return ver(b,c,KEY);
      // cópia de antes de uma troca de senha mestra: abre com a senha daquela época
      const pw=h('input',{type:'password',autocomplete:'off','aria-label':'Senha mestra antiga'}), er=h('div',{class:'err'});
      const go=h('button',{class:'btn primary',onclick:async()=>{ go.disabled=true; er.textContent=''; try{ const k=await keyFromRaw(await deriveRaw(pw.value,unb64(c.meta.salt.slice(2)),Number(c.meta.iter))); try{ if((await unseal(k,c.meta.check)).ok!=='cofre') throw 0; }catch{ throw new Error('Essa não era a senha mestra dessa cópia.'); } await ver(b,c,k); }catch(e){ er.textContent=e.message; go.disabled=false; } }},'Abrir');
      box.innerHTML=''; box.append(h('p',{},'Essa cópia é de antes de você trocar a senha mestra. Digite a senha mestra antiga:'),pw,er,go); pw.focus();
    }catch(e){ box.innerHTML=''; box.append(h('p',{class:'err'},'Erro: '+e.message)); } };
  const chave=x=>JSON.stringify([...['name','url','email','login','cpf','recEmail','pass','otp','notes','cat'].map(k=>x[k]||''),spaceOf(x),(x.fields||[]).map(f=>[f.label,f.value])]);
  const ver=async(b,c,k)=>{
    let ruins=0; const its=(await Promise.all(c.items.map(async r=>{ try{ return migrate(Object.assign(await unseal(k,r.d),{id:r.id})); }catch{ ruins++; return null; } }))).filter(x=>x&&!x.deleted);
    const rows=[]; its.forEach(x=>{ const a=ITEMS.find(i=>i.id===x.id); if(!a) rows.push({x,st:TRASH.some(t=>t.id===x.id)?'está na lixeira hoje':'não existe mais no cofre',ok:true}); else if(chave(a)!==chave(x)) rows.push({x,a,st:a.pass!==x.pass?'a senha é diferente da de hoje':'tem dados diferentes dos de hoje',ok:false}); });
    box.innerHTML=''; box.append(h('p',{},`Cópia de ${bkpNome(b.nome)}: ${its.length} senhas, ${its.length-rows.length} iguais às de hoje.`+(ruins?` ${ruins} não puderam ser lidas.`:'')));
    const go=h('button',{class:'btn primary',onclick:async()=>{ go.disabled=true; const now=Date.now(); let n=0;
      for(const r of rows.filter(r=>r.ok)){ const a=ITEMS.find(i=>i.id===r.x.id), next=Object.assign({},r.x,{updated:now});
        if(a&&a.pass&&a.pass!==next.pass){ next.history=[{p:a.pass,d:a.passChanged||now},...(a.history||[])].slice(0,10); next.passChanged=now; } // a senha de hoje fica no histórico
        await persist(next); TRASH=TRASH.filter(t=>t.id!==next.id); const i=ITEMS.findIndex(z=>z.id===next.id); if(i>=0) ITEMS[i]=next; else ITEMS.push(next); n++; }
      m.close(); render(); toast(`${n} senha(s) restaurada(s) ✔`); }});
    const cont=()=>{ const n=rows.filter(r=>r.ok).length; go.disabled=!n; go.textContent=n?`Restaurar ${n}`:'Restaurar'; };
    if(!rows.length) box.append(h('p',{style:'color:var(--ok)'},'✔ Nada para restaurar.'));
    else { box.append(h('p',{class:'small muted'},'Marque o que quer trazer de volta. As que você apagou já vêm marcadas.'));
      rows.forEach(r=>{ const cb=h('input',{type:'checkbox','aria-label':'Restaurar '+r.x.name,onchange:e=>{ r.ok=e.target.checked; cont(); }}); cb.checked=r.ok;
        box.append(h('label',{class:'orgrow',style:'cursor:pointer'},cb,avatar(r.x),h('div',{class:'grow',style:'min-width:0'},h('div',{style:'font-weight:600'},r.x.name),h('div',{class:'small muted'},[(ids(r.x)[0]||[])[1],r.st].filter(Boolean).join(' · '))))); }); cont(); }
    foot.innerHTML=''; foot.append(h('button',{class:'btn ghost',onclick:lista},'Voltar')); if(rows.length) foot.append(go);
  };
  lista();
}

/* ---------- Kit de emergência ---------- */
function kitFolha(link){
  const lin=t=>h('div',{class:'lin'},t,h('i')), qr=qrCanvas(link,300); qr.setAttribute('aria-label','QR code do link do Cofre');
  return h('div',{class:'kit'},
    h('div',{class:'topo'},h('div',{style:'flex:1;min-width:0'},h('h1',{},'Kit de emergência do Cofre'),h('p',{},'Preencha à mão e guarde em casa, em lugar seguro. Impresso em '+new Date().toLocaleDateString('pt-BR')+'.'),
      h('p',{style:'font-weight:600;margin-top:10px'},'Link do Cofre (ou aponte a câmera para o QR code):'),h('p',{class:'url'},link)),qr),
    h('h2',{},'Escreva aqui, com caneta'),
    lin('Senha mestra:'),lin('Conta Google do Cofre:'),lin('Celular de recuperação dessa conta:'),lin('Códigos reserva do Google:'),h('div',{class:'lin'},h('i')),
    h('p',{style:'font-size:.9em;margin-top:8px'},'Os códigos reserva abrem sua conta Google se você ficar sem o celular. Pegue em myaccount.google.com → Segurança → Verificação em duas etapas → Códigos reserva.'),
    h('h2',{},'Para abrir o Cofre em qualquer aparelho'),
    h('ol',{},h('li',{},'Entre na conta Google anotada acima.'),h('li',{},'Abra o link ou o QR code desta folha.'),h('li',{},'Digite a senha mestra, respeitando maiúsculas, espaços e símbolos.')),
    h('h2',{},'Se algo der errado'),
    h('ul',{},h('li',{},'Perdi o celular ou o PC: abra o Cofre em outro aparelho → ⚙ → App no aparelho → Desconectar todos. Em Extensão do Chrome, toque em Gerar novo.'),
      h('li',{},'Apaguei uma senha: ⚙ → Lixeira (30 dias) ou ⚙ → Backup automático → Ver e restaurar.'),
      h('li',{},'A planilha "Cofre" sumiu: procure na lixeira do Google Drive (30 dias). As cópias ficam na planilha "Cofre - backups".')),
    h('div',{class:'kit-aviso'},h('b',{},'Sem a senha mestra, ninguém consegue abrir o Cofre: nem o Google, nem o backup. '),'Não fotografe nem digitalize esta folha preenchida. Se trocar a senha mestra, imprima outra e rasgue esta.'));
}
async function openKit(){
  const box=h('div',{},h('span',{class:'spinner'})), go=h('button',{class:'btn primary',disabled:true},'🖨 Imprimir');
  const m=modal({title:'🆘 Kit de emergência',wide:true,body:h('div',{},h('p',{class:'small muted'},'Imprima e só depois escreva a senha mestra, à mão. Assim ela não passa pela impressora nem fica em arquivo. O Cofre não preenche isso por você de propósito.'),box),foot:[h('button',{class:'btn ghost',onclick:()=>m.close()},'Fechar'),go]});
  try{ const link=(await api.getExtensionCode(false)).url.replace(/\/u\/\d+\//,'/'); box.innerHTML=''; box.append(kitFolha(link)); go.disabled=false;
    go.onclick=()=>{ let f=$('#kitFolha'); if(f) f.remove(); f=h('div',{id:'kitFolha'},kitFolha(link)); document.body.append(f); document.body.classList.add('imprimindo');
      const fim=()=>{ document.body.classList.remove('imprimindo'); f.remove(); }; window.addEventListener('afterprint',fim,{once:true}); window.print(); };
  }catch(e){ box.innerHTML=''; box.append(h('p',{class:'err'},'Erro: '+e.message)); }
}

/* ---------- Configurações ---------- */
function extCodeBox(){
  const box=h('div');
  const show=async renew=>{
    box.innerHTML=''; box.append(h('span',{class:'spinner'}));
    try{
      const r=await api.getExtensionCode(!!renew);
      const code='cofre1.'+btoa(JSON.stringify({u:r.url,t:r.token}));
      const ta=h('textarea',{rows:3,class:'mono small',readonly:true}); ta.value=code;
      box.innerHTML='';
      box.append(ta,h('div',{class:'row wrap',style:'margin-top:8px'},
        h('button',{class:'btn primary',onclick:()=>copy(code,'Código de conexão copiado',true)},'Copiar código'),
        h('button',{class:'btn ghost danger',onclick:()=>{ if(confirm('Gerar um código novo? As extensões já conectadas vão parar de funcionar até você colar o novo código nelas.')) show(true); }},'Gerar novo (desconecta os outros)')));
    }catch(e){ box.innerHTML=''; box.append(h('p',{class:'small',style:'color:var(--bad)'},'Erro: '+e.message+' — você atualizou o Código.gs e publicou nova versão?')); }
  };
  box.append(h('button',{class:'btn',onclick:()=>show(false)},'Mostrar código de conexão'));
  return box;
}
function openSettings(focus){
  const extBox=extCodeBox();
  const lockSel=h('select',{onchange:e=>{PREFS.lockMin=+e.target.value;savePrefs();toast('Salvo');}},...[[2,'2 minutos'],[5,'5 minutos'],[10,'10 minutos'],[30,'30 minutos'],[60,'1 hora'],[0,'Nunca (não recomendado)']].map(([v,t])=>h('option',{value:v},t)));
  lockSel.value=PREFS.lockMin;
  const sheetLink=h('span');
  api.getSheetUrl().then(u=>{ if(u) sheetLink.append(h('a',{href:u,target:'_blank',rel:'noopener'},'Abrir a planilha no Drive ↗')); }).catch(()=>{});
  const m=modal({title:'Configurações',body:h('div',{},
    h('div',{class:'sec',style:'margin-top:6px;border-top:0;padding-top:0'},h('h3',{},'🎨 Aparência'),lookPanel()),
    h('h3',{style:'margin:18px 0 0;font-size:15px'},'🔒 Segurança'),
    h('label',{class:'f'},'Bloquear automaticamente após inatividade'),lockSel,
    PWA?h('div',{class:'sec',id:'secApp'},h('h3',{},'📲 App instalado'),appPanel()):h('div',{class:'sec',id:'secApp'},h('h3',{},'📲 App no aparelho'),h('p',{class:'small muted'},'Ícone próprio, tela cheia, abre na hora, funciona sem internet e com a digital.'),appCodeBox()),
    h('div',{class:'sec',id:'secPin'},h('h3',{},'⚡ Desbloqueio rápido com PIN'),pinPanel()),
    h('div',{class:'sec',id:'secBkp'},h('h3',{},'🛟 Backup automático'),bkpPanel()),
    h('div',{class:'sec'},h('h3',{},'🆘 Kit de emergência'),h('p',{class:'small muted'},'Uma folha para imprimir e guardar em casa: link, passos para recuperar o cofre e espaço para escrever a senha mestra à mão.'),PWA?h('p',{class:'small'},'Imprima pelo link do Google.'):h('button',{class:'btn',onclick:()=>{m.close();openKit();}},'Abrir e imprimir')),
    h('div',{class:'sec'},h('h3',{},'🗑 Lixeira'),h('p',{class:'small muted'},`${TRASH.length} item(ns). O que você exclui fica 30 dias antes de sumir.`),h('button',{class:'btn',onclick:()=>{m.close();openTrash();}},'Abrir lixeira')),
    h('div',{class:'sec'},h('h3',{},'📥 Importar em lote'),h('p',{class:'small muted'},'Baixe a planilha modelo, preencha e traga tudo de uma vez. Também aceita texto do Keep e CSV do Chrome.'),h('button',{class:'btn',onclick:()=>{m.close();openImport();}},'Abrir importação e modelo')),
    h('div',{class:'sec'},h('h3',{},'👤 Pessoal e 💼 Profissional'),h('p',{class:'small muted'},'Separe de uma vez as senhas que já estão no cofre.'),h('button',{class:'btn',onclick:()=>{m.close();openOrganize();}},'Separar senhas')),
    h('div',{class:'sec'},h('h3',{},'🎲 Gerador de senhas'),h('p',{class:'small muted'},'Gere uma senha sem salvar nada (ex.: pra Wi-Fi).'),generatorPanel()),
    h('div',{class:'sec'},h('h3',{},'🔑 Trocar senha mestra'),h('p',{class:'small muted'},'Recriptografa tudo com a nova senha.'),PWA?h('p',{class:'small'},'Por segurança, isso só é feito pelo link do Google.'):h('button',{class:'btn',onclick:()=>{m.close();openChangeMaster();}},'Trocar senha mestra')),
    PWA?null:h('div',{class:'sec'},h('h3',{},'🧩 Extensão do Chrome (preencher no PC)'),
      h('p',{class:'small muted'},'Gere o código de conexão e cole na extensão, uma vez em cada PC. Ela preenche os logins e pergunta se quer salvar os novos. O código não abre as senhas: sem a senha mestra ninguém lê nada. Se perder um PC, gere um código novo e os antigos param de funcionar.'),
      extBox),
    h('div',{class:'sec'},h('h3',{},'📤 Exportar'),h('p',{class:'small muted'},'Gera um CSV com tudo em texto aberto (para levar ao Bitwarden, Google Senhas etc.). Cuidado onde vai colar.'),h('button',{class:'btn',onclick:()=>{m.close();openExport();}},'Exportar CSV')),
    h('div',{class:'sec'},h('h3',{},'📊 Planilha'),h('p',{class:'small muted'},'Na planilha só aparece texto embaralhado (v1.xxxx).'),sheetLink),
    h('p',{class:'small muted',style:'margin-top:18px'},'Atalhos: comece a digitar para buscar · Enter abre o 1º resultado · + nova senha · Esc fecha · Ctrl+Enter salva'))});
  paintIcons(m.dlg);
  if(focus==='bkp') setTimeout(()=>m.dlg.querySelector('#secBkp').scrollIntoView({block:'center'}),60);
  if(focus==='app') setTimeout(()=>m.dlg.querySelector('#secApp').scrollIntoView({block:'center'}),60);
  if(focus==='pin') setTimeout(()=>{ const el=m.dlg.querySelector('#secPin'); el.scrollIntoView({block:'center'}); const i=el.querySelector('input'); if(i) i.focus(); },60);
}
function openChangeMaster(){
  const a=h('input',{type:'password',autocomplete:'current-password'}), b=h('input',{type:'password',autocomplete:'new-password'}), c=h('input',{type:'password',autocomplete:'new-password'});
  const meter=h('i'), lbl=h('div',{class:'small muted'}); b.addEventListener('input',()=>paintMeter(meter,lbl,b.value));
  const err=h('div',{class:'err'});
  const go=h('button',{class:'btn primary',onclick:async()=>{
    err.textContent='';
    try{ const k=await deriveKey(a.value,unb64(META.salt.slice(2)),Number(META.iter)); await unseal(k,META.check); }catch{ err.textContent='Senha atual incorreta.'; return; }
    if(b.value.length<10||strength(b.value).score<2){ err.textContent='Nova senha fraca demais.'; return; }
    if(b.value!==c.value){ err.textContent='As novas senhas não batem.'; return; }
    go.disabled=true; go.innerHTML='<span class="spinner"></span> Recriptografando…';
    try{
      const salt=crypto.getRandomValues(new Uint8Array(16));
      const nraw=await deriveRaw(b.value,salt,ITER), nk=await keyFromRaw(nraw);
      const meta={v:'1',salt:'s.'+b64(salt),iter:String(ITER),check:await seal(nk,{ok:'cofre'})};
      if(PENDING.size) await flush();
      const rows=[]; for(const it of ITEMS.concat(TRASH)){ const {id,...d}=it; rows.push({id,d:await seal(nk,d)}); }
      await api.replaceAll(meta,rows);
      KEY=nk; RAW=nraw; META=meta; CIPHER.clear(); rows.forEach(r=>CIPHER.set(r.id,r.d)); pinClear(); bioClear(); m.close(); toast('Senha mestra trocada ✔');
    }catch(e){ err.textContent='Erro: '+e.message; go.disabled=false; go.textContent='Trocar'; }
  }},'Trocar');
  const m=modal({title:'Trocar senha mestra',body:h('div',{},h('label',{class:'f'},'Senha mestra atual'),a,h('label',{class:'f'},'Nova senha mestra'),b,h('div',{class:'meter'},meter),lbl,h('label',{class:'f'},'Repita a nova'),c,err),foot:[go]});
  a.focus();
}
function openExport(){
  if(!confirm('O CSV mostra TODAS as senhas em texto aberto. Continuar?')) return;
  const q=s=>'"'+String(s||'').replace(/"/g,'""')+'"';
  const extra=i=>[i.notes,...(i.fields||[]).map(x=>x.label+': '+x.value),i.recEmail?'E-mail de recuperação: '+i.recEmail:''].filter(Boolean).join('\n');
  const csv=['name,url,username,password,totp,note,category,email,login,cpf,recovery_email,space'].concat(ITEMS.map(i=>[i.name,fullUrl(i.url),i.email||i.login||i.cpf,i.pass,i.otp,extra(i),i.cat,i.email,i.login,i.cpf,i.recEmail,spaceOf(i)].map(q).join(','))).join('\n');
  const ta=h('textarea',{rows:12,class:'mono small',readonly:true}); ta.value=csv;
  const m=modal({title:'Exportar CSV',wide:true,body:h('div',{},h('p',{class:'small muted'},'Formato aceito pelo Bitwarden, Proton Pass e Google Senhas.'),ta),
    foot:[h('button',{class:'btn',onclick:()=>{ try{ const a=h('a',{href:URL.createObjectURL(new Blob([csv],{type:'text/csv'})),download:'cofre-senhas.csv'}); document.body.append(a); a.click(); a.remove(); }catch{ toast('Download bloqueado: copie o texto'); } }},'Baixar arquivo'),
          h('button',{class:'btn primary',onclick:()=>copy(csv,'CSV copiado',true)},'Copiar tudo')]});
}

boot();
