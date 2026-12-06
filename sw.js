'use strict';
const CACHE='meine-lernwelt-v1.10.5';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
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
 const known=ASSETS.find(path=>absolute(path)===url.origin+url.pathname);
 if(known)return (await cache.match(absolute(known)))||fetch(event.request);
 return fetch(event.request);
 })());
});
