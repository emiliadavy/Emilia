const CACHE='goeasy-v25.4.10';
const ASSETS=['./study-tips259.js?v=2','./study-tips259.css?v=1','./companion257.js?v=2','./companion257.css?v=1','./companion257.webp','./companion257-mask.png?v=2','./companion257-accessories.png','./pronunciation258.js?v=2','./pronunciation256.js?v=2','./shared-a1.js?v=252','./review240.js?v=240','./placement260.js?v=1','./gate236.js?v=260','./voice224-ar.mp3','./voice224-de.mp3','./voice224-es.mp3','./voice224-fr.mp3','./voice224-hi.mp3','./voice224-it.mp3','./voice224-ja.mp3','./voice224-pt.mp3','./voice224-ru.mp3','./voice224-zh.mp3','./voice223-0.js','./voice223-1.js','./voice223-2.js','./voice223-3.js','./voice223-4.js','./voice223-5.js','./voice223-6.js','./foundations224.js?v=226','./pager219.js?v=239','./fit219.css?v=260','./reading219.js','./large-v214.css?v=218','./pron25-en-0.js?v=242','./pron25-en-1.js','./pron25-en-2.js','./pron25-ru-3.js','./pron25-ru-4.js','./pron25-ru-5.js','./pron25-it-6.js','./pron25-it-7.js','./pron25-de-8.js','./pron25-de-9.js','./pron25-es-10.js','./pron25-es-11.js','./pron25-fr-12.js','./pron25-fr-13.js','./pron25-pt-14.js','./pron25-pt-15.js','./pron25-hi-16.js','./pron25-hi-17.js','./pron25-ar-18.js','./pron25-ar-19.js','./pron25-zh-20.js','./pron25-ja-21.js','./pron25-ja-22.js','./stories24.js?v=215','./studio24.js?v=253','./studio24.css','./companion-footer-v23.js?v=221','./companion-footer-v23.css?v=213','./companions-v22.js','./companions-v22.css','./ugo-v22.webp','./yorkie-v21.js','./yorkie-v21.css','./yorkie-v21.webp','./avatars-v20.webp','./wardrobe-v20-extra.webp','./styles-v20.webp','./extra-v20.webp','./female-hair-v20.webp','./male-hair-v20.webp','./extra-wear-v20.webp','./upgrade-v20.js?v=226','./style-v20.css','./','./index.html','./app-v10.js?v=261','./coverage-v12.js','./wardrobe-v12-data.js','./upgrade-v12.js','./german-a1-v13.js?v=246','./smart-course-v14.js?v=237','./depth-v15.js?v=261','./profiles-v16.js?v=218','./profiles-v16.css','./japanese-v18-data.js','./aligned-v18.js','./upgrade-v18.js','./audio-v19.js?v=212','./mobile-v18.css','./style-v12.css','./avatar-v11.js','./avatar-v11.css','./depth-v10.js','./path-v10.css','./locales-v8.js','./avatar-v9.js','./universal-v9.js','./readable-v9.css','./mobile-v8.css','./french-a1-v7.js','./french-b1-v7.js','./french-b2-v7.js','./french-c1-v7.js','./cards-v5.css','./course-v5.js','./curriculum.js','./reading.js','./expanded-a1.js','./expanded-a2.js','./expanded-b1.js','./expanded-b2.js','./expanded-c1.js','./manifest-v6.webmanifest','./pulse-icon-180.png','./pulse-icon-192.png','./pulse-icon-512.png'];
const optional235=url=>/\/(?:voice22[34]-|pron25-)/.test(url)
const assets235=new Set(ASSETS.map(p=>new URL(p,self.location.href).href))
const reusable235=url=>assets235.has(url)&&(optional235(url)||/[?&]v=/.test(url))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await cache.addAll(ASSETS.filter(x=>!optional235(x)))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 for(const name of await caches.keys()){
  if(!name.startsWith('goeasy-')||name===CACHE)continue
  const old=await caches.open(name)
  for(const req of await old.keys()){
   if(!optional235(req.url)||!assets235.has(req.url)||await cache.match(req))continue
   const response=await old.match(req)
   if(response?.status===200)await cache.put(req,response).catch(()=>{})
  }
  await caches.delete(name)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||req.headers.has('range'))return
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE)
  if(reusable235(req.url)){
   const hit=await cache.match(req)
   if(hit)return hit
  }
  try{
   const res=await fetch(req)
   if(res.status===200&&assets235.has(req.url))await cache.put(req,res.clone()).catch(()=>{})
   return res
  }catch{
   return await cache.match(req)||(req.mode==='navigate'&&await cache.match('./index.html'))||Response.error()
  }
 })())
})
