const CACHE='english-lab-v21';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./learning-addons.js?v=20','./dictionary-v20.js?v=20','./ru-word-game-v21.js?v=21','./video-catalog-v18.js?v=18','./arena-expansion.js?v=12','./reading-expansion.js?v=12','./learning-addons.css?v=12',...['A1','A2','B1','B2','C1','C2'].map(l=>'./data/vocab-'+l+'.json')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('english-lab-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const cloned=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',cloned)).catch(()=>{});}
      return response;
    }).catch(()=>caches.match('./index.html').then(response=>response||Response.error())));
    return;
  }
  event.respondWith(caches.match(request).then(response=>response||fetch(request)));
});
