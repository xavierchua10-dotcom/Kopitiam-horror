/* day4_news.js — part of the game (Day 4, installed by day4.js; shares one object with the other Day 4 parts) */
export default function install(S){
const {G}=S;
const {THREE,scene,P,EYE,A,CINE,WPS,atuk,CROWD,HOME,shutter,$,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,shutBlock,yawFrom,pace,RED,WORDS,setWreck,FIRE,mkFire,darkAtmos,cleanAtmos}=S;
/* ================= the news, the collapse, the run, the door ================= */
const newsLine=(t,ms)=>say(sp('NEWS',t),ms);
const turnToYou=(ms=1500)=>{const all=[atuk];const st=all.map(g=>g.rotation.y);const tg=all.map((g,i)=>{const dx=P.x-g.position.x,dz=P.z-g.position.z;let d=Math.atan2(dx,dz)-Math.PI-st[i];d=Math.atan2(Math.sin(d),Math.cos(d));return d});
  return tween(k=>{all.forEach((g,i)=>{g.rotation.y=st[i]+tg[i]*k})},ms)};

/* ---- the CCTV footage the TV shows: a clean kopitiam, a normal morning, then the lorry ---- */
let cc=null,LOR=null,FAKE=null;
function ccBuild(){if(cc)return;
  cc=document.createElement('div');cc.id='cctv';
  cc.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0;transition:opacity .5s;background:repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 3px);box-shadow:inset 0 0 90px 40px rgba(0,0,0,.8);border:20px solid #0a0a0a;border-radius:44px;font:700 15px system-ui,sans-serif;color:#fff';
  cc.innerHTML='<div style="position:absolute;left:16px;top:10px"><span style="color:#e33">●</span> REC</div><div id="cctime" style="position:absolute;right:16px;top:10px"></div><div style="position:absolute;left:16px;bottom:58px;opacity:.8;font-size:12px">CAM 02  KEDAI KOPI ATUK</div><div style="position:absolute;left:12px;right:12px;bottom:10px;background:#a81414;padding:6px 12px;display:flex;gap:14px;align-items:center"><b style="font-size:18px">BERITA TERKINI</b><span style="color:#ffebc8;font-size:14px">LORI LANGGAR KEDAI KOPI</span></div><div id="ccflash" style="position:absolute;inset:0;background:#fff;opacity:0"></div><div id="ccsig" style="position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#050505;font-size:22px;letter-spacing:4px">SIGNAL LOST</div>';
  document.body.appendChild(cc)}
function fakeBuild(){if(FAKE)return;FAKE={};
  const T=THREE,pp=G.person;
  FAKE.crowd=[pp(-3,-1.0,0,0x3b5a7a,0x1a1a1a,0xc9a27e,{sit:1,sleeve:1,f:{smile:1}}),pp(-3,-2.6,Math.PI,0x7a3b3b,0xb9b2c8,0xd8b08a,{sit:1,tudung:1,sarong:0x5a2a2a,f:{wrinkle:1,sides:1,brow:'#777',lash:1,lips:1,mouth:'#9a4a4a'}}),pp(-3,.4,Math.PI,0x4a6a3b,0x111111,0x8a5836,{sit:1,shorts:1}),pp(-.7,-.9,Math.PI,0x6a5a3b,0x111111,0xc9a27e,{sit:1,f:{wrinkle:1}}),pp(-.7,.7,0,0x5a3b6a,0x3a2a1a,0xc9a27e,{sit:1,hairUp:1,long:1,sarong:0x2f2a3d,f:{smile:1,sides:1,lash:1,lips:1,mouth:'#c0485a'}})];
  FAKE.atuk=pp(3.9,3.5,1.0,0xf1efe6,0xe6e6e6,0xb89572,{vest:1,bot:0x6b6f76,shoe:0x6a4a2a,f:{glasses:1,wrinkle:1,sides:1,brow:'#d8d8d8',mouth:'#6a3a2a'}});
  FAKE.me=pp(2.9,2.7,-2.4,0x2a4a3a,0x1a1a1a,0xc9a27e,{});
  FAKE.all=FAKE.crowd.concat([FAKE.atuk,FAKE.me]);FAKE.all.forEach(g=>g.visible=false);
  const L=new T.Group();scene.add(L);L.visible=false;
  const bx=(w,h,d,c,x,y,z,e)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c,emissive:e||0}));m.position.set(x,y,z);L.add(m);return m};
  bx(2.3,1.5,5.2,0xb8bcc0,0,2.0,2.6);bx(2.3,2.2,1.6,0xc23a2a,0,1.4,-.4);bx(2.0,.9,.1,0x1a2430,0,1.9,-1.2);bx(2.3,.3,2.3,0x333333,0,.45,0);bx(2.3,.4,.2,0xdddddd,0,.55,-1.28);
  bx(.4,.25,.1,0xfff2b0,-.8,.9,-1.28,0xffe890);bx(.4,.25,.1,0xfff2b0,.8,.9,-1.28,0xffe890);
  for(const x of[-1.2,1.2])for(const z of[-.4,2.6]){const w=new T.Mesh(new T.CylinderGeometry(.5,.5,.35,10),new T.MeshLambertMaterial({color:0x111111}));w.rotation.z=Math.PI/2;w.position.set(x,.5,z);L.add(w)}
  const hl=new T.SpotLight(0xfff0c0,6,25,.7,.5);hl.position.set(0,1,-1.2);hl.target.position.set(0,0,-10);L.add(hl);L.add(hl.target);
  const fl=new T.PointLight(0xff7a20,0,14);fl.position.set(0,2,3);scene.add(fl);FAKE.fl=fl;LOR=L;FAKE.L=L;L.children.forEach(o=>{if(o.isMesh&&o.material&&o.material.emissive&&o.material.emissive.getHex()===0xffe890)o.userData.keep=1});if(G.truckSwap)G.truckSwap(L,6,Math.PI/2,0,1.72,0)}
async function footage(){
  ccBuild();fakeBuild();mkFire();
  const cv=$('c'),fov0=G.camera.fov,P0={x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch},ey0=EYE.y,cl=$('cctime');
  /* hide the real, wrecked shop; show a clean one */
  const rz0=G.camera.rotation.z;G.camera.rotation.z=0;
  const wordsOn=Object.values(WORDS).filter(m=>m&&m.visible);wordsOn.forEach(m=>m.visible=false);
  /* a street-lamp glow seen through the front (and the lamp glow in the toilet hall) shows up as a red disc on the camera: hide those while it films */
  const hidG=[],wp=new THREE.Vector3();scene.traverse(o=>{if(!(o.isSprite||o.isMesh)||!o.material||Array.isArray(o.material))return;o.getWorldPosition(wp);
    const glow=o.isSprite||o.material.blending===THREE.AdditiveBlending,lantern=o.geometry&&o.geometry.type==='SphereGeometry'&&Math.abs(wp.x)<3&&wp.z>4.5&&wp.z<5.6&&wp.y>2&&wp.y<3.2;
    if((glow&&wp.x<-5.1&&Math.abs(wp.z)<7&&wp.y>1.5)||(o.isSprite&&wp.z>9)||lantern||(o.geometry&&o.geometry.type==='SphereGeometry'&&(wp.lengthSq()>2500||(wp.z>9&&wp.y>1.5))))hidG.push([o,o.visible])});
  const tor=G.torch,tI=tor?tor.intensity:0;   /* the torch on your camera lights the wall as a red disc on the CCTV: switch it off while it films */
  const hideTick=()=>{for(const h of hidG)h[0].visible=false;if(tor)tor.intensity=0};G.tick.push(hideTick);   /* their own ticks keep switching them back on, so keep switching them off while it films */
  CROWD.forEach(c=>c.visible=false);atuk.visible=false;RED.visible=false;G.goreVis&&G.goreVis(false);setWreck(false);cleanAtmos();
  G.haze.style.opacity=0;setTime('dusk',1);applyLights(1);bulbSet(1);
  FAKE.crowd.forEach((c,i)=>{c.visible=true;c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.set(0,HOME[i][2],0);pose(c,0,'sit')});
  const me=FAKE.me,ak=FAKE.atuk;me.visible=ak.visible=true;me.position.set(2.9,0,2.7);me.rotation.set(0,-2.4,0);ak.position.set(3.9,0,3.5);ak.rotation.set(0,1.0,0);pose(ak,0,'stand');pose(me,0,'stand');
  LOR.position.set(0,0,14);LOR.visible=true;FAKE.fl.intensity=0;
  const tm=(s)=>{cl.textContent='17:'+(47+((51+s)/60|0))+':'+String(Math.floor(51+s)%60).padStart(2,'0')};tm(0);
  cv.style.transition='none';cv.style.filter='grayscale(.78) contrast(1.15) brightness(1.1)';
  G.camera.fov=72;G.camera.updateProjectionMatrix();
  P.x=3.0;P.z=-3.5;EYE.y=2.75;P.yaw=Math.atan2(2.6,-7.2);P.pitch=-.2;CINE.noclip=true;
  cc.style.opacity=1;await csleep(600);
  /* 1: the last normal minutes: you and Atuk talking at the counter, the customers still in their seats */
  await tween(k=>{tm(k*8);const t=performance.now()/1000;const u=me.userData;u.aR&&(u.aR.up=1.1+Math.sin(t*3)*.35);FAKE.crowd.forEach((c,i)=>{const q=c.userData;q.aR&&(q.aR.up=.7+Math.max(0,Math.sin(t*1.2+i*1.7))*.6)})},3600);
  /* 2: headlights through the shutter */
  A.tone(55,70,2.4,.18,'sawtooth');
  await tween(k=>{tm(8+k*4);LOR.position.z=14-6.2*k*k},2400);
  A.tone(330,330,.7,.2,'square');await csleep(450);A.tone(330,330,.7,.2,'square');
  /* 3: it does not stop */
  const sh0=P.yaw;
  await tween(k=>{tm(12+k*.6);LOR.position.z=7.8-4.4*k},520);
  A.sting();A.rumble();FAKE.fl.intensity=4;
  FIRE.forEach((f,i)=>{if(i>9){f.visible=false;return}const q=[[-1.6,.3,4.4],[1.6,.3,4.4],[0,1,3.8],[-.9,.5,2.4],[1,.4,2.6],[-1.4,.4,3.3],[1.4,.5,3.2],[0,.6,3],[.5,1,2],[-.5,.8,2.2]][i];f.position.set(q[0],q[1]+.5,q[2]);f.visible=true});
  LOR.position.z=3.2;
  const dir=FAKE.crowd.map((c,i)=>[(Math.random()-.5)*1.4,-1.4-Math.random()*.6]);
  await tween(k=>{tm(12.6+k*1.6);P.yaw=sh0+Math.sin(k*90)*.03*(1-k);P.pitch=-.2+Math.sin(k*70)*.02*(1-k);
    FAKE.crowd.forEach((c,i)=>{const u=c.userData;u.aL&&(u.aL.up=2.6);u.aR&&(u.aR.up=2.6);c.position.y=Math.max(0,Math.sin(k*9+i)*.12*k);c.position.x+=dir[i][0]*.016;c.position.z+=dir[i][1]*.016;c.rotation.y+=.05});
    const u=ak.userData;u.aL&&(u.aL.up=2.6);u.aR&&(u.aR.up=2.6)},1800);
  /* 4: the explosion */
  A.rumble();A.tone(40,20,1.4,.45,'sine');A.nz(1.2,3000,200,.4,'lowpass',.8);
  LOR.position.z=1.2;FAKE.fl.intensity=10;FIRE.forEach((f,i)=>{if(i<9){const q=[[0,1.4,2.2],[-1.4,1.6,1.5],[1.4,1.6,1.5],[0,2.5,1.2],[-2,1,0],[2,1,0],[0,.8,-.4],[-1,2.4,.2],[1,2.4,.2]][i];f.position.set(q[0],q[1],q[2]);f.visible=true;f.scale.set(4,5,1)}});
  const fl=$('ccflash');fl.style.transition='opacity .08s';fl.style.opacity=1;await csleep(380);fl.style.transition='opacity .9s';fl.style.opacity=.6;await csleep(700);
  fl.style.transition='opacity .1s';fl.style.opacity=1;await csleep(250);
  $('ccsig').style.display='flex';A.static(.35);await csleep(1400);
  /* back to the room */
  A.static(0);cc.style.transition='opacity .1s';cc.style.opacity=0;$('ccsig').style.display='none';fl.style.opacity=0;
  cv.style.filter='';FAKE.all.forEach(g=>g.visible=false);LOR.visible=false;FAKE.fl.intensity=0;FIRE.forEach(f=>f.visible=false);
  G.camera.fov=fov0;G.camera.updateProjectionMatrix();
  P.x=P0.x;P.z=P0.z;P.yaw=P0.yaw;P.pitch=P0.pitch;EYE.y=ey0;CINE.noclip=false;G.camera.rotation.z=rz0;wordsOn.forEach(m=>m.visible=true);{const ix=G.tick.indexOf(hideTick);if(ix>=0)G.tick.splice(ix,1);if(tor)tor.intensity=tI;hidG.forEach(([o,v])=>{o.visible=v})}
  CROWD.forEach(c=>c.visible=true);atuk.visible=true;RED.visible=true;G.goreVis&&G.goreVis(true);setWreck(true);setTime('dusk');G.haze.style.opacity=1;darkAtmos();
  cc.style.transition='opacity .5s'}

async function newsScene(onFloor){
  G.FIG.visible=false;setClock('12:48 PM');
  if(onFloor){G.tvSet('crash');A.static(.05);await csleep(600)}
  else{
  await camTo(3.9,.5,yawFrom(3.9,.5,4.9,.5),.27,1400);
  G.tvSet('static');A.static(.25);await csleep(900);
  G.tvSet('crash');A.static(.05);await csleep(500)}
  await newsLine('Breaking news. This evening, a lorry lost control and crashed into a kopitiam on Jalan Besar. This is CCTV from inside the shop.',4600);
  A.static(0);await footage();
  G.tvSet('static');A.static(.3);await csleep(900);G.tvSet('crash');A.static(.05);
  await newsLine('The lorry burst into flames. The driver could not get out of the cabin.',3600);
  await newsLine('Seven people died at the scene: the driver, the elderly owner and five customers.',3800);
  await csleep(600);
  await newsLine('One person survived. The owner\'s grandson was found unconscious and rushed to hospital. He has not woken up.',4600);
  G.tvSet('static');A.static(.3);await csleep(700);G.tvSet('off');A.static(0);
  await csleep(900);
  await say(sp('YOU','The crash... the fire. It happened here.'),2800);
  await say(sp('YOU','The blackout on the first night. That was the crash.'),3200);
  await say(sp('YOU','The smoke smell. The stopped clock. Nobody was ever really here.'),3600);
  await say(sp('YOU','Atuk. Mak Cik. All of them... they are gone. And I am in a hospital bed.'),3800);
  A.tone(60,40,1.2,.2,'sine');
  if(onFloor){const e1=EYE.y,p1=P.pitch;await tween(k=>{const e=k*k*(3-2*k);EYE.y=e1+(1.6-e1)*e;P.pitch=p1*(1-e);G.camera.rotation.z=.26*(1-e)},1300);G.camera.rotation.z=0;EYE.y=1.6}
  await camTo(3.9,.5,yawFrom(3.9,.5,2.5,2.5),0,1100);
  await turnToYou(1300);
  await say(sp('ATUK','Yes, cucu. Atuk is sorry. Only you got out.'),3200);
  await say(sp('ATUK','Careful. Somebody keeps coming for you. Do not listen.'),3200);
  await say(sp('ATUK','If you wake up... you must go. Atuk is not ready to be alone again.'),3600);

  await trapRun()}

/* ---- the shutter: the driver jams it (he wants to wake you), Atuk sends you for a crowbar, you pry it open ---- */
let CB=null;
async function trapRun(){
  const FIG=G.FIG;
  const cry=()=>{A.tone(210,170,1.4,.09,'triangle');A.nz(.8,700,400,.05,'bandpass',2)};
  await camTo(P.x,P.z,yawTo(0,5),0,900);
  await flicker([.1,0,.2]);applyLights(.12);bulbSet(.12);
  FIG.position.set(.3,0,6.3);FIG.rotation.y=Math.PI;FIG.visible=true;cry();
  await say(sp('DRIVER','...sorry...'),1800);
  await say(sp('ATUK','Cucu, go home and sleep. Tomorrow, everything will be normal again.'),3200);
  /* you run for the shutter; it comes down by itself and locks */
  const slam=(async()=>{await csleep(700);FIG.visible=false;
    await tween(k=>{shutter.position.y=3.6-2.4*k*k},480);
    A.tone(60,40,.5,.4,'square');A.nz(.6,2000,200,.4,'lowpass',.9);A.rumble&&A.rumble();shutBlock(true)})();
  await Promise.all([pace(0,3.6,2.6),slam]);
  await camTo(P.x,P.z,yawTo(0,5),-.05,500);
  await say('No... no no no.',1400);
  for(let k=0;k<3;k++){A.nz(.25,500,150,.3,'bandpass',1.5);A.tone(150,100,.3,.1,'square');await tween(j=>{P.pitch=-.05+Math.sin(j*20)*.03},320);await csleep(180)}
  await say('It is stuck. It will not move.',2200);
  /* the jumpscare: he is right behind you, then gone */
  FIG.position.set(.1,0,P.z-1.7);FIG.rotation.y=Math.atan2(P.x-.1,P.z-(P.z-1.7));FIG.visible=true;
  await camTo(P.x,P.z,yawFrom(P.x,P.z,.1,P.z-1.7),.06,260);
  A.sting();A.tone(120,60,.5,.3,'sawtooth');await flicker([1.3,0,.9]);applyLights(.12);bulbSet(.12);
  await csleep(900);FIG.visible=false;cry();
  await say(sp('ATUK','Cucu! There is a crowbar at the trash area. Go! Quick!'),2800);
  await say(sp('YOU','...The trash area. Okay.'),1600);
  /* the crowbar waits by the bins in the back lane */
  if(!CB){const T=THREE,m=new T.MeshBasicMaterial({color:0xc4cad2});CB=new T.Group();
    const r=new T.Mesh(new T.BoxGeometry(.05,.05,.95),m);CB.add(r);const h=new T.Mesh(new T.BoxGeometry(.05,.05,.2),m);h.position.set(.07,0,.42);h.rotation.y=.9;CB.add(h);
    CB.position.set(8.5,.07,-8.1);CB.rotation.y=.5;scene.add(CB)}
  CB.visible=true;
  G.laneDoor&&G.laneDoor(true);   /* the back door to the lane stands open (and stops blocking) */
  G.state='d4_crowbar';objT('Find the crowbar at the trash area');G.busy=false;await cineOut()}
WPS.d4_crowbar={x:8.4,z:-7.3,r:.85,go:1,fn:crowbarRun};
async function crowbarRun(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(P.x,P.z,yawFrom(P.x,P.z,8.5,-8.1),-.5,900);
  CB.visible=false;A.tone(520,380,.12,.12,'square');A.nz(.2,2500,800,.15,'bandpass',2);
  await say('A crowbar. Cold. Heavy.',2200);
  G.state='d4_pry';objT('Go back and open the shutter');G.busy=false;await cineOut()}
WPS.d4_pry={x:0,z:3.5,r:.9,go:1,fn:pryRun};
async function pryRun(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  const FIG=G.FIG;
  await camTo(P.x,P.z,yawTo(0,5),-.08,700);
  await say('Come on... open.',1500);
  for(const y of[1.8,2.5,3.6]){A.nz(.6,400,150,.3,'bandpass',1.2);A.tone(140,90,.7,.12,'sawtooth');
    const y0=shutter.position.y;await tween(k=>{shutter.position.y=y0+(y-y0)*k;P.pitch=-.08+Math.sin(k*40)*.02},650);await csleep(250)}
  shutBlock(false);A.tone(300,120,.4,.2,'square');
  await flicker([.4,0,.5]);applyLights(.12);bulbSet(.12);
  await say('...Open.',1200);
  /* a short cutscene: you step out and look back at the shop */
  await pace(0,5.3,1.6);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,0,0),0,1100);
  await flicker([.1,0,.25]);applyLights(.12);bulbSet(.12);
  FIG.position.set(.4,0,-.4);FIG.rotation.y=Math.atan2(P.x-.4,P.z+.4);FIG.visible=true;
  A.sting();A.tone(210,170,1.4,.09,'triangle');
  await camTo(P.x,P.z,yawFrom(P.x,P.z,.4,-.4),.02,500);
  await say(sp('ATUK','He is coming! RUN, cucu! RUN!'),1800);
  await S.collapseRun()}
Object.assign(S,{newsScene});
}
