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
  if(!ready){init();align();setupBikes();lots()}
  const jm=jumpMode();if(street)street[3]=jm?9.6:STREET_Z1;
  peopleTick();
  const free=!CINE.on&&!ZS.busy&&!CINE.noclip&&!jumping;
  if(jm&&free){
    /* walking never travels between the places any more: the ends of the road are walls, the bike is the only way */
    {const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}}
  else if(!jumping){const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}});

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
  loadBikeModel()}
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
  if(to==='home'){P.x=6.1;P.z=14.5;P.yaw=P.fy=Math.PI}else{P.x=-.8;P.z=7.0;P.yaw=P.fy=0}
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

Object.assign(ZS,{setPlace,wpFix});
}
