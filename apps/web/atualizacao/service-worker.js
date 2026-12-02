const CACHE='__MANI_CACHE__';
const URLS=__MANI_URLS__;
const APP=/^mani-[a-f0-9]{12}$/;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const existia=(await caches.keys()).includes(CACHE);
  try{await (await caches.open(CACHE)).addAll(URLS);await self.skipWaiting();}
  catch(erro){if(!existia)await caches.delete(CACHE);throw erro;}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // Uma versão anterior para assets de páginas ainda abertas. Pacotes UF separados.
  const antigas=(await caches.keys()).filter(k=>APP.test(k)&&k!==CACHE);
  await Promise.all(antigas.slice(0,-1).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  const path=new URL(e.request.url).pathname;
  if(path.startsWith('/dados/')||path.endsWith('.mani')){e.respondWith(fetch(e.request));return;}
  e.respondWith((async()=>{
    const atual=await caches.open(CACHE);
    if(e.request.mode==='navigate'){
      const r=await atual.match(URLS.includes(path)?path:'/index.html');
      return r?new Response(r.body,{status:200,headers:r.headers}):fetch(e.request);
    }
    const r=await atual.match(e.request);if(r)return r;
    for(const k of (await caches.keys()).filter(k=>APP.test(k)&&k!==CACHE)){
      const anterior=await (await caches.open(k)).match(e.request);if(anterior)return anterior;
    }
    return fetch(e.request);
  })());
});
