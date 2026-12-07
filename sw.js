'use strict';
const CACHE='meine-lernwelt-v1.20.17';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./sounds/dog.wav','./sounds/frog.wav','./sounds/cat.wav','./sounds/cow.wav','./sounds/bell.wav','./sounds/bird.wav','./sounds/fireworks.wav','./sounds/trumpet.mp3','./sounds/siren.mp3','./sounds/monkey.mp3','./sounds/violin.mp3','./sounds/clock.wav','./sounds/sneeze.wav','./sounds/toilet.wav','./sounds/elephant.mp3'];
const absolute=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(ASSETS.map(path=>new Request(absolute(path),{cache:'reload'})));await self.skipWaiting()}
 catch(err){await caches.delete(CACHE);throw err}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('meine-lernwelt-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const url=new URL(event.request.url);
 if(!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(event.request.mode==='navigate')return (await cache.match(absolute('./index.html')))||fetch(event.request);
 if(url.pathname===new URL('./zauberkarte.webp',self.registration.scope).pathname){const cached=await cache.match(absolute('./zauberkarte.webp'));if(cached)return cached;const res=await fetch(new Request(event.request,{cache:'reload'}));if(res.ok&&res.headers.get('content-type')?.startsWith('image/'))await cache.put(absolute('./zauberkarte.webp'),res.clone());return res;}
 const known=ASSETS.find(path=>absolute(path)===url.origin+url.pathname);
 if(known)return (await cache.match(absolute(known)))||fetch(event.request);
 return fetch(event.request);
 })());
});
