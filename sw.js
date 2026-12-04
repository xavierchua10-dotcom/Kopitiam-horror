/* Newest files when online, saved copy when offline. */
const CACHE='lastorder-202611301410';
const FILES=['./','index.html','explore.html','style.css','game.js','core.js','shop.js','people.js','world.js','fx.js','story.js','cine.js','day1.js','controls.js','bridge.js','look.js','dressing.js','pc.js','tex.js','tex/wall.jpg','tex/floor.jpg','tex/road.jpg','tex/tile.jpg','tex/shutter.jpg','tex/wood.jpg','tex/wallout.jpg','tex/ceil.jpg','tex/kaki.jpg','tex/roof.jpg','tex/wallclean.jpg','tex/ceilclean.jpg','tex/boardraw.jpg','tex/facewin.jpg','tex/parapet.jpg','tex/altar.jpg','tex/counter_front.jpg','tex/counter_top.jpg','tex/reg_base.jpg','tex/reg_body.jpg','tex/biscuits.jpg','tex/stove.png','tex/marble.jpg','tex/steel.jpg','tex/stool_dirt.png','tex/counter_edge.jpg','tex/menuboard.jpg','tex/blood_palms.png','tex/blood_jiuming.png','tex/doorpanel.jpg','tex/fabric.jpg','tex/family.jpg','tex/sign_pink.jpg','tex/sign_green.jpg','tex/sign_blue.jpg','tex/signraw.jpg','start.js','dev.js','day2.js','day3.js','day4.js','day4_red.js','day4_flash.js','day4_news.js','day4_run.js','day4_find.js','day5.js','close.js','store.js','sfx.js','watch.js','dread.js','shrine.js','fps.js','photo.png','photos/p1.png','photos/p2.png','photos/p3.png','photos/p4.png','photos/p5.png','sfx/forgotten_memories.mp3','sfx/title_theme.mp3','news0.jpg','cover.jpg','cards/title.jpg','cards/d1.jpg','cards/d2.jpg','cards/d3.jpg','cards/d4.jpg','cards/d5.jpg','news1.jpg','news2.jpg','three.module.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const u=new URL(r.url),key=new Request(u.origin+u.pathname);
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(key,c))}return res}).catch(()=>caches.match(key)));
});
