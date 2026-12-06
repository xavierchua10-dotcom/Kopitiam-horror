/* Closing time, Day 1: the back lane + three chores (mop, cups, trash). Each one ends with something watching. */
export default function install(G){
const {THREE,scene,camera,P,EYE,A,CINE,WPS,ZONES,AABB,cupsD,M,B,box,ctex,
  $,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,objT,setClock,applyLights,flicker}=G;
const yawFrom=G.yawFrom;
const T=THREE;

/* ---------- the back lane (east of the kitchen) ---------- */
let kw=null;scene.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x-5)<.01&&Math.abs(o.position.z+5.5)<.01&&o.geometry.parameters.width===3)kw=o});
if(kw){scene.remove(kw);const km=kw.material;
  const seg=(w,h,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),km);m.position.set(5,y,z);m.rotation.y=-Math.PI/2;scene.add(m)};
  seg(1.35,3,1.5,-6.325);seg(.55,3,1.5,-4.275);seg(1.1,.8,2.6,-5.1)}
const wood=M(0x5a3a28);
box(.1,2.2,.1,wood,5,1.1,-5.65);box(.1,2.2,.1,wood,5,1.1,-4.55);box(.1,.1,1.2,wood,5,2.2,-5.1);
const DC=Math.PI/2,DO=.35;
const KDOOR=new T.Group();KDOOR.position.set(5.05,0,-4.55);KDOOR.rotation.y=DC;scene.add(KDOOR);
{const l=new T.Mesh(new T.BoxGeometry(1.08,2.1,.05),M(0x6b7a80));l.position.set(.54,1.05,0);KDOOR.add(l);
 const h=new T.Mesh(new T.BoxGeometry(.2,.05,.07),M(0xc9c9c9));h.position.set(.95,1.0,.05);KDOOR.add(h)}
const dAt=k=>{KDOOR.rotation.y=DC+(DO-DC)*k};
G.laneDoor=on=>{dAt(on?1:0);const di=AABB.indexOf(doorBlock);if(on){if(di>=0)AABB.splice(di,1)}else if(di<0)AABB.push(doorBlock)};
const conc=ctex(64,64,c=>{c.fillStyle='#8d8d88';c.fillRect(0,0,64,64);c.strokeStyle='rgba(20,20,20,.4)';c.strokeRect(0,0,64,64)},4,3);
const lf=new T.Mesh(new T.PlaneGeometry(5.5,6.5),M(0xffffff,{map:conc}));lf.rotation.x=-Math.PI/2;lf.position.set(7.75,.005,-6.2);scene.add(lf);
const brick=ctex(64,64,c=>{c.fillStyle='#7a3f2d';c.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8%2)*8;x<64;x+=16){c.fillStyle=`hsl(${12+Math.random()*8},45%,${42+Math.random()*12}%)`;c.fillRect(x+1,y+1,14,6)}},3,1);
const bm=M(0xffffff,{map:brick,side:T.DoubleSide});
const bw=(w,x,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,4.2),bm);m.position.set(x,2.1,z);m.rotation.y=ry;scene.add(m)};
bw(6.6,10.5,-6.2,-Math.PI/2);bw(5.5,7.75,-9.5,0);bw(2.5,5,-8.25,-Math.PI/2);bw(5.5,7.75,-2.9,0);
box(5.5,.1,6.6,M(0x1c1c1e),7.75,4.25,-6.2);
box(1.6,.12,.5,M(0x555555),6.0,3.0,-5.1);
const bin=(x,z,col,ry)=>{box(.75,1.0,.75,M(col),x,.5,z);box(.8,.08,.8,M(0x222222),x,1.04,z);AABB.push([x-.42,x+.42,z-.42,z+.42])};
bin(8.9,-8.7,0x2f6b3a);bin(9.85,-8.5,0x2f6b3a);bin(7.9,-8.8,0x1f4f7a);
const bag=(x,y,z,s=1)=>{const m=new T.Mesh(new T.SphereGeometry(.28*s,7,6),M(0x111114));m.scale.y=.85;m.position.set(x,y,z);scene.add(m);return m};
bag(6.6,.24,-8.8);bag(6.15,.22,-8.5,.9);bag(6.9,.2,-8.3,.8);
box(.8,.5,.6,M(0x9a7a52),6.2,.25,-6.7);box(.6,.4,.5,M(0xa88a60),6.45,.7,-6.6);AABB.push([5.8,6.6,-7.05,-6.35]);
box(.5,.35,.5,M(0x8a6a3a),9.5,.17,-4.4);box(.5,.35,.5,M(0x8a6a3a),9.5,.52,-4.4);AABB.push([9.2,9.8,-4.7,-4.1]);
{const mb=new T.Mesh(new T.CylinderGeometry(.2,.16,.3,8),M(0xd4b000));mb.position.set(5.8,.15,-6.1);scene.add(mb);box(.03,1.1,.03,M(0x8a5a3a),5.7,.8,-6.1)}
const pud=new T.Mesh(new T.CircleGeometry(.7,16),new T.MeshBasicMaterial({color:0x2a3138,transparent:true,opacity:.55}));pud.rotation.x=-Math.PI/2;pud.scale.y=.6;pud.position.set(7.8,.012,-6.6);scene.add(pud);
box(.5,.01,.5,M(0x1a1a1a),8.6,.012,-5.6);
box(.2,.1,.2,M(0x333333),5.15,2.55,-5.1);
const lc=document.createElement('canvas');lc.width=lc.height=64;{const x=lc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,235,170,.95)');g.addColorStop(.35,'rgba(255,200,110,.3)');g.addColorStop(1,'rgba(255,190,100,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const LGLOW=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(lc),transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));LGLOW.scale.set(3.4,3.4,1);LGLOW.position.set(5.6,2.45,-5.1);scene.add(LGLOW);
const LBULBM=new T.MeshBasicMaterial({color:0xfff0c0});const LBULB=new T.Mesh(new T.SphereGeometry(.07,8,6),LBULBM);LBULB.position.set(5.4,2.45,-5.1);scene.add(LBULB);
const LLIT=new T.PointLight(0xffd8a0,7,13,2);LLIT.position.set(5.6,2.3,-5.1);scene.add(LLIT);/* a real light for the lane lamp (the glow alone left the trash area pitch black) */
const laneLamp=f=>{LLIT.intensity=7*f;LGLOW.material.opacity=f;LBULBM.color.setRGB(f+.05*(1-f),.94*f+.05*(1-f),.75*f+.05*(1-f))};laneLamp(1);
const lampFlick=async pat=>{for(const v of pat){laneLamp(v);await sleep(60+Math.random()*60)}laneLamp(1)};
/* walkable + blocking */
ZONES.push([4.6,5.6,-5.6,-4.6],[5.6,9.9,-8.9,-3.4]);
const doorBlock=[4.92,5.18,-5.68,-4.52];AABB.push(doorBlock);

/* ---------- closing-time props ---------- */
const CUPS2=[[-3.15,.8,1.1],[-2.85,.8,1.3],[-.6,.8,-.05],[-3.1,.8,-1.7],[-2.85,.8,-1.95]].map(([x,y,z])=>{const m=new T.Mesh(new T.CylinderGeometry(.06,.05,.09,6),M(0xe4e0d2));m.position.set(x,y,z);m.visible=false;scene.add(m);return m});
const SBIN=new T.Group();SBIN.position.set(4.5,0,-2.2);scene.add(SBIN);
{const b=new T.Mesh(new T.CylinderGeometry(.24,.2,.62,10),M(0x777c82));b.position.y=.31;SBIN.add(b);const r=new T.Mesh(new T.CylinderGeometry(.26,.26,.03,10),M(0x4a4e53));r.position.y=.63;SBIN.add(r)}
SBIN.visible=false;
const BAGW=new T.Mesh(new T.SphereGeometry(.2,7,6),M(0x111114));BAGW.scale.y=.9;BAGW.position.set(4.5,.66,-2.2);BAGW.visible=false;scene.add(BAGW);
const WET=new T.Mesh(new T.PlaneGeometry(3.4,2.6),new T.MeshBasicMaterial({color:0x14171d,transparent:true,opacity:0,depthWrite:false}));WET.rotation.x=-Math.PI/2;WET.position.set(.35,.014,1.9);scene.add(WET);
/* the mop, held in front of the camera */
const MOP=new T.Group();camera.add(MOP);MOP.visible=false;
{const nm=(c)=>{const m=new T.MeshBasicMaterial({color:c,depthTest:false});return m};
 const st=new T.Mesh(new T.CylinderGeometry(.018,.018,1.15,6),nm(0x8a6a44));st.position.set(0,.55,0);st.renderOrder=45;MOP.add(st);
 const hd=new T.Mesh(new T.BoxGeometry(.3,.04,.18),nm(0x777777));hd.position.set(0,-.02,0);hd.renderOrder=45;MOP.add(hd);
 for(let i=0;i<9;i++){const s=new T.Mesh(new T.BoxGeometry(.028,.16,.05),nm(i%2?0xd8d6cc:0xc4c2b6));s.position.set(-.12+i*.03,-.1,0);s.rotation.z=(i-4)*.05;s.renderOrder=46;MOP.add(s)}}
const TB=new T.Mesh(new T.SphereGeometry(.17,7,6),new T.MeshBasicMaterial({color:0x111114,depthTest:false}));TB.scale.y=1.1;TB.renderOrder=44;TB.visible=false;camera.add(TB);
const CFALL=new T.Mesh(new T.CylinderGeometry(.06,.05,.09,6),M(0xe4e0d2));CFALL.visible=false;scene.add(CFALL);

const pace=(x,z,ms,bag)=>{const x0=P.x,z0=P.z;let st=0;return tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(x-x0)*e;P.z=z0+(z-z0)*e;st++;EYE.y=1.6+Math.sin(performance.now()/110)*.03;if(st%16===0)A.step()},ms).then(()=>{EYE.y=1.6})};
const FIG=()=>G.FIG;
const faceFig=(x,z)=>{const f=FIG();f.position.set(x,0,z);f.rotation.y=Math.atan2(P.x-x,P.z-z);f.visible=true};
const look=(x,z,pitch=0,ms=650)=>camTo(P.x,P.z,yawTo(x,z),pitch,ms);

/* ---------- the three chores ---------- */
const CL=[
 {x:.6,z:1.0,tx:-1.0,tz:1.0,obj:'Mop the floor',fn:()=>run(0)},
 {x:-3.0,z:-.2,tx:-3.7,tz:-.2,obj:'Clear the cups',fn:()=>run(1)},
 {x:3.0,z:-2.3,tx:4.5,tz:-2.2,obj:'Take the trash out',fn:()=>run(2)},
 {x:4.15,z:-5.1,tx:5.0,tz:-5.1,obj:'Open the back door',fn:()=>run(3)},
 {x:8.1,z:-7.5,tx:8.9,tz:-8.7,obj:'Throw the trash',fn:()=>run(4)}];
let ci=0,CLD=1;
WPS.d1_close={get x(){return CL[ci].x},get z(){return CL[ci].z},get tx(){return CL[ci].tx},get tz(){return CL[ci].tz},get lab(){return CL[ci].obj},manual:true,r:.6,go:1,get fn(){return CL[ci].fn}};
WPS.d2_close=WPS.d1_close;WPS.d3_close=WPS.d1_close;
G.closeJump=n=>{ci=n;objT(CL[n].obj)};
G.closeInit=(dn=1)=>{CLD=dn;wcOff();wcTurn=0;wcHeard=false;cyS=0;lkDone=false;lnS=0;lnLook=0;lnSide=0;lnPrev=null;dsShut=false;ci=0;CFALL.position.set(3.3,.97,-8.45);CFALL.rotation.set(0,0,0);CFALL.scale.setScalar(1.7);CFALL.visible=true;dAt(0);if(AABB.indexOf(doorBlock)<0)AABB.push(doorBlock);SBIN.visible=true;CUPS2.forEach(m=>m.visible=true);BAGW.visible=false;setClock('6:05 PM');objT(CL[0].obj)};
async function run(i){if(G.busy||CINE.on||i!==ci)return;G.busy=true;A.click();await cineIn();
  await [mop,cups,bagUp,backDoor,throwBag][i]();
  setClock(['6:12 PM','6:20 PM','6:24 PM','6:27 PM','6:36 PM'][i]);ci++;if(ci>=CL.length){G.state='d'+CLD+'_lock';objT('Lock up')}else if(CLD===3&&i===0){wcCue()}else if(CLD===2&&i===0){await blkStart()}else objT(CL[ci].obj);
  await camTo(P.x,P.z,P.yaw,0,500);G.busy=false;await cineOut()}


/* ---------- Day 2 closing: right after the mop the power cuts. Alone in the dark, find the torch in the store room, then the fuse box. ---------- */
const BO=[{x:-3.4,z:-5.45,tx:-3.75,tz:-6.6,obj:'Find the torch in the store room',fn:()=>blkRun(0)},
 {x:-3.9,z:.5,tx:-4.9,tz:.5,obj:'Check the fuse box',fn:()=>blkRun(1)},
 {x:-3.2,z:-5.5,tx:-2.5,tz:-5.5,obj:'Open the door',fn:()=>blkRun(2)},
 {get x(){return HTB[Math.min(2,SS?SS.cur:0)][0]},get z(){return HTB[Math.min(2,SS?SS.cur:0)][1]},get tx(){return this.x},get tz(){return this.z},obj:'Stay out of its sight',fn:null}];
let bi=0,bt=0;
const SD=()=>G.DOORS.find(d=>Math.abs(d.g.position.x+2.5)<.06&&Math.abs(d.g.position.z+5.0)<.06);
const sfx=(n,o)=>{try{if(G.SFX&&G.SFX.has(n))G.SFX.play(n,o)}catch(_){}};
const torchFlick=async pat=>{for(const v of pat){G.torch.intensity=v;await csleep(70+Math.random()*60)}};
WPS.d2_blk={get x(){return BO[bi].x},get z(){return BO[bi].z},get tx(){return BO[bi].tx},get tz(){return BO[bi].tz},get lab(){return BO[bi].obj},get manual(){return bi!==3},r:.6,go:1,get fn(){return BO[bi].fn}};
const AMBL=()=>scene.children.find(o=>o.isAmbientLight);
async function blkStart(){
  bi=0;bt=0;{const d=SD();if(d)d.lock=null}G.state='d2_blk';
  await flicker([.8,.1,.6,0,.25,0],90);G.setLights(false);G.applyLights(0);
  const am=AMBL();if(am)am.intensity=.11;     /* a little outline so the dark is scary, not unplayable */
  A.tone(60,38,.7,.12,'sine');A.nz(.5,200,90,.15,'lowpass');
  await say('...The power just went.',2000);await say(sp('YOU','What happened...?'),1800);
  await say('Atuk keeps a torch in the store room.',2400);
  objT(BO[0].obj)}
/* Day 2 blackout, free-roam hide and seek. The black figure lurks around the shop and only goes by SIGHT. Hop between the three tables to the fuse box.
   Under a table you are hidden and can look around (Go out button). In the open it sees you if you are in front of it and close. Caught: it lunges, you restart at the store room door
   (after 2 catches it can no longer see you, so nobody gets stuck). */
const HTB=[[-3,-1.8],[-.7,-.1],[-3,1.2],[2.8,-1.8]],WPT=[[3.2,-2.6],[1.2,-1.2],[-.6,-2.8],[-1.85,-.3],[.6,1.8],[-2,2.6],[3,1.4],[-3.4,-.3],[1.8,-.3]];
let SS=null,hl=null;
const mkBtn=(id,txt,bot)=>{const b=document.createElement('button');b.id=id;b.textContent=txt;b.style.cssText='position:fixed;right:calc(16px + env(safe-area-inset-right));bottom:'+bot+'px;min-width:92px;height:44px;border-radius:22px;border:1px solid rgba(242,181,49,.65);background:rgba(16,14,24,.72);color:#fff;font:600 14px system-ui,sans-serif;display:none;z-index:40;padding:0 16px;-webkit-tap-highlight-color:transparent';document.body.appendChild(b);return b};
const hideBtn=mkBtn('hidebtn','Hide',96),outBtn=mkBtn('outbtn','Go out',96);
const dist=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);
function stealthStart(){
  const F=G.FIG;F.userData.hunch=0;F.userData.up=0;F.userData.sit=0;F.rotation.order='YXZ';
  const catches=SS?SS.catches:0;
  SS={on:true,cur:0,hiding:false,at:-1,seen:0,catches,wp:0,pause:0,chk:0,chkT:8+Math.random()*5,chkAt:0,busyC:false,eyeT:1.6};
  window.__noAmb=true;G.torch.intensity=0;
  if(!hl){hl=new G.THREE.PointLight(0x9fb4d8,2.6,9,2);hl.position.set(-.6,1.8,-.8);G.scene.add(hl)}
  F.position.set(3.4,0,-3.2);F.visible=true;SS.wp=0;
  bi=1;bt=0;objT('Check the fuse box');}
function stealthEnd(){if(!SS||!SS.on)return;SS.on=false;SS.hiding=false;const F=G.FIG;F.visible=false;F.rotation.order='XYZ';window.__noAmb=false;
  if(hl){G.scene.remove(hl);hl=null}hideBtn.style.display=outBtn.style.display='none';EYE.y=1.6;G.torch.intensity=9}
async function caught(){
  if(SS.busyC)return;SS.busyC=true;G.busy=true;const F=G.FIG,hid=SS.hiding;SS.hiding=false;SS.catches++;
  hideBtn.style.display=outBtn.style.display='none';
  const dx=P.x-F.position.x,dz=P.z-F.position.z,L=Math.hypot(dx,dz)||1,ry=Math.atan2(dx,dz);F.rotation.set(0,ry,0);
  await tween(k=>{F.position.set(P.x-dx/L*(1.7-1.2*k),0,P.z-dz/L*(1.7-1.2*k))},hid?200:320);
  sfx('breath_fast',{g:.9,wet:.5,lp:3200});try{A.sting()}catch(_){}
  for(let i=0;i<10;i++){P.yaw+=(Math.random()-.5)*.2;await csleep(40)}
  await flicker([.5,0,.7,0],70);
  F.rotation.set(0,0,0);F.position.set(3.4,0,-3.2);EYE.y=1.6;SS.eyeT=1.6;P.x=-2.8;P.z=-5.5;P.tx=null;P.yaw=yawFrom(-2.8,-5.5,-2.5,-5.5);P.pitch=0;
  SS.cur=0;bi=1;SS.seen=0;SS.chk=0;SS.chkT=8+Math.random()*5;SS.wp=0;SS.pause=0;
  await say(SS.catches>=3?'...It cannot see me now. Go.':'...It saw me. Quietly this time.',2400);
  SS.busyC=false;G.busy=false}
/* the boy mutters to himself in the dark (never stacks, never talks over a cutscene) */
let mutT=0,idleT=9;const mut=(t,ms=2200,force)=>{const n=performance.now();if(!SS||!SS.on||CINE.on||SS.busyC||(!force&&(n<mutT||G.busy)))return;mutT=n+ms+2200;say(sp('YOU',t),ms)};
G.tick.push(dt=>{
  if(!SS||!SS.on){if(hideBtn.style.display!=='none')hideBtn.style.display=outBtn.style.display='none';return}
  const F=G.FIG;if(!F.visible)F.visible=true;
  /* the fuse box is always open to you; hiding under a table is only there to keep you safe */
  /* under the table: pinned there, eye low, free to look around */
  const tgt=SS.hiding?.42:1.6;EYE.y+=(tgt-EYE.y)*Math.min(1,dt*9);
  if(SS.hiding){const h=HTB[SS.at];P.x=h[0]+.1;P.z=h[1];P.tx=null}
  /* buttons */
  let near=-1;for(let i=0;i<HTB.length;i++)if(dist(P.x,P.z,HTB[i][0],HTB[i][1])<1.5)near=i;
  const free=!CINE.on&&!G.busy&&!SS.busyC;
  hideBtn.style.display=free&&!SS.hiding&&near>=0?'block':'none';
  outBtn.style.display=free&&SS.hiding?'block':'none';
  if(SS.busyC)return;
  /* the figure: walks a slow loop; every so often it comes to check the table you are under, stands beside it for a few seconds, then leaves */
  const sp=.95;let tx,tz,wait=false;
  if(SS.chk===1){tx=HTB[SS.chkAt][0]+.85;tz=HTB[SS.chkAt][1];}
  else if(SS.chk===2){tx=F.position.x;tz=F.position.z;wait=true}
  else{const w=WPT[SS.wp];tx=w[0];tz=w[1]}
  if(SS.pause>0){SS.pause-=dt;wait=true}
  const dx=tx-F.position.x,dz=tz-F.position.z,d=Math.hypot(dx,dz);
  if(!wait&&d>.15){const k=Math.min(1,sp*dt/d);F.position.x+=dx*k;F.position.z+=dz*k;F.position.y=Math.abs(Math.sin(performance.now()/300))*.02;
    const want=Math.atan2(dx,dz);let df=want-F.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));F.rotation.y+=df*Math.min(1,dt*4)}
  else if(!wait&&d<=.15){
    if(SS.chk===1){SS.chk=2;SS.pause=3.4;const t=HTB[SS.chkAt];F.rotation.y=Math.atan2(t[0]-F.position.x,t[1]-F.position.z);mut('...Right next to me. Do not breathe.',2600,1)}
    else{SS.pause=1+Math.random()*1.4;let n=(Math.random()*WPT.length)|0;if(n===SS.wp)n=(n+1)%WPT.length;
      if(Math.random()<.4){let bd=1e9;WPT.forEach((w,i)=>{const q=dist(w[0],w[1],P.x,P.z);if(q<bd&&i!==SS.wp){bd=q;n=i}})}SS.wp=n}}
  if(SS.chk===2&&SS.pause<=0){SS.chk=0;SS.chkT=10+Math.random()*7;mut('...Is it gone?',2000)}
  if(SS.chk===0&&SS.hiding){SS.chkT-=dt;if(SS.chkT<=0){SS.chk=1;SS.chkAt=SS.at;mut('...It is coming this way.',2200)}}
  if(!SS.hiding&&SS.seen>.25)mut('It is turning around-',1500);
  if(!SS.hiding&&!SS.busyC){idleT-=dt;if(idleT<=0){idleT=13+Math.random()*8;mut(['...Where did it go?','Quiet. Just get to the fuse box.','Do not make a sound.','Was that a footstep?'][(Math.random()*4)|0],2200)}}
  /* sight */
  if(!SS.hiding&&SS.catches<3){const q=dist(F.position.x,F.position.z,P.x,P.z);
    const a=Math.atan2(P.x-F.position.x,P.z-F.position.z),df=Math.abs(Math.atan2(Math.sin(a-F.rotation.y),Math.cos(a-F.rotation.y)));
    const inShop=P.x>-4.9&&P.x<4.9&&P.z>-3.9&&P.z<3.9;   /* it cannot see through walls: the kitchen and store room are safe */
    if(inShop&&(q<1.1||(q<6.5&&df<.95)))SS.seen+=dt*(q<3?1.6:1);else SS.seen=Math.max(0,SS.seen-dt*1.5);
    if(SS.seen>.6)caught()}
  else SS.seen=0});
hideBtn.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(!SS||!SS.on||SS.hiding||G.busy||CINE.on)return;let n=-1;for(let i=0;i<HTB.length;i++)if(dist(P.x,P.z,HTB[i][0],HTB[i][1])<1.5)n=i;if(n<0)return;
  SS.hiding=true;SS.at=n;SS.chk=0;SS.chkT=6+Math.random()*5;P.x=HTB[n][0]+.1;P.z=HTB[n][1];P.tx=null;P.yaw=-Math.PI/2;P.pitch=.03;A.click();mut('Do not move. Do not breathe.',2200,1)});
G.d2stealth=stealthStart;G.d2ss=()=>SS;
outBtn.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(!SS||!SS.on||!SS.hiding)return;SS.hiding=false;P.x=HTB[SS.at][0]+.8;P.z=HTB[SS.at][1];P.tx=null;A.click();mut('Slowly... quietly.',1800,1)});
/* the torch search plays by itself: the boy walks to the store room, finds the torch, the door slams */
async function torchScene(){
    await camTo(P.x,P.z,yawFrom(P.x,P.z,-3.75,-6.6),-.2,800);
    handAct('reach',900);await csleep(600);A.nz(.3,400,250,.1);await say('A box of old cups. Dust.',1900);
    await camTo(P.x,P.z,yawFrom(P.x,P.z,-4.4,-6.3),-.3,700);
    handAct('reach',900);await csleep(600);A.clink();await say('A lighter. No gas.',1800);
    await camTo(P.x,P.z,yawFrom(P.x,P.z,-3.2,-6.5),-.35,700);
    handAct('reach',1100);await csleep(700);A.click();
    G.torch.intensity=9;sfx('torch_on',{g:.7});
    await say('There. It still works.',2000);
    /* the store room door slams shut behind you and will not open */
    const d=SD();
    if(d){d.lock=()=>true;
      await camTo(P.x,P.z,yawFrom(P.x,P.z,-2.5,-5.5),-.1,500);
      await csleep(500);
      const r0=d.g.rotation.y;await tween(k=>{d.g.rotation.y=r0+(d.closed-r0)*k*k},170);
      sfx('knock_4',{g:1.1});A.tone(60,38,.5,.2,'sine');A.nz(.5,300,120,.25,'lowpass');
      try{G.AMB.duck(2500)}catch(_){}
      await torchFlick([0,9,2,9]);
      await say('...The door shut by itself.',2200)}
    bi=d?2:1;bt=0;objT(BO[bi].obj)}
async function blkRun(i){if(G.busy||CINE.on||i!==bi)return;G.busy=true;A.click();await cineIn();
  if(i===0){await torchScene()}
  else if(i===2){
    const d=SD();bt++;
    await camTo(P.x,P.z,yawFrom(P.x,P.z,-2.5,-5.5),-.1,500);
    handAct('reach',1100);await csleep(500);
    if(bt===1){
      sfx('jiggle',{g:.8});await csleep(500);await say('Stuck.',1500);
      try{G.AMB.duck(5000)}catch(_){}
      sfx('injured',{g:.4,rate:.82,wet:.6,lp:2600});await csleep(1800);
      await say('...Someone is crying out there.',2400);
      sfx('injured',{g:.5,rate:.78,wet:.6,lp:2400});await csleep(1500)}
    else{
      A.click();await csleep(1400);
      sfx('door_squeak',{g:.9});
      if(d){const r0=d.g.rotation.y;await tween(k=>{d.g.rotation.y=r0+(d.open-r0)*k},1300);d.lock=null}
      await torchFlick([0,9,1,9]);
      await say('Open... Something is moving in the shop.',2400);
      stealthStart();await say('Hide. Stay out of its sight.',2200)}}
  else{
    stealthEnd();
    await camTo(P.x,P.z,yawFrom(P.x,P.z,-4.9,.5),-.05,700);
    handAct('reach',1300);await csleep(600);A.click();A.nz(.4,300,600,.1,'bandpass',4);
    await say('The breaker tripped. Flip it back.',2000);
    G.torch.intensity=0;const am=AMBL();
    await flicker([.4,0,.9,0,0,.7,1,.2,1],85);G.setLights(true);G.applyLights(1);
    await csleep(500);A.scrape();
    await say('Something scraped behind me. Just the pipes.',2400);
    G.state='d2_close';objT(CL[ci].obj)}
  await camTo(P.x,P.z,P.yaw,0,500);G.busy=false;await cineOut()}

/* ---------- manual chores: the touches belong to the chore, not to walking / looking ---------- */
const MUI=document.createElement('div');MUI.style.cssText='position:fixed;left:50%;bottom:52px;transform:translateX(-50%);z-index:60;display:none;pointer-events:none;text-align:center;font:600 13px system-ui,sans-serif;color:#fff;letter-spacing:.06em;text-shadow:0 1px 3px #000';
MUI.innerHTML='<div class="mt"></div><div style="width:200px;height:6px;border:1px solid #fff9;border-radius:4px;margin:6px auto 0"><div class="mf" style="height:100%;width:0;background:#e6be3c;border-radius:3px"></div></div>';document.body.appendChild(MUI);
const mUI=(txt,k)=>{MUI.style.display='block';MUI.firstChild.textContent=txt;MUI.querySelector('.mf').style.width=Math.round(k*100)+'%'};
const manual=h=>{let id=null;
  const d=e=>{e.stopImmediatePropagation();e.preventDefault();if(id!==null)return;id=e.pointerId;h.down&&h.down(e.clientX,e.clientY)};
  const m=e=>{if(e.pointerId!==id)return;e.stopImmediatePropagation();e.preventDefault();h.move&&h.move(e.clientX,e.clientY)};
  const u=e=>{e.stopImmediatePropagation();if(e.pointerId!==id)return;id=null;h.up&&h.up()};
  addEventListener('pointerdown',d,true);addEventListener('pointermove',m,true);addEventListener('pointerup',u,true);addEventListener('pointercancel',u,true);
  return ()=>{removeEventListener('pointerdown',d,true);removeEventListener('pointermove',m,true);removeEventListener('pointerup',u,true);removeEventListener('pointercancel',u,true)}};
const raf=()=>new Promise(r=>requestAnimationFrame(r));

/* 1. mop — swipe left and right; the more you swipe, the further you get */
async function mop(){
  MOP.position.set(.24,-.22,-.8);MOP.rotation.set(-.3,0,-.12);MOP.visible=true;
  await Promise.all([camTo(1.7,1.9,Math.PI/2+.1,-.5,1000),tween(k=>{EYE.y=1.6-.28*k},1000)]);
  await say('Mop the floor. Every night, same thing.',2200);
  let prog=0,ks=0,lx=null,swT=0,sw=0,acc=0;
  const off=manual({down:x=>{lx=x},move:x=>{if(lx==null)return;const dx=x-lx;lx=x;prog=Math.min(1,prog+Math.abs(dx)/(innerWidth*5));swT=Math.max(-1,Math.min(1,swT+dx/(innerWidth*.12)));
    acc+=Math.abs(dx);if(acc>innerWidth*.16){acc=0;A.nz(.35,700,400,.08);if(Math.random()<.5)A.step();else G.SFX&&G.SFX.play('slosh',{g:.5,wet:.2,rate:.9+Math.random()*.2})}},up:()=>{lx=null}});
  mUI('Swipe left and right to mop',0);
  while(ks<.999){await raf();ks+=(prog-ks)*.18;if(prog>=1&&ks>.99)ks=1;sw+=(swT-sw)*.3;swT*=.9;
    P.x=1.7-2.7*ks;P.yaw=Math.PI/2+.1+sw*.16;
    MOP.position.set(.24+sw*.08,-.22,-.8);MOP.rotation.set(-.3,0,-.12+sw*.1);
    WET.material.opacity=Math.min(.3,ks*.9);mUI('Swipe left and right to mop',ks)}
  off();MUI.style.display='none';
  MOP.visible=false;
  await tween(k=>{WET.material.opacity=.3*(1-k)},900);WET.material.opacity=0;
  await say('Wet floor. It will be dry by morning.',2200)}

/* 2. cups — walk to each table and tap every cup */
async function cups(){
  const stops=[[[-2.2,1.2],[0,1],-3,1.2],[[0.0,-.5],[2],-.7,-.1],[[-2.0,-1.8],[3,4],-3,-1.8]];
  const total=CUPS2.length+(G.KC&&G.KC.visible?1:0);let got=0;
  const ringEl=()=>{const r=document.createElement('div');r.style.cssText='position:fixed;z-index:55;width:46px;height:46px;margin:-23px 0 0 -23px;border:2px solid #e6be3c;border-radius:50%;pointer-events:none;display:none';document.body.appendChild(r);return r};
  const v3=new T.Vector3();
  for(let s=0;s<stops.length;s++){const [[px,pz],idx,tx,tz]=stops[s];
    await camTo(px,pz,yawFrom(px,pz,tx,tz),-.55,s?800:1000);
    const list=idx.map(j=>({m:CUPS2[j],kc:false}));
    if(s===0&&G.KC&&G.KC.visible)list.push({m:G.KC,kc:true});
    list.forEach(c=>{c.ring=ringEl();c.done=false});
    let busy=false;
    const pick=async c=>{busy=true;c.done=true;c.ring.style.display='none';const m=c.m,p0=m.position.clone(),s0=m.scale.x;handAct('reach',800);
      await tween(k=>{m.position.set(p0.x+(px-p0.x)*k,p0.y+.4*k,p0.z+(pz-p0.z)*k);m.scale.setScalar(s0*(1+.6*k))},520);
      A.clink();m.visible=false;if(c.kc){m.position.copy(p0);m.scale.setScalar(s0)}got++;await csleep(220);busy=false};
    const scr=m=>{m.getWorldPosition(v3).project(camera);return[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight,v3.z<1]};
    const off=manual({down:(x,y)=>{if(busy)return;let best=null,bd=1e9;
      for(const c of list){if(c.done)continue;const[sx,sy,ok]=scr(c.m);if(!ok)continue;const d=Math.hypot(sx-x,sy-y);if(d<bd){bd=d;best=c}}
      if(best&&bd<90)pick(best)}});
    while(list.some(c=>!c.done)||busy){await raf();const t=performance.now()/1000;
      for(const c of list){if(c.done)continue;const[sx,sy,ok]=scr(c.m);c.ring.style.display=ok?'block':'none';c.ring.style.left=sx+'px';c.ring.style.top=sy+'px';c.ring.style.opacity=.55+.4*Math.sin(t*5)}
      mUI('Tap each cup',got/total)}
    off();list.forEach(c=>c.ring.remove());await csleep(150)}
  MUI.style.display='none';
  /* to the bin */
  await Promise.all([pace(3.0,-2.3,1300),camTo(3.0,-2.3,yawFrom(3.0,-2.3,4.5,-2.2),-.6,1300)]);
  for(let i=0;i<5;i++){A.tone(2400-i*120,1800,.08,.05);A.nz(.08,3000,1800,.05,'highpass');await csleep(260)}
  BAGW.visible=true;
  await say('All the cups. Into the bin. The bag is full.',2400)}

/* 3. trash, in three taps: pick up the bag, open the back door, throw it in the lane bin */
async function bagUp(){
  await camTo(P.x,P.z,yawFrom(P.x,P.z,4.5,-2.2),-.6,800);
  handAct('reach',1500);await csleep(500);A.nz(.3,500,300,.1);G.SFX&&G.SFX.play('bag',{g:.7,wet:.15});
  {const bx=BAGW.position.x,bz=BAGW.position.z;await tween(k=>{BAGW.position.set(bx+(P.x+Math.sin(-P.yaw)*.55-bx)*k,.66+.55*k,bz+(P.z-Math.cos(P.yaw)*.55-bz)*k)},650)}
  BAGW.visible=false;BAGW.position.set(4.5,.66,-2.2);
  TB.visible=true;TB.position.set(.22,-.42,-.62);
  await csleep(500);await say('Heavy. Out the back, then.',1900)}
async function backDoor(){
  CINE.noclip=true;
  await camTo(P.x,P.z,yawFrom(P.x,P.z,5.05,-5.1),-.08,700);
  handAct('reach',1500);await csleep(600);A.click();A.nz(.8,300,520,.1,'bandpass',4);
  await tween(k=>dAt(Math.min(1,k*1.1)),900);
  const di=AABB.indexOf(doorBlock);if(di>=0)AABB.splice(di,1);
  CINE.noclip=false;
  A.tone(70,50,.5,.08,'sine');lampFlick([.4,1,.15,.9]);await flicker([.5,0,.7,.2,1],85);
  await say('Cold air from the lane. The lights flicker once.',2200)}
async function throwBag(){
  CINE.noclip=true;
  await camTo(P.x,P.z,yawFrom(P.x,P.z,8.9,-8.7),-.3,800);
  await pace(8.2,-7.4,900);
  await camTo(P.x,P.z,yawTo(8.9,-8.7),-.3,500);
  await lampFlick([.4,1,.2,.8]);
  /* lid up, bag in */
  handAct('reach',1500);await csleep(700);A.nz(.3,600,300,.12);await csleep(300);
  TB.visible=false;A.nz(.25,200,90,.3,'lowpass');A.tone(90,60,.3,.2);
  await csleep(700);
  await say('Done. Shutter, then home.',1700);
  if(CLD===2){CINE.noclip=false;TB.visible=false;SBIN.visible=false;return}   /* Day 2: you walk back yourself */
  /* back inside: the door stays open, a cup rolls off the counter by itself */
  await pace(6.4,-5.1,1500);await camTo(P.x,P.z,yawFrom(P.x,P.z,5.1,-5.1),0,500);
  await pace(4.1,-5.1,1800);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,3.2,-8.2),-.3,800);
  await csleep(900);
  if(CLD===1){await tween(k=>{CFALL.position.set(3.3,.97,-8.45+.1*k);CFALL.rotation.x=k*.45},500);
   A.tone(900,700,.03,.03);
   camTo(P.x,P.z,yawFrom(P.x,P.z,3.2,-8.0),-.55,900);await tween(k=>{CFALL.position.set(3.3-.05*k,.97-.9*k*k,-8.35+.25*k);CFALL.rotation.x=.45+k*2.4},420);
   A.clink();await tween(k=>{CFALL.position.set(3.25-.35*k,.08+Math.sin(k*Math.PI)*.06,-8.1+.2*k);CFALL.rotation.x=Math.PI/2;CFALL.rotation.z=k*2.4},560);A.clink()}
  if(CLD===1){await csleep(1200);
  await say('A cup rolls off the counter. Nobody touched it.',2400)}
  await camTo(P.x,P.z,yawFrom(P.x,P.z,5.1,-5.1),0,700);
  handAct('reach',1200);await csleep(400);
  await tween(k=>dAt(1-k),700);A.click();
  await csleep(400);
  CINE.noclip=false;SBIN.visible=false;TB.visible=false;if(AABB.indexOf(doorBlock)<0)AABB.push(doorBlock)}
/* ---------- Day 1 closing: something stands in the kitchen, watching. You turn, it stares, you say we are closing, it is gone. ---------- */
let lkDone=false;const LKX=3.8,LKZ=-4.75;
/* Day 3: back in the kitchen after the last chore, something is sitting at a table in the shop with its head in its hands, crying. Look at it and it whispers, then it is gone. */
let cyS=0,cyLook=0,cyT=0,cyN=0;
G.tick.push(dt=>{
  if(G.state!=='d3_lock'||CINE.on||G.busy)return;
  const F=G.FIG,FX=2.8,FZ=-1.0;
  if(cyS===0){F.position.set(FX,0,FZ);F.userData.sit=true;F.userData.hunch=true;F.visible=true;cyS=1;cyT=0;cyLook=0;cyN=1.2;try{G.AMB.duck(3000)}catch(_){}return}
  if(cyS===1){
    F.rotation.y=Math.atan2(P.x-FX,P.z-FZ);cyT+=dt;cyN-=dt;
    if(cyN<0){cyN=2.2+Math.random()*1.5;A.tone(190+Math.random()*50,140,.9,.035,'sine')}
    let b=Math.atan2(-(FX-P.x),-(FZ-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));
    if(b<.5)cyLook+=dt;else cyLook=Math.max(0,cyLook-dt*.5);
    if(cyLook>.9||P.z>3.2||cyT>120){cyS=2;F.visible=false;F.userData.sit=false;F.userData.hunch=false;
      if(cyLook>.9){G.busy=true;(async()=>{await csleep(500);await say('"...sorry..."',2400);G.busy=false})()}}}});

/* Day 3: right after the mop, someone is crying in the toilet. Go in: slow lean over the bowl, nothing there. Walk out and the figure is suddenly standing in the hall. */
let wcShk=0,wcTurn=0,wcHeard=false,wcCry=0,wcLook=0,wcT=0,wcGlow=0;
const wcOn=()=>{wcGlow=1};
function wcOff(){wcGlow=0}
function wcCue(){G.state='d3_wc';objT('Check the toilet');wcOn();wcHeard=false;wcCry=1.5}
WPS.d3_wc={x:-7.7,z:2.55,r:.6,go:1,fn:()=>wcScene()};
G.wcTest=()=>{ci=1;wcCue()};
G.tick.push(dt=>{
  if(G.state!=='d3_wc'||CINE.on)return;
  if(!wcHeard&&!G.busy){wcHeard=true;try{G.AMB.duck(2500)}catch(_){}say('...Someone is crying in the toilet.',2600)}
  wcCry-=dt;if(wcCry<0){wcCry=2.8+Math.random()*1.8;const vol=Math.max(.35,1-Math.hypot(P.x+9,P.z-1.7)/14),S=G.SFX;
    if(S&&S.has('injured')&&S.has('breath_fast')){S.play('injured',{g:.7*vol,rate:.8+Math.random()*.12,wet:.5,lp:3200});S.play('breath_fast',{g:.5*vol,rate:.85+Math.random()*.1,wet:.5,lp:3000,at:.45+Math.random()*.4})}  /* sobbing breaths (picked option D) */
    else A.tone(200+Math.random()*60,150,1,.05*vol,'sine')}});
async function wcScene(){
  if(G.busy||CINE.on||G.state!=='d3_wc')return;G.busy=true;A.click();await cineIn();
    const ty=(x,z)=>yawFrom(x,z,-9.1,1.35);
  /* walk in to the stall opening, slowly lean down over the bowl */
  await camTo(-8.85,3.3,ty(-8.85,3.3),-.05,1700);
  await Promise.all([camTo(-8.95,3.05,ty(-8.95,3.05),-.5,2600),tween(k=>{EYE.y=1.6-.25*k},2600)]);
  await csleep(600);
  /* nothing there */
  await camTo(-8.95,3.05,ty(-8.95,3.05),-.4,1800);
  wcOff();await csleep(1600);
  await say(sp('YOU','...I must have imagined it.'),3000);
  await csleep(500);
  await tween(k=>{EYE.y=1.6},1);
  G.state='d3_close';setClock('6:14 PM');objT(CL[ci].obj);wcTurn=1;wcLook=0;wcT=0;
  await camTo(P.x,P.z,P.yaw,0,600);G.busy=false;await cineOut()}
/* free roam afterwards: turn round at the bathroom door and it is standing in the hall. Look at it and it is gone. */
G.tick.push(dt=>{
  if(!wcTurn||G.state!=='d3_close'||CINE.on||G.busy)return;
  const F=G.FIG;
  if(wcTurn===1){
    if(P.x>-5.7){wcTurn=0;return}
    if(P.x>-7.7&&-Math.sin(P.yaw)>.3){/* the one real jumpscare: lights cut, it is right in front of you */
      G.setLights(false);G.applyLights(0);const am=scene.children.find(o=>o.isAmbientLight);if(am)am.intensity=.24;
      F.position.set(P.x+1.4,0,2.5);F.userData.sit=false;F.userData.hunch=false;F.userData.up=false;F.visible=true;wcTurn=2;wcT=0;wcLook=0;wcShk=.5;
      try{G.AMB.duck(3500)}catch(_){}try{A.sting()}catch(_){}try{if(G.SFX&&G.SFX.has('stinger'))G.SFX.play('stinger',{g:1})}catch(_){}A.tone(48,40,2.2,.2,'sine')}
    return}
  if(wcTurn===2){
    if(wcShk>0){wcShk-=dt;const k=Math.max(0,wcShk)/.5;P.yaw+=(Math.random()-.5)*.06*k;P.pitch+=(Math.random()-.5)*.05*k}
    F.rotation.y=Math.atan2(P.x-F.position.x,P.z-F.position.z);wcT+=dt;
    let b=Math.atan2(-(F.position.x-P.x),-(F.position.z-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));
    if(b<.5)wcLook+=dt;else wcLook=Math.max(0,wcLook-dt*.5);
    if(wcLook>1.3||wcT>90){wcTurn=3;F.visible=false;(async()=>{await csleep(700);await flicker([.4,0,.8,.2,1],85);G.setLights(true)})()}}});

/* Day 2: free roam after the last bag. Turn from the bins and it is standing in front of the back door, the way back in. Look at it and it is gone. */
let lnS=0,lnLook=0,lnSide=0,lnPrev=null,lnT=0,dsShut=false;
const lnGone=()=>{lnS=2;G.FIG.visible=false};   /* silent: no flicker, it is simply not there any more */
G.tick.push(dt=>{
  if(G.state!=='d2_lock'||CINE.on||G.busy)return;
  const F=G.FIG;
  /* the back door closes by itself once you are back inside */
  if(!dsShut&&P.x<4.7&&KDOOR.rotation.y!==DC){dsShut=true;G.busy=true;(async()=>{await tween(k=>dAt(1-k),700);A.click();if(AABB.indexOf(doorBlock)<0)AABB.push(doorBlock);G.busy=false})();return}
  if(lnS===0){
    if(P.x<5.4){lnS=2;return}
    if(P.x<5.6||P.z>-3.4)return;
    /* it is already standing in front of the back door, behind you, before you ever turn around */
    F.position.set(5.9,0,-5.1);F.userData.sit=false;F.userData.d2sit=false;F.visible=true;lnS=1;lnT=0;
    try{G.AMB.duck(3000)}catch(_){}A.tone(48,40,2.2,.14,'sine');return}
  if(lnS===1){
    F.rotation.y=Math.atan2(P.x-F.position.x,P.z-F.position.z);lnT+=dt;
    /* it only vanishes once you actually look at it (about half a second); standing still or walking around does nothing */
    let b=Math.atan2(-(F.position.x-P.x),-(F.position.z-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));
    if(b<.5)lnLook+=dt;else lnLook=Math.max(0,lnLook-dt*.5);
    if(lnLook>.5||P.x<4.9||lnT>90)lnGone()}});
async function lockStare(cine){
  if(lkDone)return;lkDone=true;const F=G.FIG,was=G.busy;G.busy=true;
  F.position.set(LKX,0,LKZ);F.rotation.y=yawFrom(LKX,LKZ,P.x,P.z)+Math.PI;
  F.visible=true;
  if(cine)await camTo(P.x,P.z,yawFrom(P.x,P.z,LKX,LKZ),0,900);
  try{G.AMB.duck(4000)}catch(_){}A.tone(48,40,2.2,.14,'sine');
  await csleep(2200);
  await say(sp('YOU>HIM','We... we are closing.'),2200);
  await csleep(500);
  await flicker([.45,1]);F.visible=false;await csleep(900);
  await say(sp('YOU','...Did I not sleep enough?'),2600);
  G.busy=was}
G.lockStare=lockStare;
G.lockReveal=()=>{if(!lkDone){G.FIG.position.set(LKX,0,LKZ);G.FIG.visible=true}};
G.tick.push(dt=>{
  if(G.state!=='d1_lock'||lkDone||CINE.on||G.busy)return;
  {const F=G.FIG,d=Math.hypot(P.x-LKX,P.z-LKZ);let a=Math.atan2(-(LKX-P.x),-(LKZ-P.z))-P.yaw;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));
   if(!F.visible&&d>6&&a>1.0){F.position.set(LKX,0,LKZ);F.visible=true}   /* it is already standing there before you ever turn */
   if(F.visible)F.rotation.y=Math.atan2(P.x-LKX,P.z-LKZ)}
  if(P.z<2.0||P.z>4.6)return;
  const dy=Math.abs(Math.atan2(Math.sin(P.yaw),Math.cos(P.yaw)));
  if(dy<.6)lockStare(false)});


/* Days 2-3, no cutscene: while you work, the figure is sometimes just standing in the shop when you turn around.
   It appears while you look away, faces you, and goes when you look away again (or walk up to it). No sound, no text. */
{const rnd=(a,b)=>a+Math.random()*(b-a);
 const W=G.watcher={st:0,t:rnd(35,55),x:0,z:0,seen:0,age:0,hold:0,n:0,last:''};
 const SP=[[-5.2,-.5],[-2.0,2.6],[.9,2.2],[4.2,.6],[1.2,-1.4],[-1.6,-1.2],[4.5,-3],[-5.5,2.2],[-.2,-2.4]];
 const free=(x,z)=>!AABB.some(a=>x>a[0]-.5&&x<a[1]+.5&&z>a[2]-.5&&z<a[3]+.5);
 const angTo=(x,z)=>{const b=Math.atan2(-(x-P.x),-(z-P.z))-P.yaw;return Math.abs(Math.atan2(Math.sin(b),Math.cos(b)))};
 const kill=()=>{if(W.st){G.FIG.visible=false;W.st=0}};
 G.tick.push(dt=>{
  const sn=G.state,ok=(sn==='d2_chores'||sn==='d3_chores')&&!G.busy&&!CINE.on;
  if(!ok){kill();return}
  if(W.last!==sn){W.last=sn;W.n=0;W.t=rnd(35,55)}
  const F=G.FIG;
  if(W.st===0){
   W.t-=dt;if(W.t>0||W.n>=3)return;
   const c=SP.filter(([x,z])=>{const d=Math.hypot(x-P.x,z-P.z);return d>3.5&&d<8&&angTo(x,z)>1.3&&free(x,z)});
   if(!c.length){W.t=1.5;return}
   const [x,z]=c[Math.floor(Math.random()*c.length)];W.x=x;W.z=z;W.seen=0;W.age=0;W.hold=0;
   F.userData.sit=false;F.userData.hunch=false;F.userData.up=0;F.rotation.order='XYZ';F.rotation.x=F.rotation.z=0;
   F.position.set(x,0,z);F.rotation.y=Math.atan2(P.x-x,P.z-z);F.visible=true;W.st=1;return}
  F.rotation.y=Math.atan2(P.x-W.x,P.z-W.z);
  const a=angTo(W.x,W.z),d=Math.hypot(W.x-P.x,W.z-P.z);W.age+=dt;
  if(d<1.8&&a>.6){kill();W.n++;W.t=rnd(70,120);return}
  if(W.st===1){
   if(a<.55)W.seen+=dt;else W.seen=Math.max(0,W.seen-dt*.3);
   if(W.seen>1){W.st=2;W.hold=rnd(2.2,3.5)}
   else if(W.age>45&&a>.9){kill();W.n++;W.t=rnd(70,120)}
   return}
  W.hold-=dt;
  if((W.hold<=0&&a>.8)||W.hold<-8){kill();W.n++;W.t=rnd(70,120)}});
}

}
