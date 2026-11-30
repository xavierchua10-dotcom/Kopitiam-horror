/* DAY 4: the truth. Loader only; the parts are day4_red (the wrecked shop + fire), day4_flash (the opening, the shove, the transformation),
   day4_news (the news, the CCTV footage, the shutter), day4_run (the run home, the banging), day4_find (the search for the keepsakes, the strobe, the end). */
export default async function install(G){
const V=new URL(import.meta.url).search,S={G};
const mods=await Promise.all(['day4_red','day4_flash','day4_news','day4_run','day4_find'].map(n=>import('./'+n+'.js'+V)));
for(const m of mods)m.default(S);
}
