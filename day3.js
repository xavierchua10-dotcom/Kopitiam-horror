/* DAY 3 — scary. Atuk is away. Smoke, the five regulars at the hatch (each one a little wrong), a sixth order nobody made, a call that is only static. */
export default function install(G){
const {THREE,scene,camera,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,FEET,shutter,
  $,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,tapOn,tapOff,STREAM,lids,startAlarm,stopAlarm,drawClock,
  showCrowd,drawBoard,day1Props,shutBlock,atukLeave,M,B,box,ctex,DRINKS,SERVED,mkDrink,svDrink,chWipe,padAdd,padReset}=G;
const yawFrom=G.yawFrom;

const pace=(x,z,sp_=1.7)=>{const x0=P.x,z0=P.z,L=Math.hypot(x-x0,z-z0);if(L<.9)return Promise.resolve();let st=0;
  return tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(x-x0)*e;P.z=z0+(z-z0)*e;st++;EYE.y=1.6+Math.sin(performance.now()/110)*.035*Math.min(1,Math.min(k,1-k)*8);if(st%16===0)A.step()},Math.max(700,L/sp_*1000)).then(()=>{EYE.y=1.6})};
const card=async(h,sm,ms=2400)=>{const dc=$('dcard');dc.innerHTML=h+'<small>'+sm+'</small>';dc.style.opacity=1;await sleep(ms);dc.style.opacity=0};

/* smoke haze: a soft warm-grey wash over the picture, only on Day 3 */
const haze=document.createElement('div');haze.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity 2.5s;z-index:3;background:radial-gradient(ellipse at 50% 55%,rgba(150,50,40,.05) 0%,rgba(120,28,24,.36) 100%);animation:lo-beat 3.4s ease-in-out infinite';
{const st=document.createElement('style');st.textContent='@keyframes lo-beat{0%,100%{filter:brightness(.8)}12%{filter:brightness(1.25)}24%{filter:brightness(.9)}36%{filter:brightness(1.15)}}';document.head.appendChild(st)}
document.body.appendChild(haze);

/* the TV on the east wall */
const tvC=document.createElement('canvas');tvC.width=96;tvC.height=60;const tvX=tvC.getContext('2d'),tvT=new THREE.CanvasTexture(tvC);tvT.colorSpace=THREE.SRGBColorSpace;tvT.magFilter=THREE.NearestFilter;
const TV=new THREE.Group();TV.position.set(4.93,2.1,.5);TV.scale.set(1,1.35,1.35);scene.add(TV);
box(.08,.5,.78,M(0x1a1a1e),0,0,0,TV);
{const scr=new THREE.Mesh(new THREE.PlaneGeometry(.68,.42),new THREE.MeshBasicMaterial({map:tvT,fog:false}));scr.rotation.y=-Math.PI/2;scr.position.x=-.045;TV.add(scr)}
let tvMode='off',tvLast=0;
function drawTV(){const c=tvX;
  if(tvMode==='off'){const gr=c.createLinearGradient(0,0,96,60);gr.addColorStop(0,'#0d1116');gr.addColorStop(.55,'#05070a');gr.addColorStop(1,'#080b0f');c.fillStyle=gr;c.fillRect(0,0,96,60);c.fillStyle='rgba(190,205,225,.07)';c.beginPath();c.moveTo(8,0);c.lineTo(38,0);c.lineTo(10,60);c.lineTo(0,60);c.lineTo(0,30);c.fill();c.fillStyle='rgba(255,255,255,.035)';c.fillRect(0,0,96,2);c.fillStyle='#b8201a';c.fillRect(88,56,3,2)}
  else{
    if(tvMode==='news'){c.fillStyle='#12305c';c.fillRect(0,0,96,60);c.fillStyle='#c0272d';c.fillRect(0,6,96,10);c.fillStyle='#fff';c.font='bold 9px sans-serif';c.fillText('BERITA TERKINI',6,14);
      c.fillStyle='#e9e9e9';c.font='bold 8px sans-serif';c.fillText('LORI LANGGAR KEDAI',4,40);c.fillText('KOPI DI JALAN',4,50);
      c.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<5;i++)c.fillRect(0,Math.random()*60,96,1+Math.random()*2)}
    if(tvMode==='crash'){c.fillStyle='#1a0a06';c.fillRect(0,0,96,60);for(let i=0;i<10;i++){const x=i*10+Math.random()*4,h=14+Math.random()*24;c.fillStyle=i%2?'#ff7a1a':'#ffb030';c.beginPath();c.moveTo(x-6,42);c.lineTo(x+Math.random()*3,42-h);c.lineTo(x+6,42);c.fill()}
      c.fillStyle='#c0272d';c.fillRect(0,0,96,9);c.fillStyle='#fff';c.font='bold 7px sans-serif';c.fillText('BERITA TERKINI',3,7);c.fillStyle='rgba(0,0,0,.75)';c.fillRect(0,42,96,18);c.fillStyle='#fff';c.fillText('LORI LANGGAR KEDAI KOPI',2,50);c.fillStyle='#ffd24a';c.fillText('7 MAUT · 1 TERSELAMAT',2,58)}
    const im=c.getImageData(0,0,96,60),d=im.data,amt=tvMode==='static'?1:tvMode==='crash'?.08:.35;
    for(let i=0;i<d.length;i+=4){if(Math.random()<amt){const v=60+Math.random()*190|0;d[i]=d[i+1]=d[i+2]=v}}
    c.putImageData(im,0,0)}
  tvT.needsUpdate=true}
tvSet0();
G.tick.push(()=>{if(tvMode==='off')return;const n=performance.now();if(n-tvLast>90){tvLast=n;drawTV()}});
const tvSet=m=>{tvMode=m;drawTV()};function tvSet0(){tvMode='off';drawTV()}

/* the figure across the road */
const FIG=new THREE.Group();FIG.position.set(-6,0,10.3);FIG.visible=false;scene.add(FIG);
/* the black figure: built like the other people (round head, arms, legs), all black, only the eyes are white. its front is +z at rotation 0. */
{const K=0x050506,pm=G.person(0,0,Math.PI,K,K,K,{bot:K,shoe:K,f:{}});scene.remove(pm);FIG.add(pm);pm.position.set(0,0,0);pm.rotation.y=Math.PI;pm.visible=true;pm.scale.setScalar(1.04);
 pm.userData.head.traverse(o=>{if(o.isMesh&&o.material&&o.material.map)o.material=new THREE.MeshLambertMaterial({color:0x050506})});   /* no painted face: smile and blush would make him friendly */
 const wm=new THREE.MeshBasicMaterial({color:0xf2f0e6,fog:false});
 for(const q of[-1,1]){const e=new THREE.Mesh(new THREE.PlaneGeometry(.045,.05),wm);e.position.set(q*.065,.02,.172);pm.userData.head.add(e)}
 FIG.userData.pm=pm;let ph=0,lx=null,lz=null;
 G.tick.push(dt=>{if(!FIG.visible){lx=null;return}
   if(lx!==null){const d=Math.hypot(FIG.position.x-lx,FIG.position.z-lz);
     if(d/Math.max(dt,.001)>.4&&d<3){ph+=d*3.3;G.pose(pm,ph,'walk')}else G.pose(pm,0,FIG.userData.sit?'sit':'stand')}
   lx=FIG.position.x;lz=FIG.position.z;pm.userData.head.rotation.x=.2;
   if(FIG.userData.hunch){pm.userData.body.rotation.x=.4;pm.userData.head.rotation.x=.75}else if(FIG.userData.up){pm.userData.head.rotation.x=-.45}})}

/* the real model of the black figure (Mixamo rig). the block figure above stays only as a fallback until it has loaded. */
(async()=>{try{
 const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');
 const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
 const gltf=await new Promise((ok,no)=>ld.load('models/shadow.glb',ok,undefined,no));
 const root=gltf.scene,blk=new THREE.MeshLambertMaterial({color:0x050506});let sm=null;
 root.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.material=blk;if(m.isSkinnedMesh)sm=m}});
 root.updateMatrixWorld(true); const b0=new THREE.Box3().setFromObject(root),sz=b0.getSize(new THREE.Vector3()),c0=b0.getCenter(new THREE.Vector3()),H=1.88,k=H/sz.y;
 const holder=new THREE.Group();holder.add(root);root.scale.setScalar(k);root.position.set(-c0.x*k,-b0.min.y*k,-c0.z*k);FIG.add(holder);
 holder.updateMatrixWorld(true);
 const hd=root.getObjectByName('mixamorigHead'),sp=root.getObjectByName('mixamorigSpine1');
 /* the eyes: find the face by shooting rays at the model while it is still in its T-pose, then fix them to the head bone */
 {const rc=new THREE.Raycaster(),hp=hd.getWorldPosition(new THREE.Vector3());let top=hp.y+.2;
  rc.set(new THREE.Vector3(hp.x,hp.y+1,hp.z),new THREE.Vector3(0,-1,0));let h=rc.intersectObject(sm,false)[0];if(h)top=h.point.y;
  const ey=top-.105,wm=new THREE.MeshBasicMaterial({color:0xf2f0e6,fog:false,side:THREE.DoubleSide});
  for(const q of[-1,1]){rc.set(new THREE.Vector3(hp.x+q*.042,ey,hp.z+2),new THREE.Vector3(0,0,-1));h=rc.intersectObject(sm,false)[0];if(!h)continue;
   const e=new THREE.Mesh(new THREE.CircleGeometry(.5,14),wm);e.scale.set(.05,.02,1);
   const n=new THREE.Vector3(0,0,1);e.position.copy(h.point).addScaledVector(n,.006);e.quaternion.setFromEuler(new THREE.Euler(0,0,-q*.38));
   scene.add(e);e.updateMatrixWorld(true);hd.attach(e)}}
 const clip=n=>gltf.animations.find(a=>a.name===n),mx=new THREE.AnimationMixer(root);
 const A={stand:mx.clipAction(clip('Idle')),walk:mx.clipAction(clip('Walk Formal')),sit:mx.clipAction(clip('Sitting Idle'))};
 let cur=null,mode='';const go=m=>{if(m===mode)return;mode=m;holder.position.z=m==='sit'?.24:0;const n=A[m];n.reset();n.enabled=true;n.play();if(cur)cur.crossFadeTo(n,.18,false);else n.setEffectiveWeight(1);cur=n};go('stand');
 /* the old code poses the figure through these; they now steer the bones instead */
 const pm0=FIG.userData.pm,pr=()=>({rotation:{x:0}}),U={head:pr(),body:pr(),aL:{up:pr(),fo:pr()},aR:{up:pr(),fo:pr()}};
 FIG.userData.pm={userData:U};if(pm0)pm0.visible=false;
 const _a=new THREE.Quaternion(),_b=new THREE.Quaternion(),X=new THREE.Vector3(1,0,0);
 const rel=(bn,ang)=>{if(!bn||!ang)return;bn.parent.updateWorldMatrix(true,false);bn.parent.getWorldQuaternion(_a);root.getWorldQuaternion(_b);_a.premultiply(_b.invert());
  _b.copy(_a).invert().multiply(new THREE.Quaternion().setFromAxisAngle(X,ang)).multiply(_a).multiply(bn.quaternion);bn.quaternion.copy(_b)};
 const la=root.getObjectByName('mixamorigLeftArm'),ra=root.getObjectByName('mixamorigRightArm'),nk=root.getObjectByName('mixamorigNeck');
 let lx=null,lz=null,v=0;
 G.tick.push(dt=>{if(!FIG.visible){lx=null;return}
  if(lx!==null){const d=Math.hypot(FIG.position.x-lx,FIG.position.z-lz),vi=d<3?d/Math.max(dt,.001):0;v+=(vi-v)*Math.min(1,dt*8)}
  lx=FIG.position.x;lz=FIG.position.z;
  const m=v>.4?'walk':FIG.userData.sit?'sit':'stand';go(m);if(m==='walk')A.walk.timeScale=Math.max(.5,Math.min(1.5,v/2.4));
  mx.update(dt);
  if(FIG.userData.hunch){rel(sp,.4);rel(nk,.6)}else if(FIG.userData.up)rel(nk,-.45);
  const ua=U.aL.up.rotation.x;if(ua){rel(la,ua);rel(ra,ua)}});
}catch(e){console.warn('shadow model not loaded',e)}})();


/* the little things that are wrong with each customer (they show up from Day 3) */
const sph=(r,m,x,y,z,p,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
let detDone=false;

function details(){if(detDone)return;detDone=true;
  const red=M(0xa22d22,{emissive:0x300806}),dark=M(0x3a0f0c),soot=M(0x24201c);
  /* Mak Cik Salmah: a burn up the arm */
  {const u=CROWD[1].userData;sph(.085,red,0,-.14,.02,u.aL.fo,1,2.4,.9);sph(.08,red,0,-.26,0,u.aL.fo,1.1,1.1,1.1);sph(.09,dark,.02,-.05,.03,u.aL.up,1,2,.9);sph(.06,red,0,-.14,.02,u.aR.fo,1,1.6,.8)}
  /* Ah Seng: a watch, soot on his shirt */
  {const u=CROWD[0].userData,fo=u.aL.fo,band=new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.045,10),M(0x9a9a9a));band.position.y=-.2;fo.add(band);
   const face=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.05),new THREE.MeshBasicMaterial({color:0xe8e4d4}));face.position.set(0,-.2,.072);fo.add(face);
   sph(.12,soot,.06,1.22,.12,u.body,1,1.3,.35);sph(.07,soot,-.1,1.35,.14,u.body,1,1,.4)}
  /* Raj: only one shoe, a scraped foot */
  {const u=CROWD[2].userData,sh=u.L.sh,shoe=sh.children[2];shoe.visible=false;
   sph(.072,M(0x8a5836),0,-.41,.05,sh,1,.6,1.8);sph(.05,red,.02,-.41,.09,sh,1,.5,1.2);sph(.1,soot,-.04,1.2,.14,u.body,1,1.2,.35)}
  /* Mei Ling: a dark stain on her top, soot on her hands */
  {const u=CROWD[4].userData;sph(.14,red,.09,1.22,.12,u.body,1,1.4,.32);sph(.07,dark,.14,1.1,.14,u.body,1,1,.3);sph(.065,soot,0,-.26,0,u.aR.fo)}
  /* Pak Hassan: the same newspaper page, smudged */
  {const t=ctex(60,80,c=>{c.fillStyle='#d9d2bd';c.fillRect(0,0,60,80);c.fillStyle='#2a2824';c.fillRect(4,5,52,9);c.fillStyle='#555';for(let y=20;y<74;y+=4)c.fillRect(5,y,50,1.5);
     c.fillStyle='#222';c.font='bold 8px sans-serif';c.fillText('7',27,78);c.fillStyle='rgba(30,25,20,.55)';c.beginPath();c.ellipse(30,44,20,14,.3,0,7);c.fill();c.fillStyle='rgba(120,20,16,.5)';c.beginPath();c.ellipse(40,52,9,7,0,0,7);c.fill()}),
   pm=new THREE.Mesh(new THREE.PlaneGeometry(.36,.48),new THREE.MeshLambertMaterial({map:t}));pm.rotation.x=-Math.PI/2;pm.rotation.z=.12;pm.position.set(-.7,.785,-.4);scene.add(pm);goreFloor.push(pm)}
}


/* ---- blood / burn texture painting ---- */
const mkT=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const rnd=(a,b)=>a+Math.random()*(b-a);
const blob=(g,x,y,r,cols)=>{for(let k=0;k<cols.length;k++){g.fillStyle=cols[k];const rr=r*(1-k*.22);g.beginPath();for(let i=0;i<=12;i++){const an=i/12*Math.PI*2,rad=rr*rnd(.7,1.15);i?g.lineTo(x+Math.cos(an)*rad*1.1,y+Math.sin(an)*rad):g.moveTo(x+Math.cos(an)*rad*1.1,y+Math.sin(an)*rad)}g.closePath();g.fill()}};
const drips=(g,x,y,n,spread,len,wd)=>{for(let i=0;i<n;i++){const dx=x+rnd(-spread,spread),l=rnd(len*.4,len),w=rnd(wd*.6,wd);g.fillStyle='#4a0806';g.fillRect(dx-w/2,y,w,l);g.fillStyle='#8a100c';g.fillRect(dx-w/2+.5,y,Math.max(1,w-1.5),l);g.fillStyle='#4a0806';g.beginPath();g.arc(dx,y+l,w*.8,0,7);g.fill();g.fillStyle='#c2281c';g.fillRect(dx-w/2+.5,y+2,1,l*.6)}};
const BL=['#3c0605','#6e0b09','#a8160e'];
/* wrap-around texture for a body shell: front is at u=0 (drawn at both ends) */
const shellTex=(w,h,draw)=>mkT(w,h,(g,W,H)=>{for(const ox of[0,W])draw(g,ox,W,H)});
const shell=(parent,rt,rb,h,y,sz,tex,sx=1)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,14,1,true),new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:THREE.DoubleSide}));m.position.y=y;m.scale.z=sz;m.scale.x=sx;parent.add(m);return m};
const capS=(parent,r,y,tex,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),new THREE.MeshLambertMaterial({map:tex,transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.y=y;m.scale.set(sx,sy,sz);parent.add(m);return m};
/* paint straight onto a person's face texture so it sticks to the skin */
const faceCv=hd=>{const m=hd.children[0].material.map;return[m.image.getContext('2d'),m]};
const FP=(hd,fn)=>{const[g,m]=faceCv(hd);fn(g);m.needsUpdate=true};
const faceGash=(g,x,y,w)=>{g.fillStyle='#3c0605';g.fillRect(x,y,w,2);g.fillStyle='#a8160e';g.fillRect(x+1,y,w-2,1);g.fillStyle='#e04a3a';g.fillRect(x+2,y,2,1)};
const faceDrip=(g,x,y,l,w=2)=>{g.fillStyle='#4a0806';g.fillRect(x,y,w,l);g.fillStyle='#b01810';g.fillRect(x,y,1,l-1);g.fillStyle='#4a0806';g.fillRect(x-1,y+l,w+2,2);g.fillStyle='#c2281c';g.fillRect(x,y+l,1,1)};
const faceSoot=(g,x,y,w,h,a=.55)=>{g.fillStyle=`rgba(18,14,12,${a})`;g.fillRect(x,y,w,h);g.fillStyle=`rgba(18,14,12,${a*.6})`;g.fillRect(x-1,y+1,w+2,h-2)};
const faceBlister=(g,x,y)=>{g.fillStyle='#d9705a';g.fillRect(x,y,4,3);g.fillStyle='#f0b0a0';g.fillRect(x+1,y,2,1);g.fillStyle='#7a2a20';g.fillRect(x,y+3,4,1)};
const raw=(w,h)=>shellTex(w,h,(g,ox,W,H)=>{g.fillStyle='#c9604a';g.fillRect(ox-W*.3,0,W*.6,H);for(let i=0;i<14;i++)blob(g,ox+rnd(-W*.28,W*.28),rnd(0,H),rnd(5,12),['#3a1410','#7a2a20']);for(let i=0;i<7;i++){const x=ox+rnd(-W*.25,W*.25),y=rnd(4,H-4);g.fillStyle='#e8a090';g.beginPath();g.arc(x,y,rnd(3,5),0,7);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-1,y-2,2,1)}drips(g,ox,H*.55,4,W*.18,H*.4,3)});
const splat=(w,h,n,r0,dr)=>shellTex(w,h,(g,ox,W,H)=>{blob(g,ox+rnd(-W*.05,W*.05),H*.38,r0,BL);for(let i=0;i<n;i++)blob(g,ox+rnd(-W*.22,W*.22),rnd(H*.1,H*.85),rnd(3,r0*.55),BL);drips(g,ox,H*.45,dr,W*.2,H*.5,4);for(let i=0;i<30;i++){g.fillStyle=BL[1];g.beginPath();g.arc(ox+rnd(-W*.3,W*.3),rnd(0,H),rnd(.6,1.8),0,7);g.fill()}});
const soot=(w,h)=>shellTex(w,h,(g,ox,W,H)=>{for(let i=0;i<10;i++)blob(g,ox+rnd(-W*.25,W*.25),rnd(0,H),rnd(6,16),['rgba(16,13,11,.75)','rgba(16,13,11,.55)'])});
let goreDone=false;const goreFloor=[];
const gDone=new Set();
function goreDetails(ids){const want=k=>!gDone.has(k)&&(!ids||ids.includes(k))&&(gDone.add(k),true);   /* ids: which people (0-4) and/or 'floor'; no ids = everything */
  const U=i=>CROWD[i].userData;
  /* Mak Cik Salmah: raw blistered burn from hand to elbow, charred sleeve, scorched face */
  if(want(1)){const u=U(1);for(const arm of[u.aL,u.aR]){shell(arm.fo,.071,.06,.24,-.12,1,raw(64,48));capS(arm.fo,.078,-.26,raw(48,48))}
   shell(u.aL.up,.086,.07,.26,-.13,1,soot(64,40));shell(u.body,.249,.224,.56,1.17,.72,soot(96,48));
   FP(u.head,g=>{faceSoot(g,4,7,10,6);faceSoot(g,18,15,8,5,.45);faceBlister(g,20,12);faceBlister(g,6,16);faceBlister(g,14,9);g.fillStyle='#8a2a20';g.fillRect(3,17,6,3);faceDrip(g,22,17,5)})}
  /* Ah Seng: split forehead, blood sheeting down his face and shirt, cracked watch */
  if(want(0)){const u=U(0),fo=u.aL.fo,band=new THREE.Mesh(new THREE.CylinderGeometry(.068,.068,.045,10),M(0x9a9a9a));band.position.y=-.2;fo.add(band);
   const wf=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.05),new THREE.MeshBasicMaterial({color:0xe8e4d4}));wf.position.set(0,-.2,.072);fo.add(wf);
   shell(fo,.071,.06,.24,-.12,1,splat(64,48,6,10,3));capS(fo,.078,-.26,splat(48,48,3,9,2));
   shell(u.body,.249,.224,.56,1.17,.72,splat(96,64,10,16,6));
   FP(u.head,g=>{faceGash(g,6,6,11);g.fillStyle='#7a0d0a';g.fillRect(8,8,9,2);faceDrip(g,8,9,15,3);faceDrip(g,12,9,10);faceDrip(g,15,9,7);g.fillStyle='rgba(120,12,9,.8)';g.fillRect(6,11,4,8);faceSoot(g,19,14,7,6,.4)})}
  /* Raj: shoe gone, foot torn and bloody, shin skinned */
  if(want(2)){const u=U(2),sh=u.L.sh,shoe=sh.children[2];shoe.visible=false;
   shell(sh,.085,.069,.4,-.2,1,raw(64,64));capS(sh,.082,-.41,splat(48,48,4,10,3),1.1,.62,1.9);
   shell(u.R.sh,.085,.069,.4,-.2,1,splat(64,64,4,12,4));shell(u.body,.249,.224,.56,1.17,.72,soot(96,48));
   FP(u.head,g=>{faceSoot(g,5,8,9,5);g.fillStyle='#8a2a20';g.fillRect(17,14,7,2);g.fillStyle='#4a0806';g.fillRect(18,15,5,1);faceDrip(g,21,16,6,2);faceSoot(g,2,15,7,8,.4)})}
  /* Mei Ling: soaked top, blood from hairline through her face, bloody hands */
  if(want(4)){const u=U(4);shell(u.body,.249,.224,.56,1.17,.72,splat(96,64,14,24,9));
   for(const arm of[u.aL,u.aR]){shell(arm.fo,.071,.06,.24,-.12,1,splat(64,48,7,12,4));capS(arm.fo,.078,-.26,splat(48,48,4,10,2))}
   FP(u.head,g=>{g.fillStyle='#4a0806';g.fillRect(17,5,7,4);g.fillStyle='#a8160e';g.fillRect(18,5,5,3);faceDrip(g,19,8,16,3);faceDrip(g,23,8,9);faceDrip(g,15,9,6);g.fillStyle='rgba(110,12,9,.7)';g.fillRect(19,16,6,6);faceDrip(g,18,21,6)})}
  /* Pak Hassan: bruised eye, blood from nose, a bloody hand over the newspaper */
  if(want(3)){const t=mkT(60,80,(g)=>{g.fillStyle='#d9d2bd';g.fillRect(0,0,60,80);g.fillStyle='#2a2824';g.fillRect(4,5,52,9);g.fillStyle='#555';for(let y=20;y<74;y+=4)g.fillRect(5,y,50,1.5);
     g.fillStyle='#222';g.font='bold 8px sans-serif';g.fillText('7',27,78);g.fillStyle='rgba(30,25,20,.6)';g.beginPath();g.ellipse(30,44,22,15,.3,0,7);g.fill();
     blob(g,34,50,13,BL);g.fillStyle='#4a0806';for(const [x,w,y,l] of [[20,5,52,13],[26,5,49,16],[32,5,50,15],[38,5,52,13]]){g.fillRect(x,y,w,l);g.beginPath();g.arc(x+2,y,3,0,7);g.fill()}g.fillStyle='#4a0806';g.beginPath();g.ellipse(30,68,11,7,0,0,7);g.fill();drips(g,34,56,5,10,18,2)}),
   pm=new THREE.Mesh(new THREE.PlaneGeometry(.36,.48),new THREE.MeshLambertMaterial({map:t}));pm.rotation.x=-Math.PI/2;pm.rotation.z=.12;pm.position.set(-.7,.785,-.4);scene.add(pm);
   const u=U(3);shell(u.aR.fo,.071,.06,.24,-.12,1,splat(64,48,6,10,3));capS(u.aR.fo,.078,-.26,splat(48,48,3,9,2));shell(u.body,.249,.224,.56,1.17,.72,splat(96,64,9,15,5));
   FP(u.head,g=>{g.fillStyle='rgba(70,40,90,.75)';g.fillRect(4,10,9,6);g.fillStyle='rgba(40,20,50,.6)';g.fillRect(5,11,7,3);g.fillStyle='#4a0806';g.fillRect(14,15,3,6);g.fillStyle='#a8160e';g.fillRect(14,15,2,5);faceDrip(g,15,20,4,2);g.fillStyle='#4a0806';g.fillRect(14,21,5,2)})}
  /* floor: irregular dark pools with a wet shine, and a drip trail */
  if(!want('floor'))return;
  const poolT=r=>mkT(96,96,(g)=>{blob(g,48,48,r*1.9,['#2a0403','#4a0806','#6e0b09']);for(let i=0;i<5;i++)blob(g,48+rnd(-30,30),48+rnd(-30,30),rnd(6,14),['#3c0605','#5a0908']);g.fillStyle='rgba(255,170,150,.35)';g.fillRect(40,38,16,3)});
  for(const [x,z,r] of [[-3,-1.0,.5],[-3,.4,.55],[-.7,-.9,.45],[-.7,.7,.5],[-3,-2.6,.4]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshLambertMaterial({map:poolT(14),transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));p.rotation.x=-Math.PI/2;p.rotation.z=Math.random()*6;p.position.set(x,.014,z);scene.add(p);goreFloor.push(p)}
}


/* ---------- opening: same alarm, with smoke ---------- */
async function start(){
  G.busy=true;G.state='d3_intro';objT('');
  setTime('day');G.setLights(true);applyLights(1);bulbSet(1);tapOff();setClock('6:30 AM');drawClock(7,30);
  shutter.position.y=1.2;shutBlock(true);drawBoard(3);day1Props(true);tvSet('off');FIG.visible=false;details();padReset&&padReset();
  showCrowd(false);D.crowd=false;
  atuk.visible=false;atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;pose(atuk,0,'stand');FEET.visible=false;
  window.__doorG.rotation.y=0;CINE.noclip=true;EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=1.1;P.tx=null;P.fy=null;lids(0,0);G.setBlur(true);
  $('fade').style.transition='opacity 1s';$('fade').style.opacity=1;
  await G.dayCard(3,G.tm('6:30 AM'),2800);
  await cineIn();haze.style.opacity=0;
  $('fade').style.transition='opacity 1.2s';$('fade').style.opacity=0;startAlarm();await sleep(1600);
  await lids(.2,500);await sleep(240);await lids(0,220);await sleep(300);await lids(.6,560);await lids(0,200);await sleep(200);
  G.setBlur(false);await lids(1,800);
  await camTo(14.5,17.0,0,-.02,1000);
  handAct('knock',900);await sleep(480);A.click();stopAlarm();await sleep(500);
  await say(sp('YOU','...A dream. There was fire. Everyone was...'),2800);
  await say(sp('YOU','Just a dream.'),1500);
  setClock('6:55 AM');drawClock(6,55);await say(sp('YOU','6:55.'),1300);
  await say('A faint smell of smoke.',2200);A.tone(900,900,.1,.05,'sine');await csleep(700);A.tone(900,900,.1,.05,'sine');await say('Somewhere very far away, a soft beep. Then nothing.',2600);
  await Promise.all([tween(k=>{EYE.y=.62+(1.6-.62)*k},1200),camTo(13.1,18.2,Math.PI,0,1200)]);
  EYE.y=1.6;CINE.noclip=false;await cineOut();
  G.state='d3_go';objT('Go to the kopitiam');G.busy=false}

/* ---------- the shop is closed: you open it yourself ---------- */
WPS.d3_go={x:.9,z:5.5,r:.7,go:1,fn:arrive3};
async function arrive3(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(.3,5.0,0,.04,1200);
  await say(sp('YOU','Atuk is still on holiday. I open up alone.'),2600);
  await say('The smell of smoke is stronger here.',2400);
  G.state='d3_open';objT('Lift the shutter');G.busy=false;await cineOut()}
WPS.d3_in={x:.9,z:3.2,r:.7,go:1,fn:greet};
async function greet(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(P.x,P.z,0,-.02,800);
  await say("Atuk's chair is empty. The fan is not turning.",2600);
  await say(sp('YOU','Smoke. Kitchen first.'),2000);
  G.state='d3_kitchen';setClock('7:05 AM');objT('Check the kitchen');G.busy=false;await cineOut()}

/* ---------- the kitchen: the stove is black and something is smoking ---------- */
const SMK=[];{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(200,200,200,.5)');gr.addColorStop(1,'rgba(200,200,200,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const tx=new THREE.CanvasTexture(cv);
  for(let i=0;i<6;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));s.userData.p=i/6;s.visible=false;scene.add(s);SMK.push(s)}}
let smkOn=false;const smoke=v=>{smkOn=v;SMK.forEach(s=>s.visible=v)};
G.tick.push(dt=>{if(!smkOn)return;const t=performance.now()/1000;SMK.forEach((s,i)=>{s.userData.p=(s.userData.p+dt*.18)%1;const p=s.userData.p;s.position.set(2.9+.55*(i%2)+Math.sin(t*.8+i)*.08,.95+p*1.5,-8.45);const w=.3+p*.7;s.scale.set(w,w,1);s.material.opacity=Math.sin(p*Math.PI)*.55})});
WPS.d3_kitchen={x:3.2,z:-7.5,r:.7,go:1,fn:kitchenScene};
async function kitchenScene(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(3.2,-7.5,yawFrom(3.2,-7.5,3.2,-8.65),-.1,1100);
  smoke(true);A.nz(1.2,500,300,.04,'bandpass');
  await say('A thin grey thread of smoke curls off the stove.',2800);
  await camTo(3.2,-7.5,yawFrom(3.2,-7.5,2.9,-8.65),-.4,900);
  await say('The burners are black. Burnt black, like something was cooking when it all stopped.',3400);
  await say(sp('YOU','The gas is off. Nothing is on.'),2400);
  await csleep(800);
  await camTo(3.2,-5.5,0,0,800);
  G.state='d3_bath';setClock('7:15 AM');tapOn();objT('Wash your face');G.busy=false;await cineOut()}

/* ---------- the bathroom: the tap will not stop, then the red words ---------- */
const bm=[];let bmG=null;
const PAL=new Image();PAL.src='tex/blood_palms.png';const JM=new Image();JM.src='tex/blood_jiuming.png';
function bathBuild(){if(bmG)return;bmG=new THREE.Group();scene.add(bmG);
  const R1='#4a0806',R2='#8a0f0b';
  const mk=(w,h,px,py,draw,pos,ry)=>{const c=document.createElement('canvas');c.width=px;c.height=py;draw(c.getContext('2d'),px,py);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
    [PAL,JM].forEach(i=>{if(!i.complete)i.addEventListener('load',()=>{const g=c.getContext('2d');g.clearRect(0,0,px,py);draw(g,px,py);t.needsUpdate=true})});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4}));m.position.set(...pos);m.rotation.y=ry;bmG.add(m);bm.push(m)};
  const word=(txt,size)=>(g,px,py)=>{g.font=`900 ${size}px "Noto Serif CJK SC","Noto Sans CJK SC","Microsoft YaHei","PingFang SC",serif`;g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=R1;g.fillText(txt,px/2+2,py*.4+2);g.fillStyle=R2;g.fillText(txt,px/2,py*.4);const w=g.measureText(txt).width;
    for(let i=0;i<Math.max(3,txt.length*2);i++){const x=px/2-w/2+Math.random()*w,y=py*.4+size*.3,l=14+Math.random()*py*.3;g.fillStyle=R2;g.fillRect(x-1.5,y,3,l);g.beginPath();g.arc(x,y+l,2.6,0,7);g.fill()}};
  const palm=(g,px,py)=>{if(PAL.complete&&PAL.naturalWidth){g.globalAlpha=.95;g.drawImage(PAL,768,0,256,320,px*.1,py*.02,px*.8,py*.96);g.globalAlpha=1;return}g.save();g.translate(px/2,py*.58);g.fillStyle=R2;g.beginPath();g.ellipse(0,0,22,26,0,0,7);g.fill();
    for(const [fx,fy,fl,fr] of [[-18,-24,34,-.35],[-8,-34,40,-.1],[4,-36,40,.05],[16,-30,36,.25]]){g.save();g.translate(fx,fy);g.rotate(fr);g.fillRect(-4.5,-fl,9,fl);g.beginPath();g.arc(0,-fl,4.5,0,7);g.fill();g.restore()}
    g.save();g.translate(-22,8);g.rotate(-1.1);g.fillRect(-5,-24,10,24);g.restore();g.fillStyle=R1;for(let i=0;i<4;i++){const x=-16+i*11,l=14+Math.random()*30;g.fillRect(x-1.8,24,3.6,l);g.beginPath();g.arc(x,24+l,3.4,0,7);g.fill()}g.restore()};
  mk(.62,.82,128,170,palm,[-7.7,1.7,1.06],0);                         /* a hand on the mirror */
  mk(.9,.9,160,160,word('冤',140),[-8.75,1.85,1.06],0);                /* wall beside the mirror */
  mk(1.7,.85,360,180,word('还我命',130),[-9.46,1.75,2.5],Math.PI/2);    /* west wall */
  mk(.9,.8,200,170,(g,px,py)=>{if(JM.complete&&JM.naturalWidth){const w=px*.96,h=w*JM.naturalHeight/JM.naturalWidth;g.globalAlpha=.95;g.drawImage(JM,px*.02,py*.12,w,h);g.globalAlpha=1}else word('救命',90)(g,px,py)},[-7.04,1.7,3.5],-Math.PI/2);          /* east wall */
  mk(1.2,.6,260,130,word('对不起',80),[-8.25,1.3,3.96],Math.PI)}        /* south wall */
const fadeIn=(m,ms)=>tween(k=>{m.material.opacity=.88*k},ms);
WPS.d3_bath={x:-7.7,z:2.5,r:.6,go:1,fn:bathScene};
/* the bathroom door, the floodwater, the shaking */
let leaf=null,flood=null,shk=0;
G.tick.push(()=>{const cv=$('c');if(shk>0){const a=shk;cv.style.transform=`translate(${(Math.random()-.5)*9*a}px,${(Math.random()-.5)*9*a}px) rotate(${(Math.random()-.5)*.012*a}rad) scale(1.05)`}else if(cv.style.transform)cv.style.transform=''});
function floodBuild(){if(flood)return;
  const t=ctex(64,64,c=>{c.fillStyle='#7fb2d0';c.fillRect(0,0,64,64);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.2;for(const r of[8,16,24,31]){c.beginPath();c.arc(32,32,r,0,7);c.stroke()}});
  flood=new THREE.Mesh(new THREE.CircleGeometry(1,24),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.62,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2}));
  flood.rotation.x=-Math.PI/2;flood.position.set(-7.9,.03,1.7);flood.visible=false;scene.add(flood)}
async function bathScene(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();bathBuild();floodBuild();if(G.crack)G.crack.visible=true;
  if(!leaf)leaf=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x+7)<.02&&Math.abs(o.position.z-2)<.02);
  const hz0=haze.style.background,sc0=STREAM.material.color.getHex(),lf0=leaf?leaf.rotation.y:0;
  /* in: the water is already running. close the door behind you */
  await camTo(-7.7,2.5,yawFrom(-7.7,2.5,-7.7,1.1),-.05,1100);
  await say('The tap is already running. It has been running all night.',2600);
  await camTo(-7.7,2.5,yawFrom(-7.7,2.5,-6,2.5),0,900);
  if(leaf){const r0=leaf.rotation.y;await tween(k=>{leaf.rotation.y=r0+(-Math.PI/2-r0)*k},900);A.click();A.tone(120,70,.15,.2,'sine')}
  await camTo(-7.7,2.5,yawFrom(-7.7,2.5,-7.7,1.1),-.05,1000);
  /* try to shut it off: it will not shut off. it overflows */
  await say(sp('YOU','Okay. Off. Off...'),1800);
  handAct('reach',1400);await csleep(700);tapOff();A.click();await csleep(600);
  tapOn();STREAM.scale.x=2.8;A.tone(900,300,.3,.12,'sawtooth');
  const gush=setInterval(()=>A.nz(.3,4800,2800,.16,'highpass'),240);
  flood.visible=true;flood.scale.set(.3,.3,1);
  tween(k=>{const r=.3+k*2.1;flood.scale.set(r,r,1)},7000);
  await say('The handle spins loose. The water will not stop.',2800);
  await camTo(-7.7,2.5,yawFrom(-7.7,2.5,-7.7,1.7),-.75,900);
  await say('It is filling the floor. Over the sink, over everything.',2800);
  await camTo(-7.7,2.5,yawFrom(-7.7,2.5,-7.7,1.1),-.05,800);
  await say(sp('YOU','...Okay. Fine. Let it run.'),1700);
  await camTo(-7.7,1.95,yawFrom(-7.7,1.95,-7.7,1.0),-.55,1200);
  handAct('reach',2400);await lids(0,500);A.nz(.4,3000,1200,.22,'bandpass');await csleep(1700);
  await lids(1,900);await camTo(-7.7,1.95,yawFrom(-7.7,1.95,-7.7,1.0),.02,800);
  /* the red comes in: the whole room, hard */
  A.rumble();A.tone(55,40,2.6,.3,'sine');shk=1;
  haze.style.background='radial-gradient(ellipse at 50% 50%,rgba(210,25,18,.38) 0%,rgba(120,0,0,.88) 100%)';haze.style.opacity=1;
  STREAM.material.color.set(0x8a0a0a);flood.material.color.set(0xb02020);
  flicker([.5,0,.4,0,0,.3],70);
  const hbL=setInterval(()=>{A.tone(65,40,.16,.34,'sine');setTimeout(()=>A.tone(65,40,.13,.26,'sine'),230)},1000);
  const marks=(async()=>{for(let i=0;i<bm.length;i++){fadeIn(bm[i],900);A.tone(70+i*14,40,.7,.28,'sawtooth');A.nz(.4,2400,300,.22,'bandpass',2);shk=1+i*.35;await csleep(850)}})();
  await csleep(500);await camTo(-7.7,1.95,yawFrom(-7.7,1.95,-9.4,2.2),0,1500);await csleep(700);
  await camTo(-7.7,1.95,yawFrom(-7.7,1.95,-8.4,4.0),0,1300);await csleep(400);
  await camTo(-7.7,1.95,yawFrom(-7.7,1.95,-7.7,1.0),.02,1200);await marks;
  await say('Red. On every wall. The water is red.',2400);
  await say(sp('YOU','...No. No, no, no.'),1900);
  /* blink: gone */
  await lids(0,220);shk=0;clearInterval(hbL);clearInterval(gush);tapOff();STREAM.scale.x=1;STREAM.material.color.setHex(sc0);
  bm.forEach(m=>m.material.opacity=0);flood.visible=false;flood.material.color.set(0xffffff);haze.style.background=hz0;haze.style.opacity=0;A.click();
  if(leaf)leaf.rotation.y=lf0;await csleep(1600);
  await lids(1,900);
  await say('A drip. Only that.',2400);
  await say(sp('YOU','Just a dream.'),1800);
  await camTo(-7.9,2.6,yawFrom(-7.9,2.6,-6,2.5),0,1000);
  G.state='d3_chores';setClock('7:25 AM');ci=0;objT(CH[0].obj);G.busy=false;await cineOut()}
/* ---------- chores: soot, drinks (make, serve, ask), the gas tank ---------- */
let ci=0;
const Y=t=>say(sp('YOU',t),2200);
const TANK=new THREE.Group();TANK.visible=false;scene.add(TANK);
{const cm=M(0xb02a22);const b=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.55,10),cm);b.position.y=.28;TANK.add(b);const t=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,.1,8),M(0x777777));t.position.y=.6;TANK.add(t)}
async function chGasStock(){
  await camTo(-3.45,-5.55,yawFrom(-3.45,-5.55,-3.75,-6.6),-.12,1100);
  /* a cup falls off the shelf behind the sacks; you pick it up */
  {const T=THREE;if(!CUP){CUP=new T.Mesh(G.mkCupG?G.mkCupG(1.5,.056):new T.CylinderGeometry(.07,.055,.12,12),new T.MeshLambertMaterial({color:0xe8e4da}));scene.add(CUP)}
   CUP.visible=true;CUP.position.set(-3.95,1.15,-6.7);CUP.rotation.set(0,0,0);
   const x0=-3.95,z0=-6.7,x1=-3.35,z1=-5.95;
   await tween(k=>{CUP.position.set(x0+(x1-x0)*k,Math.max(.07,1.15*(1-k*k)),z0+(z1-z0)*k);CUP.rotation.set(k*5,0,k*3)},520);
   CUP.rotation.set(0,0,Math.PI/2);CUP.position.y=.07;
   try{A.clink();A.knock&&0}catch(_){}try{G.SFX&&G.SFX.play('clink',{g:.9,wet:.5})}catch(_){}
   await tween(k=>{CUP.position.x=x1+.35*k*(1-k)*2;CUP.rotation.x=k*2},500);
   await say('A cup fell off the shelf. It rolls a long way.',2600);
   await camTo(-3.45,-5.55,yawFrom(-3.45,-5.55,-3.35,-5.95),-.85,900);
   handAct('reach',1600);A.click();await csleep(700);CUP.visible=false;
   await say('Just an old cup. Nothing else on the shelf moved.',2600);
   await camTo(-3.45,-5.55,yawFrom(-3.45,-5.55,-3.75,-6.6),-.12,800)}
  TANK.visible=true;TANK.position.set(-3.65,.4,-6.2);await csleep(300);
  handAct('reach',2200);A.click();await tween(k=>{TANK.position.set(-3.65+.15*k,.4+.2*k,-6.2+.4*k)},700);
  await say('The spare gas tank. Heavy.',2000);
  await say('A tag on the valve, in Atuk\'s writing: "Check every night. Do not let it leak again."',3600);
  TANK.visible=false;cupS=1}
/* once you are free again, it is standing in the doorway behind you; turn round and it is gone */
let CUP=null,cupS=0,cupT=0,cupL=0,cupH=0;
G.tick.push(dt=>{
  if(cupS===0||G.state!=='d3_chores')return;
  if(cupS===1){if(G.busy||CINE.on)return;
    const dxz=Math.atan2(-(-2.5-P.x),-(-5.5-P.z))-P.yaw;if(Math.abs(Math.atan2(Math.sin(dxz),Math.cos(dxz)))<.9)return; /* only placed while you are not looking at the door */
    FIG.position.set(-2.5,0,-5.5);FIG.userData.sit=false;FIG.userData.hunch=false;FIG.userData.up=false;FIG.rotation.y=Math.atan2(P.x-FIG.position.x,P.z-FIG.position.z);FIG.visible=true;
    try{G.AMB.duck(3500)}catch(_){}A.tone(48,40,3,.16,'sine');cupS=2;cupT=0;cupL=0;cupH=0;return}
  if(cupS===2){
    cupT+=dt;FIG.rotation.y=Math.atan2(P.x-FIG.position.x,P.z-FIG.position.z);
    let b=Math.atan2(-(FIG.position.x-P.x),-(FIG.position.z-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));
    if(b<.75)cupL+=dt;else cupL=Math.max(0,cupL-dt*.5);
    if(cupL>.4)cupH+=dt;
    const near=Math.hypot(P.x-FIG.position.x,P.z-FIG.position.z)<.7;
    if(cupH>1.3||near){cupS=3;FIG.visible=false;if(cupH>1.3){G.busy=true;(async()=>{await csleep(700);await say(sp('YOU','...What do you want from me.'),2800);G.busy=false})()}}
    else if(cupT>10){cupS=3;FIG.visible=false}}});
async function chGasSwap(){
  await camTo(3.2,-7.55,yawFrom(3.2,-7.55,3.2,-8.65),-.3,1100);
  TANK.visible=true;TANK.position.set(3.75,0,-8.05);await csleep(300);
  handAct('reach',3000);A.click();await tween(k=>{TANK.position.set(3.75-.1*k,0,-8.05)},600);
  A.nz(1.6,2600,1800,.05,'highpass');await csleep(1400);A.click();
  smoke(false);await say('The new tank clicks in. The hiss stops and the smoke thins out.',3000);
  await say('The smoke is gone. The smell is not.',2400);TANK.visible=false}

const servC=(d,c)=>({x:d.px,z:d.pz,tx:d.sx,tz:d.sz,c});
const nm3=d=>d.who.replace(/^(\w)(\w*)/,(m,a,b)=>a+b.toLowerCase()).replace(/ (\w)(\w*)/,(m,a,b)=>' '+a+b.toLowerCase());
const clk3=m=>{const h=Math.floor(m/60),mm=m%60;return (h>12?h-12:h)+':'+String(mm).padStart(2,'0')+(h>=12?' PM':' AM')};

/* ---------- the scares: each regular is a little more wrong than yesterday ---------- */
async function scMak(){
  await Y('Mak Cik, your sleeve is dripping.');
  await say('Water runs off her fingers onto the table. Her hand is ice cold. It is not raining.',3200);
  await say('She slides it under the table. A shiny red mark, up to the wrist.',2800);
  await say('"Cold? No, boy. Only wet."',2400,CROWD[1])}
async function scRaj(){
  await csleep(900);
  await say('Raj drinks half. Then he looks up at the hatch.',2400);
  await say('"Hello, the usual please. Black coffee, less sugar."',3200,CROWD[2]);
  await say(sp('YOU','Raj... I just served you.'),2000);
  await say('"Hello, the usual please."',2200,CROWD[2]);
  await say('He is wearing only one shoe. He has not noticed.',2600)}
async function scSeng(){
  await Y('Ah Seng, your watch stopped.');
  await say('The hands are frozen at 5:48.',2400);
  await say('"Every day, this time. I wait for the lorry. It is late again."',3200,CROWD[0]);
  await say('There is soot on his shirt. He pats it, like it is new.',2600)}
async function scHassan(){
  await csleep(600);
  await say('Pak Hassan does not look up from the newspaper. It is the same page as yesterday. Smudged.',3200);
  await say('"Where is Atuk?"',2000,CROWD[3]);
  await say(sp('YOU','On holiday, Pak Hassan. Two days.'),2200);
  await say('"...No. Where is Atuk?"',2400,CROWD[3]);
  await say('The paper is upside down. He is not reading it.',2600);
  await say(sp('YOU','Okay. Okay. Enjoy your kopi.'),2000)}
async function scMei(){
  await Y('Mei Ling, how is your daughter?');
  await say('"Her birthday is next week. I must buy a cake..."',3000,CROWD[4]);
  await say('She said "next week" yesterday too.',2400);
  /* the TV comes on by itself, and everyone turns to watch */
  await camTo(2.4,-.2,yawFrom(2.4,-.2,4.9,.5),.2,1300);
  tvSet('static');A.static(.2);await say('The TV turns itself on. Static.',2400);
  CROWD.forEach(c=>{if(c.visible)c.rotation.y=yawFrom(c.position.x,c.position.z,4.9,.5)});
  tvSet('news');A.static(.08);await csleep(600);
  await say('"...lorry... Jalan Besar... five forty-eight..."',3400);
  tvSet('static');A.static(.5);await csleep(500);
  tvSet('off');A.static(0);A.tone(60,40,.7,.1,'sine');await csleep(900);
  await say('Everyone is staring at the black screen. Nobody blinks.',2800);
  CROWD.forEach((c,i)=>{if(c.visible)c.rotation.y=HOME[i][2]});
  await say(sp('YOU','...Did anybody else hear that?'),2200);
  await say('"Hear what, boy?"',2000,CROWD[4])}
/* the sixth order: a slip in your own handwriting, for a table nobody sat at */
const T6={k:'x6',who:'YOU',col:0x2a1608,name:'kopi-O kosong',note:'Table 6: kopi-O kosong',mk:'Kopi-O kosong. Black, no sugar. Whose is this?',sx:2.8,sz:-1.95,cx:2.8,cz:-1.65,px:2.8,pz:-.8,line:'Table six. Kopi-O. Nobody is sitting here.'};
async function slip6(){
  await camTo(0,-5.0,yawFrom(0,-5.0,0,-3.7),-.35,1100);
  padAdd(T6);A.nz(.5,3000,2000,.05,'highpass');await csleep(1200);
  await say('A new line on the pad. Your handwriting.',2400);
  await say(sp('YOU','I did not write that.'),2000);
  await say('"Table 6: kopi-O kosong." Nobody is at table six.',2600)}
async function look6(){
  await csleep(700);
  await flicker([.3,1,.2,.8,.1],90);bulbSet(1);applyLights(1);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,2.8,-1.8),-.25,900);
  const last=SERVED[SERVED.length-1];
  if(last){const e=new THREE.Mesh(G.mkCupG(1.4,0),G.M(0xe4e0d2,{side:THREE.DoubleSide}));e.position.copy(last.position);last.visible=false;scene.add(e);SERVED.push(e)}
  await say('The cup is empty. The rim is wet, like someone drank it all.',3000);
  await say(sp('YOU','...Nobody walked past me.'),2200)}

const D3=DRINKS,ORD3=[D3[0],D3[4],D3[1],D3[2],D3[3]],SC3=[scMak,scRaj,scSeng,scHassan,scMei];
const CH=[
 {x:2.8,z:-.8,tx:2.8,tz:-1.8,obj:'Wipe the table',clk:'7:35 AM',run:async()=>{await chWipe();await say('The cloth comes away black. Soot.',2400);await Y('Soot? In here?')}},
 {x:-3.4,z:-5.45,tx:-3.75,tz:-6.6,obj:'Get the gas tank from the store room',clk:'7:50 AM',run:chGasStock},
 {x:3.2,z:-7.55,tx:3.2,tz:-8.65,obj:'Change the gas tank',clk:'8:10 AM',run:chGasSwap}];
ORD3.forEach((d,k)=>{const nm=nm3(d),t=510+k*75;
  {const c={x:d.hx,z:-5.0,tx:d.hx,tz:-3.3,my:2.1,ring:1,obj:"Serve the customer",auto:true,clk:clk3(t),run:async()=>{await G.takeOrder(d);if(k===0)await say(sp('YOU','Mak Cik is early today. And wet.'),2400)}};c.arrive=()=>G.custArrive(d,c);CH.push(c)}
  G.mkSteps(d).forEach((st,n)=>CH.push({...st,clk:clk3(t+15+n*10)}));
  CH.push({x:d.px,z:d.pz,tx:d.sx,tz:d.sz,obj:'Serve '+nm,clk:clk3(t+50),run:async()=>{await svDrink(d);await SC3[k]()}})});
CH.push({x:0,z:-5.0,tx:0,tz:-3.7,obj:'Check the order pad',clk:'3:10 PM',run:slip6});
CH.push({...G.stOf(T6),obj:'Make kopi-O kosong',clk:'3:30 PM',run:()=>mkDrink(T6)});
CH.push({x:T6.px,z:T6.pz,tx:T6.sx,tz:T6.sz,obj:'Serve table 6',clk:'3:50 PM',run:async()=>{await svDrink(T6);await look6()}});
const cc=()=>CH[Math.min(ci,CH.length-1)];
WPS.d3_chores={get x(){return cc().x},get z(){return cc().z},get tx(){return cc().tx},get tz(){return cc().tz},get lab(){return cc().obj},get auto(){return !!cc().auto},get arrive(){return cc().arrive},get ring(){return cc().ring},get my(){return cc().my},manual:true,r:.6,go:1,get fn(){return choreRun}};
async function choreRun(){if(G.busy||CINE.on||CH[ci].auto)return;G.busy=true;const k=CH[ci];A.click();await cineIn();
  await k.run();
  setClock(k.clk);ci++;
  if(ci>=CH.length){SERVED.forEach(c=>c.visible=false);padReset&&padReset();await evening3()}else objT(CH[ci].auto?'':CH[ci].obj);
  await camTo(P.x,P.z,P.yaw,0,500);G.busy=false;await cineOut()}

/* a landline phone on the hatch counter (only there for the evening call) */
const PH=new THREE.Group();PH.position.set(4.1,1.07,.6);PH.rotation.y=-Math.PI/2;PH.visible=false;scene.add(PH);
{const R=M(0x8a1c1c),K=M(0x161616),Br=M(0xb89a4a),b=box;
b(.23,.04,.19,R,0,.02,0,PH);const sl=b(.2,.035,.13,R,0,.06,-.012,PH);sl.rotation.x=.32;
const dl=new THREE.Group();dl.position.set(0,.082,.02);dl.rotation.x=.32;PH.add(dl);
const dd=new THREE.Mesh(new THREE.CylinderGeometry(.036,.036,.008,20),K);dl.add(dd);
const dc=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.012,12),Br);dl.add(dc);
for(let i=0;i<8;i++){const a=i*.62+.4,h=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.011,8),Br);h.position.set(Math.sin(a)*.027,0,Math.cos(a)*.027);dl.add(h)}
b(.022,.045,.035,K,-.075,.1,-.045,PH);b(.022,.045,.035,K,.075,.1,-.045,PH);b(.08,.012,.03,K,0,.052,.07,PH)}
const PHH=new THREE.Group();PHH.position.set(0,.125,-.045);PH.add(PHH);
box(.21,.022,.032,M(0x161616),0,0,0,PHH);box(.055,.045,.045,M(0x161616),-.09,-.018,0,PHH);box(.055,.045,.045,M(0x161616),.09,-.018,0,PHH);
/* ---------- evening: the phone rings. Atuk's voice is not on it ---------- */
async function evening3(){
  $('fade').style.transition='opacity 1.4s';$('fade').style.opacity=1;await sleep(1600);
  showCrowd(false);padReset&&padReset();tapOff();tvSet('off');
  setTime('dusk');setClock('5:40 PM');P.x=1.0;P.z=-1.5;P.yaw=0;P.pitch=0;P.tx=null;
  PH.visible=true;PHH.position.y=.125;PHH.rotation.z=0;
  await card('EVENING',G.tm('5:40 PM'),1800);
  $('fade').style.opacity=0;G.state='d3_rule';objT('Answer the phone')}
WPS.d3_rule={x:3.0,z:.6,r:.7,go:1,fn:phone3};
async function phone3(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(3.0,.6,yawFrom(3.0,.6,4.1,.6),-.35,1000);
  for(let i=0;i<3;i++){A.tone(1400,1200,.18,.07,'square');await csleep(260);A.tone(1400,1200,.18,.07,'square');await csleep(700)}
  await say('The shop phone again. Atuk called yesterday at this time.',2600);
  handAct('reach',1200);A.click();PHH.position.y=.25;PHH.rotation.z=.5;
  A.static(.15);await say(sp('YOU','Hello? ...Atuk?'),1800);
  A.static(.25);await say('Only static.',2000);
  await say(sp('YOU','Atuk, I cannot hear you. Is it you?'),2200);
  A.static(.4);await csleep(900);
  await say('Under the static, very far, somebody breathing. Slow.',2800);
  A.static(.15);await say('"...sorry..."',2600);
  A.static(0);A.click();PH.visible=false;await say('The line goes dead.',2200);
  await say(sp('YOU','He did not say what to do tonight. Same as yesterday then: mop, cups, rubbish.'),3200);
  atuk.visible=false;G.busy=false;
  if(G.closeInit){G.state='d3_close';G.closeInit(3)}else{G.state='d3_lock';objT('Lock up');setClock('6:00 PM')}
  await cineOut()}

/* ---------- lock up: someone across the road ---------- */
WPS.d3_lock={x:.3,z:5.3,r:.6,go:1,fn:lockUp};
async function lockUp(){if(G.busy||CINE.on||D.walking)return;G.busy=true;FIG.visible=false;await cineIn();
  await camTo(.3,5.2,yawFrom(.3,5.2,0,3.9),.1,900);
  handAct('lift',2000);A.shutter();await tween(k=>{shutter.position.y=3.6-2.4*k;P.pitch=.1-.25*k},1800);shutBlock(true);
  A.click();handAct('reach',1200);await say('You pull the padlock through. Click.',2200);
  await camTo(.3,5.2,yawFrom(.3,5.2,0,3.9),0,700);   /* stay facing the shutter: you turn round yourself */
  G.state='d3_lockfree';lfS=0;lfLook=0;lfT=0;lf0=P.yaw;window.__doorG.rotation.y=0;setClock('6:10 PM');objT('Go home');G.busy=false;await cineOut()}
WPS.d3_home={x:6.1,z:14.0,r:.6,go:1,fn:homeNight};
WPS.d3_lockfree=WPS.d3_home;
/* free roam after the shutter: turn round and something is standing beside you in the five-foot way. Look at it and it is gone. */
let lfS=0,lfLook=0,lfT=0,lf0=0;
G.tick.push(dt=>{
  if(G.state!=='d3_lockfree'||CINE.on||G.busy||D.walking)return;
  const dy=(()=>{let a=P.yaw-lf0;return Math.atan2(Math.sin(a),Math.cos(a))})();
  if(lfS===0){
    if(Math.abs(dy)<.55)return;
    /* it is standing close beside you along the five-foot way, on the side you have just turned your back on */
    FIG.position.set(P.x+(-Math.sin(P.yaw)<0?1.6:-1.6),0,P.z);FIG.userData.sit=false;FIG.userData.hunch=false;FIG.userData.up=false;FIG.visible=true;lfS=1;lfT=0;lfLook=0;
    try{G.AMB.duck(3000)}catch(_){}A.tone(48,40,2.2,.14,'sine');return}
  if(lfS===1){
    FIG.rotation.y=Math.atan2(P.x-FIG.position.x,P.z-FIG.position.z);lfT+=dt;
    let b=Math.atan2(-(FIG.position.x-P.x),-(FIG.position.z-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));
    if(b<.75)lfLook+=dt;else lfLook=Math.max(0,lfLook-dt*.5);
    if(lfLook>.4){lfS=2;FIG.visible=false;G.busy=true;(async()=>{await csleep(900);await say(sp('YOU','...What do you want from me.'),2800);G.busy=false})()}
    else if(lfT>90){lfS=2;FIG.visible=false}}});

/* ---------- home, then a man crying outside ---------- */
async function cry(n){for(let i=0;i<n;i++){A.tone(170+Math.random()*40,140,.55,.05,'sine');A.tone(340+Math.random()*60,280,.4,.018,'sine');await csleep(520+Math.random()*260)}}
async function homeNight(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();const dg=window.__doorG;dg.rotation.y=0;
  await camTo(6.1,13.5,yawFrom(6.1,13.5,6.1,15),.03,900);
  handAct('knock',2300);try{G.score.cue('knock3')}catch(_){}for(let i=0;i<3;i++){A.knock();await csleep(650)}
  await csleep(600);A.tone(170,110,.7,.05,'sawtooth');
  await say('No answer. The house is dark.',2200);
  A.door();await tween(k=>{dg.rotation.y=-1.25*k},1400);
  await say('The door opens by itself.',2200);
  await camTo(6.1,15.4,Math.PI,0,900);
  await camTo(6.1,16.3,Math.PI,0,700);
  await tween(k=>{dg.rotation.y=-1.25*(1-k)},700);A.tone(90,60,.25,.18,'sine');A.click();
  $('fade').style.transition='opacity 1.2s';$('fade').style.opacity=1;await sleep(1400);
  if(G.hall){await cineOut();await G.hall({embedded:true});G.busy=true;await cineIn()}   /* the house is not the house: the dark hallway */
  setTime('night');applyLights(.12);bulbSet(0);setClock('4:07 AM');drawClock(4,7);
  CINE.noclip=true;EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=.55;
  await card('4:07 AM','Night 3',2200);
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=0;await sleep(1800);
  await say('Something outside. Very faint.',2400);
  await cry(3);
  try{G.score.cue('choir3')}catch(_){}await say('A man. Crying.',2200);
  await cry(3);
  await say('"...sorry... sorry..."',3000);
  await cry(4);
  await say(sp('YOU','...Atuk? Are you back?'),2000);
  await csleep(1400);
  await say('No answer from his room. His bed is still made.',2600);
  await csleep(1200);
  await say('The crying stops. Then, a soft sound, like someone sitting down against the door.',3600);
  $('fade').style.transition='opacity 2s';$('fade').style.opacity=1;await sleep(2400);
  CINE.noclip=false;EYE.y=1.6;await cineOut();
  if(G.day4){G.busy=false;G.state='d4_intro';G.day4();return}
  haze.style.opacity=0;
  $('endh').textContent='END OF DAY 3';$('endp').textContent='Somebody was crying at the door. Atuk did not answer.';$('endl').textContent='Kopitiam Horror · Day 4 is coming';
  $('end').style.display='flex';G.busy=false;G.state='end'}

G.gore=goreDetails;G.goreVis=v=>goreFloor.forEach(o=>o.visible=v);G.details=details;G.FIG=FIG;G.tvSet=tvSet;G.haze=haze;
G.day3=start}
