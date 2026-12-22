/* Cofre instalado: conexão com a planilha + cópia criptografada no aparelho.
   Aqui nunca passa senha em texto aberto: só o texto embaralhado (v1.xxxx.yyyy). */
(()=>{
  const open=()=>new Promise((res,rej)=>{ const r=indexedDB.open('cofre_app',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('s'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); });
  let dbp=null; const db=()=>dbp||(dbp=open());
  const get=async k=>{ const d=await db(); return new Promise((res,rej)=>{ const q=d.transaction('s').objectStore('s').get(k); q.onsuccess=()=>res(q.result); q.onerror=()=>rej(q.error); }); };
  const put=async(k,v)=>{ const d=await db(); return new Promise((res,rej)=>{ const t=d.transaction('s','readwrite'); const s=t.objectStore('s'); v===undefined?s.delete(k):s.put(v,k); t.oncomplete=()=>res(); t.onerror=t.onabort=()=>rej(t.error); }); };
  const local=['localhost','127.0.0.1'].includes(location.hostname);
  const okUrl=u=>{ try{ const x=new URL(u); return (x.origin==='https://script.google.com'&&x.pathname.startsWith('/macros/s/'))||(local&&x.origin===location.origin); }catch{ return false; } };
  function parse(code){
    try{ const s=String(code).trim().replace(/^.*#c=/,'').replace(/^cofreapp1\./,''); const o=JSON.parse(atob(decodeURIComponent(s)));
      if(okUrl(o.u)&&/^[a-f0-9]{64}$/.test(o.t)) return {u:o.u,t:o.t}; }catch{}
    return null;
  }
  const P={
    conf:null, get, put, parse,
    async load(){
      this.conf=await get('conf')||null;
      const m=location.hash.match(/^#c=(.+)$/);
      if(m){ history.replaceState(null,'',location.pathname); // a chave some do endereço e do histórico
        const c=parse(m[1]);
        if(c && (!this.conf || (c.t!==this.conf.t && confirm('Conectar este aparelho de novo ao cofre com a chave deste link?\n\nSó aceite se foi você que abriu o link a partir do seu Cofre.')))) await this.connect(c);
      }
      return this.conf ? {state:await get('state')||null, pending:await get('pending')||[]} : null;
    },
    async connect(c){
      const antes=this.conf; this.conf=c;
      try{ const s=await this.call('sync'); if(!s.meta) throw new Error('O cofre ainda não foi criado.'); await put('state',s); await put('conf',c); if(navigator.storage&&navigator.storage.persist) navigator.storage.persist(); return s; }
      catch(e){ this.conf=antes; if(!antes) this.connectError=e.message; throw e; }
    },
    async forget(){ this.conf=null; await put('conf'); await put('state'); },
    async call(fn,args){
      let r, j; const ctl=new AbortController(), tm=setTimeout(()=>ctl.abort(),40000);
      try{ r=await fetch(this.conf.u,{method:'POST',credentials:'omit',signal:ctl.signal,body:JSON.stringify(Object.assign({fn,t:this.conf.t},args))}); j=await r.text(); }
      catch{ const e=new Error('Sem conexão com a planilha.'); e.offline=true; throw e; }
      finally{ clearTimeout(tm); }
      try{ j=JSON.parse(j); }catch{ const e=new Error('O Google não respondeu direito. Tente de novo daqui a pouco.'); e.offline=true; throw e; }
      if(!j.ok){ const e=new Error(j.error); e.code=j.code; throw e; }
      return j.r;
    },
  };
  window.COFRE_PWA=P;
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); P.install=e; document.dispatchEvent(new Event('cofre-install')); });
  window.addEventListener('appinstalled',()=>{ P.install=null; document.dispatchEvent(new Event('cofre-install')); });
})();
