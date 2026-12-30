const VERSION='2026.12.30-1';
const CACHE='guia-novato-'+VERSION;
const CORE=['./','index.html','data.js','logo.jpg','capa.jpg','j12.jpg','config.js','i18n.js','manifest.webmanifest','icons/icon-192.png','icons/apple-touch-180.png','icons/icon-512.png','icons/maskable-512.png','fotos/montagem-passos.jpg','fotos/mesa-perfeita.jpg'];
// cache:'reload' evita pegar arquivo velho do cache do navegador
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('guia-novato-')&&k!==CACHE&&k!==CACHE+'-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const FRESH=/(\/|index\.html|data\.js|i18n\.js|config\.js|sw\.js)$/;
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    if(req.mode==='navigate'||FRESH.test(url.pathname)){
      // página e dados: tenta a internet primeiro (até 3 s), senão usa o que está guardado
      e.respondWith(caches.open(CACHE).then(async c=>{
        const net=fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(req,r.clone());return r});
        const t=new Promise(res=>setTimeout(()=>res(null),3000));
        try{const r=await Promise.race([net,t]);if(r)return r}catch(err){}
        const hit=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):null);
        return hit||net}));
      return}
    e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(req,{ignoreSearch:true});
      const net=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}).catch(()=>hit);
      return hit||net}));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(CACHE+'-fonts').then(async c=>{const hit=await c.match(req);if(hit)return hit;
      try{const r=await fetch(req);c.put(req,r.clone());return r}catch(err){return new Response('',{status:504})}}));
  }
});
