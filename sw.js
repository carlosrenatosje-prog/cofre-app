/* Guarda o app no aparelho: abre na hora e sem internet. 94f04f6e86 muda a cada publicação. */
const V='cofre-94f04f6e86', ICO='cofre-icones';
const SHELL=['./','app.css?v=94f04f6e86','pwa.js?v=94f04f6e86','app.js?v=94f04f6e86','manifest.webmanifest','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cofre-')&&k!==V&&k!==ICO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url); if(r.method!=='GET') return;
  if(u.origin===location.origin){
    if(r.mode==='navigate'&&u.pathname===new URL('./',location).pathname) e.respondWith(caches.open(V).then(c=>c.match('./')).then(x=>x||fetch(r)));
    else e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)));
  }else if(u.hostname==='cdn.jsdelivr.net'){
    e.respondWith(caches.open(ICO).then(async c=>{ const x=await c.match(u.href); if(x) return x; const n=await fetch(u.href,{mode:'cors',credentials:'omit'}); if(n.ok) c.put(u.href,n.clone()); return n; }));
  }
});
