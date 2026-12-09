/* cine.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {$,sleep,AABB,BULB,bulbSet,tapOn,tapOff,atuk,A,applyLights,P,objT,say}=ZS;
/* ---------- DAY 1 ---------- */
const NIGHT=/[?&]night/.test(location.search);
const D={crowd:false,n:0,wipe:0,cups:0,kopi:0,serve:0,sugar:0,bath:0,walking:false};
const clk=$('clk');
/* Days 2-4 run the night shift (8 PM - 2 AM): old shop-day clock strings are remapped on the fly */
const dayNo=()=>(/^d([1-5])_/.exec(ZS.state)||[])[1]|0;
function nightClock(t){if(!ZS.NS)return t;const m=/^(\d+):(\d\d) (AM|PM)$/.exec(t);if(!m)return t;const ap=m[3];let hr=(+m[1])%12+(ap==='PM'?12:0)+(+m[2])/60;
  if(hr<6||hr>=19)return t;
  const n=hr<7?hr+13:20+(hr-7)*6/11,tot=Math.round(n*60),h24=Math.floor(tot/60)%24,mi=tot%60;
  return ((h24%12)||12)+':'+String(mi).padStart(2,'0')+' '+(h24>=12?'PM':'AM')}
const setClock=t=>{const d=dayNo();clk.textContent=d>=2&&d<=4?nightClock(t):t};
/* ---- cinematic cutscenes: bars, auto camera, tap to skip a line ---- */
const CINE={on:false,skipR:null,skip(){const r=this.skipR;if(r){this.skipR=null;r()}}};
function csleep(ms){return new Promise(r=>{const t=setTimeout(()=>{CINE.skipR=null;r()},ms);CINE.skipR=()=>{clearTimeout(t);r()}})}
async function cineIn(){ZS.stk=null;ZS.look=null;ZS.stickEl.style.display='none';P.tx=null;P.fy=null;CINE.on=true;document.body.classList.add('cine');await sleep(480)}
async function cineOut(){document.body.classList.remove('cine');await sleep(480);CINE.on=false}
function camTo(x,z,yaw,pitch,ms){return new Promise(r=>{const x0=P.x,z0=P.z,p0=P.pitch,y0=P.yaw;let dy=yaw-y0;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const t0=performance.now();(function f(){const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(x-x0)*e;P.z=z0+(z-z0)*e;P.yaw=y0+dy*e;P.pitch=p0+(pitch-p0)*e;k<1?requestAnimationFrame(f):r()})()})}
const yawTo=(tx,tz)=>Math.atan2(-(tx-P.x),-(tz-P.z));
const yawFrom=(fx,fz,tx,tz)=>Math.atan2(-(tx-fx),-(tz-fz));
async function cineAtuk(){if(ZS.busy||CINE.on)return;ZS.busy=true;const was=ZS.state;await cineIn();
  {const tx=2.95,tz=3.05,x0=P.x,z0=P.z,L=Math.hypot(tx-x0,tz-z0),ms=Math.max(700,L/1.7*1000);let st=0;
   if(L>.9)await tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(tx-x0)*e;P.z=z0+(tz-z0)*e;st+=1;ZS.EYE.y=1.6+Math.sin(performance.now()/110)*.035*Math.min(1,Math.min(k,1-k)*8);if(st%16===0)A.step();
     const want=yawTo(atuk.position.x,atuk.position.z);let dy=Math.atan2(Math.sin(want-P.yaw),Math.cos(want-P.yaw));P.yaw+=dy*.12;P.pitch+=(.02-P.pitch)*.1},ms);ZS.EYE.y=1.6;
   await camTo(tx,tz,yawTo(atuk.position.x,atuk.position.z),.02,350)}
  await ZS.atukAct();
  if(was==='d1_greet'){await camTo(P.x,P.z,yawTo(-3,-1),-.03,1000);await csleep(700);await camTo(P.x,P.z,0,.0,900)}
  else if(was==='d1_rule'){await camTo(P.x,P.z,yawTo(.9,5),.0,800);await csleep(1800)}
  else if(was==='d1_report'){await bathPeek()}
  await cineOut()}
async function bathPeek(){
  await camTo(-1.2,2.5,yawFrom(-1.2,2.5,-8.25,2.5),.1,1700);
  const pat=[.6,.18,.7,.1,.45,.8,.2,.55,.12,.7];
  for(const v of pat){applyLights(v*.8+.1);bulbSet(v);if(v<.3)A.tone(60,50,.06,.03,'square');await csleep(90+Math.random()*90)}
  applyLights(.72);bulbSet(.8);A.nz(.5,3000,1200,.05,'highpass');await csleep(900)}
async function cineBath(){if(ZS.busy||CINE.on)return;ZS.busy=true;await cineIn();
  await camTo(-7.4,2.5,yawFrom(-7.4,2.5,-8.25,2.5),.12,1500);
  const buzz=()=>A.tone(100,100,.08,.02,'sawtooth');
  for(const v of[.8,.15,.6,.1,.5,.9,.2,.7]){bulbSet(v);applyLights(.3+v*.5);if(v<.3)buzz();await csleep(110+Math.random()*80)}
  await camTo(-7.45,2.5,P.yaw,.5,900);
  await say(sp('YOU','Loose bulb again...'),1800);
  ZS.handAct('reach',2800);await tween(k=>{BULB.rotation.y=k*Math.PI*2},1500);A.click();
  for(const v of[.2,1,.3,1,1]){bulbSet(v);applyLights(.4+v*.6);await csleep(120)}
  tapOn();await csleep(1200);
  await camTo(-8.2,2.4,yawFrom(-8.2,2.4,-7.7,1.2),-.1,1100);
  await say(sp('YOU',"...the tap is running."),1800);await say("You didn't turn it on.",2200);
  await camTo(-7.95,2.0,yawFrom(-7.95,2.0,-7.7,1.15),-.3,1300);
  ZS.handAct('reach',1400);await csleep(700);tapOff();A.click();await csleep(500);
  A.tone(1300,900,.04,.04);await csleep(900);A.tone(1200,850,.04,.03);await csleep(900);
  applyLights(1);bulbSet(1);await say(sp('YOU','Okay. Done.'),1600);
  await camTo(-8.2,2.6,yawFrom(-8.2,2.6,-6,2.5),0,1000);
  ZS.state='d1_back';setClock('11:50 AM');objT('Tell Atuk');ZS.busy=false;await cineOut()}
const sp=(w,t)=>w+': '+t;
const SHB=[-2,2,3.8,4.1];
function shutBlock(on){const i=AABB.indexOf(SHB);if(on&&i<0)AABB.push(SHB);if(!on&&i>=0)AABB.splice(i,1)}
function tween(fn,ms){return new Promise(r=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/ms);fn(k);k<1?requestAnimationFrame(s):r()})()})}
Object.assign(ZS,{NIGHT,D,nightClock,setClock,CINE,csleep,cineIn,cineOut,camTo,yawTo,yawFrom,cineAtuk,cineBath,sp,shutBlock,tween});
}
