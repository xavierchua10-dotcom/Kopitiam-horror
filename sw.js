/* Heavy files (models, textures, sounds, pictures) open from the saved copy at once and refresh quietly in the background.
   Code (js, html, css) always asks the server first, so every new build shows up on the next open with nothing to reload. */
const ASSET='kh-assets-1',CODE='kh-code';   /* bump ASSET's number only to force-clear every saved heavy file */
const isAsset=p=>/\.(glb|jpe?g|png|webp|mp3|ogg|wav|m4a)$/i.test(p)||/three\.module\.min\.js$/.test(p);
self.addEventListener('install',()=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==ASSET&&n!==CODE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const key=new Request(u.origin+u.pathname),asset=isAsset(u.pathname);
  e.respondWith((async()=>{
    const c=await caches.open(asset?ASSET:CODE),hit=await c.match(key);
    const go=()=>fetch(key.url,{cache:'no-cache'}).then(res=>{
      if(res.ok&&res.status===200){const t=res.headers.get('etag');if(!(hit&&t&&t===hit.headers.get('etag')))c.put(key,res.clone()).catch(()=>{})}
      return res});
    if(asset&&hit){e.waitUntil(go().catch(()=>{}));return hit}
    try{return await go()}catch(_){return hit||Response.error()}
  })());
});
