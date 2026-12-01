/* day4_run.js — part of the game (Day 4, installed by day4.js; shares one object with the other Day 4 parts) */
export default function install(S){
const {G}=S;
const {THREE,scene,P,EYE,A,CINE,WPS,atuk,CROWD,sleep,say,sp,cineIn,cineOut,camTo,csleep,tween,handAct,objT,setClock,setTime,applyLights,bulbSet,flicker,lids,M,yawFrom,FIRE,mkFire}=S;
/* ---- after the collapse text: the run home (kept from before) ---- */
async function collapseRun(){
  /* the collapse: slow, then all at once */
  A.rumble&&A.rumble();A.sting();
  const hz=(r,g,b,a1,a2)=>{G.haze.style.background=`radial-gradient(ellipse at 50% 55%,rgba(${r},${g},${b},${a1}) 0%,rgba(${Math.round(r*.8)},${Math.round(g*.3)},${Math.round(b*.3)},${a2}) 100%)`};
  const tubeM=scene.children.find(m=>m.isMesh&&Math.abs(m.position.x)<.01&&Math.abs(m.position.z-1.4)<.01&&m.position.y>2&&m.position.y<2.7);
  const dust=[];for(let i=0;i<26;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(.05+Math.random()*.1,.05+Math.random()*.08,.05+Math.random()*.1),M(Math.random()<.5?0x4a4440:0x6a5a4a));d.position.set(P.x-3+Math.random()*6,3.1,P.z-3+Math.random()*6);d.userData.v=.5+Math.random()*1.5;scene.add(d);dust.push(d)}
  const shake=(amp,ms)=>tween(k=>{P.pitch=Math.sin(k*90)*amp*(1-k*.4);P.yaw+=Math.sin(k*70)*amp*.18},ms);
  const fall=()=>{for(const d of dust){d.position.y=Math.max(.04,d.position.y-d.userData.v*.05);d.rotation.x+=.1}};
  const fl=setInterval(fall,50);
  await flicker([.7,.1,.6,0,.5]);A.tone(70,40,1.6,.25,'sine');
  hz(230,70,40,.2,.62);shake(.012,1600);await csleep(1600);
  say('The walls are cracking.',1800);A.nz&&A.nz(.5,200,500,.2,'lowpass',1);
  await flicker([.4,0,.6,0,0,.5,0]);hz(255,90,40,.3,.72);
  await shake(.02,1800);
  if(tubeM){tubeM.position.y=.12;tubeM.rotation.z=1.4;A.tone(180,60,.5,.25,'sawtooth')}
  applyLights(0);bulbSet(0);
  await shake(.03,1400);
  clearInterval(fl);dust.forEach(d=>scene.remove(d));
  hz(255,120,40,.18,.6);
  for(const c of CROWD){c.userData.f0&&0;const dx=P.x-c.position.x,dz=P.z-c.position.z;A.tone(300,120,.2,.08,'sawtooth');c.visible=false;await csleep(420)}
  await say(sp('ATUK','Go home. Lock the door. Atuk... will follow.'),2400);
  atuk.visible=false;A.tone(260,60,.7,.15,'sawtooth');await csleep(700);
  await say(sp('YOU','RUN.'),1200);
  /* hand the controls back: the chase */
  mkFire();FIRE.forEach((f,i)=>{if(i>5){f.visible=false;return}const t=(i>>1)*.3,x=.9+(5.6-.9)*t+(i%2?3.2:-3.2),z=6.6+(13-6.6)*t+(i%2?-1:1);f.position.set(x,1.5,z);f.visible=true});
  const dg=window.__doorG;if(dg)dg.rotation.y=-1.25;
  const FIG=G.FIG;FIG.position.set(.4,0,-.9);FIG.visible=true;
  RT=0;G.spd=1.9;chase=true;
  G.state='d4_run';objT('RUN home!');G.busy=false;await cineOut()}

/* the chase: you steer, it never quite catches you — but it never stops */
let chase=false,RT=0,hb=0;
const ROUTE=[[.5,4.7],[.9,6.8],[5.6,13.0],[6.1,15.4],[6.1,17.4],[6.5,20.8],[13.1,20.8],[13.1,18.9]];
/* one checkmark only: your room. (ROUTE just tracks how far along you are.) */
WPS.d4_run={x:13.1,z:18.9,r:.95,get fn(){return runStep}};
function runStep(){if(!chase)return;chase=false;G.spd=1;finish()}
G.tick.push(dt=>{if(!chase)return;const FIG=G.FIG,t=performance.now()/1000;
  if(RT<ROUTE.length-1&&Math.hypot(P.x-ROUTE[RT][0],P.z-ROUTE[RT][1])<1.3)RT++;
  const dx=P.x-FIG.position.x,dz=P.z-FIG.position.z,d=Math.hypot(dx,dz);
  const want=d>2.6?(d>9?4.6:3.7):0;
  if(want){FIG.position.x+=dx/d*want*dt;FIG.position.z+=dz/d*want*dt}
  FIG.rotation.y=Math.atan2(dx,dz);FIG.visible=d<16;
  const near=Math.max(0,Math.min(1,(9-d)/6.5));
  G.haze.style.opacity=.8+near*.2+Math.sin(t*(6+near*8))*.08;
  hb-=dt;if(hb<=0){hb=1.1-near*.6;A.tone(70,45,.14,.18+near*.15,'sine')}
  if(near>.85&&Math.random()<dt*.8)A.nz&&A.nz(.3,500,300,.1,'bandpass',1.2);
  if(G.state==='d4_run'&&RT===0&&Math.random()<dt*.05)say('"sorry... sorry..."',1500)});

async function finish(){await cineIn();FIG0();await bedroom()}
function FIG0(){G.FIG.visible=false;FIRE.forEach(f=>f.visible=false);G.busy=true}
const smooth=[];S.beepSoft=false;
async function beepQuiet(){S.beepSoft=true;while(S.beepSoft){A.tone(900,900,.14,.045,'sine');await sleep(1250)}}
async function bedroom(){
  const dg2=scene.children.find(o=>o.isGroup&&Math.abs(o.position.x-12.6)<.02&&Math.abs(o.position.z-19.4)<.02);
  setTime('night');applyLights(.1);bulbSet(0);G.haze.style.background='radial-gradient(ellipse at 50% 55%,rgba(120,30,25,.1) 0%,rgba(90,15,12,.55) 100%)';G.haze.style.opacity=1;
  await camTo(13.1,18.7,Math.PI,0,500);
  if(dg2){const r0=dg2.rotation.y;await tween(k=>{dg2.rotation.y=r0*(1-k)},700)}
  A.click();handAct('reach',1200);await csleep(500);A.click();
  await say('You lock it. Your back against the door.',2400);
  await camTo(13.1,17.9,Math.PI,0,900);
  await csleep(1400);
  /* the banging: slow, then frantic */
  const rattle=async(n,gap)=>{for(let i=0;i<n;i++){A.knock();if(dg2)dg2.rotation.y=(i%2?.02:-.02);await csleep(gap);if(dg2)dg2.rotation.y=0}};
  await say('A man outside, crying. "...sorry... help me... open the door..."',3000);
  await rattle(3,700);await csleep(500);
  say('"Open the door!"',1100);await rattle(5,330);
  say('"OPEN! OPEN THE DOOR!"',1100);await rattle(7,200);
  say('"Can you hear me?! Wake up!"',1300);
  await tween(k=>{P.pitch=Math.sin(k*80)*.025;P.yaw=Math.PI+Math.sin(k*65)*.01},1300);
  for(let i=0;i<9;i++){A.knock();await csleep(150)}
  A.static(0);await csleep(2400);
  /* silence. you wait in the corner. you try to wake up. */
  await say('...',1600);
  await csleep(1400);
  await Promise.all([camTo(14.6,15.35,yawFrom(14.6,15.35,13.1,19.4),.02,1600),tween(k=>{EYE.y=1.6-.85*k},1600)]);
  setClock('2:50 AM');
  await say('You sit in the corner. Hands over your ears. You do not sleep.',3200);
  await say(sp('YOU','Wake up. ...Wake up.'),2000);
  await lids(0,700);await csleep(1500);await lids(1,800);
  await say('The same corner. The same dark.',2400);
  await say(sp('YOU','Please. Wake up.'),1900);
  await lids(0,700);beepQuiet();await csleep(1800);
  await say(sp('NURSE','...squeeze my hand.'),2800);
  await lids(1,900);
  await say('Faint. Far away. A beep, and a voice that is not in this room.',3200);
  await csleep(900);
  /* the screams: they are not banging to hurt you */
  A.nz(.6,600,300,.12,'bandpass',1);G.SFX&&G.SFX.play('yell_far',{g:.45,lp:1800,wet:.6});
  await say(sp('ATUK','Cucu! Help! HELP!'),2200);
  await say(sp('MEI LING','Panas! Please! Somebody!'),2200);
  await say(sp('RAJ','We cannot get out!'),2000);
  await say(sp('YOU','That is not the man at the door. That is Atuk.'),3000);
  await say(sp('YOU','They are still in there. They are still in the fire.'),2800);
  await Promise.all([tween(k=>{EYE.y=.75+.85*k},1000),camTo(13.1,17.7,Math.PI,0,1100)]);
  A.click();handAct('reach',1100);await csleep(500);A.click();
  if(dg2){A.door();await tween(k=>{dg2.rotation.y=1.45*k},800);A.tone(110,80,.3,.15,'sine')}
  S.beepSoft=false;
  /* out into the dark: you walk, nobody chases you now */
  applyLights(.1);G.haze.style.background='radial-gradient(ellipse at 50% 55%,rgba(255,110,40,.1) 0%,rgba(110,18,10,.6) 100%)';
  mkFire();[[-1.4,1.4,4.6,0],[1.5,1.2,4.7,1],[0,2.4,4.3,2]].forEach(([x,y,z,i])=>{const f=FIRE[i];f.position.set(x,y,z);f.visible=true});
  const dgo=window.__doorG;if(dgo)dgo.rotation.y=-1.25;
  CINE.noclip=false;EYE.y=1.6;S.RB=0;G.spd=1;setClock('3:10 AM');
  G.state='d4_back';objT('Go to the kopitiam');G.busy=false;await cineOut()}
Object.assign(S,{collapseRun,beepQuiet});
}
