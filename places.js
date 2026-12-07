/* places.js: the shop and the home are two separate places.
   Only one place is drawn at a time (so the phone has less to draw), and the shop is never seen from the home or the other way round.
   How: every static piece of the shop side and of the house gets a "layer", and the camera only looks at the layer of the place you are in.
   Lights, the road, the sky, the people on screen and anything built later stay on the shared layer 0, so every story script keeps working as before.
   In Day 1, Day 2 and free explore you walk to the end of the shop street (or the end of the home lane), the screen fades, and you stand in the other place.
   Everywhere else (cutscenes, Days 3-5) the street is still continuous and the place just swaps at the middle of the road. */
export default function install(ZS){
const {THREE,scene,camera,P,CINE,ZONES,NPCS,sleep,G}=ZS;
const LS=1,LH=2,MID=10.5;
let place=P.z<MID?'shop':'home',ready=false,jumping=false;
const bb=new THREE.Box3(),bit=n=>1<<n;
const fade=document.createElement('div');
fade.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:50;transition:opacity .2s ease';
document.body.appendChild(fade);
/* walkable street: in the jump mode the middle of the road is cut out, and the two ends are the doors between the places */
const street=ZONES.find(z=>z[0]===-14&&z[1]===14&&z[2]===4.4);
const STREET_Z1=street?street[3]:14.3;
if(street)ZONES.push([0,14,11.9,STREET_Z1]);
const jumpMode=()=>/^d[12]_|^free$/.test(ZS.state||'');
function setLayer(o,l){o.traverse(q=>{if(q.isLight)return;q.layers.set(l)})}
function kind(o){
  if(o===camera||o.isLight||o.isCamera||o.isPoints||o.isSkinnedMesh)return 0;
  const u=o.userData||{};if(u.L||u.f0||u.footShadow)return 0;
  if(o===ZS.FIG||o===ZS.fig)return 0;
  bb.setFromObject(o);if(bb.isEmpty())return 0;
  if(bb.max.z<9||((bb.min.z+bb.max.z)/2<9.5&&bb.max.z<11.2))return 1;   /* on the shop side of the road */
  if(bb.min.z>=10.2&&bb.max.z<40&&bb.max.y>2.2&&bb.max.y-bb.min.y<40)return 2;   /* the old buildings, trees and poles across the road: only seen from home, the shop sees a plain row of shop lots instead (lots()) */
  if(bb.min.x>=1.5&&bb.max.x<=16.5&&bb.min.z>=12&&!(o.geometry&&/Sphere|Cylinder/.test(o.geometry.type)&&bb.max.x>=12.2))return 2;   /* the house, its porch, roof and plant pots (the tree on the right stays shared) */
  return 0}
function apply(){camera.layers.mask=bit(0)|bit(place==='shop'?LS:LH);if(ZS.ray)ZS.ray.layers.mask=camera.layers.mask}
function setPlace(p){if(p===place&&ready)return;place=p;apply();ZS.place=p}
function peopleTick(){for(const g of NPCS){const l=g.position.z<MID?LS:LH;if(g.userData.__pl!==l){g.userData.__pl=l;setLayer(g,l)}}}
/* the merged "thick wall" meshes (look.js) cover both the shop and the house in one piece: cut each one in two so each half can live in its own place */
function splitMerged(){
  for(const m of scene.children.slice()){
    if(!m.isMesh||!m.name||m.name.indexOf('thick_')!==0)continue;
    const g=m.geometry,ix=g.index,pos=g.attributes.position;if(!ix||!pos)continue;
    const a=[],b=[];for(let i=0;i<ix.count;i+=3){const i0=ix.getX(i),i1=ix.getX(i+1),i2=ix.getX(i+2);
      ((pos.getZ(i0)+pos.getZ(i1)+pos.getZ(i2))/3<9.5?a:b).push(i0,i1,i2)}
    if(!a.length||!b.length)continue;
    const g2=new THREE.BufferGeometry();for(const k in g.attributes)g2.setAttribute(k,g.attributes[k]);g2.setIndex(b);g.setIndex(a);
    g.computeBoundingBox();g.computeBoundingSphere();g2.computeBoundingBox();g2.computeBoundingSphere();
    const m2=new THREE.Mesh(g2,m.material);m2.name=m.name+'_home';m2.userData=Object.assign({},m.userData);
    m2.position.copy(m.position);m2.rotation.copy(m.rotation);m2.scale.copy(m.scale);m2.castShadow=m.castShadow;m2.receiveShadow=m.receiveShadow;m2.renderOrder=m.renderOrder;
    scene.add(m2);setLayer(m,LS);setLayer(m2,LH);m.userData.__pl0=1;m2.userData.__pl0=1}}
function init(){
  splitMerged();
  for(const o of scene.children.slice()){if(o.userData&&o.userData.__pl0)continue;const k=kind(o);if(k)setLayer(o,k)}
  ready=true;place=P.z<MID?'shop':'home';apply();ZS.place=place}
async function jump(to){
  jumping=true;fade.style.transition='opacity .2s ease';fade.style.opacity=1;await sleep(230);
  if(to==='home'){P.z=12.7;P.x=Math.max(.4,Math.min(13.6,P.x))}else{P.z=7.2;P.x=Math.max(-13,Math.min(13,P.x))}
  P.tx=null;P.tz=null;setPlace(to);
  await sleep(80);fade.style.transition='opacity .5s ease';fade.style.opacity=0;await sleep(320);jumping=false}
G.tick.push(dt=>{
  if(!ready){init();align();taman();setupBikes();lots();rigNPC(ZS.CROWD[1],'models/mak.glb',1.59,{sit:0,fwd:.2,lift:.05,arm:1.4,wide:.9});rigNPC(ZS.CROWD[2],'models/raj.glb',1.86,{fwd:.25,sit:0,lift:0});rigNPC(ZS.atuk,'models/atuk.glb',1.7,{sit:0,lift:0});rigNPC(ZS.CROWD[3],'models/hassan.glb',1.72,{fwd:.22,sit:0,lift:.12,arm:1.12,wide:.93});rigNPC(ZS.CROWD[0],'models/seng.glb',1.8,{idle:1,raw:1,fwd:.24,lift:0});rigNPC(ZS.CROWD[4],'models/mei.glb',1.72,{idle:1,raw:1,fwd:.24,lift:0})}
  const jm=jumpMode();if(street)street[3]=jm?9.6:STREET_Z1;
  peopleTick();
  const free=!CINE.on&&!ZS.busy&&!CINE.noclip&&!jumping;
  if(jm&&free){
    /* walking never travels between the places any more: the ends of the road are walls, the bike is the only way */
    {const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}}
  else if(!jumping){const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}});


/* Xavier's textured, rigged NPC models (Mixamo skeleton, clips: Walk Formal, Sitting Idle, Sitting Exit). The block person is taken out and the game keeps calling pose(); pose() just switches the clip. */
const RIGS=[];
async function rigNPC(g,url,H,o={}){
  if(!g)return;
  try{
    const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');
    const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
    const gltf=await new Promise((ok,no)=>ld.load(url,ok,undefined,no));
    const root=gltf.scene;root.updateMatrixWorld(true);
    root.traverse(m=>{if(m.isMesh){m.frustumCulled=false;const mt=m.material;if(mt){mt.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n float l=dot(gl_FragColor.rgb,vec3(.299,.587,.114));gl_FragColor.rgb=mix(vec3(l),gl_FragColor.rgb,.72)*vec3(1.,.86,.74);')};mt.customProgramCacheKey=()=>'npcgrade';mt.envMapIntensity=0;if(mt.isMeshStandardMaterial){if(mt.metalness>.2)mt.metalness=.2;if(mt.roughness<.5)mt.roughness=.5}}}});
    const b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),k=H/sz.y;
    const holder=new THREE.Group();holder.add(root);root.scale.setScalar(k);root.position.set(-c.x*k,-b.min.y*k,-c.z*k);
    const u=g.userData,inner=u.body&&u.body.parent;if(!inner)return;
    inner.remove(u.body);inner.add(holder);
    const clip=n=>gltf.animations.find(a=>a.name===n);
    const mx=new THREE.AnimationMixer(root),A={walk:mx.clipAction(clip('Walk Formal')),sit:mx.clipAction(clip('Sitting Idle'))};{const ic=o.idle&&clip(o.idle===1?'Idle':o.idle);if(ic)A.stand=mx.clipAction(ic)}
    let cur=null;
    const r={mx,g,root,H,aw:A.walk,v:0,lp:new THREE.Vector3(),m:'stand',sk:[],B:{},sv:{},idle:!!A.stand,raw:!!o.raw,sit:o.sit===undefined?1:o.sit,arm:o.arm||1.3};holder.scale.set(o.wide||1,1,o.wide||1);
    root.traverse(o=>{if(o.isSkinnedMesh)r.sk.push(o.skeleton)});
    for(const n of['Spine','Spine1','Spine2','Neck','Head','LeftShoulder','RightShoulder','LeftArm','RightArm','LeftForeArm','RightForeArm','LeftHand','RightHand'])r.B[n]=root.getObjectByName('mixamorig'+n);
    r.neck=r.B.Neck;r.head=r.B.Head;
    /* stand has no clip: the T-pose is relaxed in code (arms down, soft elbows, slow breathing) */
    const to=(m)=>{r.m=m;holder.position.y=m==='sit'?(o.lift||0):0;holder.position.z=m==='sit'?(o.fwd||0):0;const n=A[m];if(cur===n)return;
      if(!n){if(cur){cur.stop();cur=null}return}
      n.reset();n.enabled=true;n.paused=false;n.play();
      if(cur){cur.crossFadeTo(n,.18,false)}else n.setEffectiveWeight(1);cur=n};
    u.rig=(mode)=>to(mode==='sit'?'sit':mode==='walk'?'walk':'stand');
    u.rig(u.mode||'stand');RIGS.push(r);
  }catch(e){console.warn('npc model not loaded',e)}}
const _wp=new THREE.Vector3(),_q1=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_ax=new THREE.Vector3(0,1,0);
function turnBone(b,ang){if(!b||!b.parent)return;b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(_q1);_q2.setFromAxisAngle(_ax,ang).multiply(_q1).multiply(b.quaternion);b.quaternion.copy(_q1.invert().multiply(_q2))}
const _q5=new THREE.Quaternion(),_Y=new THREE.Vector3(0,1,0),_q3=new THREE.Quaternion(),_q4=new THREE.Quaternion(),_X=new THREE.Vector3(1,0,0),_Z=new THREE.Vector3(0,0,1);
/* rotate bone b by ang about an axis of the model's own frame (x sideways, y up, z front), on top of its current pose */
function relRot(r,b,ax,ang){if(!b||!b.parent)return;b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(_q1);r.root.getWorldQuaternion(_q3);_q1.premultiply(_q3.invert());
  _q4.copy(_q1).invert().multiply(_q2.setFromAxisAngle(ax,ang)).multiply(_q1).multiply(b.quaternion);b.quaternion.copy(_q4)}
function rigPose(r,t){if(r.raw)return;/* Mixamo-rigged models need no pose fixes */const B=r.B;if(r.m==='sit'){for(const n of['LeftShoulder','RightShoulder','LeftArm','RightArm','Spine2'])r.sv[n]=B[n].quaternion.clone();relRot(r,B.LeftShoulder,_Y,-.2);relRot(r,B.RightShoulder,_Y,.2);relRot(r,B.Spine2,_X,.07);relRot(r,B.LeftArm,_X,-.12);relRot(r,B.RightArm,_X,-.12)}
  if(r.m==='stand'&&!r.idle){for(const k of r.sk)k.pose();
    relRot(r,B.LeftShoulder,_Z,-.08);relRot(r,B.RightShoulder,_Z,.08);
    relRot(r,B.LeftArm,_Z,-r.arm);relRot(r,B.RightArm,_Z,r.arm);
    relRot(r,B.LeftForeArm,_Z,-.3);relRot(r,B.RightForeArm,_Z,.3);
    relRot(r,B.LeftForeArm,_X,-.1);relRot(r,B.RightForeArm,_X,-.1);relRot(r,B.Spine1,_X,-.05);relRot(r,B.Spine2,_X,-.05);
    relRot(r,B.Spine1,_X,Math.sin(t*1.6)*.012)}
  else if(r.m==='sit'&&r.sit){for(const n of['Spine','Spine1','Spine2'])r.sv[n]=B[n].quaternion.clone();relRot(r,B.Spine,_X,-.1*r.sit);relRot(r,B.Spine1,_X,-.1*r.sit);relRot(r,B.Spine2,_X,-.08*r.sit)}}
G.tick.push(dt=>{const rn=performance.now(),rdt=Math.min(.25,(rn-(RIGS.tp||rn))/1000);RIGS.tp=rn;for(const r of RIGS)if(r.g.visible){for(const n in r.sv){r.B[n].quaternion.copy(r.sv[n])}r.sv={};if(r.m==='walk'){r.g.getWorldPosition(_wp);const vi=r.lp.lengthSq()?Math.hypot(_wp.x-r.lp.x,_wp.z-r.lp.z)/Math.max(rdt,.001):0;r.v+=(vi-r.v)*Math.min(1,rdt*8);r.aw.timeScale=r.v<.1?.3:Math.max(.6,Math.min(1.7,r.v/(.9*r.H/1.75)))}else r.v=0;r.g.getWorldPosition(r.lp);
    r.mx.update(Math.min(dt,.1));rigPose(r,performance.now()/1000+RIGS.indexOf(r)*1.7);const a=Math.max(-.95,Math.min(.95,r.g.userData.head.rotation.y));if(Math.abs(a)>.01&&r.neck){r.sv.Neck=r.neck.quaternion.clone();_q5.setFromAxisAngle(_Y,a*1.1);r.neck.quaternion.multiply(_q5)}}});

/* ---------- the motorbike (placeholder made of simple shapes; Xavier will send a .glb to replace it) ---------- */
function makeBike(){
  const g=new THREE.Group(),M=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.55:r,metalness:.25});
  const add=(geo,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m};
  const blk=M(0x15171a,.8),red=M(0x9b1b1b,.4),chr=M(0xb9bcc0,.25),seat=M(0x0e0e10,.9);
  for(const x of[-.78,.78]){add(new THREE.CylinderGeometry(.33,.33,.12,20),blk,x,.33,0,Math.PI/2,0,0);add(new THREE.CylinderGeometry(.2,.2,.14,14),chr,x,.33,0,Math.PI/2,0,0)}
  add(new THREE.BoxGeometry(1.1,.1,.16),blk,0,.42,0);
  add(new THREE.BoxGeometry(.5,.34,.3),blk,-.05,.5,0);
  add(new THREE.BoxGeometry(.62,.26,.3),red,.12,.82,0);
  add(new THREE.BoxGeometry(.78,.1,.26),seat,-.34,.78,0);
  add(new THREE.BoxGeometry(.3,.1,.2),red,-.86,.74,0);
  add(new THREE.CylinderGeometry(.025,.025,.62,8),chr,.66,.66,.1,0,0,-.35);add(new THREE.CylinderGeometry(.025,.025,.62,8),chr,.66,.66,-.1,0,0,-.35);
  add(new THREE.CylinderGeometry(.022,.022,.7,8),blk,.52,.98,0,Math.PI/2,0,0);
  add(new THREE.SphereGeometry(.11,12,8),M(0xfff2c0,.2),.75,.9,0);
  add(new THREE.CylinderGeometry(.04,.05,.8,8),chr,-.5,.34,.2,0,0,Math.PI/2);
  add(new THREE.CylinderGeometry(.14,.14,.12,10),M(0x6b1111,.5),-.78,.78,0).visible=false;
  return g}
const BIKES={},BIKE_LEN=2.0;
function putBike(name,x,z,ry,layer){const b=makeBike();b.position.set(x,0,z);b.rotation.y=ry;b.userData.__pl0=1;setLayer(b,layer);scene.add(b);BIKES[name]={x,z,g:b};return b}
const ridable=()=>jumpMode()&&!ZS.busy&&!CINE.on&&!jumping;
let sb,hb;
function setupBikes(){
  sb=putBike('shop',-2.2,8.2,.35,LS);hb=putBike('home',3.4,12.3,-.3,LH);
  if(ZS.HMODE){ZS.HMODE.bikeS=['reach',900];ZS.HMODE.bikeH=['reach',900]}
  BIKES.shop.it=ZS.it('bikeS',[-2.2,.7,8.2],()=>'Ride home',()=>ridable()&&place==='shop'&&P.z>5.2,()=>ride('home'),[sb]);
  BIKES.home.it=ZS.it('bikeH',[3.4,.7,12.3],()=>'Ride to the shop',()=>ridable()&&place==='home'&&P.z<14.9,()=>ride('shop'),[hb]);
  loadBikeModel();loadCarModel()}
/* the red parked car is swapped for Xavier's blue Bezza (models/car.glb, shrunk the same way). The other cars stay. */
const CAR_LEN=4.4,CAR_FLIP=0;
async function loadCarModel(){
  try{
    const red=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x+6)<.3&&Math.abs(o.position.z-12.2)<.3&&o.children.length>10);if(!red)return;
    const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');
    const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
    const gltf=await new Promise((ok,no)=>ld.load('models/car.glb',ok,undefined,no));
    const root=gltf.scene;root.updateMatrixWorld(true);
    const wrap=new THREE.Group();wrap.add(root);
    let b=new THREE.Box3().setFromObject(wrap),sz=b.getSize(new THREE.Vector3());
    if(sz.z>sz.x){wrap.rotation.y=Math.PI/2;wrap.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(wrap);sz=b.getSize(new THREE.Vector3())}
    const k=CAR_LEN/sz.x,c=b.getCenter(new THREE.Vector3());
    wrap.scale.setScalar(k);wrap.position.set(-c.x*k,-b.min.y*k,-c.z*k);
    const car=new THREE.Group();car.add(wrap);car.rotation.y=CAR_FLIP?Math.PI:0;
    root.traverse(m=>{if(m.isMesh&&m.material){const mt=m.material;if(mt.metalness>.3)mt.metalness=.3;if(mt.roughness<.35)mt.roughness=.35;mt.envMapIntensity=0}});
    for(const ch of red.children)ch.visible=false;red.add(car)
  }catch(err){console.warn('car model not loaded',err)}}
/* Xavier's real bike model (models/bike.glb, shrunk to ~0.5 MB). The simple shapes above stay if it fails to load. */
async function loadBikeModel(){
  try{
    const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');
    const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
    const gltf=await new Promise((ok,no)=>ld.load('models/bike.glb',ok,undefined,no));
    const root=gltf.scene;root.updateMatrixWorld(true);
    let b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3());
    const wrap=new THREE.Group();wrap.add(root);
    if(sz.z>sz.x)wrap.rotation.y=Math.PI/2;
    wrap.updateMatrixWorld(true);b=new THREE.Box3().setFromObject(wrap);sz=b.getSize(new THREE.Vector3());
    const k=BIKE_LEN/sz.x,c=b.getCenter(new THREE.Vector3());
    const tpl=new THREE.Group();tpl.add(wrap);wrap.scale.setScalar(k);wrap.position.set(-c.x*k,-b.min.y*k,-c.z*k);
    root.traverse(m=>{if(m.isMesh){const mt=m.material;if(mt){if(mt.metalness>.3)mt.metalness=.3;if(mt.roughness<.35)mt.roughness=.35;mt.envMapIntensity=0}m.frustumCulled=true}});
    for(const name of['shop','home']){
      const e=BIKES[name],g=e.g,layer=name==='shop'?LS:LH;
      while(g.children.length)g.remove(g.children[0]);
      const inst=tpl.clone(true);g.add(inst);setLayer(g,layer);
      inst.traverse(n=>{if(n.isMesh)n.userData.it=e.it})}
  }catch(err){console.warn('bike model not loaded',err)}}
async function ride(to){
  if(jumping||ZS.busy||CINE.on)return;
  jumping=true;ZS.busy=true;fade.style.transition='opacity .6s ease';fade.style.opacity=1;
  try{const A=ZS.A;A.nz(1.6,150,320,.07,'lowpass',2);A.tone(95,60,1.7,.06,'sawtooth')}catch(e){}
  await sleep(1500);
  if(to==='home'){P.x=6.1;P.z=14.5;P.yaw=P.fy=Math.PI}else if(ZS.state==='d1_go'){P.x=.9;P.z=9.5;P.yaw=P.fy=0}else{P.x=-.8;P.z=7.0;P.yaw=P.fy=0}
  P.pitch=0;P.tx=null;P.tz=null;setPlace(to);
  await sleep(250);fade.style.transition='opacity .9s ease';fade.style.opacity=0;await sleep(600);
  ZS.busy=false;jumping=false}
/* the waypoint ring points at the bike when the place you are told to go to is in the other place */
function wpFix(w){
  if(!w||!jumpMode()||jumping||!sb)return w;
  const target=w.z<MID?'shop':'home';if(target===place)return w;
  const b=place==='shop'?BIKES.shop:BIKES.home;return{x:b.x,z:b.z,r:1.6,go:true,fn:w.fn}}


/* ---------- plain grey shop lots: across the road, beside the kopitiam, and the floors above it (shop place only) ---------- */
function lotTexture(){
  const W=256,H=384,cv=document.createElement('canvas');cv.width=W*3;cv.height=H;const c=cv.getContext('2d');
  const wall=['#8a8e93','#777c82','#999c9f'],shut=['#5d6469','#6b6f6a','#565c62'];
  for(let i=0;i<3;i++){
    const x0=i*W;c.fillStyle=wall[i];c.fillRect(x0,0,W,H);
    for(let k=0;k<900;k++){c.fillStyle='rgba('+(k%2?'0,0,0':'255,255,255')+','+(Math.random()*.05).toFixed(3)+')';c.fillRect(x0+Math.random()*W,Math.random()*H,2+Math.random()*10,1+Math.random()*6)}
    c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x0,0,W,14);c.fillRect(x0,14,W,3);              /* roof edge */
    for(const fy of[44,150]){                                                                /* two floors of windows */
      for(const wx of[44,150]){c.fillStyle='#4b4f53';c.fillRect(x0+wx-4,fy-4,70,86);c.fillStyle='#1b2227';c.fillRect(x0+wx,fy,62,78);
        c.fillStyle='rgba(150,170,185,.18)';c.fillRect(x0+wx,fy,62,30);c.fillStyle='#4b4f53';c.fillRect(x0+wx+29,fy,4,78);c.fillRect(x0+wx,fy+38,62,4)}
      c.fillStyle='rgba(0,0,0,.14)';c.fillRect(x0,fy+88,W,5)}
    c.fillStyle=i===1?'#6e7378':'#62676c';c.fillRect(x0+18,250,W-36,30);                  /* plain sign board */
    c.fillStyle=shut[i];c.fillRect(x0+22,284,W-44,H-284);                                    /* roll-up shutter */
    for(let y=290;y<H;y+=9){c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x0+22,y,W-44,2)}
    c.fillStyle='#3d4247';c.fillRect(x0+22,284,W-44,6);
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x0,0,5,H);c.fillRect(x0+W-5,0,5,H)}            /* walls between lots */
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=2;return t}
function lotBox(tex,len,y0,h,depth,x,zFront,upperOnly){
  const t=tex.clone();t.needsUpdate=true;t.wrapS=THREE.RepeatWrapping;t.repeat.set(len/19.2,upperOnly?h/9.6:1);if(upperOnly)t.offset.y=1-h/9.6;
  const m=new THREE.Mesh(new THREE.BoxGeometry(len,h,depth),new THREE.MeshStandardMaterial({map:t,roughness:.95,metalness:0}));
  m.position.set(x,y0+h/2,zFront-depth/2);m.userData.__pl0=1;m.userData.noSoot=1;setLayer(m,LS);scene.add(m);return m}
/* a thick cream beam (instead of the thin dark sheet) runs above the signboards along the whole row */
function beam(){
  const W=512,H=88,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.fillStyle='#e8e4d9';c.fillRect(0,0,W,H);
  for(let k=0;k<900;k++){c.fillStyle='rgba('+(k%2?'0,0,0':'255,255,255')+','+(Math.random()*.035).toFixed(3)+')';c.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*5,1+Math.random()*3)}
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(.7,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(60,50,40,.10)');c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(70,60,48,.30)';c.fillRect(0,H-10,W,2);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,H-8,W,2);
  c.fillStyle='rgba(70,60,48,.22)';c.fillRect(0,8,W,2);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,10,W,2);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.repeat.set(140/6,1);
  const top=new THREE.MeshStandardMaterial({map:t,roughness:.9}),under=new THREE.MeshStandardMaterial({color:0xdcd7ca,roughness:.95});
  const m=new THREE.Mesh(new THREE.BoxGeometry(140,.9,2.65),[top,top,top,under,top,top]);
  m.position.set(0,3.45,5.325);m.userData.__pl0=1;m.userData.noSoot=1;setLayer(m,LS);scene.add(m)}
/* the coloured upper floors sat half a lot off from the shops under them: slide them 5 m so every floor lines up with its shop, and run the dark ceiling the whole length of the row */
function align(){
  scene.traverse(o=>{
    if(!o.isMesh||!(o.layers.mask&2)||(o.layers.mask&1))return;
    bb.setFromObject(o);if(bb.isEmpty())return;const w=bb.max.x-bb.min.x;
    if(bb.max.z<7.2&&bb.min.z>6.2&&bb.max.y>3&&w>6){o.position.x+=5;return}
    if(o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(bb.min.x+26)<.3&&Math.abs(bb.max.x-26)<.3&&bb.max.y-bb.min.y<.01&&Math.abs(bb.max.y-3)<.05&&bb.min.z>3.9&&bb.max.z<6.7){o.visible=false;o.userData.__beam=1}})
  beam()}
function lots(){
  const tex=lotTexture();
  const across=lotBox(tex,200,0,9.6,8,0,24,false);across.position.z=20;                 /* across the road */
  }

/* ---------- the home side: a Malaysian terrace-house neighbourhood (taman) with a side street, lamps, poles and trees (home place only) ---------- */
function taman(){
const T=THREE,sc=scene,LY=LH;
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=(c,rx)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=2;if(rx)t.repeat.set(rx,1);return t};
const rnd=(c,w,h,n,a)=>{for(let k=0;k<n;k++){c.fillStyle='rgba('+(k%2?'0,0,0':'255,255,255')+','+(Math.random()*a).toFixed(3)+')';c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*6,1+Math.random()*3)}};
/* one terrace house = 7 m wide, 6 m high (32 px per metre); three colours repeat */
const HW=224,HH=200,cols=[['#eadcbc','#c9b48c'],['#cfe0d0','#9fb8a2'],['#ecc9b0','#c99f84'],['#d9e2ec','#a7b6c7']];
const fc=cvs(HW*4,HH),f=fc.getContext('2d');
cols.forEach((cl,i)=>{const x0=i*HW;f.fillStyle=cl[0];f.fillRect(x0,0,HW,HH);rnd(f,HW*4,HH,500,.05);
 const g=f.createLinearGradient(0,0,0,HH);g.addColorStop(0,'rgba(60,50,40,.14)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(40,35,30,.12)');f.fillStyle=g;f.fillRect(x0,0,HW,HH);
 f.fillStyle='#f4f1ea';f.fillRect(x0,0,HW,9);f.fillStyle='rgba(0,0,0,.2)';f.fillRect(x0,9,HW,3);            /* fascia */
 f.fillStyle=cl[1];f.fillRect(x0,0,6,HH);f.fillRect(x0+HW-6,0,6,HH);                                       /* party walls */
 for(const wx of[34,134]){f.fillStyle='#f4f1ea';f.fillRect(x0+wx-5,30,68,66);f.fillStyle='#202b33';f.fillRect(x0+wx,35,58,50);f.fillStyle='rgba(170,200,220,.18)';f.fillRect(x0+wx,35,58,18);
  f.strokeStyle='#15181b';f.lineWidth=2;for(let k=0;k<=6;k++){f.beginPath();f.moveTo(x0+wx+k*9.6,35);f.lineTo(x0+wx+k*9.6,85);f.stroke()}f.beginPath();f.moveTo(x0+wx,60);f.lineTo(x0+wx+58,60);f.stroke();
  f.fillStyle='#f4f1ea';f.fillRect(x0+wx-7,92,72,6)}                                                       /* window sill */
 f.fillStyle='#f4f1ea';f.fillRect(x0,104,HW,6);f.fillStyle='rgba(0,0,0,.18)';f.fillRect(x0,110,HW,3);       /* floor slab */
 f.fillStyle='#262626';f.fillRect(x0+16,118,112,82);f.fillStyle='rgba(255,255,255,.05)';f.fillRect(x0+16,118,112,10);   /* car porch */
 f.fillStyle='#f4f1ea';f.fillRect(x0+10,118,8,82);f.fillRect(x0+126,118,8,82);                                 /* porch columns */
 f.fillStyle='#6a4a32';f.fillRect(x0+154,128,40,72);f.strokeStyle='#15181b';f.lineWidth=2;for(let k=0;k<=5;k++){f.beginPath();f.moveTo(x0+157+k*7,131);f.lineTo(x0+157+k*7,200);f.stroke()}   /* door with grille */
 f.fillStyle='#f4f1ea';f.fillRect(x0+150,122,48,6);
 f.fillStyle='rgba(30,26,22,.25)';f.fillRect(x0,HH-14,HW,14);                                                /* dirty base */
 if(i%2===0){f.fillStyle='#b9bcc0';f.fillRect(x0+196,70,20,16);f.fillStyle='#8a8d90';f.fillRect(x0+198,73,16,10)}   /* aircond unit */
});
const faceTex=tex(fc,1);
const fnc=cvs(224,64),fn=fnc.getContext('2d');
fn.fillStyle='#d6cfbd';fn.fillRect(0,36,224,28);fn.fillStyle='#bdb5a1';fn.fillRect(0,34,224,4);
fn.fillStyle='#c9c1ae';fn.fillRect(0,4,12,60);fn.fillRect(212,4,12,60);fn.fillStyle='#a79f8c';fn.fillRect(-1,0,14,6);fn.fillRect(211,0,14,6);
fn.fillStyle='#17191c';for(let x=30;x<196;x+=7)fn.fillRect(x,14,2,22);fn.fillRect(24,12,172,3);fn.fillRect(24,32,172,3);
const fenTex=tex(fnc,1);
const rfc=cvs(128,64),rf=rfc.getContext('2d');rf.fillStyle='#9c4a2c';rf.fillRect(0,0,128,64);for(let y=0;y<64;y+=8){rf.fillStyle='rgba(0,0,0,.28)';rf.fillRect(0,y,128,2)}for(let x=0;x<128;x+=8){rf.fillStyle='rgba(0,0,0,.12)';rf.fillRect(x,0,1,64)}rnd(rf,128,64,300,.12);
function row(x0,x1,tag){ /* builds a row facing local +z, front wall at z=0, 9 m deep, x0..x1 */
 const L=x1-x0,g=new T.Group();
 const ft=faceTex.clone();ft.needsUpdate=true;ft.wrapS=T.RepeatWrapping;ft.repeat.set(L/28,1);
 const dull=new T.MeshStandardMaterial({color:0xcfc6b0,roughness:1});
 const body=new T.Mesh(new T.BoxGeometry(L,6.2,9),[dull,dull,dull,dull,new T.MeshStandardMaterial({map:ft,roughness:.95}),dull]);body.position.set((x0+x1)/2,3.1,-4.5);g.add(body);
 const sh=new T.Shape();sh.moveTo(-9.6,6.1);sh.lineTo(.9,6.1);sh.lineTo(-4.35,8.5);sh.lineTo(-9.6,6.1);
 const rg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false});rg.rotateY(-Math.PI/2);rg.translate(x1,0,0);
 
 g.add(new T.Mesh(rg,new T.MeshStandardMaterial({color:0xb86a46,roughness:.95})));
 const ft2=fenTex.clone();ft2.needsUpdate=true;ft2.wrapS=T.RepeatWrapping;ft2.repeat.set(L/7,1);
 const fence=new T.Mesh(new T.PlaneGeometry(L,2),new T.MeshStandardMaterial({map:ft2,transparent:true,alphaTest:.45,side:T.DoubleSide,roughness:.9}));fence.position.set((x0+x1)/2,1,3.2);g.add(fence);
 const yard=new T.Mesh(new T.PlaneGeometry(L,3.2),new T.MeshStandardMaterial({color:0x9a968c,roughness:1}));yard.rotation.x=-Math.PI/2;yard.position.set((x0+x1)/2,.03,1.6);g.add(yard);
 const drain=new T.Mesh(new T.PlaneGeometry(L,.5),new T.MeshStandardMaterial({color:0x4a4c4c,roughness:1}));drain.rotation.x=-Math.PI/2;drain.position.set((x0+x1)/2,.035,3.6);g.add(drain);
 g.traverse(o=>o.layers.set(LY));sc.add(g);return g}
/* main lane: facades at z 0.8, with a side street cut in at x -9..-3 */
let r=row(-91,-9.2,'a');r.position.set(0,0,.8);
r=row(-2.8,91,'b');r.position.set(0,0,.8);
/* houses along the side street (left side faces +x, right side faces -x) */
r=row(0,52,'c');r.rotation.y=Math.PI/2;r.position.set(-12.4,0,-8);
r=row(-52,0,'d');r.rotation.y=-Math.PI/2;r.position.set(.4,0,-8);
/* side street road */
const rc=cvs(64,512),rr=rc.getContext('2d');rr.fillStyle='#34363a';rr.fillRect(0,0,64,512);rnd(rr,64,512,500,.06);rr.fillStyle='#bdb7a4';for(let y=0;y<512;y+=64)rr.fillRect(30,y,4,30);
const rtx2=tex(rc,1);rtx2.wrapS=T.ClampToEdgeWrapping;rtx2.wrapT=T.RepeatWrapping;rtx2.repeat.set(1,9);
const road=new T.Mesh(new T.PlaneGeometry(6.4,70),new T.MeshStandardMaterial({map:rtx2,roughness:1}));road.rotation.x=-Math.PI/2;road.position.set(-6,.02,-31);road.layers.set(LY);sc.add(road);
/* poles with wires + lamps */
const poleM=new T.MeshStandardMaterial({color:0x4a4640,roughness:1});
const poles=[[-30,5.2],[-14,5.2],[12,5.2],[30,5.2],[48,5.2]];
for(const [x,z] of poles){const p=new T.Mesh(new T.CylinderGeometry(.09,.12,7.5,8),poleM);p.position.set(x,3.75,z);p.layers.set(LY);sc.add(p);const b=new T.Mesh(new T.BoxGeometry(1.6,.08,.08),poleM);b.position.set(x,7.1,z);b.layers.set(LY);sc.add(b)}
const wm=new T.LineBasicMaterial({color:0x151515});
for(let i=0;i<poles.length-1;i++)for(const dz of[-.0]){for(const ox of[-.7,0,.7]){const pts=[];for(let k=0;k<=12;k++){const t=k/12,x=poles[i][0]+(poles[i+1][0]-poles[i][0])*t;pts.push(new T.Vector3(x+ox*0,7.1-Math.sin(t*Math.PI)*.45,5.2+ox*.35))}const ln=new T.Line(new T.BufferGeometry().setFromPoints(pts),wm);ln.layers.set(LY);sc.add(ln)}}
for(const [x,z] of[[-9.6,6],[-2.4,6],[-9.6,-14],[-2.4,-14],[-20,6],[20,6]]){const p=new T.Mesh(new T.CylinderGeometry(.06,.08,5,8),new T.MeshStandardMaterial({color:0x2a2c2f}));p.position.set(x,2.5,z);p.layers.set(LY);sc.add(p);const a=new T.Mesh(new T.SphereGeometry(.22,10,8),new T.MeshBasicMaterial({color:0xffd9a0}));a.position.set(x,5.05,z);a.layers.set(LY);sc.add(a)}
/* a few street trees */
for(const x of[-24,-16,6,22,38]){const tr=new T.Mesh(new T.CylinderGeometry(.14,.2,2.6,8),new T.MeshStandardMaterial({color:0x4a3a2a}));tr.position.set(x,1.3,5.6);tr.layers.set(LY);sc.add(tr);const lf=new T.Mesh(new T.SphereGeometry(1.7,10,8),new T.MeshStandardMaterial({color:0x3c5a32,roughness:1}));lf.position.set(x,3.6,5.6);lf.scale.y=.85;lf.layers.set(LY);sc.add(lf)}
}

Object.assign(ZS,{setPlace,wpFix});
}
