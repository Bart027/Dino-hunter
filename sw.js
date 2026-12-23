// Dit bestand blijft bij updates gelijk: de app vraagt eerst en vult daarna zelf de cache.
const CACHE="dinonest-app";
const FILES=["./","index.html","dino-nest-bonus-kids.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("dinonest-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Altijd eerst de opgeslagen versie: het spel start offline zonder te wachten op het netwerk.
self.addEventListener("fetch",e=>{
  const q=e.request;
  if(q.method!=="GET"||q.cache==="reload"||q.cache==="no-store")return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(q,{ignoreSearch:true}).then(r=>{
    if(r)return r;
    return fetch(q).catch(()=>q.mode==="navigate"?c.match("index.html").then(i=>i||c.match("./")).then(i=>i||new Response("Offline",{status:503})):new Response("",{status:503}));
  })));
});
