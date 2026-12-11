/* day1.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,sleep,cv,isLand,scene,M,B,ctex,box,shutter,AABB,bulbSet,tapOff,led,torch,pose,CROWD,atuk,NAMEOF,HOME,QI,QUEUE,QPOS,QROUTE,showCrowd,CCLED,drawBoard,WPS,wpTick,A,setTime,applyLights,flicker,lightsOnNow,lightsOffNow,P,objT,say,it,MAN,DOORBLK,NIGHT,D,setClock,CINE,csleep,cineIn,cineOut,camTo,yawFrom,cineAtuk,sp,shutBlock,tween}=ZS;
/* props */
const stT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);
  const blob=(cx,cy,rx,ry,n,seed)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=1+Math.sin(i*2.3+seed)*.16+Math.cos(i*1.3+seed*2)*.1;p.push([cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r])}
    x.beginPath();for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(i===0)x.moveTo(mx,my);else x.quadraticCurveTo(a[0],a[1],mx,my)}x.closePath()};
  x.shadowColor='rgba(40,22,8,.55)';x.shadowBlur=7;
  blob(-4,2,33,22,13,1);x.fillStyle='rgba(74,44,18,.46)';x.fill();
  x.shadowBlur=0;blob(-5,2,28,18,13,1);const gr=x.createRadialGradient(-5,2,3,-5,2,30);gr.addColorStop(0,'rgba(54,30,10,.62)');gr.addColorStop(1,'rgba(74,44,18,.22)');x.fillStyle=gr;x.fill();
  blob(-5,2,28,18,13,1);x.strokeStyle='rgba(38,20,6,.55)';x.lineWidth=1.6;x.stroke();
  x.fillStyle='rgba(60,34,12,.5)';for(const [dx,dy,r] of[[34,-6,3.2],[40,6,2],[26,18,2.6],[-38,-14,2.4],[-30,22,1.6],[14,-27,2.2],[44,-1,1.2]]){x.beginPath();x.arc(dx,dy,r,0,7);x.fill()}
  x.strokeStyle='rgba(60,34,12,.4)';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(26,6);x.quadraticCurveTo(36,2,42,6);x.stroke();
  x.beginPath();x.arc(-6,-4,13,.2,4.8);x.strokeStyle='rgba(30,16,4,.28)';x.lineWidth=1.2;x.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
const stain=new THREE.Mesh(new THREE.PlaneGeometry(.95,.95),new THREE.MeshBasicMaterial({map:stT,transparent:true,opacity:.85,depthWrite:false}));stain.rotation.x=-Math.PI/2;stain.rotation.z=.35;stain.position.set(2.8,.786,-1.8);scene.add(stain);
const cupsD=[[-3.2,-1.7],[-2.75,-1.95],[-3.0,-1.55]].map(([x,z])=>{const m=new THREE.Mesh(ZS.mkCupG(1.2,.045),M(0xe4e0d2,{flatShading:false}));m.position.set(x,.83,z);scene.add(m);return m});
const jar=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.2,7),M(0xcfe0e8,{transparent:true,opacity:.42}));jar.position.set(.6,1.03,-6.3);scene.add(jar);
const jarTop=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.02,7),M(0x555a60));jarTop.position.set(.6,1.14,-6.3);scene.add(jarTop);
const noteM=new THREE.Mesh(new THREE.PlaneGeometry(.34,.46),M(0xffffff,{map:ctex(34,46,c=>{c.fillStyle='#e8dfb8';c.fillRect(0,0,34,46);c.fillStyle='#3a3020';for(let y=6;y<44;y+=6)c.fillRect(4,y,26-((y*7)%9),1);c.fillRect(4,3,18,2)}),side:THREE.DoubleSide}));noteM.position.set(-4.96,1.5,-2.2);noteM.rotation.y=Math.PI/2;scene.add(noteM);
const SUG=(()=>{const g=new THREE.CylinderGeometry(.078,.078,.18,7);g.translate(0,.09,0);const m=new THREE.Mesh(g,M(0xf4efe0));m.position.set(.6,.93,-6.3);m.scale.y=.2;scene.add(m);return m})();
function day1Props(on){if(on){SUG.scale.y=.2;jarTop.position.set(.6,1.14,-6.3);stain.material.opacity=.85}SUG.visible=on;stain.visible=on;cupsD.forEach(m=>m.visible=on);jar.visible=on;jarTop.visible=on;noteM.visible=on}
day1Props(!NIGHT);
const objOf=c=>c.auto?'':c.obj;
const refreshObj=()=>objT(objOf(CH[Math.min(ci,CH.length-1)]));
const CLK=['7:20 AM','8:05 AM','9:10 AM','10:05 AM'];
/* ---- chores = automatic close-up mini playthroughs ---- */
const CH=[
 {k:'sugar',x:.6,z:-5.4,tx:.6,tz:-6.3,my:1.5,obj:'Refill the sugar',fn:()=>runChore(0)},
 {k:'wipe',x:2.8,z:-.8,tx:2.8,tz:-1.8,my:1.2,obj:'Wipe the table',fn:()=>runChore(1)}];
let ci=0;
/* more drinks: every customer orders something different, you make it, then walk it over */
const SERVED=[];
function drinkCup(col,ice){const g=new THREE.Group();const c=new THREE.Mesh(ZS.mkCupG(1.2,0),M(0xe4e0d2,{side:THREE.DoubleSide,flatShading:false}));c.position.y=0;g.add(c);
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.054,.046,.075,20),M(col));l.position.y=.044;g.add(l);if(ice)for(const [dx,dz,r] of [[-.015,.01,.3],[.02,-.01,.8],[0,.02,1.2]]){const c=new THREE.Mesh(new THREE.BoxGeometry(.028,.028,.028),ICEM);c.position.set(dx,.082,dz);c.rotation.set(r,r*.7,0);g.add(c)}g.scale.setScalar(1.4);scene.add(g);return g}
const DRINKS=[
 {k:'xmak',who:'MAK CIK',col:0xc08a52,st:'teh',ci:1,hx:-.35,ord:'Boy, one teh tarik. Pull it high like Atuk does.',note:'Mak Cik: teh tarik',name:'teh tarik',mk:'Teh tarik. Pull it high until the foam sits right.',sx:-3,sz:-2.6,px:-2.05,pz:-2.3,cz:-1.8,cx:-3,line:'Boy, teh tarik. Pull it high like Atuk does. Have you eaten yet? Today Mak Cik wants to go home early... something does not feel right.'},
 {k:'xseng',who:'AH SENG',col:0x7a5030,toast:true,ci:0,hx:.55,ord:'Kopi susu, one spoon only. And a roti bakar, less butter.',note:'Ah Seng: kopi susu + roti bakar',name:'kopi susu and roti bakar',mk:'Kopi susu. One spoon of condensed milk, stir slowly.',sx:-3,sz:-1.0,px:-2.05,pz:-1.2,cz:-1.8,cx:-3,line:'Boy, kopi susu. One spoon only. You remember or not? Last time you put two, I still never complain.'},
 {k:'xhas',who:'PAK HASSAN',col:0x2a1608,ci:3,hx:-.2,ord:'Kopi-O kosong, please. Black, no sugar.',note:'Pak Hassan: kopi-O kosong',name:'kopi-O kosong',mk:'Kopi-O kosong. Black, no sugar. Easy.',sx:-.7,sz:-.9,px:0.0,pz:-.9,cz:-.1,cx:-.7,line:'Cucu Atuk! Kopi-O kosong. Your Atuk says you can brew it with your eyes closed now. ...It is already evening outside.'},
 {k:'xmei',who:'MEI LING',col:0x6a4630,ci:4,hx:.3,ord:'Milo ais, please. Extra Milo on top.',note:'Mei Ling: Milo ais',st:'tab',ice:true,name:'Milo ais',mk:'Milo ais. Scoop, stir, ice, a little extra Milo on top.',sx:-.7,sz:.7,px:0.0,pz:.7,cz:-.1,cx:-.7,line:'You look tired, boy. Not sleeping? Eat first, then work. Your mama will scold me if you faint.'},
 {k:'xraj',who:'RAJ',col:0x2a1a10,ci:2,hx:.15,ord:'Hello, the usual please. Black coffee, less sugar.',note:'Raj: kopi-O kurang manis',name:'kopi-O kurang manis',mk:'Kopi-O kurang manis. Black, a little less sugar.',sx:-3,sz:.4,px:-2.05,pz:.5,cz:1.62,cx:-3,line:'Hello, the usual please. Black coffee, less sugar. By the way, the fan you fixed for me last week is still running well.'}];
/* ---- order notebook, tap steps, tray, hatch customers ---- */
const PAD=document.createElement('div');PAD.style.cssText='position:fixed;left:10px;top:88px;z-index:30;min-width:150px;max-width:50vw;padding:7px 12px 8px;background:rgba(238,226,186,.95);color:#2c2418;font:600 13px/1.55 system-ui,sans-serif;border-radius:4px;box-shadow:0 2px 8px #0008;transform:rotate(-1.2deg);display:none;pointer-events:none';
PAD.innerHTML='<div style="font-size:11px;letter-spacing:.14em;opacity:.7;margin-bottom:2px">ORDERS</div><div class="pl"></div>';document.body.appendChild(PAD);
const padList=PAD.querySelector('.pl'),padRows={};
const padAdd=d=>{PAD.style.display='block';const r=document.createElement('div');r.textContent=d.note;padList.appendChild(r);padRows[d.k]=r};
const padDone=d=>{const r=padRows[d.k];if(r){r.style.textDecoration='line-through';r.style.opacity='.5'}};
const padReset=()=>{padList.innerHTML='';for(const k in padRows)delete padRows[k];PAD.style.display='none'};
/* a round button you tap for each step of making a drink */
const GATE=document.createElement('button');GATE.style.cssText='position:fixed;left:50%;bottom:24%;transform:translateX(-50%);z-index:40;padding:14px 28px;border:0;border-radius:32px;background:#f0b040;color:#2a1a08;font:700 17px system-ui,sans-serif;box-shadow:0 3px 14px #000a;display:none;touch-action:manipulation';document.body.appendChild(GATE);
const tapGate=(label)=>new Promise(res=>{GATE.textContent=label;GATE.style.display='block';let to=0;const go=e=>{if(e){e.preventDefault();e.stopPropagation()}clearTimeout(to);GATE.style.display='none';GATE.onpointerdown=null;res()};GATE.onpointerdown=go;to=setTimeout(go,20000)});
/* the tray rides on the camera while you carry it */
const TRAY=new THREE.Group();{const w=M(0x8a6a44);const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.02,.34),w);TRAY.add(b);for(const [x,z,w2,d2] of [[0,.16,.5,.02],[0,-.16,.5,.02],[.24,0,.02,.34],[-.24,0,.02,.34]]){const r=new THREE.Mesh(new THREE.BoxGeometry(w2,.035,d2),w);r.position.set(x,.02,z);TRAY.add(r)}}
TRAY.visible=false;TRAY.userData.items=[];
function showTray(d){hideTray();const c=drinkCup(d.col,d.ice);TRAY.add(c);c.position.set(-.06,.012,.0);c.scale.setScalar(1.15);TRAY.userData.items.push(c);
  if(d.toast){const g=mkToast();g.position.set(.13,.012,.02);TRAY.add(g);TRAY.userData.items.push(g)}
  TRAY.position.set(0,-.4,-.72);TRAY.rotation.set(.1,0,0);if(TRAY.parent!==ZS.camera)ZS.camera.add(TRAY);TRAY.visible=true}
function hideTray(){TRAY.visible=false;for(const o of TRAY.userData.items)TRAY.remove(o);TRAY.userData.items=[]}
async function walkPath(q,path,spd=1.8){let cx=q.position.x,cz=q.position.z;for(const [tx,tz] of path){const dx=tx-cx,dz=tz-cz,L=Math.hypot(dx,dz),x0=cx,z0=cz;if(L<.01)continue;const ry=q.rotation.y,ty=Math.atan2(-dx,-dz),dy=((ty-ry+Math.PI*3)%(Math.PI*2))-Math.PI;await tween(k=>{q.position.set(x0+dx*k,0,z0+dz*k);q.rotation.y=ry+dy*Math.min(1,k*5);pose(q,performance.now()/170,'walk')},L/spd*1000);cx=tx;cz=tz}}
/* the 2 customers who waited outside walk to the kitchen hatch and stand there */
function hatchIn(){[DRINKS[1],DRINKS[0]].forEach((d,i)=>{(async()=>{const q=CROWD[d.ci];await sleep(i*1100);q.visible=true;pose(q,0,'stand');await walkPath(q,[[-.9,4.7],[-.6,2.6],[.2,1.2],[.2,-3.0],[d.hx,-3.1]],1.8);q.rotation.y=0;pose(q,0,'stand')})()})}
let seatedN=0;
const bellG=new THREE.Group();bellG.scale.setScalar(1.5);bellG.position.set(.95,1.0,-3.88);scene.add(bellG);
{const br=M(0xc9a24a,{metalness:.8,roughness:.3});const dome=new THREE.Mesh(new THREE.SphereGeometry(.05,14,8,0,Math.PI*2,0,Math.PI/2),br);bellG.add(dome);const bs=new THREE.Mesh(new THREE.CylinderGeometry(.055,.06,.012,14),br);bs.position.y=.006;bellG.add(bs);const kn=new THREE.Mesh(new THREE.SphereGeometry(.012,8,6),br);kn.position.y=.056;bellG.add(kn)}
async function bell2(){for(let n=0;n<2;n++){try{A.tone(2093,2070,1.0,.07,'sine');A.tone(5020,4980,.5,.03,'sine')}catch(_){}tween(k=>{bellG.position.y=1.0+.012*Math.sin(k*Math.PI)},160);await csleep(520)}}

const SVIA={0:[[-1.85,-3.1],[-1.85,-1.0],[-2.4,-1.0]],1:[[-1.85,-3.1],[-2.9,-3.1]],2:[[-1.85,-3.1],[-1.85,.4],[-2.4,.4]],3:[[-.7,-3.0]],4:[[.2,-3.0],[.2,.7],[-.4,.7]]};
function seatWalk(d){const q=CROWD[d.ci],h=HOME[d.ci];
  walkPath(q,[...SVIA[d.ci],[h[0],h[1]]],1.5).then(()=>{q.rotation.y=h[2];pose(q,0,'sit');if(++seatedN>=2)D.crowd=true})}
/* the regular walks in on their own and rings the bell at the hatch; only then does the 'Serve the customer' marker appear */
async function custArrive(d,c){
  if(ZS.arriving||!c.auto)return;ZS.arriving=true;
  const q=CROWD[d.ci],w=q.userData.wait;if(!w){q.position.set(-.9,0,4.8);q.rotation.y=0;q.visible=true;pose(q,0,'stand')}q.userData.wait=false;
  await walkPath(q,(w?[[-.9,4.8]]:[]).concat([[-.6,2.6],[.2,1.2],[.2,-3.0],[d.hx,-3.1]]),1.8);q.rotation.y=0;pose(q,0,'stand');await sleep(350);
  await bell2();c.auto=false;objT(c.obj);ZS.arriving=false}
async function takeOrder(d){
  const q=CROWD[d.ci];const px=d.hx*.5,pz=-5.0;
  if(Math.hypot(q.position.x-d.hx,q.position.z+3.1)>.5){const w=q.userData.wait;if(!w){q.position.set(-.9,0,4.8);q.rotation.y=0;q.visible=true;pose(q,0,'stand')}q.userData.wait=false;
    await camTo(px,pz,yawFrom(px,pz,d.hx,-3.3),-.02,900);await walkPath(q,(w?[[-.9,4.8]]:[]).concat([[-.6,2.6],[.2,1.2],[.2,-3.0],[d.hx,-3.1]]),2.0);q.rotation.y=0;pose(q,0,'stand');await csleep(300);await bell2();await csleep(300)}
  q.visible=true;await camTo(px,pz,yawFrom(px,pz,d.hx,-3.3),-.02,900);
  await say(sp(d.who,d.ord),Math.max(2800,d.ord.length*65));
  ZS.handAct('reach',1800);padAdd(d);A.nz(.5,3000,2000,.05,'highpass');await csleep(1500);
  await say(sp('YOU','Coming right up.'),1800);
  seatWalk(d);await csleep(500)}
/* stations: the kopi machine, the tea machine (both on the back counter) and the prep table in the middle */
const ST={kopi:{my:1.8,x:-1.4,z:-8.38,y:.965,px:-.95,pz:-7.7,tx:-1.4,tz:-8.4,pit:-.5},teh:{my:1.8,x:-.95,z:-8.38,y:.995,px:-.5,pz:-7.7,tx:-.95,tz:-8.4,pit:-.5},tab:{my:1.4,x:1.2,z:-6.1,y:.93,px:1.2,pz:-5.35,tx:1.2,tz:-6.2,pit:-.62},toast:{my:1.5,px:1.62,pz:-5.35,tx:1.62,tz:-6.25,pit:-.62}};
const stOf=d=>{const s=ST[d.toast?'toast':(d.st||'kopi')];return{x:s.px,z:s.pz,tx:s.tx,tz:s.tz,my:s.my}};
const ICEM=new THREE.MeshStandardMaterial({color:0xdff3ff,roughness:.12,transparent:true,opacity:.72,depthWrite:false});
const ICEC=[0,1,2,3,4].map(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.034,.034,.034),ICEM);m.visible=false;scene.add(m);return m});
/* the toaster on the prep table (own material so the slot can glow) */
/* rounded shapes (so nothing is a plain box) */
const rrShape=(w,h,r)=>{const sh=new THREE.Shape(),x=-w/2,y=-h/2;sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+h-r);sh.quadraticCurveTo(x+w,y+h,x+w-r,y+h);sh.lineTo(x+r,y+h);sh.quadraticCurveTo(x,y+h,x,y+h-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);return sh};
const rbox=(w,h,d,r,mat)=>{const g=new THREE.ExtrudeGeometry(rrShape(w-.01,h-.01,r),{depth:d-.01,bevelEnabled:true,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:5});g.translate(0,0,-(d-.01)/2);return new THREE.Mesh(g,mat)};
const BREADG=(()=>{const sh=new THREE.Shape();sh.moveTo(-.045,-.05);sh.lineTo(.045,-.05);sh.lineTo(.045,.012);sh.bezierCurveTo(.075,.02,.072,.074,.04,.074);sh.lineTo(-.04,.074);sh.bezierCurveTo(-.072,.074,-.075,.02,-.045,.012);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:8});g.translate(0,-.012,-.006);return g})();
/* a plate of roti bakar: toasted slice with grill marks, a thin butter pat and a streak of kaya */
function mkToast(){const g=new THREE.Group();
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.014,24),M(0xe9e6dc));pl.position.y=.007;g.add(pl);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.088,.005,6,24),M(0xf4f1e8));rim.rotation.x=Math.PI/2;rim.position.y=.014;g.add(rim);
  const sl=new THREE.Mesh(BREADG,M(0xd09a48));sl.rotation.set(-Math.PI/2,0,.3);sl.position.y=.026;g.add(sl);
  const mk=M(0x7a4a1a);for(const dy of[-.028,-.004,.02]){const m=new THREE.Mesh(new THREE.BoxGeometry(.088,.006,.0016),mk);m.position.set(0,dy,.0082);m.rotation.z=.5;sl.add(m)}
  const ky=new THREE.Mesh(new THREE.SphereGeometry(.03,10,6),M(0x8c7a2c));ky.scale.set(1.15,.22,.8);ky.position.y=.036;ky.position.x=-.012;g.add(ky);
  const bt=rbox(.032,.018,.01,.004,M(0xf3d96a));bt.rotation.x=-Math.PI/2;bt.position.set(.02,.04,.01);g.add(bt);return g}
const TM=new THREE.MeshStandardMaterial({color:0x7a8086,metalness:.8,roughness:.35,emissive:0x000000});
const TOAST=new THREE.Group();TOAST.position.set(1.62,.93,-6.3);scene.add(TOAST);
{const b=rbox(.26,.16,.15,.04,TM);b.position.y=.08;TOAST.add(b);const cp=new THREE.Mesh(new THREE.BoxGeometry(.27,.008,.155),M(0x15161a));cp.position.y=.005;TOAST.add(cp);
 for(const dz of[-.035,.035]){const sl=new THREE.Mesh(new THREE.BoxGeometry(.19,.012,.03),M(0x0e0e10));sl.position.set(0,.161,dz);TOAST.add(sl)}
 const lv=new THREE.Mesh(new THREE.BoxGeometry(.03,.02,.04),M(0x151618));lv.position.set(.14,.1,.08);TOAST.add(lv)}
const SLICE=new THREE.Mesh(BREADG,M(0xefdcae));SLICE.visible=false;scene.add(SLICE);
const BUTT=rbox(.032,.03,.012,.005,M(0xf2d35a));BUTT.rotation.x=-Math.PI/2;BUTT.visible=false;scene.add(BUTT);
const PLT=new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.014,24),M(0xe9e6dc));PLT.position.set(2.0,.936,-6.15);scene.add(PLT);
async function iceStep(x,y,z){
  /* the ice scoop: cubes fall from the bucket hand into the glass, one by one */
  ZS.handAct('reach',2600);
  for(let i=0;i<ICEC.length;i++){const c=ICEC[i];c.visible=true;c.rotation.set(i,i*.7,0);const dx=(i-2)*.012;
    await tween(k=>{c.position.set(x+dx,y+.3-(.3-.14-i*.012)*k,z+(i%2?.01:-.01))},170+i*20);A.clink();await csleep(60)}
  await csleep(250)}
async function toastStep(d){
  const s=ST.toast;await camTo(s.px,s.pz,yawFrom(s.px,s.pz,s.tx,s.tz),s.pit,1100);
  SLICE.material.color.setHex(0xefdcae);SLICE.rotation.set(0,0,0);SLICE.position.set(1.62,1.3,-6.3);SLICE.visible=true;
  ZS.handAct('reach',900);await tween(k=>{SLICE.position.y=1.3-.2*k},400);
  ZS.handAct('reach',1000);await tween(k=>{SLICE.position.y=1.1-.17*k},300);A.click();
  TM.emissive.setHex(0x000000);A.nz(2.2,1800,1200,.04,'bandpass');
  await tween(k=>{TM.emissive.setRGB(.28*k,.06*k,0)},1700);
  A.click();SLICE.material.color.setHex(0xc9893a);await tween(k=>{SLICE.position.y=.93+.09*k+.17*Math.sin(k*Math.PI)*0+.0;SLICE.position.y=.93+.08+.08*k},260);
  await tween(k=>{TM.emissive.setRGB(.28*(1-k),.06*(1-k),0)},400);
  ZS.handAct('reach',900);await tween(k=>{SLICE.position.set(1.62+.38*k,1.01+.14*Math.sin(k*Math.PI)-.06*k,-6.3+.15*k);SLICE.rotation.x=-Math.PI/2*k},600);
  SLICE.position.y=.95;BUTT.position.set(2.0,.968,-6.15);BUTT.visible=true;A.click();
  await say('Roti bakar. Less butter, like he likes it.',2400)}   /* it stays on the plate until the kopi is made and the tray is picked up */
const POW={kopi:0x2a1608,teh:0x6a4a20,tab:0x3a2410};
const SCOOP=new THREE.Mesh(new THREE.CylinderGeometry(.032,.024,.03,10),M(0xb9bec4));SCOOP.visible=false;scene.add(SCOOP);
const SPOW=new THREE.Mesh(new THREE.CylinderGeometry(.028,.028,.012,10),M(0x2a1608));SPOW.position.y=.016;SCOOP.add(SPOW);
async function scoopStep(s,col,n,lvl){
  await tapGate('Scoop '+n+' of 2');
  SPOW.material.color.setHex(col);SPOW.visible=true;SCOOP.visible=true;ZS.handAct('reach',1000);A.click();
  await tween(k=>{SCOOP.position.set(s.x+.28-.28*k,s.y+.08+.16*Math.sin(k*Math.PI)+.12*k,s.z+.16-.1*k)},520);
  SPOW.visible=false;A.nz(.35,2200,1500,.05,'highpass');KLIQ.material.color.setHex(col);KLIQ.scale.y=.01+lvl;
  await tween(k=>{SCOOP.position.set(s.x+.28*k,s.y+.2-.12*k,s.z+.06+.1*k)},420);SCOOP.visible=false}
/* steam over a hot cup */
const STM=[];{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(235,230,220,.5)');gr.addColorStop(1,'rgba(235,230,220,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const tx=new THREE.CanvasTexture(cv);
  for(let i=0;i<5;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));sp.userData.p=i/5;sp.visible=false;scene.add(sp);STM.push(sp)}}
let stmOn=false,stmX=0,stmY=0,stmZ=0,stmRaf=0,stmLast=0;
function steamLoop(t){if(!stmOn){STM.forEach(q=>q.visible=false);stmRaf=0;return}
  const dt=Math.min(.1,(t-stmLast)/1000||.016);stmLast=t;
  STM.forEach((q,i)=>{q.visible=true;q.userData.p=(q.userData.p+dt*.45)%1;const p=q.userData.p;q.position.set(stmX+Math.sin(t/500+i*1.7)*.012*p*3,stmY+p*.2,stmZ);const w=.05+p*.12;q.scale.set(w,w,1);q.material.opacity=Math.sin(p*Math.PI)*.4});
  stmRaf=requestAnimationFrame(steamLoop)}
const steam=(on,x,y,z)=>{stmOn=on;if(on){stmX=x;stmY=y;stmZ=z;if(!stmRaf){stmLast=performance.now();stmRaf=requestAnimationFrame(steamLoop)}}};
async function toastOnly(d){await toastStep(d);d.toasted=true}
const stK=k=>({x:ST[k].px,z:ST[k].pz,tx:ST[k].tx,tz:ST[k].tz,my:ST[k].my});
const mkSteps=d=>d.toast?[{...stK('toast'),obj:'Toast the roti bakar',part:'t',run:()=>toastOnly(d)},{...stK(d.st||'kopi'),obj:'Make '+d.name.replace(/ and roti bakar/,''),part:'m',run:()=>mkDrink(d)}]:[{...stOf(d),obj:'Make '+d.name,part:'m',run:()=>mkDrink(d)}];
async function mkDrink(d){
  if(d.toast&&!d.toasted)await toastStep(d);d.toasted=false;
  const key=d.st||'kopi',s=ST[key];
  await camTo(s.px,s.pz,yawFrom(s.px,s.pz,s.tx,s.tz),s.pit,1100);
  KLIQ.material.color.setHex(d.col);KST.material.color.setHex(d.col);KC.position.set(s.x,s.y,s.z);KC.scale.setScalar(1.05);KC.visible=true;KLIQ.scale.y=.01;await csleep(300);
  await scoopStep(s,POW[key],1,.05);await scoopStep(s,POW[key],2,.1);
  if(d.k==='xmak'&&!d.lesson){d.lesson=1;await say(sp('ATUK','Higher, cucu. Pull it higher. My father taught me this. Now I teach you.'),3600);await say(sp('ATUK','Your mama says I should rest. But who will teach you my kopi?'),3400)}
  await tapGate(key==='tab'?'Add cold water':'Pour hot water');
  KLIQ.material.color.setHex(d.col);
  if(key==='tab'){ZS.handAct('reach',2400);A.nz(2.4,700,400,.07,'bandpass');await tween(k=>{KLIQ.scale.y=.11+.6*k},1500)}
  else{ZS.handAct('reach',3000);A.nz(2.8,700,400,.07,'bandpass');kStream(true,1.1,1.04,s.x,s.z-.01);
    await tween(k=>{KLIQ.scale.y=.11+.89*k;kStream(true,1.1,.96+.075*k,s.x,s.z-.01)},2500);
    kStream(false);A.click();steam(true,s.x,s.y+.14,s.z);await csleep(250)}
  if(d.ice){await tapGate('Add ice');await iceStep(s.x,s.y,s.z);KLIQ.scale.y=1;
    for(const c of ICEC){c.position.set(s.x+(c.position.x-s.x)*.5,s.y+.125+(Math.random()-.5)*.01,s.z+(c.position.z-s.z)*.5)}
    await csleep(300);ICEC.forEach(c=>c.visible=false)}
  await say(d.mk,2600);
  steam(false);SLICE.visible=false;BUTT.visible=false;KC.visible=false;showTray(d);ZS.handAct('idle',1);await csleep(500);await say('On the tray. Now take it over.',1800)}
async function svDrink(d){
  await camTo(d.px,d.pz,yawFrom(d.px,d.pz,d.sx,d.sz),-.1,1000);
  const dx=d.cx-d.sx,dz=d.cz-d.sz,L=Math.hypot(dx,dz)||1,qx=-dz/L,qz=dx/L,ux=d.sx+dx*.8,uz=d.sz+dz*.8,off=d.toast?-.12:0;
  const cup=drinkCup(d.col,d.ice);cup.scale.setScalar(1.2);cup.position.set(ux+qx*off,.78,uz+qz*off);cup.visible=false;SERVED.push(cup);
  let tp=null;if(d.toast){tp=mkToast();tp.position.set(ux-qx*off+qx*.04,.78,uz-qz*off+qz*.04);tp.scale.setScalar(1.1);tp.visible=false;scene.add(tp);SERVED.push(tp)}
  ZS.handAct('serve',1);A.tone(2400,1800,.06,.05);await csleep(350);hideTray();cup.visible=true;if(tp)tp.visible=true;padDone(d);await csleep(450);
  await say(sp(d.who,d.line),Math.max(3000,Math.min(6500,d.line.length*70)))}
/* Day 1 morning: kitchen jobs first, then take the orders at the hatch, then make + tray + serve for the 2 customers waiting outside */
{const i=CH.length;CH.push({k:'xstk',x:-3.4,z:-5.45,tx:-3.75,tz:-6.6,my:2.0,ring:1,obj:'Get kopi powder from the store room',fn:()=>runChore(i),run:chStock});const j=CH.length;CH.push({k:'xrf',x:-1.4,z:-7.7,tx:-1.4,tz:-8.4,my:1.8,obj:'Refill the kopi machine',fn:()=>runChore(j),run:chRefill})}
const tcase=w=>w.replace(/^(\w)(\w*)/,(m,a,b)=>a+b.toLowerCase()).replace(/ (\w)(\w*)/,(m,a,b)=>' '+a+b.toLowerCase());
const D1D=[DRINKS[0],DRINKS[1]];
D1D.forEach(d=>{const i=CH.length;const c={k:d.k+'o',x:d.hx,z:-5.0,tx:d.hx,tz:-3.3,my:2.1,ring:1,obj:'Serve the customer',auto:true,fn:()=>runChore(i),run:()=>takeOrder(d)};c.arrive=()=>custArrive(d,c);CH.push(c)});
D1D.forEach(d=>{mkSteps(d).forEach(st=>{const i=CH.length;CH.push({k:d.k+st.part,...st,fn:()=>runChore(i)})});const j=CH.length;CH.push({k:d.k+'s',x:d.px,z:d.pz,tx:d.sx,tz:d.sz,my:1.3,obj:'Serve '+tcase(d.who),fn:()=>runChore(j),run:()=>svDrink(d)})});
const KBAG=new THREE.Group();KBAG.visible=false;scene.add(KBAG);box(.15,.22,.08,M(0x5a3a22),0,0,0,KBAG);box(.155,.07,.085,M(0xc8a050),0,.02,0,KBAG);
async function chStock(){
  await camTo(-3.45,-5.55,yawFrom(-3.45,-5.55,-3.75,-6.6),-.12,1100);
  KBAG.visible=true;KBAG.rotation.set(0,0,0);KBAG.position.set(-3.75,1.05,-6.5);await csleep(300);
  ZS.handAct('reach',2200);A.click();await tween(k=>{KBAG.position.set(-3.75+.19*k,1.05+.33*k,-6.5+.3*k)},700);
  await say('The last bag of kopi powder.',1900);
  await say('Taped to the sack, in Atuk\'s writing: "Driver always tired. Give him free kopi."',3800);
  KBAG.visible=false}
async function chRefill(){
  await camTo(-.95,-7.7,yawFrom(-.95,-7.7,-1.4,-8.4),-.35,1100);
  GRAN.forEach(g=>g.material.color.setHex(0x2a1608));
  KBAG.visible=true;KBAG.rotation.set(0,0,0);await tween(k=>{KBAG.position.set(-1.1-.3*k,1.2+.3*k,-8.0-.4*k)},500);
  ZS.handAct('reach',3000);A.nz(2.3,2600,1800,.05,'highpass');
  const t0=performance.now();let gi=0;
  await tween(k=>{KBAG.rotation.z=1.0*Math.min(1,k*4);KBAG.position.y=1.5+Math.sin(k*20)*.01;
    if((performance.now()-t0)/70>gi){const g=GRAN[gi%GRAN.length];g.visible=true;g.userData.t=performance.now();g.userData.x=-1.4+(Math.random()-.5)*.03;gi++}
    for(const g of GRAN)if(g.visible){const a=(performance.now()-g.userData.t)/260;if(a>=1)g.visible=false;else g.position.set(g.userData.x,1.45-.3*a*a,-8.4)}},2300);
  GRAN.forEach(g=>{g.visible=false;g.material.color.setHex(0xffffff)});KBAG.visible=false;A.click();
  await say('Full again. The machine never runs dry, somehow.',2600)}
WPS.d1_chores={get x(){return CH[ci].x},get z(){return CH[ci].z},get tx(){return CH[ci].tx},get tz(){return CH[ci].tz},get lab(){return CH[ci].obj},get auto(){return !!(CH[ci]&&CH[ci].auto)},get arrive(){return CH[ci]&&CH[ci].arrive},get ring(){return CH[ci]&&CH[ci].ring},get my(){return CH[ci]&&CH[ci].my},manual:true,r:.6,go:1,get fn(){return CH[ci].fn}};
const BAG=new THREE.Group();BAG.visible=false;scene.add(BAG);box(.14,.2,.07,M(0xe0d2a8),0,0,0,BAG);box(.15,.05,.075,M(0xb8452e),0,.06,0,BAG);
const GRAN=[];for(let i=0;i<18;i++){const g=new THREE.Mesh(new THREE.BoxGeometry(.012,.012,.012),B(0xffffff));g.visible=false;scene.add(g);GRAN.push(g)}
const KC=new THREE.Group();KC.position.set(-1.4,.95,-8.36);KC.scale.setScalar(1.4);KC.visible=false;scene.add(KC);
const KLIQ=(()=>{const g=new THREE.CylinderGeometry(.052,.044,.085,20);g.translate(0,.0425,0);const m=new THREE.Mesh(g,M(0x4a2a14));m.position.y=.003;m.scale.y=.01;KC.add(m);return m})();
{const c=new THREE.Mesh(ZS.mkCupG(1.2,0),M(0xe4e0d2,{side:THREE.DoubleSide,flatShading:false}));KC.add(c);const sa=new THREE.Mesh(new THREE.CylinderGeometry(.085,.07,.008,24),M(0xe9e6dc));sa.position.y=-.004;KC.add(sa)}
box(.035,.035,.1,M(0xb9bec4),-1.4,1.12,-8.42);
const KST=new THREE.Mesh(new THREE.CylinderGeometry(.007,.0055,1,8),B(0x3a2010));KST.material.transparent=true;KST.material.opacity=.92;KST.visible=false;scene.add(KST);
function kStream(on,top=1.1,bot=1.0,x=-1.4,z=-8.37){KST.visible=on;if(on){KST.scale.y=Math.max(.01,top-bot);KST.position.set(x,(top+bot)/2,z)}}
async function chSugar(){
  await camTo(.6,-5.4,yawFrom(.6,-5.4,.6,-6.3),-.6,1000);
  A.click();await tween(k=>{jarTop.position.set(.6-.28*k,1.14-.1*k,-6.3+.1*k)},350);
  BAG.visible=true;await tween(k=>{BAG.position.set(.52,1.6-.3*k,-6.3);BAG.rotation.z=1.0*k},650);
  ZS.handAct('reach',3000);A.nz(2.3,2600,1800,.05,'highpass');
  const t0=performance.now();let gi=0;
  await tween(k=>{SUG.scale.y=.2+.8*k;BAG.position.y=1.3+Math.sin(k*20)*.01;
    if((performance.now()-t0)/70>gi){const g=GRAN[gi%GRAN.length];g.visible=true;g.userData.t=performance.now();g.userData.x=.6+(Math.random()-.5)*.03;gi++}
    for(const g of GRAN)if(g.visible){const a=(performance.now()-g.userData.t)/260;if(a>=1){g.visible=false}else g.position.set(g.userData.x,1.25-.2*a*a,-6.3)}},2300);
  GRAN.forEach(g=>g.visible=false);
  await tween(k=>{BAG.position.y=1.3+.3*k;BAG.rotation.z=1.0*(1-k)},450);BAG.visible=false;
  await tween(k=>{jarTop.position.set(.32+.28*k,1.04+.1*k,-6.2-.1*k)},350);A.click();
  await say('The jar was nearly empty. It never runs out, somehow.',2400)}
async function chWipe(){
  const wy=0;await Promise.all([camTo(2.8,-1.3,wy,-.95,1100),tween(k=>{ZS.EYE.y=1.6-.38*k},1100)]);
  ZS.handAct('wipe',3800);const t0=performance.now();let nx=0;
  await tween(k=>{stain.material.opacity=.85*Math.max(0,1-k*1.15);P.yaw=wy+Math.sin(k*20)*.06;if((performance.now()-t0)/430>nx){nx++;A.nz(.3,900,500,.1)}},3500);
  stain.visible=false;P.yaw=wy;await tween(k=>{ZS.EYE.y=1.22+.38*k},500);ZS.EYE.y=1.6;
  await say('Wipe, wipe. Somebody always spills the teh.',2400)}
async function chCups(){
  await camTo(-2.05,-1.8,yawFrom(-2.05,-1.8,-3,-1.8),-.5,1000);
  for(const m of cupsD){const p0=m.position.clone();ZS.handAct('reach',800);await tween(k=>{m.position.set(p0.x+(-2.25-p0.x)*k,p0.y+.4*k,p0.z+(-1.8-p0.z)*k);m.scale.setScalar(1+.6*k)},520);A.clink();m.visible=false;m.position.copy(p0);m.scale.setScalar(1);await csleep(260)}
  await say('Three cups. Always the same table.',2400)}
async function chKopi(){
  await camTo(-.95,-7.7,yawFrom(-.95,-7.7,-1.4,-8.4),-.5,1100);
  KC.visible=true;KLIQ.scale.y=.01;await csleep(300);
  ZS.handAct('reach',3200);A.nz(2.8,700,400,.07,'bandpass');kStream(true,1.1,1.04);
  await tween(k=>{KLIQ.scale.y=.01+.99*k;kStream(true,1.1,.96+.0875*k)},2800);
  kStream(false);A.click();await csleep(300);
  await say('Pour, pull, pour. Kopi-O, less sugar.',2400);
  KC.visible=false;ZS.handAct('serve',600000)}
async function chServe(){
  await camTo(-2.45,1.75,yawFrom(-2.45,1.75,-3,.95),-.3,1000);
  KC.position.set(-3.0,.78,.95);KC.visible=true;ZS.handAct('serve',1);A.tone(2400,1800,.06,.05);await csleep(500);
  await camTo(-2.45,1.75,yawFrom(-2.45,1.75,-3,.4),.05,700);
  await say('"Black coffee, less sugar, yes?" He nods without looking up.',2800)}
async function runChore(i){if(ZS.busy||CINE.on||i!==ci||CH[i].auto)return;ZS.busy=true;A.click();await cineIn();
  await (CH[i].run||[chSugar,chWipe,chCups,chKopi,chServe][i])();
  const key=CH[i].k;D[key]=1;if(key!=='kopi'&&key[0]!=='x'){D.n++;setClock(CLK[D.n-1])}if(key==='xrajs')setClock('10:40 AM');if(i===CH.length-1)setClock('11:30 AM');
  ci++;if(ci>=CH.length){ZS.state='d1_report';objT('Tell Atuk');setTimeout(padReset,2500)}else objT(objOf(CH[ci]));
  await camTo(P.x,P.z,P.yaw,0,500);ZS.busy=false;await cineOut()}
it('bath',[-8.25,1.4,2.5],'Check the light',()=>false,bathAct,[]);
it('note',[-4.9,1.5,-2.2],'Read the note',()=>ZS.state==='d1_lock',noteAct,[noteM]);
it('atuk',[3.9,1.2,3.5],'Talk to Atuk',()=>false,cineAtuk,[atuk]);
async function bathAct(){ZS.busy=true;A.click();flicker([.5,1,.35,1],80);await say('Click. The light holds.',1800);A.nz(1.4,3000,2000,.08,'highpass');await say("The tap is running. You didn't turn it on.",2800);A.click();await say('You turn it off.',1800);ZS.state='d1_back';setClock('11:50 AM');objT('Tell Atuk');ZS.busy=false}
async function noteAct(){ZS.busy=true;A.click();await say("Taped to the wall. Atuk's handwriting.",2300);await say('1. Shutter down by 6.',1900);await say('2. Nobody comes in after dark.',2100);await say('3. Open only when Atuk knocks. Three times.',2700);await say('4. Kopi for everyone. Even the ones you do not see.',3000);ZS.busy=false}
async function queueIn(){QUEUE.forEach(q=>pose(q,0,'stand'));let left=QUEUE.length;for(let i=0;i<QUEUE.length;i++){(async()=>{const q=QUEUE[i],h=HOME[QI[i]];await sleep(i*1000);let cx=q.position.x,cz=q.position.z;const path=[[-.9+i*.05,4.7],[-.6,2.6],...QROUTE[i],[h[0],h[1]]];for(const [tx,tz] of path){const dx=tx-cx,dz=tz-cz,L=Math.hypot(dx,dz),x0=cx,z0=cz;if(L<.01)continue;const ry=q.rotation.y,ty=Math.atan2(-dx,-dz),dy=((ty-ry+Math.PI*3)%(Math.PI*2))-Math.PI;await tween(k=>{q.position.set(x0+dx*k,0,z0+dz*k);q.rotation.y=ry+dy*Math.min(1,k*5);pose(q,performance.now()/170,'walk')},L/1.8*1000);cx=tx;cz=tz}
    q.rotation.y=h[2];pose(q,0,'sit');if(--left===0)D.crowd=true})()}}
async function atukLeave(){D.walking=true;const path=[[1.0,3.6],[.9,5],[5.8,13.2],[6.1,16]];let cx=atuk.position.x,cz=atuk.position.z;
  for(const [tx,tz] of path){const dx=tx-cx,dz=tz-cz,L=Math.hypot(dx,dz);atuk.rotation.y=Math.atan2(-dx,-dz);const x0=cx,z0=cz;await tween(k=>{atuk.position.set(x0+dx*k,0,z0+dz*k);pose(atuk,performance.now()/170,'walk')},L/2.2*1000);cx=tx;cz=tz}
  atuk.visible=false;pose(atuk,0,'stand');D.walking=false}
async function atukAct(){ZS.busy=true;A.click();
  if(ZS.state==='d1_greet'){await say(sp('ATUK','Come in, come in. The sugar is empty and the kopi powder is low. Kitchen first, please.'),3400);await say(sp('ATUK','The customers can wait. Rules, quickly: shutter down at six, nobody comes in after dark, and kopi for everyone. Even the ones you do not see.'),5200);ZS.state='d1_chores';setClock('7:10 AM');refreshObj();ZS.busy=false;return}
  if(ZS.state==='d1_report'){SERVED.forEach(c=>c.visible=false);await say(sp('ATUK','Not bad at all. One day you may become a kopi master. One day.'),3200);await say(sp('ATUK','The bathroom light is flickering again. Please look at it. And please do not break it this time.'),3800);ZS.state='d1_bath';setClock('11:40 AM');objT('Check the bathroom light');ZS.busy=false;return}
  if(ZS.state==='d1_back'){await say(sp('ATUK','Is it fixed? Wonderful. We may keep you after all.'),2800);await say(sp('ATUK','Now sit down. Let Atuk look at the customers for a while.'),2800);await toEvening();return}
  if(ZS.state==='d1_rule'){await d1Evening();return}}
async function toEvening(){ZS.busy=true;await say('The day goes by. Kopi, toast, the same faces.',2200);
  $('fade').style.transition='opacity 1.4s';$('fade').style.opacity=1;await sleep(1600);
  CROWD.forEach((c,i)=>{c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.y=HOME[i][2];pose(c,0,'sit')});showCrowd(true);atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;
  setTime('dusk');setClock('5:40 PM');P.x=.6;P.z=2.3;P.yaw=-2.14;P.pitch=0;P.tx=null;
  const dc=$('dcard');dc.innerHTML='EVENING<small>5:40 PM</small>';dc.style.opacity=1;await sleep(1800);dc.style.opacity=0;
  $('fade').style.opacity=0;ZS.state='d1_rule';objT('Talk to Atuk');ZS.busy=false}
/* ---- Day 1 evening: the hints, the blackout (the crash, unseen), the fuse box, the customers leave ---- */
/* ---- Day 1, just before the blackout: a lorry rumbles past, Pak Hassan steps out to look, it turns away down the road ---- */
let LORRY=null;
function lorryMesh(){if(LORRY)return LORRY;const T=THREE,L=new T.Group(),lm=c=>new T.MeshLambertMaterial({color:c}),bm=c=>new T.MeshBasicMaterial({color:c,fog:false});
  const add=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);L.add(o);return o};
  add(new T.BoxGeometry(6,2.6,2.4),lm(0xb8b4aa),1.2,2.0,0);add(new T.BoxGeometry(6.02,.3,2.42),lm(0x9a2a24),1.2,1.1,0);
  add(new T.BoxGeometry(2,2.1,2.3),lm(0xc8321e),-2.8,1.85,0);add(new T.BoxGeometry(.05,.9,1.8),lm(0x1a2230),-3.8,2.3,0);add(new T.BoxGeometry(8,.35,2),lm(0x222226),0,.65,0);
  const wg=new T.CylinderGeometry(.55,.55,.35,10),wmat=lm(0x111113);
  for(const x of[-3,.2,2.6])for(const z of[-1.15,1.15]){const w=add(wg,wmat,x,.55,z);w.rotation.x=Math.PI/2}
  L.userData.tl=[];
  for(const z of[-.8,.8]){add(new T.SphereGeometry(.16,6,5),bm(0xfff3c0),-3.85,1.2,z);L.userData.tl.push(add(new T.SphereGeometry(.15,6,5),bm(0x4a0e08),4.25,1.1,z))}
  L.children.forEach(o=>{if(o.geometry&&o.geometry.type==='SphereGeometry')o.userData.keep=1});
  L.visible=false;scene.add(L);LORRY=L;truckSwap(L,6,Math.PI,0,0,1);return L}
/* Xavier's white cargo truck (models/truck.glb, his 8 MB file shrunk to 0.6 MB). Replaces the box lorry; the old shapes stay if it fails to load. Model front is +x. */
let TRKP=null;
function truckLoad(){if(TRKP)return TRKP;
  TRKP=(async()=>{const {GLTFLoader,MeshoptDecoder}=await import('./gltf-loader.js');const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
    const gl=await new Promise((ok,no)=>ld.load('models/truck.glb',ok,undefined,no));const root=gl.scene;root.updateMatrixWorld(true);
    root.traverse(m=>{if(m.isMesh&&m.material){const mt=m.material;if(mt.metalness>.3)mt.metalness=.3;if(mt.roughness<.4)mt.roughness=.4;mt.envMapIntensity=0}});
    const wrap=new THREE.Group();wrap.add(root);return wrap})();
  TRKP.catch(e=>console.warn('truck model not loaded',e));return TRKP}
async function truckSwap(L,len,ry,cx,cz,lights){
  try{const tpl=await truckLoad();const wrap=tpl.clone(true);wrap.updateMatrixWorld(true);
    const b=new THREE.Box3().setFromObject(wrap),sz=b.getSize(new THREE.Vector3()),k=len/sz.x,c=b.getCenter(new THREE.Vector3());
    const inner=new THREE.Group();inner.add(wrap);wrap.scale.setScalar(k);wrap.position.set(-c.x*k,-b.min.y*k,-c.z*k);
    const pv=new THREE.Group();pv.add(inner);pv.rotation.y=ry;pv.position.set(cx,0,cz);pv.userData.truck=1;L.add(pv);
    L.children.forEach(o=>{if(o!==pv&&o.isMesh&&!o.userData.keep)o.visible=false});
    if(lights){let i=0;for(const o of L.children){if(!(o.userData&&o.userData.keep))continue;const front=i<4&&o.position.x<0;o.position.set(front?-len/2-.12:len/2+.06,front?.95:.95,(o.position.z<0?-1:1)*.85);o.scale.setScalar(.5);i++}}
  }catch(e){}}
async function d1Lorry(){
  /* just the horn and the rumble of a lorry passing the shop: the crowd turns to the window (nobody walks out) */
  const p0={x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch},L=lorryMesh(),C=CROWD;
  L.rotation.set(0,0,0);L.position.set(26,0,10.8);L.visible=true;L.userData.tl.forEach(m=>m.material.color.setHex(0x4a0e08));
  A.tone(196,190,.55,.2,'sawtooth');A.tone(247,240,.55,.15,'square');
  setTimeout(()=>{A.tone(196,190,.5,.2,'sawtooth');A.tone(247,240,.5,.15,'square')},750);
  /* the real recorded lorry: starts 3 s in so its loudest moment lands as it passes the shop */
  try{if(ZS.G.SFX&&ZS.G.SFX.has('truck_pass'))ZS.G.SFX.play('truck_pass',{g:.9,off:3,wet:.15});else A.nz(8,120,55,.2,'lowpass',.8)}catch(_){A.nz(8,120,55,.2,'lowpass',.8)}
  A.tone(66,46,7,.05,'sawtooth');
  const run=(async()=>{await tween(k=>{L.position.x=26-30*k},3800);L.visible=false})();
  C.forEach(c=>{c.rotation.y=yawFrom(c.position.x,c.position.z,2,9.5)});
  await camTo(P.x,P.z,yawFrom(P.x,P.z,1.5,9.5),.0,700);
  await say(sp('AH SENG','That vehicle was moving quickly.'),2200,C[0]);
  await say(sp('MEI LING',"The road is busy at this hour."),2400,C[4]);
  await run;
  C.forEach((c,i)=>{c.rotation.y=HOME[i][2]});
  await camTo(p0.x,p0.z,p0.yaw,p0.pitch,900)}
async function d1Evening(){
  await say(sp('ATUK','Still a full house. Nobody wants to go home today.'),2800);
  await say(sp('YOU','It is nearly six, Atuk. Should I tell them we are closing?'),3000);
  await say(sp('ATUK','Let them sit. Customers are customers.'),2400);
  await say(sp('ATUK','See? The kopi is still hot. Since mor--'),1700);
  await d1Lorry();
  await say(sp('ATUK','...Since morning. It has never gone cold.'),2400);
  await say(sp('YOU','Atuk... what did we do before we opened today?'),2800);
  await say(sp('ATUK','Hm? The usual, cucu. Kopi and toast.'),2400);
  await say(sp('ATUK','That lorry drove like a madman. Go and look outside.'),3000);
  ZS.state='d1_look';objT('Look outside');ZS.busy=false}
/* ---- you step outside: the lorry's red lights fade down the road, silence, then you look back and the shop is empty ---- */
async function d1Look(){ZS.busy=true;ZS.state='d1_looking';await cineIn();
  const L=lorryMesh();
  L.rotation.set(0,0,0);L.position.set(-12,0,10.8);L.visible=true;L.userData.tl.forEach(m=>m.material.color.setHex(0xff2a1a));
  await camTo(.9,5.2,yawFrom(.9,5.2,-9,10.4),.03,1100);
  A.tone(66,40,6,.03,'sawtooth');
  const away=tween(k=>{L.position.x=-12-44*k},7000).then(()=>{L.visible=false});
  await camTo(.9,5.2,yawFrom(.9,5.2,-30,10.8),.03,6500);
  await away;
  await csleep(3500);   /* nothing but silence */
  /* you turn back to the shop (cutscene): the regulars are still there, talking */
  await camTo(.9,5.2,yawFrom(.9,5.2,-.6,-1),.0,1400);
  await say(sp('AH SENG','Still no delivery. My boss will complain again.'),2600,CROWD[0]);
  await say(sp('MAK CIK','Then drink first, complain later.'),2400,CROWD[1]);
  /* power cut */
  lightsOffNow();torch.intensity=12;
  A.rumble();A.tone(46,36,1.8,.32,'sine');try{ZS.G.SFX&&ZS.G.SFX.play&&ZS.G.SFX.play('drone_doom',{g:.5})}catch(_){}
  await sleep(1400);
  await say(sp('RAJ','Hello? What happened to the lights?'),2200,CROWD[2]);
  await say(sp('MEI LING','A power cut...?'),1800,CROWD[4]);
  await camTo(.9,5.2,yawFrom(.9,5.2,atuk.position.x,atuk.position.z),.0,1200);
  await say(sp('ATUK','Quiet, quiet. Cucu, turn the power back on. The fuse box is in the same place.'),3400);
  ZS.state='d1_fuse';setClock('5:48 PM');objT('Check the fuse box');await cineOut();ZS.busy=false}
async function d1FuseAct(){if(ZS.busy||CINE.on)return;ZS.busy=true;await cineIn();
  torch.intensity=9;
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-4.9,.5),.04,700);
  await camTo(-4.15,.5,yawFrom(-4.15,.5,-4.9,.5),-.1,1500);A.click();
  await say('The breaker is warm to the touch.',2000);ZS.handAct('reach',900);await csleep(500);A.click();
  try{led.material=led.material.clone();led.material.color.setHex(0x3cff5a)}catch(_){}await csleep(350);
  QUEUE.forEach(q=>{q.visible=false;pose(q,0,'stand')});showCrowd(false);D.crowd=false;
  torch.intensity=0;await lightsOnNow();setClock('5:55 PM');
  await camTo(-4.5,2.5,yawFrom(-4.5,2.5,0,-.6),.0,1500);   /* one move: straight to the seats, all empty */
  await sleep(1800);
  await crowdWake();
  await say(sp('ATUK','Okay. The shop is closed now. Tonight, if anybody knocks on our door...'),3200);
  await say(sp('ATUK',"Do not open it. It does not matter who it is, or what they say."),3200);
  await say(sp('ATUK','Only three knocks. That one is us. Understood?'),3400);
  await say(sp('YOU','Understood, Atuk.'),1800);
  await say(sp('ATUK','Tomorrow, open the shop at seven. Same as today.'),2600);
  await say(sp('ATUK','And listen. Atuk will not be here for the next two days. An old friend in Ipoh asked me to visit. A short holiday.'),3800);
  await say(sp('YOU','You never rest, Atuk. Even on Sundays.'),2400);
  await say(sp('ATUK','Your Mama says it is time. I will telephone the shop in the evening.'),3200);
  await say(sp('ATUK','You run the shop alone. You can do it.'),2400);
  await say(sp('ATUK','Good. Atuk is going home now. Before you lock up: mop the floor, clear the cups, and take the rubbish out the back.'),3800);
  if(ZS.G.closeInit){ZS.state='d1_close';ZS.G.closeInit()}else{ZS.state='d1_lock';objT('Lock up');setClock('6:00 PM')}
  ZS.busy=false;atukLeave();await cineOut()}
async function crowdWake(){
  /* the regulars vanished while the lights were out: Atuk just says they went home */
  atuk.visible=true;
  await say(sp('YOU','Atuk... where did everybody go?'),2400);
  await say(sp('ATUK','They have all gone home, cucu. Everyone has gone home.'),3000);
  await sleep(500)}
/* ---- Xavier's voice lines for Day 1 part 1 (wake-up + shutter), WebAudio, started with the subtitle ---- */
const VOX={};let voxP=null;
function voxLoad(){const ac=ZS.ac;if(!ac)return Promise.resolve();try{ac.resume&&ac.resume()}catch(_){}
  return Promise.all([1,2,3,4,5,6,7].map(n=>fetch('voice/p1_'+n+'.mp3').then(r=>r.arrayBuffer()).then(ab=>new Promise((ok,no)=>ac.decodeAudioData(ab,ok,no))).then(b=>{VOX[n]=b}).catch(e=>console.warn('vox',n,e))))}
function vsay(n,text,ms){const b=VOX[n],ac=ZS.ac;let dur=ms;
  if(b&&ac){try{ac.resume&&ac.resume();const s=ac.createBufferSource();s.buffer=b;const g=ac.createGain();g.gain.value=1.6;s.connect(g);g.connect(ZS.master);s.start();dur=Math.ceil(b.duration*1000)+450;ZS.mute1=true}catch(_){}}
  const pr=say(text,dur);ZS.mute1=false;return pr}
async function d1Knock(){ZS.busy=true;ZS.state='d1_knock';if(!voxP)voxP=voxLoad();await Promise.race([voxP,sleep(4000)]);await cineIn();
  /* Atuk waits outside the shutter and teases you; then YOU lift the shutter (d1Open) */
  atuk.visible=true;atuk.rotation.y=yawFrom(1.9,5.0,.9,5.5);
  await camTo(.9,5.5,yawFrom(.9,5.5,1.9,5.0),-.12,1200);
  await vsay(5,sp('ATUK','Oh, the owner has arrived. The shutter has been waiting for you.'),3000);
  await vsay(6,sp('YOU','Sorry, Atuk. My alarm clock betrayed me.'),2400);
  await vsay(7,sp('ATUK','Every morning, your alarm clock betrays you.'),2600);
  await camTo(.9,5.5,0,.03,800);
  ZS.state='d1_open';setClock('7:00 AM');objT('Lift the shutter');await cineOut();ZS.busy=false}
async function d1Open(){ZS.busy=true;A.click();await cineIn();
  await camTo(P.x,P.z,yawFrom(P.x,P.z,0,3.9),.05,700);
  ZS.handAct('lift',1900);A.scrape();shutBlock(false);await tween(k=>{shutter.position.y=1.2+2.4*k},1900);
  walkPath(atuk,[[1.5,4.9],[1.4,3.4],[3.9,3.5]],1.7).then(()=>{atuk.rotation.y=1.0;pose(atuk,0,'stand')});
  await camTo(P.x,P.z,0,.03,500);
  ZS.state='d1_greet';setClock('7:02 AM');objT('Go inside');await say('Warm air. The shop is still empty.',2400);
  await cineOut();ZS.busy=false}
/* ---- wake-up opening: alarm, blinking, snooze, grab the clock ---- */
box(.5,.5,.4,M(0x5a3a28),14.4,.25,15.85);AABB.push([14.15,14.65,15.65,16.05]);
const ckc=document.createElement('canvas');ckc.width=ckc.height=128;const ckx=ckc.getContext('2d'),ckT=new THREE.CanvasTexture(ckc);ckT.colorSpace=THREE.SRGBColorSpace;
function drawClock(h,m){const c=ckx;c.clearRect(0,0,128,128);c.fillStyle='#f3efe2';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=4;c.stroke();c.fillStyle='#222';
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(64+Math.sin(a)*52-3,64-Math.cos(a)*52-3,6,6)}
  const hand=(a,l,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);c.stroke()};
  hand((h%12+m/60)*Math.PI/6,30,7,'#222');hand(m*Math.PI/30,46,4.5,'#222');hand(Math.PI*.9,40,2,'#c4352a');c.fillStyle='#222';c.beginPath();c.arc(64,64,5,0,7);c.fill();ckT.needsUpdate=true}
drawClock(6,30);
const ALK=new THREE.Group();ALK.position.set(14.4,.6,15.85);scene.add(ALK);
{const bd=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.07,16),M(0xc23b2e));bd.rotation.x=Math.PI/2;ALK.add(bd);
 const fc=new THREE.Mesh(new THREE.CircleGeometry(.082,20),new THREE.MeshBasicMaterial({map:ckT}));fc.position.z=.037;ALK.add(fc);
 for(const dx of[-.06,.06]){const bl=new THREE.Mesh(new THREE.SphereGeometry(.036,8,6),M(0xd8d8d8));bl.position.set(dx,.098,0);bl.scale.y=.7;ALK.add(bl)}
 for(const dx of[-.06,.06]){const ft=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.04,5),M(0x333333));ft.position.set(dx,-.1,0);ALK.add(ft)}}
let alarmTI=0,rattleTI=0;
function startAlarm(){stopAlarm();let k=0;const ring=()=>{for(let i=0;i<4;i++)setTimeout(()=>{A.tone(2300,2300,.07,.14,'square')},i*160)};ring();alarmTI=setInterval(ring,1100);
  rattleTI=setInterval(()=>{k++;ALK.rotation.z=Math.sin(k*2.4)*.07;ALK.position.y=.6+(k%2?.004:0)},33)}
function stopAlarm(){clearInterval(alarmTI);clearInterval(rattleTI);alarmTI=rattleTI=0;ALK.rotation.z=0;ALK.position.y=.6}
const lidT=$('lidT'),lidB=$('lidB');
async function lids(open,ms){const h=(1-open)*50;for(const l of[lidT,lidB]){l.style.transition='height '+ms+'ms ease';l.style.height=h+'%';l.classList.toggle('soft',open>0&&open<1)}await sleep(ms)}
/* ---- intro cutscene (skippable): faint monitor beep, three slow shots of the kopitiam, you talk to yourself, the beep becomes the alarm ---- */
async function d1Intro(){
  let sk=false,res;const skipP=new Promise(r=>res=r);const F=$('fade');
  const B=document.createElement('button');B.textContent='Skip \u25B8';B.style.cssText='position:fixed;right:14px;bottom:18px;z-index:99999;padding:9px 18px;border:1px solid #fff7;border-radius:20px;background:#000a;color:#fff;font:600 14px system-ui,sans-serif;touch-action:manipulation';
  B.onpointerdown=e=>{e.preventDefault();e.stopPropagation();sk=true;res();$('sub').classList.remove('on');VS.forEach(a=>{try{a.stop()}catch(_){}});musicOff(.5)};document.body.appendChild(B);
  const Z=ms=>sk?0:Promise.race([sleep(ms),skipP]);
  /* Xavier's own voice: decoded into WebAudio buffers first (reliable on phones), then played exactly when each subtitle shows */
  const VB=[],VS=[];
  let MB=null,MG=null,MS=null,wantM=false;
  const loadV=async()=>{const ac=ZS.ac;if(!ac)return;try{ac.resume&&ac.resume()}catch(_){}
    const dec=async u=>{const r=await fetch(u);const ab=await r.arrayBuffer();return new Promise((ok,no)=>ac.decodeAudioData(ab,ok,no))};
    dec('music/kopi_intro.mp3').then(b=>{MB=b;if(wantM)musicOn()}).catch(e=>console.warn('music',e));   /* music loads in the background, it never holds the intro back */
    await Promise.all([1,2,3,4,5].map(n=>dec('voice/v2_'+n+'.mp3').then(b=>{VB[n-1]=b}).catch(e=>console.warn('voice',n,e))))};
  const L=(t,ms,n)=>{if(sk)return 0;let dur=ms;try{ZS.ac&&ZS.ac.resume()}catch(_){}
    if(n&&VB[n-1]&&ZS.ac){try{const ac=ZS.ac,src=ac.createBufferSource();src.buffer=VB[n-1];const g=ac.createGain();g.gain.value=1.6;src.connect(g);g.connect(ZS.master);src.start();VS.push(src);dur=Math.ceil(VB[n-1].duration*1000)+500}catch(_){}}
    return Promise.race([say(sp('YOU',t),dur),skipP])};
  const musicOn=()=>{wantM=true;const ac=ZS.ac;if(!MB||!ac||MS||sk)return;try{MS=ac.createBufferSource();MS.buffer=MB;MG=ac.createGain();MG.gain.value=0;MG.gain.setTargetAtTime(.34,ac.currentTime,1.2);MS.connect(MG);MG.connect(ZS.master);MS.start()}catch(_){}};
  const musicOff=sec=>{wantM=false;const ac=ZS.ac;if(!MS||!ac)return;const m=MS,g=MG;MS=null;try{g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(0,ac.currentTime,sec/3);setTimeout(()=>{try{m.stop()}catch(_){}},sec*1000+300)}catch(_){}};
  const drift=(a,b,ms)=>new Promise(r=>{const t0=performance.now();(function f(){if(sk)return r();const k=Math.min(1,(performance.now()-t0)/ms);P.x=a[0]+(b[0]-a[0])*k;P.z=a[1]+(b[1]-a[1])*k;P.yaw=a[2]+(b[2]-a[2])*k;P.pitch=.0;k<1?requestAnimationFrame(f):r()})()});
  const shot=async(a,b,ms)=>{if(sk)return;P.x=a[0];P.z=a[1];P.yaw=a[2];P.pitch=.0;F.style.transition='opacity 1s';F.style.opacity=0;await drift(a,b,ms)};
  const cut=async()=>{if(sk)return;F.style.transition='opacity .6s';F.style.opacity=1;await Z(700)};
  F.style.transition='none';F.style.opacity=1;CINE.noclip=true;await cineIn();
  await Promise.race([loadV(),sleep(15000)]);
  musicOn();
  await Z(1200);
  const y1=yawFrom(.9,9.5,.9,3.9),y2a=yawFrom(2.8,3.0,-1.4,-8.4),y2b=yawFrom(1.6,.6,-1.4,-8.4),y3a=yawFrom(-4,3.2,0,-2),y3b=yawFrom(-2,2.2,1.5,-3);
  const s1=shot([.9,9.5,y1],[.9,6.8,y1],8200);await Z(600);await L('This is Atuk\u2019s kopitiam. My family built it before I was born.',6000,1);await s1;
  await cut();
  const s2=shot([2.8,3.0,y2a],[1.6,.6,y2b],11500);await Z(600);await L('Every morning it smells of kopi and toast.',4100,2);await Z(500);await L('Mama says I should find a real job. But I like it here.',6000,3);await s2;
  await cut();
  const s3=shot([-4,3.2,y3a],[-2,2.2,y3b],6000);await Z(700);await L('Tomorrow, I will open on time.',4000,4);await s3;
  await cut();
  musicOff(1.6);
  if(!sk){startAlarm();await Z(1700);stopAlarm();await Z(500);await L('...Okay. Maybe the day after.',6200,5)}
  stopAlarm();musicOff(.3);B.remove();$('sub').classList.remove('on');
  F.style.transition='none';F.style.opacity=1;CINE.noclip=false;await cineOut()}
async function wakeUp(){
  if(!voxP)voxP=voxLoad();await Promise.race([voxP,sleep(6000)]);
  CINE.noclip=true;ZS.EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=1.1;P.tx=null;P.fy=null;
  lids(0,0);cv.style.filter='blur(8px)';await cineIn();
  $('fade').style.transition='opacity 1.2s';$('fade').style.opacity=0;startAlarm();await sleep(1800);
  await lids(.16,520);await sleep(260);await lids(0,240);await sleep(380);await lids(.5,620);await sleep(160);await lids(0,200);await sleep(300);
  cv.style.transition='filter 1.4s';cv.style.filter='blur(0px)';await lids(1,900);
  await vsay(1,sp('YOU','Mmm... what is that noise...'),2000);
  await camTo(14.5,17.0,0,-.02,1100);
  await vsay(2,sp('YOU','Five more minutes...'),1600);
  ZS.handAct('knock',900);await sleep(480);A.click();stopAlarm();ALK.position.z=15.82;await sleep(300);ALK.position.z=15.85;await sleep(700);
  await lids(0,650);setClock('6:55 AM');drawClock(6,55);await sleep(1600);
  await lids(.3,500);await lids(0,160);await lids(1,700);
  ZS.handAct('reach',2300);const p0=ALK.position.clone();await tween(k=>{ALK.position.set(p0.x+(14.5-p0.x)*k,p0.y+(.62-p0.y)*k,p0.z+(16.45-p0.z)*k);ALK.scale.setScalar(1+.4*k)},800);
  await vsay(3,sp('YOU','6:55?!'),1500);await vsay(4,sp('YOU',"Atuk opens at seven... I'm late!"),2400);
  await tween(k=>{ALK.position.set(14.5+(p0.x-14.5)*k,.62+(p0.y-.62)*k,16.45+(p0.z-16.45)*k);ALK.scale.setScalar(1.4-.4*k)},500);
  await Promise.all([tween(k=>{ZS.EYE.y=.62+(1.6-.62)*k},1300),camTo(13.1,18.2,Math.PI,0,1300)]);
  ZS.EYE.y=1.6;CINE.noclip=false;await cineOut();cv.style.transition='';cv.style.filter=''}
async function beginDay1(){
  voxP=voxLoad();
  setTime('day');ZS.lightsOn=true;applyLights(1);objT('');bulbSet(1);tapOff();ci=0;KC.visible=false;setClock('6:30 AM');
  shutter.position.y=1.2;shutBlock(true);showCrowd(false);D.crowd=false;padReset();CHATUSED.clear();DRINKS.forEach(d=>d.lesson=false);seatedN=0;QUEUE.forEach((q,i)=>{q.userData.wait=false;q.visible=false;q.position.set(QPOS[i][0],0,QPOS[i][1]);q.rotation.y=QPOS[i][2];pose(q,0,'stand')});atuk.visible=true;atuk.position.set(1.9,0,5.0);atuk.rotation.y=yawFrom(1.9,5.0,.3,4.6);pose(atuk,0,'stand');drawBoard(1);day1Props(true);
  P.x=13;P.z=17.4;P.yaw=Math.PI/2;P.pitch=0;P.tx=null;
  window.__doorG.rotation.y=0;if(AABB.indexOf(DOORBLK)<0)AABB.push(DOORBLK);
  ZS.state='d1_intro';if(!/[?&]skipwake/.test(location.search))await d1Intro();await ZS.dayCard(1,'6:30 AM',2800);
  if(/[?&]skipwake/.test(location.search)){setClock('6:55 AM');$('fade').style.transition='opacity 1.6s';$('fade').style.opacity=0;P.x=13.1;P.z=18.2;P.yaw=Math.PI}else await wakeUp();
  ZS.state='d1_go';objT('Go to the kopitiam');$('hint').textContent=ZS.PC?'WASD: move · Mouse: look · E: interact · Esc: free the mouse':isLand()?'Left thumb: move · Right thumb: look':'Tap the floor to walk · drag to look';$('hint').classList.add('on');setTimeout(()=>$('hint').classList.remove('on'),8000);
  setTimeout(()=>{if(ZS.state==='d1_go')say("Atuk's bed is empty. He must be waiting outside already.",3200)},1500)}
const CHAT=[   /* fixed lines, said in this order: [0] Ah Seng, [1] Mak Cik, [2] Raj, [3] Pak Hassan, [4] Mei Ling */
 ["The delivery lorry is late again. Every week the same.","Thirty years on this seat. The kopi has never changed."],
 ["Warm hands make good tea, boy. Remember that.","Your Atuk never changes. That is why I come."],
 ["I must be at work soon. Please make it quick.","The coffee here is the best. I will be back tomorrow."],
 ["I read the newspaper to page seven. I have not reached it yet.","Strong kopi, no sugar. Doctor's orders."],
 ["My daughter's birthday is next week. I must buy a cake.","She wants a chocolate one. She always does."]];
const CHATUSED=new Set();   /* a line is said once only, never again */

WPS.d1_look={x:.9,z:5.2,r:.6,go:1,fn:(...a)=>ZS.d1Look(...a)};
const CHATST=['d1_greet','d1_chores','d1_report','d1_bath','d1_back'];
let chatT=4,ambT=1;
function revealCrowd(){if(D.crowd)return;D.crowd=true;CROWD.forEach(c=>c.visible=true)}
function d1tick(dt){
  for(const f of ZS.G.tick)f(dt);ZS.doorTick();
  CCLED.visible=Math.sin(performance.now()/420)>-.2;
  if(ZS.state==='d1_bath'&&!CINE.on){const t=performance.now()/1000;bulbSet(Math.sin(t*23)+Math.sin(t*37)>1.3?.15:.85)}
  {const w=WPS[ZS.state];if(w&&w.manual)MAN.pos.set(w.tx,1.1,w.tz);else if(w&&w.fn&&!ZS.busy&&!CINE.on&&Math.hypot(P.x-w.x,P.z-w.z)<w.r)w.fn()}
  wpTick();
  if(CHATST.includes(ZS.state)){chatT-=dt;
    if(chatT<0&&!ZS.busy&&!$('sub').classList.contains('on')){let bi=-1,bd2=2.6;CROWD.forEach((c,i)=>{const d=c.visible?Math.hypot(c.position.x-P.x,c.position.z-P.z):9;if(d<bd2){bd2=d;bi=i}});if(bi>=0){const left=CHAT[bi].map((_,k)=>k).filter(k=>!CHATUSED.has(bi+':'+k));if(left.length){const k=left[0];CHATUSED.add(bi+':'+k);chatT=9+Math.random()*7;say('"'+CHAT[bi][k]+'"',2600,CROWD[bi])}else chatT=5}}
    ambT-=dt;if(ambT<0){ambT=1+Math.random()*1.8;const v=P.z<4?1:.25;A.nz(.4,300+Math.random()*300,600+Math.random()*400,.03*v,'bandpass',1.2);if(Math.random()<.4)A.tone(2400,1800,.06,.025*v)}}}
Object.assign(ZS,{d1Intro,d1Look,d1Open,truckSwap,custArrive,mkSteps,padReset,padAdd,padDone,takeOrder,hatchIn,stOf,stain,cupsD,day1Props,SERVED,DRINKS,mkDrink,svDrink,chStock,chRefill,KC,chWipe,chCups,queueIn,atukLeave,atukAct,d1Lorry,d1FuseAct,d1Knock,drawClock,ALK,startAlarm,stopAlarm,lids,beginDay1,d1tick});
}
