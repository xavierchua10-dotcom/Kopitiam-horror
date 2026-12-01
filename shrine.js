/* shrine.js: the little red shrine on the back wall (福 plaque, incense, red electric candles, oranges).
   The red glow and the plaque follow the shop's power, so in a blackout only the incense tips still glow. */
export default function install(G){
const T=G.THREE,S=G.scene;
const g=new T.Group();g.position.set(-2.2,0,-3.92);
const M=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0x000000});
const add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};
add(new T.BoxGeometry(1.0,.06,.66),M(0x5a1a12),0,.95,.24);
add(new T.BoxGeometry(.08,.95,.6),M(0x4a1510),-.42,.47,.24);add(new T.BoxGeometry(.08,.95,.6),M(0x4a1510),.42,.47,.24);
add(new T.BoxGeometry(.78,.82,.34),M(0x8a1c14),0,1.4,.1);
add(new T.BoxGeometry(.84,.06,.4),M(0xc8962e),0,1.84,.1);
add(new T.BoxGeometry(.64,.64,.04),M(0x1a0604,0x2a0805),0,1.4,.29);
const c=document.createElement('canvas');c.width=128;c.height=160;const x2=c.getContext('2d');
x2.fillStyle='#2a0805';x2.fillRect(0,0,128,160);x2.fillStyle='#d9a93a';x2.font='bold 96px serif';x2.textAlign='center';x2.fillText('福',64,108);
x2.strokeStyle='#d9a93a';x2.lineWidth=4;x2.strokeRect(6,6,116,148);
const plaque=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});add(new T.PlaneGeometry(.44,.55),plaque,0,1.4,.32);
const candle=[];
for(const s of [-.3,.3]){add(new T.CylinderGeometry(.03,.03,.16,10),M(0xaa1008,0xff2010),s,1.06,.46);candle.push(add(new T.SphereGeometry(.03,8,8),new T.MeshBasicMaterial({color:0xffb040}),s,1.17,.46))}
add(new T.CylinderGeometry(.09,.07,.1,14),M(0xb08a2e),0,1.03,.48);
/* a bundle of 7 burning sticks, with three thin wisps of smoke rising from it */
const stickG=new T.CylinderGeometry(.004,.004,.26,5),stickM=M(0x7a3a14),tipG=new T.SphereGeometry(.011,6,6),tipM=new T.MeshBasicMaterial({color:0xff6a24});
for(let i=0;i<7;i++){const a=i/7*6.28,r=.025,o=add(stickG,stickM,Math.cos(a)*r,1.23,.48+Math.sin(a)*r);o.rotation.z=Math.cos(a)*.12;o.rotation.x=Math.sin(a)*.12;add(tipG,tipM,Math.cos(a)*(r+.016),1.36,.48+Math.sin(a)*(r+.016))}
const sc=document.createElement('canvas');sc.width=sc.height=64;const sx=sc.getContext('2d'),sg=sx.createRadialGradient(32,32,2,32,32,30);sg.addColorStop(0,'rgba(255,255,255,.9)');sg.addColorStop(1,'rgba(255,255,255,0)');sx.fillStyle=sg;sx.fillRect(0,0,64,64);
const smokeTex=new T.CanvasTexture(sc),smoke=[];
for(let w=0;w<3;w++)for(let k=0;k<14;k++){const sp=new T.Sprite(new T.SpriteMaterial({map:smokeTex,transparent:true,opacity:0,depthWrite:false,color:0xcfc8c0}));sp.userData={w,t:k/14};g.add(sp);smoke.push(sp)}
add(new T.CylinderGeometry(.12,.1,.03,16),M(0xe8e0d0),.32,.99,.46);
for(const [a,b] of [[.27,.29],[.33,.27]])add(new T.SphereGeometry(.045,10,10),M(0xe87812,0x331000),a+.02,1.04,b+.18);
const gl=new T.PointLight(0xff2a10,2.2,3.6);gl.position.set(0,1.35,.9);g.add(gl);
S.add(g);
/* the small shrine hung on the pillar outside, by the five-foot way (glow is a cheap sprite, not another light) */
{const o=new T.Group();o.position.set(-5,1.5,6.55);o.scale.setScalar(.8);
const m2=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);o.add(q);return q};
ad(new T.BoxGeometry(.5,.5,.26),m2(0x8a1c14),0,0,.13);ad(new T.BoxGeometry(.6,.05,.34),m2(0xc8962e),0,.29,.15);
const rf=ad(new T.ConeGeometry(.42,.2,4),m2(0x6a140e),0,.41,.15);rf.rotation.y=Math.PI/4;rf.scale.set(1,1,.7);
ad(new T.BoxGeometry(.38,.36,.03),m2(0x1a0604,0x2a0805),0,-.01,.27);
const oc=document.createElement('canvas');oc.width=96;oc.height=96;const ox=oc.getContext('2d');ox.fillStyle='#2a0805';ox.fillRect(0,0,96,96);ox.fillStyle='#d9a93a';ox.font='bold 64px serif';ox.textAlign='center';ox.fillText('\u798f',48,70);
ad(new T.PlaneGeometry(.3,.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(oc)}),0,-.01,.29);
ad(new T.BoxGeometry(.6,.04,.3),m2(0x5a1a12),0,-.3,.15);ad(new T.CylinderGeometry(.05,.04,.06,12),m2(0xb08a2e),0,-.25,.22);
for(const q of [-.02,0,.02]){ad(new T.CylinderGeometry(.003,.003,.16,5),m2(0x6a2a10),q,-.14,.22);ad(new T.SphereGeometry(.008,6,6),new T.MeshBasicMaterial({color:0xff5a20}),q,-.06,.22)}
for(const [px,pz] of [[.16,.2],[.21,.17]])ad(new T.SphereGeometry(.035,10,10),m2(0xe87812,0x331000),px,-.26,pz);
ad(new T.CylinderGeometry(.002,.002,.22,4),m2(0x333333),-.36,.2,.15);const ln=ad(new T.SphereGeometry(.09,12,10),m2(0xc4160c,0xa01008),-.36,.02,.15);ln.scale.set(1,1.2,1);
const gc=document.createElement('canvas');gc.width=gc.height=64;const gx=gc.getContext('2d'),gg=gx.createRadialGradient(32,32,2,32,32,30);gg.addColorStop(0,'rgba(255,60,30,.55)');gg.addColorStop(1,'rgba(255,60,30,0)');gx.fillStyle=gg;gx.fillRect(0,0,64,64);
const gs=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gs.position.set(0,0,.45);gs.scale.setScalar(1.6);o.add(gs);
S.add(o)}
G.tick.push(dt=>{const f=Math.min(1,G.lightF||0);gl.intensity=2.2*f;plaque.color.setScalar(.2+.8*f);candle.forEach(m=>{m.visible=f>.15});
  const show=!window.__lite;
  smoke.forEach(sp=>{const u=sp.userData;sp.visible=show;if(!show)return;u.t=(u.t+dt*.07)%1;const t=u.t,w=u.w;
    sp.position.set((w-1)*.02+Math.sin(t*7+w*2)*.05*t+Math.cos(t*4+w)*.04*t,1.4+t*.85,.48+Math.cos(t*5+w)*.03*t);
    sp.scale.setScalar(.05+t*.16);sp.material.opacity=.32*(1-t)*Math.min(1,t*8)*(.15+.85*f)})});
}
