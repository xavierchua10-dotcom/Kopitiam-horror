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
   /* no fire on Day 4: the flames and their light stay off (also lighter for the phone) */
   if(S.FIRE)for(const f of S.FIRE)if(f.visible)f.visible=false;if(S.FL2)for(const l of S.FL2)if(l.visible){l.intensity=0;l.visible=false}
   for(const [c,fn] of objs){const u=c.userData||(c.userData={});const h=c.getHex();if(u.d!==h){u.o=h;fn(c);u.d=c.getHex()}}}
  else for(const [c] of objs){const u=c.userData;if(u&&u.d!==undefined){if(c.getHex()===u.d)c.setHex(u.o);u.d=undefined}}});}

/* the search is in the dark: your torch comes on by itself, and a small button lets you switch it off/on */
{const T=G.torch;let want=true,drove=false;
 const btn=document.createElement('button');btn.id='torchbtn';btn.textContent='\u{1F526}';
 btn.style.cssText='position:fixed;right:calc(16px + env(safe-area-inset-right));top:78px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(242,181,49,.55);background:rgba(16,14,24,.6);color:#fff;font-size:20px;line-height:1;display:none;z-index:40;padding:0;-webkit-tap-highlight-color:transparent';
 const flip=e=>{e.stopPropagation();e.preventDefault();want=!want;btn.style.opacity=want?1:.45};
 btn.addEventListener('pointerdown',flip);document.body.appendChild(btn);
 G.tick.push(dt=>{const srch=/^d4_(find|atuk|driver)$/.test(G.state);
  btn.style.display=srch&&!document.body.classList.contains('cine')?'block':'none';
  if(srch){drove=true;const tg=want?22:0;T.intensity+=(tg-T.intensity)*Math.min(1,dt*6)}
  else if(drove){drove=false;T.intensity=0}})}
}
