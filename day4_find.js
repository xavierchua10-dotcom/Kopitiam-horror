/* day4_find.js — part of the game (Day 4, installed by day4.js; shares one object with the other Day 4 parts) */
export default function install(S){
const {G}=S;
const {THREE,scene,P,EYE,A,CINE,WPS,atuk,CROWD,$,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,pose,objT,setClock,applyLights,tapOn,tapOff,yawFrom,pace,RED,setWreck,buildRed,FIRE,mkFire,start,turnTo,beepQuiet}=S;
/* ---------- the walk back through the dark, and the search ---------- */
S.RB=0;let fx=0;
const ROUTE2=[[13.1,20.8],[6.5,20.8],[6.1,17.4],[6.1,15.4],[5.6,13.0],[.9,6.8],[.6,4.4]];
WPS.d4_back={get x(){return ROUTE2[Math.min(S.RB,ROUTE2.length-1)][0]},get z(){return ROUTE2[Math.min(S.RB,ROUTE2.length-1)][1]},r:.95,get fn(){return backStep}};
function backStep(){S.RB++;if(S.RB===5){say(sp('ATUK','...Cucu... help me...'),1800)}
  if(S.RB>=ROUTE2.length){G.state='d4_find';ci2=0;setClock('3:40 AM');startFind()}}
const items={};S.SM=null;
function mkSmoke(){if(S.SM)return;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(44,38,35,.7)');gr.addColorStop(1,'rgba(44,38,35,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
  const tx=new THREE.CanvasTexture(c);S.SM=[];for(let i=0;i<14;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,fog:false}));sp.position.set(-4+Math.random()*8,2.1+Math.random()*.9,-3+Math.random()*6.5);sp.scale.set(3.6,3.2,1);sp.visible=false;scene.add(sp);S.SM.push(sp)}}
const fadeP=(c,a)=>{if(!c.userData.fm){c.userData.fm=[];c.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.transparent=true;c.userData.fm.push(o.material)}})}c.userData.fm.forEach(m=>m.opacity=a)};
const SPOT=[[3.7,.9,-3.4],[-3.2,.8,-2.4],[-1.4,.7,3.4]];   /* only three flames: kitchen door, back corner, shutter edge. the rest is smoke and glow */

/* ---- black burn marks: soot above and beside each of the three flames, scorched floor under them ---- */
S.SOOT=null;
function mkSoot(){if(S.SOOT){S.SOOT.visible=true;return}const T=THREE;S.SOOT=new T.Group();scene.add(S.SOOT);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const cv=document.createElement('canvas');cv.width=128;cv.height=192;{const x=cv.getContext('2d'),W=128,H=192;const g=x.createRadialGradient(W/2,H*.88,4,W/2,H*.5,H*.62);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.5,'rgba(8,5,4,.78)');g.addColorStop(1,'rgba(8,5,4,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    for(let i=0;i<40;i++){x.fillStyle=`rgba(0,0,0,${rnd(.2,.5)})`;x.fillRect(rnd(20,W-20),rnd(10,H*.8),rnd(2,5),rnd(18,70))}}
  const st=new T.CanvasTexture(cv);st.colorSpace=T.SRGBColorSpace;
  const fv=document.createElement('canvas');fv.width=fv.height=128;{const x=fv.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,60);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(.6,'rgba(10,6,4,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
  const ft=new T.CanvasTexture(fv);
  const mat=t=>new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const ms=[];scene.traverse(q=>{if(q.isMesh&&q.visible&&q.parent!==RED&&!q.material.transparent&&!q.userData.noSoot&&(q.geometry.type==='PlaneGeometry'||q.geometry.type==='BoxGeometry'))ms.push(q)});
  const rc=new T.Raycaster();
  const place=(p,n,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),mat(st));m.position.copy(p).addScaledVector(n,.03);m.lookAt(p.clone().add(n));S.SOOT.add(m)};
  const cast=(o,d)=>{const dir=new T.Vector3(...d);rc.set(new T.Vector3(...o),dir);const h=rc.intersectObjects(ms,false).find(i=>i.distance>.05);if(!h)return null;const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(dir)>0)n.negate();return{p:h.point,n,d:h.distance}};
  SPOT.forEach(f=>{
    for(const d of[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0]]){const h=cast([f[0],1,f[2]],d);if(h&&h.d<4.5)place(h.p,h.n,2.2,3.2)}
    const up=cast([f[0],1.2,f[2]],[0,1,0]);if(up&&up.d<4){const m=new T.Mesh(new T.PlaneGeometry(3.2,3.2),mat(st));m.position.copy(up.p);m.position.y-=.03;m.rotation.x=Math.PI/2;S.SOOT.add(m)}
    const fl=new T.Mesh(new T.PlaneGeometry(2.6,2.6),mat(ft));fl.rotation.x=-Math.PI/2;fl.position.set(f[0],.02,f[2]);S.SOOT.add(fl)})}
S.FL2=null;S.fogD0=null;S.fogC0=null;
G.tick.push(()=>{if(G.state==='d4_find'){try{(G.DOORS||[]).forEach(d=>{if(Math.abs(d.g.rotation.y-d.open)>.05)d.g.rotation.y=d.open})}catch(_){}}
  else if(G.state==='d4_crowbar'||G.state==='d4_pry'){try{(G.DOORS||[]).forEach(d=>{const df=d.open-d.g.rotation.y;if(Math.abs(df)>.02)d.g.rotation.y+=df*.12})}catch(_){}}});   /* the back doors swing open for the trip to the bins (they used to look shut while you walked through) */
let strobeDark=false;
G.tick.push(()=>{if(!S.FL2)return;const on=!strobeDark&&!S.inFootage&&(G.state==='d4_find'||G.state==='d4_driver'||G.state==='d4_atuk'||G.state==='d4_look'||G.state==='d4_crowbar'||G.state==='d4_pry'),t=performance.now()/1000;
  S.FL2.forEach((l,i)=>{l.intensity=on?24+Math.sin(t*11+i*2)*5+Math.sin(t*27+i)*3:0;
    /* the one fire light follows you into the store room and the back lane so the people there can be seen */
    const tx=P.x>5.2&&P.z<-3?7.2:P.x<-2.6&&P.z<-4.6?-3.2:0,ty=tx?1.8:1.6,tz=tx>0?-6.6:tx<0?-5.2:-.8,k=.06;
    l.position.x+=(tx-l.position.x)*k;l.position.y+=(ty-l.position.y)*k;l.position.z+=(tz-l.position.z)*k})});
async function startFind(){G.busy=true;await cineIn();
  mkSmoke();S.SM.forEach(s=>s.visible=true);
  FIRE.forEach(f=>f.visible=false);SPOT.forEach((p,i)=>{const f=FIRE[i];f.position.set(p[0],p[1]+.6,p[2]);f.visible=true});
  if(!S.FL2){const l=new THREE.PointLight(0xff6a1c,0,11,1.5);l.position.set(0,1.6,-.8);scene.add(l);S.FL2=[l]}
  if(S.fogD0===null){S.fogD0=scene.fog.density;S.fogC0=scene.fog.color.getHex()}
  G.haze.style.background='radial-gradient(ellipse at 50% 58%,rgba(255,120,50,.08) 0%,rgba(46,22,14,.74) 100%)';
  applyLights(.1);scene.fog.density=S.fogD0*1.1;scene.fog.color.set(0x140b08);   /* dark brown air, orange only near the flames */
  drvOn=false;drvAt=0;drvWait=0;drvRev=false;G.FIG.visible=false;
  CROWD.forEach(c=>c.visible=false);   /* you cannot reach them tonight: only their voices (the five are found on Day 5) */
  mkSoot();
  try{(G.DOORS||[]).forEach(d=>{d.g.rotation.y=d.open});G.laneDoor&&G.laneDoor(true)}catch(_){}
  tapOn();
  cueI=setInterval(cue,1300);
  atuk.visible=true;atuk.position.set(3.9,0,3.5);atuk.rotation.y=1.0;fadeP(atuk,.7);
  fx=setInterval(()=>A.nz(.14,2800+Math.random()*1500,1800,.06,'highpass'),380);
  await camTo(.6,2.9,yawFrom(.6,2.9,-2,-.5),-.05,1200);
  await say('Smoke. Small fires. Nobody is sitting where they were.',3000);
  await say(sp('YOU','Where are you...? Where did you go?'),2400);
  /* voices from every corner: you run to each one and find only smoke */
  A.tone(380,300,.9,.09,'triangle');await csleep(500);A.tone(260,220,.7,.09,'sawtooth');await csleep(500);A.nz(.6,5000,3000,.08,'highpass');
  await say('A voice, far off. Then another. From every corner of the shop.',3200);
  await camTo(-.6,2.5,yawFrom(-.6,2.5,-4,-3),-.05,1100);
  await say(sp('YOU','I am coming! Where are you?'),2200);
  await camTo(-3.2,-3.4,yawFrom(-3.2,-3.4,-4.2,-6),-.05,1500);
  await say('Only smoke. The voices are gone.',2600);
  await say(sp('YOU','I cannot reach them. I cannot reach any of them.'),3000);
  setClock('3:52 AM');
  clearInterval(cueI);
  G.state='d4_driver';objT('Someone is crying behind you');driverSpawn();
  await csleep(300);G.busy=false;await cineOut()}
let ci2=0,cueI=0;
const cue=()=>{const k=FIND[Math.min(ci2,FIND.length-1)],c=CROWD[k.c];if(G.state!=='d4_find'||!c.visible)return;const d=Math.hypot(P.x-c.position.x,P.z-c.position.z),v=Math.max(0,1-d/16);if(v<.03)return;const q=.2*v+.03;
  if(k.cue==='tick'){A.tone(2200,1800,.03,q,'square');setTimeout(()=>A.tone(2200,1800,.03,q,'square'),500)}
  else if(k.cue==='cry'){A.tone(380,300,.9,q*.8,'triangle')}
  else if(k.cue==='call'){A.tone(260,220,.7,q*.9,'sawtooth')}
  else if(k.cue==='page'){A.nz(.35,3000,2400,q*.8,'highpass')}
  else if(k.cue==='tap'){A.nz(.6,5000,3000,q,'highpass')}};
const FIND=[
 {obj:'Someone is reading in the smoke',cue:'page',m:[-.05,-.9],c:3,pos:[-.7,-.9,Math.PI,'sit'],pit:-.3,it:'page7',name:'PAK HASSAN',lines:['"Cucu... page seven. I finally turned it. You always asked what I was reading."','"Take it. Now you can read the next one for me."']},
 {obj:'A watch is ticking in the corner',cue:'tick',m:[-4.0,-2.3],c:0,pos:[-4.25,-3.3,0,'stand'],pit:-.3,it:'watch',name:'AH SENG',lines:['"Boy... always so cold. Teh-C peng. You still remember my kopi, right?"','"My watch. Keep it. It was always tired."']},
 {obj:'Someone is crying in the store room',cue:'cry',m:[-3.3,-5.2],c:4,pos:[-3.75,-6.4,G.yawFrom(-3.75,-6.4,-3.3,-5.2),'stand'],pit:-.1,it:'card',name:'MEI LING',lines:['"Boy, I must go home. Tell my daughter... happy birthday. You always ask about her, thank you."','"Next week. I know it was never next week."']},
 {obj:'Someone is calling from the back lane',cue:'call',m:[7.2,-5.6],c:1,pos:[8.4,-7.5,G.yawFrom(8.4,-7.5,7.2,-5.6),'stand'],pit:-.25,it:'glass',name:'MAK CIK',lines:['"Boy... it is still hot. I ran out the back. I knew you would come, same as you always bring my tea."','"It is not so hot now."']},
 {obj:'The tap is running in the toilet',cue:'tap',m:[-7.7,2.45],c:2,pos:[-8.7,3.2,Math.PI/2,'stand'],pit:-.25,it:'shoe',name:'RAJ',lines:['"Bro... I stopped looking for my shoe. You fixed my fan, you could fix this too. Ha."','"Keep this one. I will not need it."']}];
G.d4items=[];G.d4meshes=[];G.d4street=()=>{applyLights(.1);G.haze.style.background='radial-gradient(ellipse at 50% 55%,rgba(255,110,40,.1) 0%,rgba(110,18,10,.6) 100%)';mkFire();[[-1.4,1.4,4.6,0],[1.5,1.2,4.7,1],[0,2.4,4.3,2]].forEach(([x,y,z,i])=>{const f=FIRE[i];f.position.set(x,y,z);f.visible=true})};G.d4wreck=()=>{G.details();G.gore();buildRed();RED.visible=true;G.goreVis&&G.goreVis(true);setWreck(true)};G.d4find=()=>{ci2=0;mkFire();return startFind()};G.d4driver=async()=>{ci2=0;mkFire();await startFind();ci2=FIND.length;G.state='d4_driver';objT('Someone is crying behind you');driverSpawn()};
WPS.d4_find={get x(){return FIND[Math.min(ci2,FIND.length-1)].m[0]},get z(){return FIND[Math.min(ci2,FIND.length-1)].m[1]},r:.65,go:1,get fn(){return findRun}};
function itemMesh(k,p){const T=THREE;let m;
  if(k==='watch'){m=new T.Mesh(new T.CylinderGeometry(.05,.05,.015,12),new T.MeshBasicMaterial({color:0xd8d8d0}))}
  else if(k==='glass'){m=new T.Mesh(new T.CylinderGeometry(.045,.035,.11,10),new T.MeshBasicMaterial({color:0xe6c8a0}))}
  else if(k==='page7'){m=new T.Mesh(new T.BoxGeometry(.2,.006,.28),new T.MeshBasicMaterial({color:0xe8e4d0}))}
  else if(k==='shoe'){m=new T.Mesh(new T.BoxGeometry(.11,.07,.26),new T.MeshBasicMaterial({color:0x6a4a2a}))}
  else{m=new T.Mesh(new T.BoxGeometry(.2,.008,.14),new T.MeshBasicMaterial({color:0xf2d6e0}))}
  m.position.set(p[0]+.3,p[1]+.05,p[2]+.1);m.rotation.y=Math.random()*3;scene.add(m);return m}
G.d4strobe=()=>{strobed=false;return strobe()};
/* ---- the strobe: after the second person, the lights flash dark/lit ~1.2 times a second for a few seconds. In each dark beat the people still in the room quietly step closer and turn to face you; when it ends they are back in their seats. (never white, never faster than 3 Hz) ---- */
let strobed=false;
async function strobe(){
  if(strobed||G.state!=='d4_find')return;strobed=true;G.busy=true;
  const live=CROWD.filter(c=>c.visible);
  const sv=live.map(c=>({c,p:c.position.clone(),r:c.rotation.y,m:c.userData.mode||'stand'}));
  const fv=FIRE.map(f=>f.visible);
  const sfx=(n,o)=>{try{if(G.SFX&&G.SFX.has(n))G.SFX.play(n,o)}catch(_){}};
  const am=scene.children.find(o=>o.isAmbientLight),am0=am&&am.intensity;
  await say('...The lights are buzzing.',1800);
  A.nz(.5,2600,1800,.05,'highpass');
  const dist=[2.7,2.1,1.6,1.15];
  for(let n=0;n<dist.length;n++){
    /* dark beat: nearly black, and they move */
    strobeDark=true;applyLights(0);if(am)am.intensity=.2;FIRE.forEach(f=>f.visible=false);
    sfx('switch',{g:.6});A.nz(.12,3000,2000,.09,'highpass');
    const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
    live.forEach((c,j)=>{const a=(j-(live.length-1)/2)*.6,cs=Math.cos(a),sn=Math.sin(a),dx=fx*cs-fz*sn,dz=fx*sn+fz*cs;
      c.position.set(P.x+dx*dist[n],0,P.z+dz*dist[n]);c.rotation.y=Math.atan2(-dx,-dz)+Math.PI;pose(c,0,'stand')});
    await csleep(300);
    /* lit beat */
    strobeDark=false;applyLights(.1);if(am)am.intensity=am0;FIRE.forEach((f,i)=>f.visible=fv[i]);
    sfx('switch',{g:.5});
    await csleep(480)}
  /* the end: lights stay on, everyone is back in their seat as if nothing happened */
  strobeDark=true;applyLights(0);if(am)am.intensity=.2;FIRE.forEach(f=>f.visible=false);await csleep(450);
  sv.forEach(s=>{s.c.position.copy(s.p);s.c.rotation.y=s.r;pose(s.c,0,s.m)});
  strobeDark=false;applyLights(.1);if(am)am.intensity=am0;FIRE.forEach((f,i)=>f.visible=fv[i]);
  await csleep(1300);await say('...Did they move?',2200);
  G.busy=false}
async function findRun(){if(G.busy||CINE.on)return;G.busy=true;const k=FIND[ci2],c=CROWD[k.c];A.click();await cineIn();
  await camTo(k.m[0],k.m[1],yawTo(c.position.x,c.position.z),-.02,900);
  await turnTo(c,1500);
  await camTo(k.m[0],k.m[1],yawTo(c.position.x,c.position.z),k.pit,600);
  A.tone(300,200,.4,.06,'sine');
  await say(sp(k.name,k.lines[0]),Math.max(3000,Math.min(6000,k.lines[0].length*65)));
  await say(sp('YOU','I am here. I am here.'),1800);
  await say(sp(k.name,k.lines[1]),3200);
  await say(sp('YOU',({page7:'I will read it, Pak Hassan.',watch:'I will keep it, Ah Seng.',card:'I will tell her. I promise.',glass:'I will keep it, Mak Cik.',shoe:'I will keep it, Raj.'})[k.it]||'I will keep it.'),2400);
  await say('You touch their hand. It is warm, and then it is not there.',3000);
  const o=itemMesh(k.it,[c.position.x,0,c.position.z]);G.d4items.push(k.it);G.d4meshes.push(o);
  await tween(k=>{fadeP(c,.7*(1-k))},2400);c.visible=false;A.tone(500,200,.9,.08,'sine');
  await csleep(600);await say('They left something behind.',2200);
  await camTo(k.m[0],k.m[1],yawTo(c.position.x,c.position.z),-.02,500);
  ci2++;setClock(['3:52 AM','4:03 AM','4:15 AM','4:26 AM','4:41 AM'][ci2-1]);try{G.score.cue('found',ci2)}catch(_){}
  if(ci2>=FIND.length){G.state='d4_driver';objT('Someone is crying behind you');driverSpawn()}else objT(FIND[ci2].obj);
  G.busy=false;await cineOut();if(ci2===2&&!strobed)strobe()}

/* ---- Day 4: the driver stalks the search in free roam. Closer after every person you find, and only ever moved while you are not looking. After the fifth he stands in the hall with his back to you; go to him and he turns round. ---- */
let drvOn=false,drvAt=0,drvWait=0,drvRev=false,drvCry=0,DRV=null;
const DSTAGE=[null,[-2.6,-3.7],[.2,-1.5],[1.8,.9],[-.6,2.4]];
const gaze=(x,z,lim=.6)=>{let b=Math.atan2(-(x-P.x),-(z-P.z))-P.yaw;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));return b<lim};
function mkDriver(){if(DRV)return;const T=THREE,F=G.FIG,K=0x050506;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const mk=(W,H,draw)=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  const burn=(x,W,H,base,rawN,bloodN)=>{x.fillStyle=base;x.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){x.fillStyle=`rgba(6,3,2,${rnd(.25,.6)})`;x.beginPath();x.ellipse(rnd(0,W),rnd(0,H),rnd(4,18),rnd(3,12),rnd(0,3),0,6.3);x.fill()}
    for(let i=0;i<rawN;i++){x.fillStyle=`rgba(${rnd(110,150)|0},${rnd(18,40)|0},14,${rnd(.5,.85)})`;x.beginPath();x.ellipse(rnd(0,W),rnd(0,H),rnd(5,16),rnd(4,12),rnd(0,3),0,6.3);x.fill()}
    for(let i=0;i<bloodN;i++){const bx=rnd(0,W),by=rnd(0,H*.7),l=rnd(10,H*.5);x.fillStyle='rgba(125,10,14,.95)';x.fillRect(bx,by,rnd(3,6),l);x.beginPath();x.arc(bx+1,by+l,3,0,6.3);x.fill()}};
  const clothT=mk(128,128,(x,W,H)=>{burn(x,W,H,'#34302e',6,18);for(let i=0;i<8;i++){x.fillStyle='rgba(130,12,16,.9)';x.beginPath();x.ellipse(rnd(0,W),rnd(0,H),rnd(10,24),rnd(8,20),0,0,6.3);x.fill()}});
  const rawT=mk(128,128,(x,W,H)=>{x.fillStyle='#5a1410';x.fillRect(0,0,W,H);for(let i=0;i<70;i++){const c=Math.random();x.fillStyle=c<.35?`rgba(18,6,4,${rnd(.5,.9)})`:c<.8?`rgba(${rnd(120,170)|0},${rnd(16,34)|0},14,${rnd(.5,.9)})`:`rgba(215,200,170,${rnd(.4,.8)})`;x.beginPath();x.ellipse(rnd(0,W),rnd(0,H),rnd(3,14),rnd(2,10),rnd(0,3),0,6.3);x.fill()}for(let i=0;i<10;i++){x.fillStyle='rgba(120,8,12,.95)';x.fillRect(rnd(0,W),rnd(0,H*.6),3,rnd(20,60))}});
  const decal=mk(128,160,(x,W,H)=>{x.clearRect(0,0,W,H);
    const g=x.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.52);g.addColorStop(0,'rgba(70,36,28,1)');g.addColorStop(.75,'rgba(52,28,22,.97)');g.addColorStop(1,'rgba(52,28,22,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    for(let i=0;i<20;i++){x.fillStyle=`rgba(6,3,2,${rnd(.35,.7)})`;x.beginPath();x.ellipse(rnd(16,W-16),rnd(16,H-16),rnd(4,13),rnd(3,10),rnd(0,3),0,6.3);x.fill()}
    x.fillStyle='rgba(135,22,18,.97)';x.beginPath();x.moveTo(W*.5,H*.12);x.quadraticCurveTo(W*.95,H*.25,W*.88,H*.7);x.quadraticCurveTo(W*.7,H*.95,W*.5,H*.86);x.quadraticCurveTo(W*.58,H*.5,W*.5,H*.12);x.fill();
    for(let i=0;i<26;i++){x.fillStyle=Math.random()<.5?'rgba(40,6,6,.7)':'rgba(170,36,26,.7)';x.beginPath();x.ellipse(rnd(W*.55,W*.85),rnd(H*.2,H*.8),rnd(2,7),rnd(2,6),0,0,6.3);x.fill()}
    x.fillStyle='rgba(222,210,182,.95)';x.beginPath();x.ellipse(W*.72,H*.55,11,15,.3,0,6.3);x.fill();x.fillStyle='rgba(150,130,100,.7)';x.beginPath();x.ellipse(W*.74,H*.6,5,8,.3,0,6.3);x.fill();
    x.fillStyle='rgba(120,16,14,.9)';x.beginPath();x.ellipse(W*.28,H*.26,16,10,0,0,6.3);x.fill();
    x.fillStyle='rgba(5,2,2,.98)';for(const q of[-1,1]){x.beginPath();x.ellipse(W/2+q*22,H*.42,15,12,0,0,6.3);x.fill()}
    x.fillStyle='rgba(150,12,16,.97)';for(const q of[-1,1]){for(let k=0;k<4;k++)x.fillRect(W/2+q*22+k*4-7,H*.47,3.6,rnd(34,70))}
    x.fillStyle='rgba(6,2,2,.99)';x.beginPath();x.ellipse(W/2,H*.78,19,13,0,0,6.3);x.fill();
    x.fillStyle='rgba(230,222,196,.95)';for(let k=-3;k<=3;k++)x.fillRect(W/2+k*5-1.5,H*.7,3.4,7);
    x.fillStyle='rgba(150,12,16,.97)';x.fillRect(W/2-13,H*.84,4,34);x.fillRect(W/2+6,H*.84,4,48);x.fillRect(W/2-3,H*.86,3,26)});
  DRV=new T.Group();DRV.visible=false;scene.add(DRV);
  const pm=G.person(0,0,Math.PI,K,K,K,{bot:K,shoe:K,f:{}});scene.remove(pm);DRV.add(pm);pm.position.set(0,0,0);pm.rotation.y=Math.PI;pm.visible=true;pm.scale.setScalar(1.04);
  const u=pm.userData,head=u.head;
  pm.traverse(o=>{if(!o.isMesh||!o.material)return;
    let inHead=false;for(let p=o.parent;p;p=p.parent)if(p===head){inHead=true;break}
    if(inHead){o.material=new T.MeshLambertMaterial({color:inHead&&o.geometry.parameters&&o.geometry.parameters.radius===.17?0x34201a:0x0c0807});return}
    if(o.parent===u.aL.fo||o.parent===u.aR.fo)o.material=new T.MeshLambertMaterial({map:rawT});
    else o.material=new T.MeshLambertMaterial({map:clothT})});
  const dp=new T.Mesh(new T.PlaneGeometry(.3,.37),new T.MeshBasicMaterial({map:decal,transparent:true,depthWrite:false}));dp.position.set(0,-.005,.1715);head.add(dp);
  const wm=new T.MeshBasicMaterial({color:0xf2f0e6,fog:false});
  for(const q of[-1,1]){const e=new T.Mesh(new T.PlaneGeometry(.045,.05),wm);e.position.set(q*.065,.02,.176);head.add(e)}
  G.pose(pm,0,'stand');head.rotation.x=-.12}
function driverSpawn(){const F=G.FIG;F.position.set(-5.4,0,2.5);F.rotation.y=Math.PI/2;F.userData.sit=false;F.userData.up=false;F.userData.hunch=true;F.visible=true;drvOn=true;drvRev=false;drvCry=.8;try{G.AMB.duck(3000)}catch(_){}A.tone(48,40,2.4,.14,'sine')}
WPS.d4_driver={x:-6.5,z:2.5,r:.7,go:1,fn:()=>driverReveal()};
async function driverReveal(){if(drvRev||G.state!=='d4_driver')return;drvRev=true;mkDriver();const F=G.FIG;
  DRV.position.set(F.position.x,0,F.position.z);DRV.rotation.y=F.rotation.y;F.visible=false;F.userData.hunch=false;DRV.visible=true;
  try{G.AMB.duck(5000)}catch(_){}A.tone(46,36,2.8,.16,'sine');
  const y0=F.rotation.y,y1=Math.atan2(P.x-F.position.x,P.z-F.position.z),d=Math.atan2(Math.sin(y1-y0),Math.cos(y1-y0));
  await tween(k=>{DRV.rotation.y=y0+d*k*k*(3-2*k)},1400);
  await csleep(600);
  await say(sp('DRIVER','...sorry.'),2600);
  await csleep(900);
  DRV.visible=false;A.tone(90,40,.5,.2,'sine');drvOn=false;
  await csleep(1400);
  G.state='d4_atuk';objT('Find Atuk');drvRev=false}
G.tick.push(dt=>{const F=G.FIG;if(!F)return;
  if(G.state==='d4_driver'&&drvOn&&!drvRev&&!CINE.on){
    drvCry-=dt;if(drvCry<0){drvCry=2.2+Math.random()*1.4;A.tone(190+Math.random()*50,140,.9,.05,'sine')}
    if(Math.hypot(P.x-F.position.x,P.z-F.position.z)<1.7)driverReveal();return}
  if(G.state!=='d4_find'||CINE.on||G.busy||ci2<1)return;
  const st=DSTAGE[Math.min(ci2,4)];
  if(drvAt!==ci2){
    /* only ever moved while neither the old nor the new place is in front of you */
    drvWait+=dt;
    if(drvWait>10||(!gaze(st[0],st[1])&&(!F.visible||!gaze(F.position.x,F.position.z)))){
      F.position.set(st[0],0,st[1]);F.userData.sit=false;F.userData.hunch=false;F.userData.up=false;F.visible=true;drvAt=ci2;drvWait=0;drvCry=1;drvOn=true;
      if(ci2===1){try{G.AMB.duck(2500)}catch(_){}A.tone(48,40,2.2,.12,'sine')}}
    return}
  if(!F.visible)return;
  F.rotation.y=Math.atan2(P.x-F.position.x,P.z-F.position.z);
  drvCry-=dt;if(drvCry<0){drvCry=2.6+Math.random()*1.6;A.tone(190+Math.random()*50,140,.9,.035,'sine')}
  /* walk right up to it and it is simply gone; it comes back, closer, after the next person */
  if(Math.hypot(P.x-F.position.x,P.z-F.position.z)<1.7)F.visible=false});
WPS.d4_atuk={x:2.8,z:3.05,r:.7,go:1,fn:atukEnd};
async function atukEnd(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();G.FIG.visible=false;
  await pace(2.9,3.0,1.4);await camTo(P.x,P.z,yawTo(atuk.position.x,atuk.position.z),.02,900);
  await say(sp('ATUK','Enough, cucu. That is enough.'),2400);
  await say(sp('YOU','Atuk... I cannot wake up.'),2400);
  await say(sp('ATUK','Not yet.'),2000);
  await say(sp('YOU','What am I missing?'),2000);
  await csleep(900);
  await say(sp('ATUK','There is still one more. Tomorrow. Open the shutter and look around.'),3600);
  await say(sp('ATUK','Atuk is always with you.'),2400);
  await tween(k=>{fadeP(atuk,.7*(1-k*.8))},2600);
  /* the fires sink, the shop goes quiet, just the beep */
  clearInterval(fx);clearInterval(cueI);tapOff();await tween(k=>{FIRE.forEach(f=>f.scale.set(1.9*(1-k*.5),3*(1-k*.5),1))},1400);
  $('fade').style.transition='opacity 2.4s';$('fade').style.opacity=1;await sleep(2800);
  FIRE.forEach(f=>f.visible=false);S.SM&&S.SM.forEach(s=>s.visible=false);S.SOOT&&(S.SOOT.visible=false);if(S.fogD0!==null){scene.fog.density=S.fogD0;scene.fog.color.setHex(S.fogC0)}
  beepQuiet();await sleep(3200);S.beepSoft=false;
  CINE.noclip=false;EYE.y=1.6;await cineOut();
  if(G.day5){G.busy=false;G.state='d5_intro';G.day5();return}
  $('endh').textContent='END OF DAY 4';$('endp').textContent='"Still one more. Tomorrow."';$('endl').textContent='Kopitiam Horror · Day 5 is coming';
  $('end').style.display='flex';G.busy=false;G.state='end'}

G.day4=start
Object.assign(S,{mkSmoke,SPOT,mkSoot});
}
