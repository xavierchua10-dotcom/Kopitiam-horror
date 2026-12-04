/* shrine.js: the little red shrine on the back wall (福 plaque, incense, red electric candles, oranges).
   The red glow and the plaque follow the shop's power, so in a blackout only the incense tips still glow. */
export default function install(G){
const T=G.THREE,S=G.scene;
const g=new T.Group();g.position.set(-2.2,0,-3.92);
/* a real 3D altar (table, plinth, cabinet with a recessed plaque, pagoda roof, lantern); the carved frame, worn wood and plaque are cut from a Gemini photo (tex/altar.jpg) */
const ZT=.22,cabW=.60,cabH=.66,cabD=.40,cabY=1.285,cz=ZT-.04;
const PM=(c,o)=>new T.MeshPhongMaterial(Object.assign({color:c,specular:0x221008,shininess:22},o||{}));
const wood=PM(0x5a1d1a),red=PM(0x7a2620),dark=new T.MeshLambertMaterial({color:0x1c0c08}),brass=PM(0xb08a3a,{specular:0xffe8a0,shininess:70});
const add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};
const LM=o=>new T.MeshLambertMaterial(Object.assign({color:0x5a1d1a,emissive:0x000000},o||{}));
const topM=LM(),edgeM=LM(),apM=LM(),baseM=LM(),frontM=LM({transparent:true,alphaTest:.5,side:T.DoubleSide,color:0x7a2620}),inM=LM({color:0x2a0805});
const photoMats=[[topM,110,1700,1335,1985,.2],[edgeM,110,1985,1335,2030,.2],[apM,170,2030,1290,2260,.2],[baseM,365,1555,1070,1700,.2],[frontM,400,845,1040,1555,.25,[[505,945,935,1500]]],[inM,505,945,935,1500,.9]];
add(new T.BoxGeometry(1.14,.045,.55),[wood,wood,topM,wood,edgeM,wood],0,.80,ZT);
add(new T.BoxGeometry(1.02,.12,.46),[wood,wood,wood,wood,apM,wood],0,.72,ZT);
for(const sx of[-1,1])for(const sz of[-1,1])add(new T.BoxGeometry(.075,.66,.075),wood,sx*.52,.33,ZT+sz*.2);
add(new T.BoxGeometry(.66,.13,.40),[red,red,red,red,baseM,red],0,.89,ZT-.02);
add(new T.PlaneGeometry(cabW,cabH),frontM,0,cabY,cz+cabD/2);
add(new T.PlaneGeometry(.4,.52),inM,0,cabY-.01,cz-cabD/2+.04);
for(const s of[-1,1])add(new T.BoxGeometry(.03,cabH,cabD),red,s*(cabW/2-.015),cabY,cz);
add(new T.BoxGeometry(cabW,.03,cabD),red,0,cabY+cabH/2-.015,cz);add(new T.BoxGeometry(cabW,.03,cabD),red,0,cabY-cabH/2+.015,cz);
add(new T.BoxGeometry(cabW-.05,cabH-.05,.02),dark,0,cabY,cz-cabD/2+.01);
for(const s of[-1,1])add(new T.BoxGeometry(.08,.5,cabD-.06),dark,s*.185,cabY,cz-.02);
const roof=add(new T.CylinderGeometry(.19,.40,.13,4,1),red,0,cabY+cabH/2+.065,cz);roof.rotation.y=Math.PI/4;
add(new T.BoxGeometry(.72,.025,.46),red,0,cabY+cabH/2+.012,cz);
for(const s of[-1,1]){const w=add(new T.BoxGeometry(.1,.02,.3),red,s*.37,cabY+cabH/2+.05,cz);w.rotation.z=s*-.35}
const lanM=PM(0x4a3220,{specular:0x888888,shininess:60}),lanG=new T.MeshLambertMaterial({color:0xff2a18,emissive:0xff1a10,emissiveIntensity:.8});
add(new T.BoxGeometry(.11,.02,.11),lanM,0,cabY+cabH/2+.155,cz);const lan=add(new T.BoxGeometry(.085,.13,.085),lanG,0,cabY+cabH/2+.23,cz);add(new T.ConeGeometry(.08,.06,4),lanM,0,cabY+cabH/2+.325,cz).rotation.y=Math.PI/4;
add(new T.LatheGeometry([[.001,0],[.08,0],[.12,.04],[.135,.09],[.12,.13],[.115,.13]].map(p=>new T.Vector2(p[0],p[1])),24),brass,0,.823,ZT+.06);
add(new T.CylinderGeometry(.11,.11,.01,18),new T.MeshLambertMaterial({color:0x9a9488}),0,.945,ZT+.06);
const tipG=new T.SphereGeometry(.009,6,6),tipM=new T.MeshBasicMaterial({color:0xff6a24});
for(let i=0;i<5;i++){const s=add(new T.CylinderGeometry(.0035,.0035,.34,5),new T.MeshLambertMaterial({color:i%2?0xc89a5a:0xb03028}),(i-2)*.025,1.12,ZT+.06+(i%2)*.01);s.rotation.z=(i-2)*.05;add(tipG,tipM,(i-2)*.025+(i-2)*.05*.17*-1,1.29,ZT+.06+(i%2)*.01)}
const candleM=new T.MeshLambertMaterial({color:0xff2a10,emissive:0xff2210,emissiveIntensity:.9}),candle=[];
for(const s of[-1,1]){add(new T.CylinderGeometry(.03,.04,.025,12),brass,s*.46,.835,ZT+.1);candle.push(add(new T.LatheGeometry([[.001,0],[.03,.0],[.04,.05],[.032,.1],[.001,.14]].map(p=>new T.Vector2(p[0],p[1])),12),candleM,s*.46,.845,ZT+.1))}
add(new T.CylinderGeometry(.14,.12,.014,22),new T.MeshPhongMaterial({color:0xeeeeea,shininess:50}),-.02,.832,ZT+.2);
const om=new T.MeshPhongMaterial({color:0xf08a18,specular:0x553300,shininess:30,emissive:0x4a2000});
for(const [dx,dz,dy] of[[-.05,0,0],[.05,0,0],[0,.07,0],[0,.02,.075]])add(new T.SphereGeometry(.046,14,10),om,-.02+dx,.88+dy,ZT+.2+dz);
{const im=new Image();im.onload=()=>{const SC=im.width/1438;
  for(const [m,x0,y0,x1,y1,ei,holes] of photoMats){const c=document.createElement('canvas');c.width=Math.round((x1-x0)*.5);c.height=Math.round((y1-y0)*.5);const q=c.getContext('2d');q.drawImage(im,x0*SC,y0*SC,(x1-x0)*SC,(y1-y0)*SC,0,0,c.width,c.height);
    (holes||[]).forEach(h=>q.clearRect((h[0]-x0)*.5,(h[1]-y0)*.5,(h[2]-h[0])*.5,(h[3]-h[1])*.5));
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;m.map=t;m.color.set(0xffffff);m.emissiveMap=t;m.emissive.set(0xffffff);m.userData.ei=ei;m.emissiveIntensity=ei;m.needsUpdate=true}};im.src='tex/altar.jpg'}
const plaque={color:{setScalar(v){inM.emissiveIntensity=(inM.userData.ei||.9)*(v-.2)/.8+.08}}};
const sc=document.createElement('canvas');sc.width=sc.height=64;const sx=sc.getContext('2d'),sg=sx.createRadialGradient(32,32,2,32,32,30);sg.addColorStop(0,'rgba(255,255,255,.9)');sg.addColorStop(1,'rgba(255,255,255,0)');sx.fillStyle=sg;sx.fillRect(0,0,64,64);
const smokeTex=new T.CanvasTexture(sc),smoke=[];
for(let w=0;w<3;w++)for(let k=0;k<14;k++){const sp=new T.Sprite(new T.SpriteMaterial({map:smokeTex,transparent:true,opacity:0,depthWrite:false,color:0xcfc8c0}));sp.userData={w,t:k/14};g.add(sp);smoke.push(sp)}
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
G.tick.push(dt=>{const f=Math.min(1,G.lightF||0);gl.intensity=2.2*f;plaque.color.setScalar(.2+.8*f);candle.forEach(m=>{m.visible=f>.15});frontM.emissiveIntensity=.25*(.15+.85*f);lanG.emissiveIntensity=.8*f;
  const show=!window.__lite;
  smoke.forEach(sp=>{const u=sp.userData;sp.visible=show;if(!show)return;u.t=(u.t+dt*.07)%1;const t=u.t,w=u.w;
    sp.position.set((w-1)*.02+Math.sin(t*7+w*2)*.05*t+Math.cos(t*4+w)*.04*t,1.3+t*.8,ZT+.06+Math.cos(t*5+w)*.03*t);
    sp.scale.setScalar(.05+t*.16);sp.material.opacity=.32*(1-t)*Math.min(1,t*8)*(.15+.85*f)})});
}
