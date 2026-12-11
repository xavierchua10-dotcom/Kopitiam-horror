/* KOPITIAM HORROR: loader. The game lives in the parts listed below (one topic each).
   Every part adds to one shared object, so they must be installed in this order. */
const V=new URL(import.meta.url).search,BUILD='202612112240';
const PARTS=['core','shop','people','world','fx','story','cine','day1','controls','bridge','look','tex','places','life','start','dev'];
const S={BUILD,LOCK:!/[?&]all/.test(location.search)};   /* LOCK: Day 1 ends at its end card; add ?all to chain on into Days 2-5 */
const el=id=>document.getElementById(id),btn=el('begin'),ld=p=>{const f=el('ldfill');if(f)f.style.width=p+'%';if(btn&&btn.dataset.ld)btn.textContent='Loading\u2026 '+Math.round(p)+'%'};
try{
  let n=0;const mods=await Promise.all(PARTS.map(x=>import('./'+x+'.js'+V).then(m=>{ld(++n/PARTS.length*60);return m})));
  let k=0;for(const m of mods){await m.default(S);ld(60+ ++k/PARTS.length*40)}
  try{const m=await import('./place.js'+V);await m.default(S)}catch(e){console.error('place',e)}   /* puts tables and stools where layout.json says */
  if(/[?&]edit=1/.test(location.search)){try{const m=await import('./editor.js'+V);m.default(S)}catch(e){console.error('editor',e)}}   /* cutscene editor: only with ?edit=1 */
  if(btn&&btn.dataset.ld){delete btn.dataset.ld;btn.disabled=false;if(/^Loading/.test(btn.textContent))btn.textContent='Tap to begin'}
  const b=el('ldbar');if(b)b.remove();
}catch(err){console.error(err);if(btn){delete btn.dataset.ld;btn.disabled=false;btn.textContent='Could not load. Tap to retry';btn.onclick=()=>location.reload()}}
