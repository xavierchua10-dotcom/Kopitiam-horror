/* DAY 4: the truth. Loader only; the parts are day4_red (the wrecked shop + fire), day4_flash (the opening, the shove, the transformation),
   day4_news (the news, the CCTV footage, the shutter), day4_run (the run home, the banging), day4_find (the search for the keepsakes, the strobe, the end). */
export default async function install(G){
const V=new URL(import.meta.url).search,S={G};
const mods=await Promise.all(['day4_red','day4_flash','day4_news','day4_run','day4_find'].map(n=>import('./'+n+'.js'+V)));
for(const m of mods)m.default(S);

/* one look for all of Day 4 (the dark grey of the search): no red cast anywhere. Lights, smoke and the screen glow lose their colour; the sky, fog and ambient light go fully neutral and dark
   (no more orange "sunset" fog in the crowbar part). Each colour remembers its source so this never compounds, and Day 5 gets the originals back. */
{const lum=c=>.3*c.r+.59*c.g+.11*c.b,
 part=K=>c=>{const l=lum(c);c.r+=(l-c.r)*K;c.g+=(l-c.g)*K;c.b+=(l-c.b)*K},
 flat=mx=>c=>{const l=Math.min(lum(c),mx);c.setRGB(l,l,l)};
 const gl=part(.65);
 let objs=[],ref=0;
 const collect=()=>{objs=[];G.scene.traverse(o=>{if(o.isAmbientLight||o.isHemisphereLight)objs.push([o.color,flat(1)]);else if(o.isLight)objs.push([o.color,gl]);else if(o.isSprite&&o.material&&o.material.color){const c=o.material.color;if(c.r>c.b*1.5&&!(c.r>.9&&c.g>.7))objs.push([c,gl])}});
  if(G.scene.fog)objs.push([G.scene.fog.color,flat(.012)]);if(G.scene.background&&G.scene.background.isColor)objs.push([G.scene.background,flat(.01)])};
 G.tick.push(dt=>{const on=/^d4_/.test(G.state);ref-=dt;if(ref<=0){ref=2;collect()}
  if(on){if(G.haze.style.opacity!=='0')G.haze.style.opacity=0;
   for(const [c,fn] of objs){const u=c.userData||(c.userData={});const h=c.getHex();if(u.d!==h){u.o=h;fn(c);u.d=c.getHex()}}}
  else for(const [c] of objs){const u=c.userData;if(u&&u.d!==undefined){if(c.getHex()===u.d)c.setHex(u.o);u.d=undefined}}});}
}
