/* hall.js — the dark hallway behind the house door: a short walk-and-notice scene (no items, no knocking).
   You walk a hallway that keeps looping. Three things in it are wrong. Look at each one until it sinks in. Then the door at the end lets you through. */
export default function install(G){
const {THREE:T,scene,P,EYE,A,AABB,$,sleep,say,sp}=G;
let FIG=null,ON=false,prevState=null,old=[],made=null,spot=[0,0,0],gz=[0,0,0],loops=0,stage=0,figOn=false,done=null;
const ox=60,oz=60;

function build(){
  if(made)return made;
  const g=new T.Group();g.position.set(ox,0,oz);scene.add(g);
  const tex=(base,st)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);x.fillStyle=st;for(let i=0;i<256;i+=32)x.fillRect(i,0,10,256);for(let i=0;i<90;i++){x.fillStyle='rgba(30,18,6,'+(Math.random()*.3)+')';x.beginPath();x.arc(Math.random()*256,Math.random()*256,Math.random()*22,0,7);x.fill()}const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t};
  const wt=tex('#6f5b3e','rgba(0,0,0,.14)');wt.repeat.set(2,1);
  const WM=new T.MeshLambertMaterial({map:wt}),FM=new T.MeshLambertMaterial({color:0x2c1d12}),CM=new T.MeshLambertMaterial({color:0x2a2620}),BM=new T.MeshLambertMaterial({color:0x2a1a10});
  const box=(w,h,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);(p||g).add(o);return o};
  const H=2.7;
  box(.1,H,6,WM,-.9,H/2,-3);box(.1,H,4,WM,-.9,H/2,-10);box(.1,H,12,WM,.9,H/2,-6);
  box(1.8,H,.1,WM,0,H/2,0);box(1.8,H,.1,WM,0,H/2,-12);
  box(4.1,H,.1,WM,-2.95,H/2,-6);box(4.1,H,.1,WM,-2.95,H/2,-8);box(.1,H,2,WM,-5,H/2,-7);
  box(1.8,.04,12,FM,0,0,-6);box(4.1,.04,2,FM,-2.95,0,-7);box(1.8,.04,12,CM,0,H,-6);box(4.1,.04,2,CM,-2.95,H,-7);
  box(.04,.14,12,BM,.86,.07,-6);box(.04,.14,6,BM,-.86,.07,-3);box(.04,.14,4,BM,-.86,.07,-10);
  const door=box(1,2.1,.06,new T.MeshLambertMaterial({color:0x3a2014}),0,1.05,-11.93);
  box(1.16,.07,.08,BM,0,2.14,-11.93);box(.07,2.1,.08,BM,-.55,1.05,-11.93);box(.07,2.1,.08,BM,.55,1.05,-11.93);
  const strip=box(.06,.04,.9,new T.MeshBasicMaterial({color:0xff3a1a}),0,.03,-11.86);strip.scale.set(14,1,1);
  /* wallpaper frames (plain) */
  const fr=(x,y,z,w,h,c)=>{box(.04,h,w,BM,x,y,z);box(.02,h-.08,w-.08,new T.MeshLambertMaterial({color:c}),x+(x<0?.02:-.02),y,z)};
  fr(.86,1.5,-4.1,.4,.5,0x39332c);fr(-.86,1.5,-1.6,.45,.6,0x403830);fr(-.86,1.5,-4.6,.55,.45,0x2e2a24);fr(.86,1.5,-9.2,.45,.6,0x453a2e);fr(.86,1.5,-2.2,.5,.65,0x4a3f33);
  /* the three wrong things */
  const cv2=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  /* 1: a photo whose face has been turned away */
  const ph=cv2(128,160,(x,w,h)=>{x.fillStyle='#b9ad92';x.fillRect(0,0,w,h);x.fillStyle='#3a3126';x.fillRect(10,10,w-20,h-20);x.fillStyle='#8f836c';x.fillRect(16,16,w-32,h-32);
    x.fillStyle='#2a241b';for(const px of[46,82]){x.beginPath();x.arc(px,62,13,0,7);x.fill();x.fillRect(px-17,78,34,60)}x.fillStyle='#e8dfc8';x.beginPath();x.arc(64,60,9,0,7);x.fill();x.strokeStyle='#5a1a12';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(53,52+i*3.5);x.lineTo(75,57+i*3.5-5);x.stroke()}});
  const phm=new T.Mesh(new T.PlaneGeometry(.42,.52),new T.MeshBasicMaterial({map:ph,color:0x998f7c}));phm.position.set(-.83,1.5,-3.3);phm.rotation.y=Math.PI/2;g.add(phm);box(.03,.6,.5,BM,-.87,1.5,-3.3);
  /* 2: a clock whose hands run backwards */
  const cc=cv2(128,128,(x)=>{x.fillStyle='#d8cfb4';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#222';x.lineWidth=5;x.stroke();x.lineWidth=3;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(64+Math.sin(a)*50,64-Math.cos(a)*50);x.lineTo(64+Math.sin(a)*56,64-Math.cos(a)*56);x.stroke()}});
  const ck=new T.Group();ck.position.set(.84,1.75,-7);ck.rotation.y=-Math.PI/2;g.add(ck);
  ck.add(new T.Mesh(new T.CircleGeometry(.24,24),new T.MeshBasicMaterial({map:cc,color:0xaaa08c})));
  const hh=new T.Mesh(new T.BoxGeometry(.012,.12,.002),new T.MeshBasicMaterial({color:0x151515})),mh=new T.Mesh(new T.BoxGeometry(.008,.19,.002),new T.MeshBasicMaterial({color:0x151515}));
  hh.geometry.translate(0,.06,0);mh.geometry.translate(0,.095,0);hh.position.z=mh.position.z=.003;ck.add(hh,mh);
  /* 3: a calendar at the end of the side passage, every day crossed out */
  const cal=cv2(128,160,(x,w,h)=>{x.fillStyle='#d9d1bb';x.fillRect(0,0,w,h);x.fillStyle='#8a2418';x.fillRect(0,0,w,30);x.fillStyle='#f0e8d4';x.font='bold 20px sans-serif';x.fillText('DEC',40,22);x.fillStyle='#2a241b';x.font='13px sans-serif';
    for(let i=0;i<30;i++){const cx=10+(i%7)*17,cy=48+Math.floor(i/7)*22;x.fillStyle='#2a241b';x.fillText(String(i+1),cx,cy);x.strokeStyle='#6b1a12';x.lineWidth=2;if(i<3){x.beginPath();x.moveTo(cx-1,cy-11);x.lineTo(cx+13,cy+2);x.moveTo(cx+13,cy-11);x.lineTo(cx-1,cy+2);x.stroke()}else if(i===3){x.lineWidth=3;x.beginPath();x.arc(cx+6,cy-4,11,0,7);x.stroke()}}});
  const calm=new T.Mesh(new T.PlaneGeometry(.45,.56),new T.MeshBasicMaterial({map:cal,color:0x9a917e}));calm.position.set(-4.94,1.5,-7);calm.rotation.y=Math.PI/2;g.add(calm);
  /* bulbs + lights (ours only; the real ones are hidden while we are here) */
  const bl=[];const bulb=(z,c,i)=>{const b=new T.Mesh(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:c}));b.position.set(0,2.3,z);g.add(b);box(.01,.4,.01,BM,0,2.5,z);const l=new T.PointLight(c,i,7,1.6);l.position.set(ox,2.2,oz+z);scene.add(l);bl.push({b,l,i,c});return l};
  bulb(-2.6,0xffc27a,5);bulb(-7,0xffc27a,5);
  const rl=new T.PointLight(0xff3a1a,0,4,1.5);rl.position.set(ox,.5,oz-11.2);scene.add(rl);
  const am=new T.AmbientLight(0x30384e,.28);scene.add(am);
  /* walls for walking (world coords) */
  const W=[[ox-.95,ox-.85,oz-6,oz],[ox-.95,ox-.85,oz-12,oz-8],[ox+.85,ox+.95,oz-12,oz],[ox-.9,ox+.9,oz-.05,oz+.05],[ox-.9,ox+.9,oz-12.05,oz-11.95],
    [ox-5,ox-.9,oz-6.05,oz-5.95],[ox-5,ox-.9,oz-8.05,oz-7.95],[ox-5.05,ox-4.95,oz-8,oz-6]];
  made={g,bl,rl,am,ck,hh,mh,strip,W,door}
  return made}

const fwd=()=>({x:-Math.sin(P.yaw),z:-Math.cos(P.yaw)});
const SPOTS=[[ox-.8,1.5,oz-3.3],[ox+.8,1.75,oz-7],[ox-4.9,1.5,oz-7]];
const LINES=['That photo... one face has been scratched out.','The clock ran backwards. Now it has stopped. 5:48.','Three days crossed out. Tomorrow is circled.'];

async function run(){
  FIG=G.FIG||{visible:false,position:new T.Vector3(),rotation:{y:0},userData:{}};const m=build();ON=true;spot=[0,0,0];gz=[0,0,0];loops=0;figOn=false;
  old=[];scene.traverse(l=>{if(l.isLight&&l.visible){old.push(l);l.visible=false}});
  m.bl.forEach(o=>{o.l.visible=true;o.l.intensity=o.i;o.b.material.color.setHex(o.c)});m.rl.visible=true;m.rl.intensity=1.1;m.am.visible=true;
  m.W.forEach(w=>AABB.push(w));
  const bg=scene.background.getHex(),fd=scene.fog.density,fc=scene.fog.color.getHex();
  scene.fog.density=.07;scene.fog.color.setHex(0x0a0806);scene.background.setHex(0x0a0806);
  prevState=G.state;G.busy=true;G.state='hall';$('fade').style.transition='none';$('fade').style.opacity=1;
  P.x=ox;P.z=oz-.8;P.yaw=0;P.pitch=0;EYE.y=1.6;await sleep(600);
  $('fade').style.transition='opacity 1.6s';$('fade').style.opacity=0;await sleep(900);
  G.busy=false;
  say(sp('YOU','This is not my house.'),2600);await sleep(2800);
  say('The door has closed behind me. The hallway only goes one way.',3200);
  /* the loop + noticing, driven by the tick below */
  await new Promise(r=>{done=r});
  /* back to normal */
  ON=false;m.W.forEach(w=>{const i=AABB.indexOf(w);if(i>=0)AABB.splice(i,1)});
  m.bl.forEach(o=>o.l.visible=false);m.rl.visible=false;m.am.visible=false;FIG.visible=false;
  old.forEach(l=>l.visible=true);G.state=prevState;scene.fog.density=fd;scene.fog.color.setHex(fc);scene.background.setHex(bg);
}

/* a quick cut back to the start of the hallway */
async function loopBack(msg){
  G.busy=true;const f=$('fade');f.style.transition='opacity .25s';f.style.opacity=1;await sleep(320);
  P.x=ox;P.z=oz-.8;P.yaw=0;P.pitch=0;loops++;
  const m=made;m.bl.forEach(o=>{o.l.intensity=o.i*Math.max(.35,1-loops*.12)});
  await sleep(250);f.style.transition='opacity .6s';f.style.opacity=0;G.busy=false;if(msg)say(msg,2600)}

async function finale(){
  const m=made;G.busy=false;stage=3;
  /* lights die one by one in the dark */
  await sleep(600);for(let i=0;i<5;i++){m.bl.forEach(o=>{o.l.intensity=(i%2)?o.i*.7:0;o.b.material.color.setHex((i%2)?o.c:0x1a120a)});await sleep(110+i*40)}
  m.bl.forEach(o=>{o.l.intensity=0;o.b.material.color.setHex(0x1a120a)});m.rl.intensity=2.4;
  say('The hallway is quiet now. The red light under the door is the only thing left.',3200);
  figOn=true;FIG.position.set(ox,0,oz-9.6);FIG.rotation.y=G.yawFrom?G.yawFrom(ox,oz-9.6,ox,oz):Math.PI;FIG.userData.stand=true;FIG.visible=false;
  /* it shows once the player walks far enough in */
}

function tick(dt){
  if(!ON||!made)return;const m=made;
  /* clock hands run backwards until you notice them */
  if(!spot[1]){m.mh.rotation.z+=dt*5;m.hh.rotation.z+=dt*.42}else{m.mh.rotation.z=-5.027;m.hh.rotation.z=-3.037}
  /* a slow bulb sway so the hallway feels alive */
  const t=performance.now()/1000;if(stage<3)m.bl.forEach((o,i)=>{o.l.intensity=o.i*Math.max(.35,1-loops*.12)*(.92+.08*Math.sin(t*(7+i*3)))});
  if(G.busy)return;
  const f=fwd();
  for(let k=0;k<3;k++){if(spot[k])continue;const dx=SPOTS[k][0]-P.x,dz=SPOTS[k][2]-P.z,d=Math.hypot(dx,dz);
    if(d<3.4&&(dx*f.x+dz*f.z)/d>.92){gz[k]+=dt;if(gz[k]>1.1){spot[k]=1;A.sting&&A.sting();say(sp('YOU',LINES[k]),3000);
        if(spot[0]&&spot[1]&&spot[2])setTimeout(finale,3300)}}else gz[k]=Math.max(0,gz[k]-dt*2)}
  /* walking to the end before you have seen everything: the hallway starts again */
  if(stage<3&&P.z<oz-10.4&&!G.busy){loopBack(loops<1?'The hallway starts again. Something in here is wrong.':'Again. Look more carefully.')}
  /* the figure steps out of the dark when you come closer */
  if(stage===3&&figOn&&P.z<oz-6.2&&Math.abs(P.x-ox)<.8){figOn=false;scare()}
}
async function scare(){
  G.busy=true;const m=made;
  m.rl.intensity=0;m.bl.forEach(o=>o.l.intensity=0);await sleep(700);
  FIG.visible=true;FIG.position.set(ox,0,oz-8.2);FIG.rotation.y=G.yawFrom?G.yawFrom(ox,oz-8.2,P.x,P.z):Math.PI;
  A.sting&&A.sting();m.bl.forEach(o=>{o.l.intensity=o.i*.55;o.b.material.color.setHex(o.c)});
  P.yaw=0;P.pitch=-.02;await sleep(1500);
  m.bl.forEach(o=>o.l.intensity=0);m.rl.intensity=0;await sleep(900);FIG.visible=false;
  m.rl.intensity=2.4;const f=$('fade');
  say(sp('YOU','...Nobody is there. The door is open.'),2800);await sleep(900);G.busy=false;
  const door=m.door;door.rotation.y=-1.2;door.position.x=-.45;door.position.z=-11.55;
  stage=4;
  const chk=setInterval(()=>{if(P.z<oz-11){clearInterval(chk);G.busy=true;f.style.transition='opacity 1.4s';f.style.opacity=1;setTimeout(()=>{if(done){const r=done;done=null;r()}},1700)}},120)}

G.tick.push(tick);
G.hall=async function(o){
  await run();
  if(o&&o.embedded)return;
  $('endh').textContent='THE HALLWAY';$('endp').textContent='You looked, and the hallway let you through.';$('endl').textContent='Kopitiam Horror · test scene';
  $('end').style.display='flex';G.busy=false;G.state='end'};
}
