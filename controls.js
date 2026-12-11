/* controls.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,cv,resize,isLand,scene,camera,ctex,floor,ledge,shutter,AABB,led,fan,L1,L2,LZ,cup,slip,fig,NM,ZONES,LAMPS,doorSeen,animAltar,BALC,A,flicker,P,npcTick,ITS,lab,DOORBLK,doScare,CINE,d1tick}=ZS;
/* ---------- input ---------- */
const ray=new THREE.Raycaster();ZS.ray=ray;ZS.look=null;ZS.stk=null;
const stickEl=$('stick'),knobEl=$('knob'),SR=52;
const cap=(e)=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}};
cv.addEventListener('pointerdown',e=>{if(ZS.state==='title'||ZS.state==='end')return;if(CINE.on){CINE.skip();return}
  if(ZS.PC){if(document.pointerLockElement!==cv){try{cv.requestPointerLock()}catch(_){}}else tap(innerWidth/2,innerHeight/2);return}
  if(isLand()&&e.clientX<innerWidth*.45&&!ZS.stk){ZS.stk={id:e.pointerId,ox:e.clientX,oy:e.clientY,vx:0,vy:0};stickEl.style.left=e.clientX+'px';stickEl.style.top=e.clientY+'px';stickEl.style.display='block';knobEl.style.transform='';P.tx=null;cap(e);return}
  if(!ZS.look){ZS.look={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:performance.now(),drag:false};cap(e)}});
cv.addEventListener('pointermove',e=>{
  if(ZS.stk&&e.pointerId===ZS.stk.id){let dx=e.clientX-ZS.stk.ox,dy=e.clientY-ZS.stk.oy;const l=Math.hypot(dx,dy);if(l>SR){dx*=SR/l;dy*=SR/l}ZS.stk.vx=dx/SR;ZS.stk.vy=dy/SR;knobEl.style.transform='translate('+dx+'px,'+dy+'px)';return}
  if(!ZS.look||e.pointerId!==ZS.look.id)return;const dx=e.clientX-ZS.look.lx,dy=e.clientY-ZS.look.ly;ZS.look.lx=e.clientX;ZS.look.ly=e.clientY;
  if(!ZS.look.drag&&Math.hypot(e.clientX-ZS.look.x,e.clientY-ZS.look.y)>10){ZS.look.drag=true;P.tx=null;P.fy=null}
  if(ZS.look.drag){P.yaw-=dx*.0062;P.pitch=Math.max(-.85,Math.min(.85,P.pitch-dy*.0062))}});
const up=e=>{if(ZS.stk&&e.pointerId===ZS.stk.id){ZS.stk=null;stickEl.style.display='none';return}
  if(!ZS.look||e.pointerId!==ZS.look.id)return;const p=ZS.look;ZS.look=null;if(!p.drag&&performance.now()-p.t<400)tap(e.clientX,e.clientY)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('mousemove',e=>{if(ZS.PC&&document.pointerLockElement===cv&&!CINE.on){P.tx=null;P.fy=null;P.yaw-=e.movementX*.0024;P.pitch=Math.max(-.85,Math.min(.85,P.pitch-e.movementY*.0024))}});
const keys={};addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
function tap(x,y){if(ZS.state==='title'||ZS.state==='end'||ZS.placeMode)return;
  ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,-(y/innerHeight)*2+1),camera);ray.layers.mask=camera.layers.mask;
  const hits=ray.intersectObjects(scene.children.filter(o=>o===floor||o.userData.it||o.isGroup&&o!==fan&&o!==fig||o===shutter||o===ledge||o===cup||o===slip),true);
  for(const h of hits){const o=h.object.userData.it;
    if(o){const d=Math.hypot(P.x-o.pos.x,P.z-o.pos.z);if(o.enabled()&&d<3.4&&!ZS.busy){go(o);return}if(d>=3.4&&!isLand()&&!ZS.PC){const dx=o.pos.x-P.x,dz=o.pos.z-P.z,L=Math.hypot(dx,dz);P.tx=o.pos.x-dx/L*1.6;P.tz=o.pos.z-dz/L*1.6;return}return}
    if(h.object===floor){if(isLand()||ZS.PC)return;P.tx=h.point.x;P.tz=h.point.z;return}}}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(e.key==='e'||e.key==='Enter'){const c=ZS.cur;if(c&&!ZS.busy)go(c)}});
const prompt=$('prompt');ZS.cur=null;
prompt.addEventListener('pointerdown',e=>{e.stopPropagation()});
prompt.addEventListener('click',e=>{e.stopPropagation();if(ZS.cur&&!ZS.busy)go(ZS.cur)});

/* first-person hands (only while interacting) */
const hands=new THREE.Group();camera.add(hands);hands.visible=false;
const HMt=c=>{const m=NM(c);m.depthTest=false;m.transparent=true;return m};  /* transparent = drawn in the last pass, so stains, dust and decals can never show over the hands */const skinH=HMt(0xc9a27e),sleeveH=HMt(0x4a5a72),clothH=HMt(0xe9e4d2),cupH=HMt(0xeeeeee),cupT=HMt(0x3a1d10);
function mkArm(){const g=new THREE.Group();hands.add(g);const up=new THREE.Group();g.add(up);
  for(const [geo,m,z] of [[new THREE.CylinderGeometry(.075,.09,.46,8),sleeveH,-.23],[new THREE.CylinderGeometry(.048,.062,.24,8),skinH,-.58]]){const me=new THREE.Mesh(geo,m);me.rotation.x=Math.PI/2;me.position.z=z;me.renderOrder=40;up.add(me)}
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),skinH);hd.scale.set(1,.7,1.35);hd.position.z=-.72;hd.renderOrder=40;up.add(hd);
  const cloth=new THREE.Mesh(new THREE.BoxGeometry(.17,.03,.15),clothH);cloth.position.set(0,-.06,-.76);cloth.renderOrder=41;cloth.visible=false;up.add(cloth);
  const cup=new THREE.Group();cup.position.set(0,.07,-.74);cup.visible=false;up.add(cup);
  const cb=new THREE.Mesh(new THREE.CylinderGeometry(.06,.045,.1,8),cupH);cb.renderOrder=41;cup.add(cb);const ct=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.012,8),cupT);ct.position.y=.045;ct.renderOrder=42;cup.add(ct);
  return {g,up,hd,cloth,cup}}
const HR=mkArm(),HL=mkArm();
/* the player's real arms: cut out of the main character model (T-pose, palms down), skinned, turned to point forward. The fingers curl for grips. */
const _Z=new THREE.Vector3(0,0,1),_X=new THREE.Vector3(1,0,0),_Y=new THREE.Vector3(0,1,0),_q1=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_Rq=new THREE.Quaternion(),_Rq2=new THREE.Quaternion();
function applyPose(A){if(!A.real)return;A.roll.rotation.z=A.r;const g=A.gr,sd=A.side;
  /* curl: fingers (index bones carry all four fingers in this rig) turn towards the palm, the thumb turns down and in */
  _Rq.set(0,0,0,1);let Pq=_q1.copy(A.hq);
  for(const [b,k] of A.fb){_Rq.setFromAxisAngle(_Z,-sd*k*g);_q2.copy(Pq).invert();b.quaternion.copy(_q2.multiply(_Rq).multiply(Pq).multiply(b.userData.q0));Pq=Pq.clone().multiply(b.quaternion)}
  Pq=_q1.copy(A.hq);
  for(const [b,k] of A.tb){_Rq.setFromAxisAngle(_X,k*g);_Rq2.setFromAxisAngle(_Y,sd*.45*k*g);_Rq.premultiply(_Rq2);_q2.copy(Pq).invert();b.quaternion.copy(_q2.multiply(_Rq).multiply(Pq).multiply(b.userData.q0));Pq=Pq.clone().multiply(b.quaternion)}}
(async()=>{try{
  const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
  const buf=await (await fetch('models/player.glb')).arrayBuffer(),X0=.26,K=1.25;let map=null;
  for(const [A,side] of [[HR,-1],[HL,1]]){   /* the character's right arm is at -x */
    const gl=await new Promise((ok,no)=>ld.parse(buf.slice(0),'',ok,no));gl.scene.updateMatrixWorld(true);
    let sm=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh)sm=o});if(!map)map=sm.material.map;
    const pa=sm.geometry.attributes.position,ix=sm.geometry.index.array,W=new THREE.Vector3(),keep=[];
    for(let t=0;t<ix.length;t+=3){let good=true;for(let k=0;k<3;k++){W.fromBufferAttribute(pa,ix[t+k]).applyMatrix4(sm.matrixWorld);if(side*W.x<X0||W.y<1.1||W.y>1.7){good=false;break}}
      if(good)keep.push(ix[t],ix[t+1],ix[t+2])}
    const g=sm.geometry.clone();g.setIndex(keep);sm.geometry=g;sm.frustumCulled=false;sm.renderOrder=40;
    sm.material=new THREE.MeshLambertMaterial({map,side:THREE.DoubleSide,depthTest:false,transparent:true});
    const bn=n=>gl.scene.getObjectByName('mixamorig'+(side<0?'Right':'Left')+n),pre=n=>{const b=bn(n);b.userData.q0=b.quaternion.clone();return b};
    const hand=bn('Hand');A.hq=hand.getWorldQuaternion(new THREE.Quaternion());
    A.fb=[[pre('HandIndex1'),.9],[pre('HandIndex2'),1.15],[pre('HandIndex3'),.8]];A.tb=[[pre('HandThumb1'),.35],[pre('HandThumb2'),.5],[pre('HandThumb3'),.4]];
    /* model space -> hand space: shoulder point on the arm axis at the origin, arm pointing forward (-z), up stays up, thumb on the inside */
    const S=new THREE.Vector3(side*X0,1.346+.044*X0,-.027-.104*X0),Rc=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(side,.044,-.104).normalize(),new THREE.Vector3(side,0,0));
    const Mx=side<0?new THREE.Matrix4().set(0,0,-1,0, 0,1,0,0, 1,0,0,0, 0,0,0,1):new THREE.Matrix4().set(0,0,1,0, 0,1,0,0, -1,0,0,0, 0,0,0,1);
    const Mt=new THREE.Matrix4().makeTranslation(-S.x,-S.y,-S.z),Mr=new THREE.Matrix4().makeRotationFromQuaternion(Rc),Ms=new THREE.Matrix4().makeScale(K,K,K);
    gl.scene.matrixAutoUpdate=false;gl.scene.matrix.copy(Mx).multiply(Ms).multiply(Mr).multiply(Mt);gl.scene.matrixWorldNeedsUpdate=true;
    const roll=new THREE.Group();roll.position.z=-.02;roll.add(gl.scene);A.up.add(roll);A.roll=roll;
    A.up.children.slice(0,3).forEach(c=>c.visible=false);A.side=side;A.gr=.15;A.r=0;A.tg=.15;A.tr=0;A.real=true;applyPose(A)}
}catch(e){console.warn('player arms not loaded',e)}})();
ZS.hMode='idle';let hT=0;ZS.hV=0;let hGoal=0;let hTO=0;
const handle=new THREE.Mesh(new THREE.BoxGeometry(.7,.07,.09),NM(0x2c2f33));handle.position.set(0,-1.12,0);shutter.add(handle);
const _v=new THREE.Vector3(),_u=new THREE.Vector3(0,0,-1),_d=new THREE.Vector3();
function aim(a,side,tx,ty,tz){a.g.position.set(side*.3,-.55,-.05);_d.set(tx-side*.3,ty+.55,tz+.05);const L=_d.length();_d.normalize();a.g.quaternion.setFromUnitVectors(_u,_d);a.up.scale.set(.85,.85,Math.max(.6,L/.78))}
function setHands(mode,t,ht){HR.tg=HL.tg=.06;HR.tr=HL.tr=0;HR.cloth.visible=HL.cloth.visible=HR.cup.visible=HL.cup.visible=false;HR.hd.scale.set(1,.7,1.35);
  aim(HL,-1,-.3,-.45,-.5);aim(HR,1,.3,-.45,-.5);
  if(mode==='wipe'){aim(HR,1,Math.sin(t)*.22,.0,-.6);HR.cloth.visible=true}
  else if(mode==='reach'){const k=Math.sin(Math.min(1,ht/.8)*Math.PI);aim(HR,1,.14,-.32+k*.06,-.5-k*.18)}
  else if(mode==='kopi'){aim(HR,1,.14,-.3,-.52);HR.cup.visible=true;aim(HL,-1,-.12,-.36,-.5);HR.tg=.55;HR.tr=-1.45}
  else if(mode==='serve'){aim(HR,1,.2,-.26,-.64);HR.cup.visible=true;HR.tg=.55;HR.tr=-1.45}
  else if(mode==='knock'){aim(HR,1,.1,-.12,-.55-.08*Math.max(0,Math.sin(t*1.9)));HR.hd.scale.set(1.15,1,1.15);HR.tg=1;HR.tr=-.6}
  else if(mode==='lift'){handle.getWorldPosition(_v);camera.worldToLocal(_v);aim(HR,1,_v.x+.13,_v.y-.05,_v.z);aim(HL,-1,_v.x-.13,_v.y-.05,_v.z);HR.tg=HL.tg=1;HR.tr=-Math.PI;HL.tr=Math.PI}}
function handAct(mode,ms){ZS.hMode=mode;hT=0;hGoal=1;clearTimeout(hTO);hTO=setTimeout(()=>{hGoal=0},ms)}
function handTick(dt){ZS.hV+=(hGoal-ZS.hV)*Math.min(1,dt*9);if(hGoal===0&&ZS.hV<.03)ZS.hV=0;hands.visible=ZS.hV>.03;if(!hands.visible)return;hT+=dt;hands.position.y=-(1-ZS.hV)*.7;
  if(ZS.hMode==='lift'){handle.getWorldPosition(_v);const hz=Math.max(.8,Math.abs(3.96-P.z)),want=hGoal?Math.max(-.7,Math.min(.6,Math.atan2(_v.y-1.6,hz)+.12)):0;P.pitch+=(want-P.pitch)*Math.min(1,dt*4)}
  camera.rotation.x=P.pitch;camera.updateMatrixWorld(true);setHands(ZS.hMode,hT*7,hT);for(const A of[HR,HL]){const k=Math.min(1,dt*10);A.gr+=(A.tg-A.gr)*k;A.r+=(A.tr-A.r)*k;applyPose(A);A.cup.position.set(A.real&&A.tr<-1?-.075:0,A.real&&A.tr<-1?-.01:.07,A.real&&A.tr<-1?-.66:-.74)}}
const HMODE={wipe:['wipe',1500],cups:['reach',1200],kopi:['kopi',1700],serve:['serve',1700],sugar:['reach',1200],bath:['reach',1200],note:['reach',1200],housedoor:['reach',1200],radio:['reach',1100],fuse:['reach',1100],hatch:['reach',1100],shutter:['lift',1900]};
function go(o){const dx=o.pos.x-P.x,dz=o.pos.z-P.z;if(Math.hypot(dx,dz)>.3)P.fy=Math.atan2(-dx,-dz);const h=HMODE[o.id];if(h&&!(o.id==='shutter'&&ZS.state==='d1_lock'&&P.z<4.3)&&!(o.id==='housedoor'&&ZS.state==='d1_home'))handAct(h[0],h[1]);o.act()}
/* markers */
const MK={};
const HF=[[6.4,4.6,2.5,10,1.25],[9.4,2.4,2.5,11,1.25],[12.4,3,2.5,10.5,1.25],[15.4,5.4,2.4,9,1.2],[5.4,10,13.4,9,4.5],[2.6,9.6,2.6,8,1.3,-32,3.9,13.6]];
const ICONS={touch:{r:HF},wipe:{r:HF,p:'M3 22q4.5 -2.6 9 0t9 0'},grab:{r:[[6.4,8,11.6,4.2,2.1],[6,11.4,12.4,4,2],[6.4,14.6,11.6,4,2],[5,6,14,13.4,5],[3.2,7.4,5,3,1.5,25,5.7,8.9]]},
 knock:{r:[[5,8,14,11,4.5],[5.6,4.6,2.8,5,1.4],[8.6,3.6,2.8,6,1.4],[11.6,3.6,2.8,6,1.4],[14.6,4.6,2.8,5,1.4]],p:'M1.5 8.5l2-1.2M1 12h2.4M1.5 15.5l2 1.2'}};
const iconSvg=k=>{const d=ICONS[k];return 'url("data:image/svg+xml;utf8,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><g fill='#fff'>"+d.r.map(r=>"<rect x='"+r[0]+"' y='"+r[1]+"' width='"+r[2]+"' height='"+r[3]+"' rx='"+r[4]+"'"+(r[5]?" transform='rotate("+r[5]+" "+r[6]+" "+r[7]+")'":'')+'/>').join('')+"</g>"+(d.p?"<path d='"+d.p+"' stroke='#6b4400' stroke-width='1.3' stroke-linecap='round' fill='none'/>":'')+'</svg>')+'")'};
const ICF={shutter:'grab',wipe:'wipe',cups:'grab',kopi:'grab',serve:'grab',sugar:'grab',housedoor:'knock'},icOf=o=>ICF[o.id]||'touch';ICF.man='grab';
const mkTexs={};function mkTexFor(k){if(mkTexs[k])return mkTexs[k];const d=ICONS[k];const t=mkTexs[k]=ctex(48,48,c=>{c.fillStyle='rgba(20,16,10,.78)';c.beginPath();c.arc(24,24,21,0,7);c.fill();c.strokeStyle='#F2B531';c.lineWidth=2.6;c.stroke();c.save();c.translate(24,24);c.scale(1.15,1.15);c.translate(-12,-12);c.fillStyle='#fff';
  for(const r of d.r){c.save();if(r[5]){c.translate(r[6],r[7]);c.rotate(r[5]*Math.PI/180);c.translate(-r[6],-r[7])}const x=r[0],y=r[1],w=r[2],h=r[3],q=Math.min(r[4],w/2,h/2);c.beginPath();c.moveTo(x+q,y);c.arcTo(x+w,y,x+w,y+h,q);c.arcTo(x+w,y+h,x,y+h,q);c.arcTo(x,y+h,x,y,q);c.arcTo(x,y,x+w,y,q);c.closePath();c.fill();c.restore()}
  if(d.p){c.strokeStyle='#F2B531';c.lineWidth=1.3;c.lineCap='round';c.stroke(new Path2D(d.p))}c.restore()});t.minFilter=t.magFilter=THREE.LinearFilter;return t}
function markers(t){const arrow=$('arrow');let tgt=null,td=1e9;
  for(const o of ITS){const on=o.enabled()&&o.id!=='atuk'||o.enabled();let m=MK[o.id];if(!m){m=MK[o.id]=new THREE.Sprite(new THREE.SpriteMaterial({map:mkTexFor(icOf(o)),depthTest:false,transparent:true,fog:false}));m.renderOrder=20;m.visible=false;scene.add(m)}
    const d=Math.hypot(o.pos.x-P.x,o.pos.z-P.z);m.visible=!!(on&&!o.noMark&&d>2.2&&d<14&&!CINE.on);if(on&&!o.noMark&&d<td&&d>2.2){td=d;tgt=o}
    if(m.visible){m.position.set(o.pos.x,o.pos.y+.55+Math.sin(t/260)*.05,o.pos.z);const sc=.2+d*.045;m.scale.set(sc,sc,1)}}
  if(tgt){const v=tgt.pos.clone().project(camera);let x=v.x,y=v.y;const behind=v.z>1;if(behind){x=-x;y=-y}
    if(!behind&&Math.abs(x)<.92&&Math.abs(y)<.85){arrow.style.display='none'}else{const a=Math.atan2(y,x);let ex=Math.cos(a),ey=Math.sin(a);const k=Math.max(Math.abs(ex)/.9,Math.abs(ey)/.8);ex/=k;ey/=k;arrow.style.display='block';arrow.style.left=(innerWidth*(ex+1)/2-11)+'px';arrow.style.top=(innerHeight*(1-ey)/2-11)+'px';arrow.style.transform='rotate('+(Math.PI/2-a)*57.3+'deg)'}}
  else arrow.style.display='none'}
/* ---------- loop ---------- */
const EYE={y:1.6};
function collide(){if(CINE.noclip)return;let bd=1e9,bx=P.x,bz=P.z;for(const [a,b,c,d] of ZONES){const x=Math.max(a,Math.min(b,P.x)),z=Math.max(c,Math.min(d,P.z)),q=(x-P.x)**2+(z-P.z)**2;if(q<bd){bd=q;bx=x;bz=z}}P.x=bx;P.z=bz;const r=.32;
  for(const [a,b,c,d] of AABB){if(P.x>a-r&&P.x<b+r&&P.z>c-r&&P.z<d+r){const l=P.x-(a-r),rr=(b+r)-P.x,t=P.z-(c-r),bt=(d+r)-P.z,m=Math.min(l,rr,t,bt);if(m===l)P.x=a-r;else if(m===rr)P.x=b+r;else if(m===t)P.z=c-r;else P.z=d+r}}}
ZS.last=0;let acc=0;let flickT=3;
function update(dt){
  {const inside=P.x>3&&P.x<15&&P.z>15&&P.z<23;if(BALC[0].visible===inside)BALC.forEach(m=>m.visible=!inside)}
  animAltar(performance.now()/1000);
  if(/^d[2-5]_go$|^d4_pgo$/.test(ZS.state)&&!doorSeen[ZS.state]&&AABB.indexOf(DOORBLK)<0)AABB.push(DOORBLK)
  {const dg=window.__doorG;if(dg){const shut=Math.abs(dg.rotation.y)<.3,i=AABB.indexOf(DOORBLK);if(shut&&i<0)AABB.push(DOORBLK);else if(!shut&&i>=0)AABB.splice(i,1)}}   /* a shut front door is solid both ways; an open one lets you through */
  let moving=false;
  if(CINE.on){P.tx=null;ZS.stk=null;ZS.look=null;if(ZS.PC&&document.pointerLockElement)document.exitPointerLock()}
  if(P.tx!==null&&ZS.state!=='end'){const dx=P.tx-P.x,dz=P.tz-P.z,d=Math.hypot(dx,dz);
    if(d<.12)P.tx=null;else{const sp=1.9*dt*(ZS.G.spd||1),k=Math.min(1,sp/d);const ox=P.x,oz=P.z;P.x+=dx*k;P.z+=dz*k;collide();moving=true;
      if(Math.hypot(P.x-ox,P.z-oz)<sp*.2)P.tx=null;
      const hd=Math.atan2(-dx,-dz);let df=hd-P.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));P.yaw+=df*Math.min(1,dt*3.2)}}
  {let jx=0,jy=0;if(ZS.stk&&(Math.abs(ZS.stk.vx)>.12||Math.abs(ZS.stk.vy)>.12)){jx=ZS.stk.vx;jy=ZS.stk.vy}
   if(CINE.on){jx=jy=0}else{if(keys.w||keys.arrowup)jy-=1;if(keys.s||keys.arrowdown)jy+=1;if(keys.a)jx-=1;if(keys.d)jx+=1;if(keys.arrowleft)P.yaw+=dt*1.6;if(keys.arrowright)P.yaw-=dt*1.6}
   const mag=Math.min(1,Math.hypot(jx,jy));
   if(mag>.01&&ZS.state!=='end'&&!CINE.on){P.tx=null;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),sp=2.1*dt*mag*(ZS.G.spd||1),l=Math.hypot(jx,jy);const ox=P.x,oz=P.z;
     P.x+=((-jy/l)*fx+(jx/l)*rx)*sp;P.z+=((-jy/l)*fz+(jx/l)*rz)*sp;collide();moving=Math.hypot(P.x-ox,P.z-oz)>sp*.15}}
  if(moving){P.bob+=dt*9;ZS.walkT+=dt;if(ZS.walkT>.52){ZS.walkT=0;A.step()}}
  camera.position.set(P.x,EYE.y+(moving?Math.sin(P.bob)*.035:0),P.z);camera.rotation.y=P.yaw;camera.rotation.x=P.pitch;
  {let zx=0,zy=2.5,zz=0,zk=0;
   if(P.z>4.2&&P.z<14.8&&(P.z>14.2?!(P.x>3&&P.x<15.2):true)){let lx=LAMPS[0];for(const l of LAMPS)if(Math.abs(l-P.x)<Math.abs(lx-P.x))lx=l;zx=lx;zy=3.5;zz=10.5;zk=ZS.SK}
   else if(P.z>=14.8&&P.x>3&&P.x<15.2){zk=({day:3.8,dusk:5.5,night:4.2})[ZS.TIME];zy=2.3;if(P.x<7.2){zx=5.2;zz=19}else if(P.z<19.4){zx=P.x<11.2?9.1:13.1;zz=17.2}else{zx=11;zz=21.2}}
   else if(P.x<-5){zx=-8.25;zz=2.5;zk=6}   /* corridor + bathroom */
   else if(P.x<7.2&&P.z>-9&&P.z<4.5){zx=1.25;zz=-5.5;zk=7}   /* shop + kitchen: the kitchen light stays on, so it never pops when you walk in */
   {const cp=LZ.position,dd=Math.hypot(zx-cp.x,zz-cp.z)+Math.abs(zy-cp.y);
    if(dd>1.5){ZS.ZKc+=(0-ZS.ZKc)*Math.min(1,dt*9);if(ZS.ZKc<.06){cp.set(zx,zy,zz)}}
    else{const a=Math.min(1,dt*6);cp.x+=(zx-cp.x)*a;cp.y+=(zy-cp.y)*a;cp.z+=(zz-cp.z)*a;ZS.ZKc+=(zk-ZS.ZKc)*a}
    ZS.ZK=ZS.ZKc;LZ.intensity=ZS.lightF*ZS.ZK*ZS.ZD}}
  fan.rotation.y+=dt*(ZS.lightsOn?2.2:.4);
  d1tick(dt);npcTick(dt);markers(performance.now());handTick(dt);
  if(P.fy!==null){let df=P.fy-P.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));if(Math.abs(df)<.02)P.fy=null;else P.yaw+=df*Math.min(1,dt*6)}
  led.visible=ZS.state==='dark'?(Math.floor(performance.now()/450)%2===0):false;
  if(ZS.lightsOn&&!ZS.busy&&ZS.TIME==='night'){flickT-=dt;if(flickT<0){flickT=3+Math.random()*6;if(Math.random()<.5)flicker([.35,1],60)}}
  /* prompt */
  let best=null,bd=9;const fw=new THREE.Vector3(-Math.sin(P.yaw),0,-Math.cos(P.yaw));
  if(!ZS.busy)for(const o of ITS){if(!o.enabled())continue;const dx=o.pos.x-P.x,dz=o.pos.z-P.z,d=Math.hypot(dx,dz);if(d<3.4&&(dx*fw.x+dz*fw.z)/d>.1&&d<bd){bd=d;best=o}}
  if(best!==ZS.cur){ZS.cur=best;prompt.style.display=ZS.cur?'flex':'none'}
  if(ZS.cur){const l=(ZS.PC?'[E]  ':'')+lab(ZS.cur);if(prompt.textContent!==l)prompt.textContent=l;const k=icOf(ZS.cur);if(prompt.dataset.ic!==k){prompt.dataset.ic=k;prompt.style.setProperty('--ic',iconSvg(k))}}
  /* scare trigger: look at the figure, or get close */
  if(ZS.state==='lit2'&&!ZS.scareDone&&!ZS.busy&&fig.visible&&ZS.lightsOn){const dx=fig.position.x-P.x,dz=fig.position.z-P.z,d=Math.hypot(dx,dz);const vis=(dx*fw.x+dz*fw.z)/d;
    if(vis>.8&&d<7)ZS.lookT+=dt;else ZS.lookT=Math.max(0,ZS.lookT-dt*.5);
    if(ZS.lookT>1.4||d<2.2){ZS.lookT=0;doScare()}}
}
ZS.ema=33;let adT=0;let SHN=0;
function frame(t){requestAnimationFrame(frame);const raw=t-ZS.last;if(raw<14)return;const dt=Math.min(.07,raw/1000);ZS.last=t;ZS.ema=ZS.ema*.93+Math.min(raw,200)*.07;adT+=raw;
  if(adT>1500){adT=0;if(ZS.QM==='auto'){
    /* Auto smoothness: if frames get slow, step down 1) shadows+haze, 2-4) sharpness; if it stays smooth for ~9s, step back up */
    if(ZS.cool>0)ZS.cool--;else if(ZS.ema>37&&ZS.AL<4){ZS.AL++;ZS.okT=0;ZS.cool=2;ZS.autoApply()}
    else if(ZS.ema<24&&ZS.AL>0){ZS.okT+=1.5;if(ZS.okT>=9){ZS.AL--;ZS.okT=0;ZS.cool=2;ZS.autoApply()}}else ZS.okT=0}}
  update(dt);{const inH=P.x>3&&P.x<15.2&&P.z>15&&P.z<23.2;ZS.FIN+=((inH?.3:1)-ZS.FIN)*Math.min(1,dt*3);ZS.HV+=((inH?1:0)-ZS.HV)*Math.min(1,dt*3);
    /* the two shop tube lights are far out of range in the house, so borrow them there: every room stays evenly lit (fades out, hops, fades in) */
    const h=ZS.HV>.5,fd=Math.abs(1-2*ZS.HV),i1=L1.intensity,i2=L2.intensity;if(h){L1.position.set(5.6,2.6,18.2);L2.position.set(11.6,2.6,19.8)}else{L1.position.set(0,2.6,1.4);L2.position.set(0,2.6,-1.7)}
    L1.intensity=i1*fd;L2.intensity=i2*fd;const d0=scene.fog.density;scene.fog.density=d0*ZS.FIN;if(++SHN%3===1)ZS.renderer.shadowMap.needsUpdate=true;ZS.renderer.render(scene,camera);scene.fog.density=d0;L1.intensity=i1;L2.intensity=i2}}
Object.assign(ZS,{stickEl,handAct,HMODE,ICF,EYE,frame});
}
