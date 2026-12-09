/* KOPITIAM HORROR: loader. The game lives in the parts listed below (one topic each).
   Every part adds to one shared object, so they must be installed in this order. */
const V=new URL(import.meta.url).search,BUILD='202612091730';
const PARTS=['core','shop','people','world','fx','story','cine','day1','controls','bridge','look','tex','places','life','start','dev'];
const S={BUILD};
const mods=await Promise.all(PARTS.map(n=>import('./'+n+'.js'+V)));
for(const m of mods)await m.default(S);
