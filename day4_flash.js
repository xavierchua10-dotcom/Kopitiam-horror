/* day4_flash.js — part of the game (Day 4, installed by day4.js; shares one object with the other Day 4 parts) */
export default function install(S){
const {G}=S;
const {THREE,scene,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,FEET,shutter,$,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,tapOff,lids,drawClock,showCrowd,drawBoard,day1Props,shutBlock,yawFrom,pace,RED,WORDS,setWreck,buildRed,FIRE,mkFire}=S;
/* ================= opening ================= */
let beep=false,atukMats=[];
async function beepLoop(){beep=true;while(beep){A.tone(900,900,.14,.1,'sine');await sleep(1250)}}
/* ---- the wounds are painted + built once in the warm-up, then taken off again; the flash just puts them back on (no work at the flash) ---- */
const GORE={ready:false,meshes:[],clean:[],wound:[],ctx:[]};
function goreWarm(){
  const before=new Set();scene.traverse(o=>before.add(o));
  GORE.ctx=CROWD.map(c=>{const m=c.userData.head.children[0].material.map,im=m.image;return[im.getContext('2d'),m,im.width,im.height]});
  GORE.clean=GORE.ctx.map(([g,m,w,h])=>g.getImageData(0,0,w,h));
  G.gore();
  GORE.wound=GORE.ctx.map(([g,m,w,h])=>g.getImageData(0,0,w,h));
  GORE.meshes=[];scene.traverse(o=>{if(!before.has(o)&&o.isMesh)GORE.meshes.push(o)});
  GORE.ready=true}
function goreHide(){
  setWreck(false);drawBoard(1);
  if(!GORE.ready)return;
  GORE.ctx.forEach(([g,m],i)=>{g.putImageData(GORE.clean[i],0,0);m.needsUpdate=true});
  GORE.meshes.forEach(o=>o.visible=false);
  try{CROWD[2].userData.L.sh.children[2].visible=true}catch(_){}}
function goreReveal(){
  setWreck(true);drawBoard(5);   /* the bent fan, dead tube, toppled stools and the faded sign only break when the shop does */
  if(!GORE.ready){G.gore();G.goreVis&&G.goreVis(true);return}
  GORE.ctx.forEach(([g,m],i)=>{g.putImageData(GORE.wound[i],0,0);m.needsUpdate=true});
  GORE.meshes.forEach(o=>o.visible=true);
  try{CROWD[2].userData.L.sh.children[2].visible=false}catch(_){}
  G.goreVis&&G.goreVis(true)}

/* ---- warm-up: the reveal (wounds, words, flames, smoke, soot, fire light) is built and drawn once while the screen is black, then hidden ---- */
async function warmUp(){
  const p0={x:P.x,z:P.z,yaw:P.yaw,pitch:P.pitch,y:EYE.y};
  try{
    RED.visible=true;RED.children.forEach(o=>{o.visible=true});Object.values(WORDS).forEach(m=>{if(m)m.visible=true});
    goreWarm();
    darkAtmos(.45);
    G.FIG.visible=true;G.tvSet('static');G.tvSet('crash');
    {const R=G.rnd;if(R){R.compile(scene,G.camera);scene.traverse(o=>{const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(mm=>{if(!mm)return;for(const k in mm){const v=mm[k];if(v&&v.isTexture)try{R.initTexture(v)}catch(_){}}})})}}
    for(const [x,z,tx,tz] of [[.6,-.2,-3,.3],[.6,-.2,3.9,3.5],[2.5,2,-3,-1]]){P.x=x;P.z=z;P.yaw=yawFrom(x,z,tx,tz);P.pitch=0;EYE.y=1.6;G.FIG.position.set(x-Math.sin(P.yaw)*1.8,0,z-Math.cos(P.yaw)*1.8);await csleep(320)}
  }catch(e){}
  RED.visible=false;Object.values(WORDS).forEach(m=>{if(m)m.visible=false});goreHide();G.FIG.visible=false;G.tvSet('off');
  cleanAtmos();S.inFootage=false;
  G.haze.style.background='radial-gradient(ellipse at 50% 55%,rgba(170,60,40,.04) 0%,rgba(140,30,22,.22) 100%)';G.haze.style.opacity=0;
  applyLights(1);bulbSet(1);
  P.x=p0.x;P.z=p0.z;P.yaw=p0.yaw;P.pitch=p0.pitch;EYE.y=p0.y}


/* ================= the prelude: an empty shop, then 5:48 PM and the blackout. It ends in black and the truth (below) begins. ================= */
async function start(){
  G.busy=true;G.state='d4_p0';objT('');
  setTime('day');G.setLights(true);applyLights(1);bulbSet(1);tapOff();setClock('6:30 AM');drawClock(7,30);
  shutter.position.y=1.2;shutBlock(true);drawBoard(3);day1Props(true);G.tvSet('off');G.FIG.visible=false;
  G.padReset&&G.padReset();showCrowd(false);D.crowd=false;atuk.visible=false;FEET.visible=false;
  window.__doorG.rotation.y=0;CINE.noclip=true;EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=1.1;P.tx=null;P.fy=null;lids(0,0);G.setBlur(true);
  $('fade').style.transition='opacity 1s';$('fade').style.opacity=1;
  await G.dayCard(4,G.tm('6:30 AM'),2800);
  await cineIn();
  $('fade').style.transition='opacity 1.2s';$('fade').style.opacity=0;await sleep(1600);
  await lids(.2,500);await sleep(240);await lids(0,220);await sleep(300);await lids(.6,560);await lids(0,200);await sleep(200);
  G.setBlur(false);await lids(1,800);
  await camTo(14.5,17.0,0,-.02,1000);
  await say('The crying stopped sometime in the night.',2400);
  setClock('6:55 AM');drawClock(7,55);
  await say('Wet footprints on the step. Nobody there.',2600);
  await say(sp('YOU','Atuk is still away. I open up alone.'),2400);
  await Promise.all([tween(k=>{EYE.y=.62+(1.6-.62)*k},1200),camTo(13.1,18.2,Math.PI,0,1200)]);
  EYE.y=1.6;CINE.noclip=false;await cineOut();
  G.state='d4_pgo';objT('Go to the kopitiam');G.busy=false}
WPS.d4_pgo={x:.9,z:5.5,r:.7,go:1,fn:arrive4};
async function arrive4(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(.3,5.0,0,.04,1200);
  await say('Rain. The street is empty.',2200);
  G.state='d4_popen';objT('Lift the shutter');G.busy=false;await cineOut()}
WPS.d4_pin={x:.9,z:3.2,r:.7,go:1,fn:greet4};
async function greet4(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(P.x,P.z,0,-.02,800);
  await say("Atuk's chair. The fan. Everything is where it was.",2600);
  await say(sp('YOU','Wait at the hatch. Somebody will come.'),2400);
  G.state='d4_pwait';setClock('7:10 AM');objT('Wait at the hatch');G.busy=false;await cineOut()}
const hop=async(clk,ph)=>{$('fade').style.transition='opacity .9s';$('fade').style.opacity=1;await sleep(1000);setClock(clk);if(ph)setTime(ph);$('fade').style.opacity=0;await sleep(900)};
WPS.d4_pwait={x:0,z:-4.9,r:.6,go:1,fn:waitScene};
async function waitScene(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(0,-4.9,yawFrom(0,-4.9,0,-3.0),-.05,1000);
  setClock('8:00 AM');await say('Eight o\'clock. The order pad is empty.',2400);
  await hop('11:30 AM');
  await say('Rain on the shutter. Still nobody.',2400);
  await say(sp('YOU','Even Raj never misses a day.'),2200);
  await hop('2:40 PM');
  await say('The kopi has gone cold. Nobody came to drink it.',2600);
  await say(sp('YOU','Not one customer. Not even Mak Cik.'),2400);
  await hop('5:40 PM','dusk');
  await say('Table six is empty. The pad is empty.',2400);
  setClock('5:46 PM');await say('You keep looking at the clock. 5:46.',2400);
  G.AMB&&G.AMB.duck&&G.AMB.duck(9000);
  await say('The rain stops. All at once.',2400);
  setClock('5:48 PM');
  /* headlights through the shutter, a horn, brakes, and the lights die */
  A.tone(70,45,1.8,.26,'sawtooth');await csleep(900);
  A.tone(420,420,1.4,.1,'square');await flicker([1.5,1.5]);
  A.tone(2200,900,.9,.12,'sawtooth');A.nz(.8,900,200,.25,'bandpass');
  await flicker([1.2,0,.5,0]);applyLights(.05);bulbSet(0);
  await csleep(1200);
  await say('The lights are gone. The fridge stops humming. A blackout.',2800);
  await csleep(500);
  await say('Slow footsteps. Wet. Coming to the hatch.',2600);
  for(let i=0;i<3;i++){A.step();await csleep(620)}
  const F=G.FIG;F.userData.sit=false;F.userData.hunch=false;F.userData.up=false;F.position.set(0,0,-3.0);F.rotation.y=Math.PI;F.visible=true;
  applyLights(.09);bulbSet(.06);
  A.tone(60,45,1.6,.12,'sine');await csleep(1400);
  await say('Water drips from his sleeves onto the counter. It smells of petrol.',3000);
  await say(sp('DRIVER','Kopi-O kosong. Black. No sugar.'),2800);
  await say(sp('YOU','...Table six.'),2000);
  await csleep(900);
  await say(sp('DRIVER','...sorry. The brakes would not hold.'),3000);
  await say(sp('YOU','What brakes? Who are you?'),2200);
  /* the headlights come back, much too bright: white, a crash, black */
  A.tone(70,45,1.4,.3,'sawtooth');await flicker([1.8,1.8,1.8]);
  A.nz(1.2,2500,80,.6,'lowpass');A.sting();
  $('fade').style.transition='opacity .12s';$('fade').style.opacity=1;
  await sleep(900);
  F.visible=false;
  CINE.noclip=false;EYE.y=1.6;await cineOut();
  G.busy=false;await truth()}

async function truth(){
  G.busy=true;G.state='d4_intro';objT('');
  setTime('dusk');G.setLights(true);applyLights(1);bulbSet(1);tapOff();setClock('6:30 AM');drawClock(7,30);
  shutter.position.y=3.6;shutBlock(false);drawBoard(1);day1Props(true);G.tvSet('off');G.FIG.visible=false;
  G.details();buildRed();setWreck(false);RED.visible=false;   /* the shop starts normal; it breaks in front of you in greet() */
  showCrowd(true);D.crowd=true;CROWD.forEach((c,i)=>{c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.y=HOME[i][2];pose(c,0,'sit')});
  atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;pose(atuk,0,'stand');FEET.visible=false;
  atukMats=[];atuk.traverse(o=>{if(o.isMesh&&o.material&&(!o.material.map||o.material.map.userData.cloth)){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.72;atukMats.push(o.material)}});
  G.haze.style.background='radial-gradient(ellipse at 50% 55%,rgba(170,60,40,.04) 0%,rgba(140,30,22,.22) 100%)';G.haze.style.opacity=0;
  window.__doorG.rotation.y=0;CINE.noclip=true;EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=1.1;P.tx=null;P.fy=null;lids(0,0);G.setBlur(true);
  $('fade').style.transition='opacity 1s';$('fade').style.opacity=1;
  await warmUp();   /* build + draw everything the reveal needs once, behind the black screen, so the flash does not hitch */
  await cineIn();atuk.visible=true;
  $('fade').style.transition='opacity 1.4s';$('fade').style.opacity=0;beepLoop();await sleep(2000);
  await lids(.25,600);await sleep(300);await lids(0,260);await sleep(400);G.setBlur(false);await lids(1,1000);
  await camTo(14.5,17.0,0,-.02,1000);
  await say('The alarm is slow now. Steady. Like a machine.',2800);
  beep=false;setClock('6:55 AM');drawClock(7,55);
  await say(sp('YOU','...This is not a dream.'),2400);
  await say('Dust on everything. The air tastes of smoke.',2600);
  await Promise.all([tween(k=>{EYE.y=.62+(1.6-.62)*k},1200),camTo(13.1,18.2,Math.PI,0,1200)]);
  EYE.y=1.6;CINE.noclip=false;await cineOut();
  G.state='d4_go';objT('Go to the kopitiam');G.busy=false}

/* ================= the shop ================= */
WPS.d4_go={x:2.8,z:3.05,r:.6,go:1,fn:greet};
/* Atuk sends you to the store room for kopi powder; on the way you stop in the middle of the shop, voices begin, and the truth shows one person at a time (wounds + a word on the wall each) while the beeping (the hospital monitor) speeds up */
WPS.d4_errand={x:-.2,z:-.2,r:.8,go:1,fn:centre};
async function greet(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await pace(2.95,3.05);
  await camTo(P.x,P.z,yawTo(-3,-1),-.02,1100);
  await say('Everyone sits where they always sit.',2200);
  await camTo(P.x,P.z,yawTo(atuk.position.x,atuk.position.z),.02,1000);
  await say(sp('ATUK','You there. Who made the kopi today?'),2400);
  await say(sp('YOU','Me, Atuk. I did.'),1800);
  await say(sp('ATUK','Oh. ...Good. Atuk has been forgetting things lately.'),2800);
  await say(sp('ATUK','Cucu, go to the store room. Take the new kopi powder.'),2800);
  await say(sp('YOU','Okay, Atuk.'),1500);
  G.state='d4_errand';objT('Get the kopi powder from the store room');
  await centreRun()}
async function centre(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();await centreRun()}   /* dev / fallback entry; the normal game walks you here by itself */
/* when a customer turns to face you their arms drop limp (no more hands resting on the table) and the head tilts */
function limp(g){const u=g.userData,a0=[u.aL.up.rotation.x,u.aR.up.rotation.x,u.aL.fo.rotation.x,u.aR.fo.rotation.x,u.head.rotation.x];
  tween(k=>{const e=k*k*(3-2*k);u.aL.up.rotation.x=a0[0]+(.04-a0[0])*e;u.aR.up.rotation.x=a0[1]+(.04-a0[1])*e;u.aL.fo.rotation.x=a0[2]+(-.08-a0[2])*e;u.aR.fo.rotation.x=a0[3]+(-.08-a0[3])*e;u.aL.up.rotation.z=.08*e;u.aR.up.rotation.z=-.08*e;u.head.rotation.x=a0[4]+(.14-a0[4])*e},700)}
S.inFootage=false;
function darkAtmos(lv0=.1){S.inFootage=false;
  S.mkSmoke();S.SM.forEach(s=>s.visible=true);mkFire();FIRE.forEach(f=>f.visible=false);S.SPOT.forEach((p,k)=>{const f=FIRE[k];f.position.set(p[0],p[1]+.6,p[2]);f.visible=true});
  if(!S.FL2){const l=new THREE.PointLight(0xff6a1c,0,11,1.5);l.position.set(0,1.6,-.8);scene.add(l);S.FL2=[l]}
  if(S.fogD0===null){S.fogD0=scene.fog.density;S.fogC0=scene.fog.color.getHex()}
  scene.fog.density=S.fogD0*1.1;scene.fog.color.set(0x140b08);G.haze.style.background='radial-gradient(ellipse at 50% 58%,rgba(255,120,50,.08) 0%,rgba(46,22,14,.74) 100%)';
  S.mkSoot();applyLights(lv0);bulbSet(lv0)}
/* the CCTV is the clean shop from three days ago: no flames, smoke, soot, fog or fire light */
function cleanAtmos(){S.inFootage=true;FIRE.forEach(f=>{f.visible=false;const u=f.userData;if(u&&u.comp){u.comp.forEach(o=>o.visible=false);u.on=false}});S.SM&&S.SM.forEach(s=>s.visible=false);S.SOOT&&(S.SOOT.visible=false);
  if(S.fogD0!==null){scene.fog.density=S.fogD0;scene.fog.color.setHex(S.fogC0)}}
/* ---- on the way to the store room: the black figure, standing right behind you, shoves you; you fall, look back, he is standing over you with his arms still out, then gone ---- */
async function trip(){
  const cam=G.camera,x0=P.x,z0=P.z,pit0=P.pitch,yw=P.yaw;
  const FIG=G.FIG,fu=FIG.userData.pm&&FIG.userData.pm.userData,fx=-Math.sin(yw),fz=-Math.cos(yw);
  /* the shove: it is already standing right behind you; one smooth move: you go down and spin round to it, no pause on the floor */
  A.tone(75,40,.5,.3,'sine');A.nz(.3,900,300,.2,'bandpass',1);
  const e0=EYE.y,xe=x0+fx*.45,ze=z0+fz*.45;
  FIG.position.set(xe-fx*1.9,0,ze-fz*1.9);FIG.rotation.y=Math.atan2(xe-FIG.position.x,ze-FIG.position.z);FIG.visible=true;
  /* arms still out from the push (set every frame after its own pose runs) */
  let arms=true;const armT=()=>{if(!arms||!fu||!fu.aL)return;fu.aL.up.rotation.x=fu.aR.up.rotation.x=-1.45;fu.aL.fo.rotation.x=fu.aR.fo.rotation.x=-.15};G.tick.push(armT);
  const yT=yawFrom(xe,ze,FIG.position.x,FIG.position.z);let dy=yT-yw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));
  await tween(k=>{const e=k*k*(3-2*k),f=Math.min(1,k*2.2),ef=f*f;EYE.y=e0+(.5-e0)*ef;cam.rotation.z=.26*ef;P.x=x0+fx*.45*f;P.z=z0+fz*.45*f;
    const t=Math.max(0,(k-.2)/.8),et=t*t*(3-2*t);P.yaw=yw+dy*et;P.pitch=pit0+(.25-pit0)*et-.3*Math.sin(Math.min(1,k*3)*Math.PI)},900);
  P.yaw=yw+dy;P.pitch=.25;
  A.nz(.18,200,80,.35,'lowpass',.8);
  A.sting();A.tone(120,60,.5,.25,'sawtooth');
  await csleep(2000);
  await flicker([.15,.9,.1,1],110);
  FIG.visible=false;arms=false;{const i=G.tick.indexOf(armT);if(i>=0)G.tick.splice(i,1)}
  await csleep(600);
  /* you stay down: turn your head to the room and look up at the customers from the floor */
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-3,-.6),.3,1100);
  await say('...What was that?',2000)}

async function centreRun(){
  await camTo(P.x,P.z,yawTo(.6,-.2),0,800);
  await pace(1.0,.8,1.0);   /* a slow walk down the aisle, well short of the customers' tables */
  await trip();   /* you go down in the middle of the shop and stay on the floor for everything that follows, until the news is over */
  let bg=1000;beep=true;(async()=>{while(beep){A.tone(900,900,.12,.09,'sine');await sleep(bg)}})();
  A.tone(60,45,2,.1,'sine');
  await say('It is too quiet. Nobody is talking.',2200);
  A.nz(.6,600,300,.12,'bandpass',1);G.SFX&&G.SFX.play('yell_far',{g:.5,lp:1800,wet:.6});
  await say(sp('MEI LING','Panas! Please! Somebody!'),2000);
  await say(sp('RAJ','We cannot get out!'),1800);
  await say(sp('ATUK','Cucu... help me...'),2200);
  await say(sp('YOU','...Who is that?'),1800);
  /* the wrong beat: every sound cuts at once and everyone freezes mid-motion; half a second of dead silence, then the flash */
  beep=false;CROWD.forEach(cc=>{cc.userData.noSway=true});atuk.userData&&(atuk.userData.noSway=true);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-2.4,-.3),.3,900);
  await csleep(1100);
  /* the change is ONE flash: a single bright pulse, then in the dark everyone has already turned to you, wounded, with the words on every wall. the wrong chant (a temple chant that is off: sinking, doubled, out of step) starts with it */
  CROWD.forEach(cc=>{cc.userData.noSway=false});atuk.userData&&(atuk.userData.noSway=false);
  A.tone(900,900,2.4,.09,'sine');
  try{if(G.SFX&&G.SFX.has('stinger'))G.SFX.play('stinger',{g:.9})}catch(_){}
  await flicker([1.3],140);applyLights(0);
  /* let the black frame actually reach the screen first, so any hitch from the change happens while it is dark, not on the bright flash */
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  let chant=null;try{if(G.SFX&&G.SFX.has('chant_wrong'))chant=G.SFX.loop('chant_wrong',{g:.55,fade:3})}catch(_){}
  RED.visible=true;RED.children.forEach(o=>{o.visible=true;if(o.material&&o.material.map)o.material.opacity=1});
  Object.values(WORDS).forEach(m=>{if(m){m.visible=true;m.material.opacity=1}});
  goreReveal();
  CROWD.forEach(cc=>{turnTo(cc,1);limp(cc)});
  A.tone(60,45,1.4,.14,'sine');
  await csleep(900);
  darkAtmos(.45);   /* lit enough to see everyone and the words... */
  /* you scramble backwards across the floor on your hands, still facing them, toward the counter */
  {const x0=P.x,z0=P.z,cam=G.camera;let n=0;
   await tween(k=>{const e=k*(2-k);P.x=x0+1.9*e;P.z=z0+.9*e;EYE.y=.5+Math.sin(k*22)*.05;cam.rotation.z=.26+Math.sin(k*22+1)*.05;P.pitch=.3+Math.sin(k*22)*.03;
     const m=Math.floor(k*6);if(m>n){n=m;A.nz(.22,300,120,.22,'lowpass',.8);A.tone(110,70,.2,.07,'sine')}},2700);
   EYE.y=.5;cam.rotation.z=.26;P.pitch=.3}
  await csleep(600);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-3,-2.4),.3,1100);
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-3,.9),.3,1200);
  await tween(k=>{const l=.45-.33*k;applyLights(l);bulbSet(l)},1200);   /* ...then the shop settles dark: only the flames light it, in brown smoky air (same as the search that follows) */
  beep=true;bg=1250;(async()=>{for(let k=0;k<3&&beep;k++){A.tone(900,900,.14,.07,'sine');await sleep(1250)}beep=false})();
  await camTo(P.x,P.z,yawFrom(P.x,P.z,atuk.position.x,atuk.position.z),.3,900);
  await say('The shop is wrecked. Red marks on every wall.',2400);
  await say(sp('YOU','Atuk, what happened to the shop?'),2000);
  await say(sp('ATUK','Which shop? ...The same as always.'),2400);
  await say(sp('ATUK','...Do not look at them too long, cucu.'),2400);
  try{if(chant)chant.stop(5)}catch(_){}
  await afterFlash()}

/* ---- after the flash: everyone stands, you stumble back and fall, the shadow figure appears and switches the TV on, and it shows you the news ---- */
async function afterFlash(){
  G.state='d4_look';setClock('12:30 PM');
  const cam=G.camera;
  await camTo(P.x,P.z,yawFrom(P.x,P.z,-3,.3),.3,800);
  /* a blink of darkness hides the pop: they were sitting; now they stand, arms limp, still looking down at you on the floor */
  applyLights(0);bulbSet(0);await csleep(220);
  CROWD.forEach(c=>{const dx=-.2-c.position.x,dz=-.2-c.position.z,L=Math.hypot(dx,dz)||1;c.position.x+=dx/L*.65;c.position.z+=dz/L*.65;pose(c,0,'stand');c.userData.noSway=false;limp(c)});
  A.tone(60,45,1.2,.16,'sine');A.nz(.25,300,120,.3,'lowpass',.8);
  applyLights(.12);bulbSet(.12);
  await csleep(400);CROWD.forEach(c=>turnTo(c,500));
  await csleep(500);
  const stop=beatT();
  await say('They are all standing. All looking at me.',2800);
  fade(.5);
  /* the TV clicks on behind you; the shadow figure is standing beside it */
  stop();
  const FIG=G.FIG;
  await flicker([.1,0,.1]);applyLights(.12);bulbSet(.12);
  FIG.visible=false;G.tvSet('static');A.static(.25);A.sting();
  await camTo(P.x,P.z,yawFrom(P.x,P.z,4.93,.5),Math.atan2(2.1-EYE.y,Math.hypot(4.93-P.x,.5-P.z)),1400);   /* the TV dead centre */
  await csleep(1600);
  await flicker([0,.1,0]);applyLights(.12);bulbSet(.12);FIG.visible=false;
  await S.newsScene(true)}

/* ---------- the silent turn: they only look at you ---------- */
const fade=a=>atukMats.forEach(m=>m.opacity=a);
const turnTo=(g,ms)=>{const r0=g.rotation.y,dx=P.x-g.position.x,dz=P.z-g.position.z;let d=Math.atan2(dx,dz)-Math.PI-r0;d=Math.atan2(Math.sin(d),Math.cos(d));return tween(k=>{const e=k*k*(3-2*k);g.rotation.y=r0+d*e},ms)};
const beatT=()=>{let on=true;(async()=>{while(on){A.tone(70,45,.14,.2,'sine');await sleep(260);A.tone(70,45,.12,.14,'sine');await sleep(900)}})();return()=>{on=false}};
WPS.d4_look={x:-.2,z:-.2,r:.75,go:1,fn:silent};
async function silent(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await pace(.6,-.2,1.5);
  const stop=beatT();
  await camTo(.6,-.2,yawFrom(.6,-.2,-3,-1.2),-.12,1100);
  await say('...What is this?',2600);
  for(const i of [1,0,3,2,4]){const c=CROWD[i];
    await camTo(.6,-.2,yawFrom(.6,-.2,c.position.x,c.position.z),-.1,1000);
    turnTo(c,2000);await csleep(1500)}
  await camTo(.6,-.2,yawFrom(.6,-.2,-2.6,-.7),-.1,900);
  fade(.5);await csleep(2200);stop();
  await S.newsScene()}
Object.assign(S,{goreHide,start,truth,darkAtmos,cleanAtmos,turnTo});
}
