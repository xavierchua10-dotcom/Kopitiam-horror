/* DAY 5 — the last orders. A calm shop, five goodbyes, Atuk, the driver's knock, and waking up. */
export default function install(G){
const {THREE,scene,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,FEET,shutter,
  $,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,pose,objT,setClock,setTime,applyLights,bulbSet,tapOff,lids,
  drawBoard,day1Props,shutBlock,M}=G;
const yawFrom=G.yawFrom;

/* three quiet lines on black before Day 5, so nobody has forgotten what Day 4 told them */
async function recap(){
  const o=document.createElement('div');o.style.cssText="position:fixed;inset:0;z-index:95;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;font-family:Georgia,'Times New Roman',serif;color:#e9e2dc;text-align:center;font-size:clamp(17px,3.2vw,27px);opacity:0;transition:opacity .6s;pointer-events:none";
  const L=['Four days ago, a lorry hit the kopitiam.','Seven people did not come home.','You did.'].map((t,i)=>{const p=document.createElement('div');p.textContent=t;p.style.cssText='opacity:0;transition:opacity 1.1s'+(i===2?';color:#f0c478':'');o.appendChild(p);return p});
  document.body.appendChild(o);o.style.opacity=1;
  await sleep(400);L[0].style.opacity=1;await sleep(1500);L[1].style.opacity=1;await sleep(1500);L[2].style.opacity=1;await sleep(2200);
  o.style.transition='opacity .9s';o.style.opacity=0;await sleep(950);o.remove()}
const card=async(h,sm,ms=2400)=>{const dc=$('dcard');dc.innerHTML=h+'<small>'+sm+'</small>';dc.style.opacity=1;await sleep(ms);dc.style.opacity=0};
const pace=(x,z,sp_=1.7)=>{const x0=P.x,z0=P.z,L=Math.hypot(x-x0,z-z0);if(L<.9)return Promise.resolve();let st=0;
  return tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(x-x0)*e;P.z=z0+(z-z0)*e;st++;EYE.y=1.6+Math.sin(performance.now()/110)*.035*Math.min(1,Math.min(k,1-k)*8);if(st%16===0)A.step()},Math.max(700,L/sp_*1000)).then(()=>{EYE.y=1.6})};
const fadeP=(c,a)=>{if(!c.userData.fm){c.userData.fm=[];c.traverse(o=>{if(o.isMesh&&o.material){o.material=o.material.clone();o.material.transparent=true;c.userData.fm.push(o.material)}})}c.userData.fm.forEach(m=>m.opacity=a)};
const turnTo=(g,ms)=>{const r0=g.rotation.y,dx=P.x-g.position.x,dz=P.z-g.position.z;let d=Math.atan2(dx,dz)-Math.PI-r0;d=Math.atan2(Math.sin(d),Math.cos(d));return tween(k=>{const e=k*k*(3-2*k);g.rotation.y=r0+d*e},ms)};

/* ---- a clean cast: no blood, no fading, just people ---- */
let CL=null,CA=null,cups=[];
function cast(){if(CL)return;const pp=G.person;
  CL=[pp(-3,-1.0,0,0x3b5a7a,0x1a1a1a,0xc9a27e,{sit:1,sleeve:1,f:{smile:1}}),pp(-3,-2.6,Math.PI,0x7a3b3b,0xb9b2c8,0xd8b08a,{sit:1,tudung:1,sarong:0x5a2a2a,f:{wrinkle:1,sides:1,brow:'#777',lash:1,lips:1,mouth:'#9a4a4a'}}),pp(-3,.4,Math.PI,0x4a6a3b,0x111111,0x8a5836,{sit:1,shorts:1,f:{smile:1}}),pp(-.7,-.9,Math.PI,0x6a5a3b,0x111111,0xc9a27e,{sit:1,f:{wrinkle:1}}),pp(-.7,.7,0,0x5a3b6a,0x3a2a1a,0xc9a27e,{sit:1,hairUp:1,long:1,sarong:0x2f2a3d,f:{smile:1,sides:1,lash:1,lips:1,mouth:'#c0485a'}})];
  CA=pp(3.9,3.5,1.0,0xf1efe6,0xe6e6e6,0xb89572,{vest:1,bot:0x6b6f76,shoe:0x6a4a2a,f:{glasses:1,wrinkle:1,sides:1,brow:'#d8d8d8',mouth:'#6a3a2a'}});
  CL.forEach((c,i)=>{c.position.set(HOME[i][0],0,HOME[i][1]);c.rotation.y=HOME[i][2];pose(c,0,'sit');c.visible=false});pose(CA,0,'stand');CA.visible=false}

/* ---------- opening: no beep, no smoke ---------- */
async function start(){
  G.busy=true;G.state='d5_intro';objT('');
  G.unwreck&&G.unwreck();G.goreVis&&G.goreVis(false);G.haze.style.opacity=0;G.haze.style.background='';
  G.FIG.visible=false;(G.d4meshes||[]).forEach(m=>m.visible=false);
  setTime('day');G.setLights(true);applyLights(1);bulbSet(1);tapOff();setClock('6:30 AM');
  shutter.position.y=3.6;shutBlock(false);drawBoard(1);day1Props(true);G.tvSet('off');
  CROWD.forEach(c=>c.visible=false);atuk.visible=false;FEET.visible=false;D.crowd=true;cast();
  window.__doorG.rotation.y=0;CINE.noclip=true;EYE.y=.62;P.x=14.5;P.z=17.0;P.yaw=0;P.pitch=1.1;P.tx=null;P.fy=null;lids(0,0);
  $('fade').style.transition='opacity 1s';$('fade').style.opacity=1;
  await recap();
  await G.dayCard(5,'5:48 PM',2800);
  await cineIn();
  $('fade').style.transition='opacity 1.8s';$('fade').style.opacity=0;await sleep(2000);
  await lids(.3,900);await lids(1,1400);
  await camTo(14.5,17.0,0,-.02,1000);
  await say('No beep. No smoke. Just morning.',2800);
  await say(sp('YOU','...It is so quiet. It is warm.'),2600);
  await Promise.all([tween(k=>{EYE.y=.62+(1.6-.62)*k},1200),camTo(13.1,18.2,Math.PI,0,1200)]);
  EYE.y=1.6;CINE.noclip=false;await cineOut();
  G.state='d5_go';objT('Go to the kopitiam');G.busy=false}

/* everyone in the shop keeps their eyes on you: only the HEAD turns, the body stays in its seat */
G.tick.push(dt=>{if(!CL||!/^d5_(go|serve)/.test(G.state))return;const f=Math.min(1,dt*3);
  for(const g of CL.concat([CA])){const h=g.userData&&g.userData.head;if(!h||!g.visible)continue;const dx=P.x-g.position.x,dz=P.z-g.position.z;
    let t=0;if(Math.hypot(dx,dz)<=9){t=Math.atan2(dx,dz)-Math.PI-g.rotation.y;t=Math.atan2(Math.sin(t),Math.cos(t));t=Math.max(-1.15,Math.min(1.15,t))}
    h.rotation.y+=(t-h.rotation.y)*f}});

/* ---------- the shop: calm ---------- */
WPS.d5_go={x:2.8,z:3.05,r:.6,go:1,fn:greet};
let ci=0;
async function greet(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await pace(2.95,3.05);
  await camTo(P.x,P.z,yawTo(-2.5,-.5),-.02,1100);
  await say('The shop is clean. Sunlight on the floor. Nobody is here.',3200);
  await say('Every cup, every chair, exactly where they left it.',3000);
  await camTo(P.x,P.z,0,0,700);
  songIn(.12);ci=0;placeRemains();G.state='d5_serve';setClock('7:15 AM');objT(LAST[0].obj);G.busy=false;await cineOut()}
let NEWS=[];
function placeRemains(){LAST.forEach(k=>cupMesh(k,k.cp));
  const T=THREE,np=new T.Mesh(new T.BoxGeometry(.3,.012,.22),new T.MeshBasicMaterial({color:0xe8e4d0}));np.position.set(4.12,1.04,1.1);np.rotation.y=.3;scene.add(np);cups.push(np);
  const gl=new T.Mesh(new T.BoxGeometry(.1,.012,.04),new T.MeshBasicMaterial({color:0x222222}));gl.position.set(4.12,1.055,1.1);gl.rotation.y=.3;scene.add(gl);cups.push(gl);NEWS=[np,gl]}

/* ---------- five last orders ---------- */
const CUP={tehc:[0xe6c8a0,.13],tarik:[0xd9b88a,.1],kopio:[0x2a1a10,.09],kopi:[0x2a1a10,.09],milo:[0x6a4a30,.13]};
const LAST=[
 {obj:'Look at Ah Seng\'s seat',m:[-2.15,-.85],c:0,pit:-.4,clk:'7:40 AM',cup:'tehc',cp:[-3.12,-1.5],it:'watch',nm:'AH SENG',
  L:[['AH SENG','"Boy. Teh-C peng. You already know how I take it, right?"'],['YOU','Cold, and you pretend you do not want sugar.'],
     ['AH SENG','"Ha! Eleven years, and nobody noticed. Only you."'],
     ['AH SENG','"That evening I was looking at my watch. 5:48. I thought, I will be late for nothing."'],
     ['AH SENG','"You made my mornings not so lonely, boy. Thank you."'],
     ['YOU','I do not want you to go, Ah Seng.'],
     ['AH SENG','"Do not cry. An old man like me has had enough time. Go and wake up. Live for me, yes?"']]},
 {obj:'Look at Mak Cik\'s seat',m:[-2.2,-2.6],c:1,pit:-.4,clk:'8:30 AM',cup:'tarik',cp:[-2.85,-2.1],it:'glass',nm:'MAK CIK',
  L:[['MAK CIK','"Boy! Teh tarik, nice and hot, like always."'],['YOU','Mak Cik, you say hot, then you blow on it for ten minutes.'],
     ['MAK CIK','"Hahaha! You remember. My own children do not remember how I take my tea."'],
     ['MAK CIK','"Every morning you ask, Mak Cik, have you eaten? Nobody asks me that at home, boy."'],
     ['MAK CIK','"That evening I ran out the back. I was not afraid for me. I was afraid you were still inside."'],
     ['YOU','I am sorry I could not carry you out.'],
     ['MAK CIK','"Oh, boy. You carried me every single morning. ...It is not hot anymore. Go home, sweetheart."']]},
 {obj:'Look at Raj\'s seat',m:[-2.15,.45],c:2,pit:-.4,clk:'9:20 AM',cup:'kopio',cp:[-3.0,.95],it:'shoe',nm:'RAJ',
  L:[['RAJ','"Bro! Black coffee, less sugar. Same as always."'],['YOU','Same as always, Raj. The fan is still running?'],
     ['RAJ','"Still running, thanks to you. Remember my first day? I was so nervous. You said, bro, just drink your kopi first."'],
     ['RAJ','"I got that job because of that morning. I only came for a coffee before work. I am glad it was yours."'],
     ['RAJ','"Hey. Tell my mum I had my kopi. Tell her I was happy. Okay, bro?"'],
     ['YOU','I kept your shoe, Raj.'],
     ['RAJ','"Haha, keep it! Walk a bit in my place. ...I am going home now."']]},
 {obj:'Look at Pak Hassan\'s seat',m:[.05,-.9],c:3,pit:-.3,clk:'10:10 AM',cup:'kopi',cp:[-.7,-.45],it:'page7',nm:'PAK HASSAN',
  L:[['PAK HASSAN','"Cucu. Kopi, roti bakar. Kurang butter, you know."'],['YOU','The doctor said less butter, Pak Hassan.'],
     ['PAK HASSAN','"Every morning you sit and listen to an old man talk about a book he never finishes. Who does that?"'],
     ['PAK HASSAN','"I turned page seven, finally. Nothing on it. Funny. All these years I was only afraid of a white page."'],
     ['PAK HASSAN','"You were sitting right beside me the whole time, cucu."'],
     ['YOU','I will read the next one for you.'],
     ['PAK HASSAN','"Read it loud. I will be listening. ...Thank you for all my mornings."']]},
 {obj:'Look at Mei Ling\'s seat',m:[.1,.75],c:4,pit:-.3,clk:'11:00 AM',cup:'milo',cp:[-.7,.25],it:'card',nm:'MEI LING',
  L:[['MEI LING','"Boy. One milo dinosaur. My daughter always asks if you put the extra milo on top."'],['YOU','Extra, always. She is turning twelve next week.'],
     ['MEI LING','"You are the only one who remembers. Next week. ...It was always next week."'],
     ['YOU','I will tell her happy birthday. I promise. I will find her.'],
     ['MEI LING','"Tell her mama was not angry that she was at school. Tell her mama only wanted one more milo with her."'],
     ['MEI LING','"Thank you for being kind to me, boy. Somebody is waiting for you too."'],
     ['MEI LING','"Go on. ...Wake up. Mama made it on time."']]}];
WPS.d5_serve={get x(){return LAST[Math.min(ci,LAST.length-1)].m[0]},get z(){return LAST[Math.min(ci,LAST.length-1)].m[1]},r:.65,go:1,get fn(){return serveRun}};
const ITM={watch:[0xe8e8e0,[.05,.015,.05]],glass:[0xe6c8a0,[.05,.1,.05]],shoe:[0x6a4a2a,[.11,.07,.26]],page7:[0xe8e4d0,[.2,.006,.28]],card:[0xf2d6e0,[.2,.008,.14]]};
function cupMesh(k,p){const [col,h]=CUP[k.cup],T=THREE;const m=new T.Mesh(new T.CylinderGeometry(.06,.05,h,10),new T.MeshLambertMaterial({color:col}));m.position.set(p[0],.78+h/2,p[1]);scene.add(m);cups.push(m);
  const [ic,sz]=ITM[k.it];const g=k.it==='watch'||k.it==='glass'?new T.CylinderGeometry(sz[0],sz[0],sz[1],10):new T.BoxGeometry(...sz);
  const it=new T.Mesh(g,new T.MeshBasicMaterial({color:ic}));it.position.set(p[0]+.22,.8+sz[1]/2,p[1]+.05);it.rotation.y=.5;scene.add(it);cups.push(it);k.itemMesh=it}
const REM=[
 [['AH SENG','"Boy. Teh-C peng. You already know how I take it, right?"'],['YOU','Cold. And he pretends he does not want sugar. Eleven years.'],[0,'His watch stopped at 5:48. You pick it up.']],
 [['MAK CIK','"Every morning you ask, Mak Cik, have you eaten?"'],['YOU','Nobody asked her that at home. I asked every morning.'],[0,'Her glass is still warm. You pick it up.']],
 [['RAJ','"Bro, just drink your kopi first."'],['YOU','His first day. He was so nervous.'],[0,'One shoe, left under the table. You pick it up.']],
 [['PAK HASSAN','"I turned page seven, finally. Nothing on it."'],['YOU','He was only ever afraid of a white page.'],[0,'The book lies open at page seven. It is blank. You pick it up.']],
 [['MEI LING','"My daughter always asks if you put the extra milo on top."'],['YOU','Her daughter turns twelve next week.'],[0,'A birthday card, not yet signed. You pick it up.']]];
async function serveRun(){if(G.busy||CINE.on)return;G.busy=true;const k=LAST[ci],R=REM[ci];A.click();await cineIn();
  await camTo(k.m[0],k.m[1],yawTo(k.cp[0],k.cp[1]),-.35,1000);
  handAct('reach',1300);await csleep(800);if(k.itemMesh)k.itemMesh.visible=false;A.tone(500,520,.15,.06,'sine');await csleep(500);
  for(const [nm,t] of R)await say(nm?sp(nm,t):t,Math.max(2600,Math.min(5000,t.length*62)));
  A.tone(660,330,1.4,.08,'sine');await csleep(900);
  ci++;setClock(k.clk);
  if(ci>=LAST.length){G.state='d5_door';setTime('dusk');applyLights(.7);setClock('5:40 PM');objT('Answer the knock');
    /* the shop empties. the shutter comes down by itself, and someone knocks. */
    await csleep(900);(A.shutter||A.scrape)();await tween(k=>{shutter.position.y=3.6-2.4*k},1800);shutBlock(true);
    await csleep(1000);for(let i=0;i<3;i++){A.knock();await csleep(1200)}
    objT('Answer the knock')}else objT(LAST[ci].obj);
  G.busy=false;await cineOut()}

/* ---------- Atuk, then the last knock ---------- */
WPS.d5_door={x:.3,z:2.4,r:.8,go:1,fn:atukLast};
async function atukLast(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(P.x,P.z,yawTo(0,4),.02,800);
  await say(sp('YOU','Someone is knocking. So softly.'),2400);
  await say('It is the same soft knock as every morning. Someone who is afraid to come in.',3600);
  await say(sp('YOU','...It is okay. Come in.'),2600);
  await camTo(P.x,P.z,yawTo(0,4),0,700);
  await tween(k=>{shutter.position.y=1.2+2.4*k},1900);(A.shutter||A.scrape)();shutBlock(false);
  /* the driver: not a shadow today. a tired ordinary man, holding his cap, head up, looking at you */
  const DR=G.person(-.2,5.8,0,0x56677a,0x1b1b1b,0xb08460,{bot:0x33343a,shoe:0x1e1e1e,f:{wrinkle:1,brow:'#111',mouth:'#7a4a3a'}});
  {const m=DR.userData.head.children[0].material.map,g=m.image.getContext('2d');
   g.fillStyle='rgba(60,40,55,.28)';g.fillRect(10,13,5,1);g.fillRect(18,13,5,1);
   g.fillStyle='rgba(205,230,255,.55)';g.fillRect(11,14,1,4);g.fillRect(20,14,1,5);m.needsUpdate=true}
  {const fo=DR.userData.aR.fo,cm=new THREE.MeshLambertMaterial({color:0x24344f}),cap=new THREE.Mesh(new THREE.CylinderGeometry(.1,.11,.07,12),cm);cap.position.set(0,-.3,.07);fo.add(cap);
   const br=new THREE.Mesh(new THREE.BoxGeometry(.13,.015,.09),cm);br.position.set(0,-.29,.16);fo.add(br)}
  DR.visible=true;G.pose(DR,0,'stand');DR.rotation.y=yawFrom(-.2,5.8,P.x,P.z);
  let drOn=true,drWalk=true;G.tick.push(dt=>{if(!drOn||drWalk)return;const u=DR.userData,t=performance.now()/1000;u.body.rotation.x=Math.sin(t*2.1)*.015+.02;u.head.rotation.x=.04+Math.sin(t*2.1+.6)*.02;u.aL.up.rotation.x=.05+Math.sin(t*4.2)*.015});
  await say('Dusk. A man stands in the doorway, holding his cap in his hands.',3200);
  {let ph=0,lz=DR.position.z,ls=0;
   await tween(k=>{const e=k*(2-k)*.35+k*.65;DR.position.z=5.8-2.0*e;DR.position.x=-.2-.1*e;DR.rotation.y=yawFrom(DR.position.x,DR.position.z,P.x,P.z);
     const d=Math.abs(lz-DR.position.z);lz=DR.position.z;ph+=d*3.3;G.pose(DR,ph,'walk');if(ph-ls>1.6){ls=ph;A.step&&A.step()}},3600)}
  G.pose(DR,0,'stand');drWalk=false;
  await camTo(P.x,P.z,yawTo(DR.position.x,DR.position.z),.08,700);
  const dm=t=>Math.max(2800,Math.min(6600,t.length*60)),dsay=t=>say(sp('DRIVER',t),dm(t)),ysay=t=>say(sp('YOU>DRIVER',t),Math.max(2200,t.length*70));
  await dsay('...I am sorry. I am so sorry, boy. I do not know how to say it enough.');
  await dsay('I was driving since four in the morning. Two jobs. Ice in the day, vegetables at night.');
  await dsay('My wife kept saying, abang, rest. But the school fees... and my little boy was turning seven that week.');
  await dsay('I promised I would come home early, just once.');
  await dsay('That evening the sun was in my eyes. I closed them for one second. Only one.');
  await dsay('When I opened them, I saw the shutter. I saw the lights inside. People drinking kopi.');
  await dsay('I stood on the brake with both my feet. It would not stop.');
  await dsay('I heard an old man calling, "Cucu... cucu..." Then the fire.');
  await dsay('I could not get out of the cabin. I sat there and listened, and I could do nothing.');
  await dsay('So every morning I come. I knock softly. I only want to wake you. Out of all of them, one must go home.');
  await csleep(700);
  await dsay('I do not ask you to forgive me. I only want you to know I am sorry. Every day. Every single day.');
  await csleep(900);
  await ysay('You were so tired.');
  await ysay('It was an accident. I know it was.');
  await ysay('...I forgive you.');
  A.tone(396,440,1.6,.1,'sine');G.SFX&&G.SFX.play('bell_low',{g:.6,wet:.5});
  await csleep(1200);
  await ysay('Go home to your boy. Tell him happy birthday.');
  const dfd=tween(k=>{fadeP(DR,1-k)},3600);
  await dsay('Thank you... thank you, boy. ...He will have his father tonight.');
  await dfd;DR.visible=false;drOn=false;
  /* he leaves his cap and keys behind */
  {const cm=new THREE.MeshLambertMaterial({color:0x24344f}),cap=new THREE.Mesh(new THREE.CylinderGeometry(.1,.11,.07,12),cm);cap.position.set(-.35,.04,3.85);scene.add(cap);cups.push(cap);
   const ky=new THREE.Mesh(new THREE.BoxGeometry(.08,.012,.14),new THREE.MeshBasicMaterial({color:0xb8b8b0}));ky.position.set(-.1,.01,3.95);ky.rotation.y=.6;scene.add(ky);cups.push(ky)}
  await csleep(700);
  await say('He left his cap and his lorry keys on the floor.',3200);
  await say('One more thing in the shop has not been touched.',2800);
  G.state='d5_atuk';objT("Go to Atuk's table");G.busy=false;await cineOut()}
WPS.d5_atuk={x:3.3,z:1.3,r:.7,go:1,fn:atukTable};
async function atukTable(){if(G.busy||CINE.on)return;G.busy=true;await cineIn();
  await camTo(P.x,P.z,-Math.PI/2,-.4,1100);handAct('reach',1300);await csleep(800);NEWS.forEach(m=>m.visible=false);A.tone(500,520,.15,.06,'sine');await csleep(500);
  await say(sp('ATUK','"Makan dulu, cucu."'),2600);
  await say(sp('YOU','He always said that first. Before anything else.'),3200);
  await say('His newspaper, folded at the same page. His glasses on top. You pick them up.',3600);
  await say(sp('ATUK','Go now, cucu. Wake up.'),3000);
  await say(sp('NURSE','...squeeze my hand.'),3000);
  /* the last thing you do in the dream: squeeze the hand (tap the button; it also goes on by itself after 25 s) */
  await new Promise(res=>{const b=document.createElement('button');b.textContent='Squeeze her hand';
    b.style.cssText='position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:70;padding:16px 30px;font:600 18px Georgia,serif;color:#f6efe0;background:rgba(40,12,10,.82);border:1px solid rgba(240,220,190,.55);border-radius:30px;letter-spacing:.5px;box-shadow:0 0 28px rgba(255,230,190,.35)';
    let done=0;const go=()=>{if(done)return;done=1;b.remove();A.tone(180,170,.5,.16,'sine');setTimeout(()=>A.tone(180,170,.5,.16,'sine'),420);res()};
    b.addEventListener('click',go);b.addEventListener('touchend',e=>{e.preventDefault();go()});document.body.appendChild(b);setTimeout(go,25000)});
  await csleep(900);
  /* the shop is empty. a bright light fills the open shutter; you walk into it and wake up */
  await csleep(1800);
  await say('The shop is empty now. Quiet. Warm.',3000);
  await camTo(P.x,P.z,yawTo(.1,6.5),.05,1500);
  const T=THREE,gc=document.createElement('canvas');gc.width=gc.height=128;{const x=gc.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,248,225,.7)');gr.addColorStop(1,'rgba(255,240,210,0)');x.fillStyle=gr;x.fillRect(0,0,128,128)}
  const gt=new T.CanvasTexture(gc),gs=new T.Sprite(new T.SpriteMaterial({map:gt,transparent:true,depthWrite:false,depthTest:false,fog:false,blending:T.AdditiveBlending,opacity:0}));
  gs.position.set(.1,1.5,6.4);gs.scale.set(.8,.8,1);gs.renderOrder=999;scene.add(gs);
  const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:59;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,#fffdf4 0%,rgba(255,250,235,.85) 35%,rgba(255,248,230,0) 78%)';ov.innerHTML='<div style="position:absolute;inset:0;background:#fffdf4;opacity:0"></div>';document.body.appendChild(ov);
  A.tone(396,528,3.2,.06,'sine');songTo(.3,3000);
  await tween(k=>{gs.material.opacity=k;gs.scale.set(.8+1.6*k,.8+2.2*k,1)},2600);
  await say('There is a light at the door. Soft, like the very first morning.',3400);
  await say(sp('YOU','...Okay.'),1800);
  /* you walk into it */
  const x0=P.x,z0=P.z;
  await tween(k=>{const e=k*k*(3-2*k);P.x=x0+(.1-x0)*e;P.z=z0+(5.6-z0)*e;EYE.y=1.6+Math.sin(performance.now()/120)*.03*(1-k);
    gs.scale.set(2.4+9*e,3+12*e,1);ov.style.opacity=Math.min(1,k*1.25);ov.firstChild.style.opacity=Math.max(0,(k-.6)/.4)},5200);
  A.tone(900,900,.14,.1,'sine');
  /* white */
  A.tone(900,900,.14,.1,'sine');
  const w=document.createElement('div');w.id='hosp';w.style.cssText='position:fixed;inset:0;z-index:60;background:#f4f7f9;opacity:0;transition:opacity 2s;pointer-events:none';
  document.body.appendChild(w);requestAnimationFrame(()=>w.style.opacity=1);
  scene.remove(gs);setTimeout(()=>ov.remove(),2400);
  await sleep(2300);
  await hospital(w);try{G.score.cue('end5')}catch(_){}
  $('endh').textContent='LAST ORDER';$('endp').textContent='Some goodbyes come too soon.';$('endl').textContent='If you are carrying one, talk to someone you trust.';
  $('end').style.display='flex';G.busy=false;G.state='end'}


/* ---------- the hospital: you wake up, your parents are there, the news is on ---------- */
let HX=40,HOSP=null,HTV=null;
function buildHospital(){if(HOSP)return;try{speechSynthesis.getVoices()}catch(e){}const T=THREE,S=scene,X=HX;HOSP={};
  const L=(c,o={})=>new T.MeshLambertMaterial(Object.assign({color:c},o));
  const bx=(w,h,d,m,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(X+x,y,z);S.add(q);return q};
  const mk=(W,H,draw)=>{const c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),W,H);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  bx(6,.05,7,L(0xc9d2cf),0,0,0);bx(6,.05,7,L(0xe8ecea),0,3,0);
  bx(6,3,.1,L(0xdfe6e2),0,1.5,-3.5);bx(.1,3,7,L(0xdfe6e2),-3,1.5,0);bx(.1,3,7,L(0xdfe6e2),3,1.5,0);bx(6,3,.1,L(0xdfe6e2),0,1.5,3.5);
  bx(6,.9,.12,L(0x9fc4b8),0,.45,-3.46);bx(.12,.9,7,L(0x9fc4b8),-2.96,.45,0);bx(.12,.9,7,L(0x9fc4b8),2.96,.45,0);
  const win=new T.Mesh(new T.PlaneGeometry(2.4,1.5),new T.MeshBasicMaterial({color:0xf4fbff}));win.position.set(X-2.93,1.7,-.4);win.rotation.y=Math.PI/2;S.add(win);
  const fr=L(0xb8b8b0);bx(.06,1.6,.06,fr,-2.92,1.7,-1.62);bx(.06,1.6,.06,fr,-2.92,1.7,.82);bx(.06,.06,2.5,fr,-2.92,2.47,-.4);bx(.06,.06,2.5,fr,-2.92,.93,-.4);bx(.06,1.5,.04,fr,-2.92,1.7,-.4);
  bx(1.1,.45,2.1,L(0x7f8a90),0,.3,-.2);bx(1.0,.12,2.0,L(0xffffff),0,.58,-.2);bx(1.0,.14,1.3,L(0xaed3e6),0,.68,.35);bx(.9,.1,.5,L(0xffffff),0,.7,-.95);
  bx(.04,.35,1.9,L(0xb9bec2),-.58,.78,-.2);bx(.04,.35,1.9,L(0xb9bec2),.58,.78,-.2);
  bx(.05,1.9,.05,L(0xaaaaaa),.95,.95,-1.15);bx(.14,.28,.05,L(0xdbe9ef),.95,1.75,-1.15);
  const mon=new T.Mesh(new T.PlaneGeometry(.7,.45),new T.MeshBasicMaterial({map:mk(128,80,(x,W,H)=>{x.fillStyle='#04120a';x.fillRect(0,0,W,H);x.strokeStyle='#31ff7a';x.lineWidth=2;x.beginPath();x.moveTo(0,50);for(let i=0;i<W;i++){const k=i%32;x.lineTo(i,k===10?18:k===12?64:50)}x.stroke();x.fillStyle='#31ff7a';x.font='bold 14px monospace';x.fillText('72',100,16)})}));mon.position.set(X-2.0,1.45,-3.05);mon.rotation.y=.35;S.add(mon);bx(.75,.5,.1,L(0x222428),-2.0,1.45,-3.12);
  /* the TV: three baked news stills (the wrecked shop, police tape, the seven bags) + a headline banner, slow push-in */
  HOSP.imgs=[0,1,2].map(i=>{const t=new T.TextureLoader().load('news'+i+'.jpg');t.colorSpace=T.SRGBColorSpace;return t});
  const HL=[['LORRY CRASHES INTO KOPITIAM','4 days ago · Jalan Besar'],['7 DEAD IN KOPITIAM CRASH','Owner, five customers and the driver'],['1 SURVIVOR: OWNER’S GRANDSON','Critical condition · pulled from the fire']];
  const bann=n=>mk(512,72,(x,W,H)=>{x.fillStyle='rgba(176,16,16,.94)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 15px sans-serif';x.fillText('BREAKING NEWS',14,20);x.font='bold 22px sans-serif';x.fillText(HL[n][0],14,46);x.font='15px sans-serif';x.fillText(HL[n][1],14,64);x.fillStyle='#fff';x.fillRect(W-84,8,76,19);x.fillStyle='#b01010';x.font='bold 12px sans-serif';x.fillText('FOOTAGE',W-76,22)});
  const tv=new T.Mesh(new T.PlaneGeometry(1.5,.85),new T.MeshBasicMaterial({map:HOSP.imgs[0],side:T.DoubleSide}));tv.position.set(X+2.84,1.9,-.5);tv.rotation.y=-Math.PI/2;S.add(tv);bx(.08,.95,1.6,L(0x111111),2.9,1.9,-.5);HTV=tv;
  const bn=new T.Mesh(new T.PlaneGeometry(1.5,.211),new T.MeshBasicMaterial({map:bann(0),transparent:true}));bn.position.set(X+2.835,1.9-.425+.1055,-.5);bn.rotation.y=-Math.PI/2;S.add(bn);
  HOSP.show=n=>{const t=HOSP.imgs[n];HTV.material.map=t;HTV.material.needsUpdate=true;bn.material.map=bann(n);bn.material.needsUpdate=true;
    const dx=[.03,-.03,0][n],dy=[.02,0,-.02][n];tween(k=>{const r=1-.16*k;t.repeat.set(r,r);t.offset.set((1-r)/2+dx*k,(1-r)/2+dy*k)},4400)};
  /* ward details: curtain, wall clock, get-well cards, bedside table with flowers + tissues, plant */
  {const cur=bx(.06,2.2,1.1,L(0x9ec0d6),-2.9,1.25,-1.55);bx(.06,.05,2.6,L(0xb8b8b0),-2.9,2.38,-.4);
   const ck=new T.Mesh(new T.CircleGeometry(.2,20),new T.MeshBasicMaterial({color:0xf5f5f0}));ck.position.set(X,2.35,-3.43);S.add(ck);bx(.02,.14,.01,L(0x111111),0,2.38,-3.42);bx(.1,.015,.01,L(0x111111),.04,2.35,-3.42);
   for(const [cx,cy,cc] of[[1.1,1.9,0xf7c6d0],[1.45,1.75,0xfff0b0],[1.8,1.95,0xc8e6f7]]){const cd=new T.Mesh(new T.PlaneGeometry(.26,.34),new T.MeshBasicMaterial({color:cc,side:T.DoubleSide}));cd.position.set(X+cx,cy,-3.44);S.add(cd)}
   bx(.6,.7,.5,L(0xcfd6d2),1.9,.35,-3.0);bx(.62,.03,.52,L(0xe9ece8),1.9,.715,-3.0);
   const vs=new T.Mesh(new T.CylinderGeometry(.06,.05,.2,10),new T.MeshLambertMaterial({color:0xdfeef5}));vs.position.set(X+1.9,.82,-3.0);S.add(vs);
   for(const [fx,fy,fc] of[[0,.1,0xe85a7a],[.05,.14,0xffd04a],[-.05,.13,0xffffff],[.02,.2,0xe85a7a]]){const fl=new T.Mesh(new T.SphereGeometry(.045,8,6),new T.MeshLambertMaterial({color:fc}));fl.position.set(X+1.9+fx,.92+fy,-3.0);S.add(fl)}
   bx(.12,.08,.1,L(0xffffff),2.1,.75,-2.85);
   const pot=new T.Mesh(new T.CylinderGeometry(.14,.1,.22,10),new T.MeshLambertMaterial({color:0xb9714f}));pot.position.set(X-2.5,.11,2.9);S.add(pot);
   for(let k=0;k<5;k++){const lf=new T.Mesh(new T.SphereGeometry(.13,8,6),new T.MeshLambertMaterial({color:0x3f8a4f}));lf.position.set(X-2.5+Math.sin(k*1.3)*.1,.38+k*.07,2.9+Math.cos(k*1.3)*.1);lf.scale.set(1,1.4,1);S.add(lf)}}
  const lg=new T.PointLight(0xfff2de,14,10,1.4);lg.position.set(X,2.7,0);S.add(lg);const l2=new T.PointLight(0xdfeeff,8,8,1.5);l2.position.set(X-2.3,1.7,-.4);S.add(l2);
  const pp=G.person;
  HOSP.mama=pp(X-.95,-1.3,0,0xc77a8a,0x1a1210,0xc9a27e,{long:true,bot:0x4a4a58});HOSP.papa=pp(X+.95,-1.5,0,0x4a6a8a,0x1a1a1a,0xc9a27e,{bot:0x2a2a30});
  HOSP.mama.visible=HOSP.papa.visible=true;pose(HOSP.mama,0,'stand');pose(HOSP.papa,0,'stand')}
G.tick.push(()=>{if(!HOSP)return;for(const g of[HOSP.mama,HOSP.papa]){const u=g.userData;let m=0;const tk=u.talk;if(tk){const t=(performance.now()-tk.t0)/1000;if(t>tk.end+.2)u.talk=null;else for(const [st,dd,a] of tk.syl){if(t>=st&&t<=st+dd){m=Math.sin((t-st)/dd*Math.PI)*a;break}}}if(u.live&&!tk){const t=performance.now()/1000;m=.12+.5*Math.abs(Math.sin(t*8.5+(g===HOSP.papa?1.7:0)))*(.6+.4*Math.sin(t*2.3))}u.mouth.visible=m>.08;u.mouth.scale.y=.08+m;u.mouth.scale.x=1.5-m*.3}});
G.d5parents=()=>HOSP&&[HOSP.mama,HOSP.papa];
/* real spoken voices (the phone's own text-to-speech); falls back to the old mumble if it has none */
function ttsOk(){return false;/* phone text-to-speech voice switched off: it sounded like a narrator */try{return !!window.speechSynthesis&&speechSynthesis.getVoices().some(v=>/^en/i.test(v.lang))}catch(e){return false}}
function ttsSay(g,txt,pitch,rate){return new Promise(res=>{let st=false,done=false;const end=()=>{if(done)return;done=true;if(g)g.userData.live=0;res(st)};
  try{const u=new SpeechSynthesisUtterance(txt);u.pitch=pitch;u.rate=rate;u.volume=1;
    const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));const pref=vs.find(v=>/en[-_](GB|AU|IN|SG|MY)/i.test(v.lang))||vs[0];if(pref){u.voice=pref;u.lang=pref.lang}
    u.onstart=()=>{st=true;if(g)g.userData.live=1};u.onend=end;u.onerror=end;speechSynthesis.speak(u);
    setTimeout(()=>{if(!st){try{speechSynthesis.cancel()}catch(e){}end()}},1800);setTimeout(end,12000)}catch(e){end()}})}
async function vsay(g,nm,txt,ms,pitch=1,rate=.9){
  if(!ttsOk())return say(sp(nm,txt),ms,g);
  const subs=say(sp(nm,txt),ms);const spoken=ttsSay(g,txt,pitch,rate);
  const ok=await spoken;await subs;if(!ok&&g){}}
/* the hospital song: fades in as you wake, fades out into the end card */
let SONG=null;
function songIn(vol=.18){try{if(SONG&&!SONG.paused){songTo(vol,3000);return}if(!SONG){SONG=new Audio('./sfx/forgotten_memories.mp3');SONG.preload='auto'}SONG.loop=true;SONG.currentTime=0;__aud.set(SONG,0);const p=SONG.play();if(p&&p.catch)p.catch(()=>{});const t0=performance.now();const f=()=>{if(!SONG)return;const k=Math.min(1,(performance.now()-t0)/4000);__aud.set(SONG,vol*k);if(k<1&&!SONG.paused)requestAnimationFrame(f)};f()}catch(e){}}
function songTo(v,ms){try{if(!SONG)return;const v0=__aud.get(SONG),t0=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms);__aud.set(SONG,v0+(v-v0)*k);if(k<1&&!SONG.paused)requestAnimationFrame(f)};f()}catch(e){}}
function songOut(ms){try{if(!SONG)return;const v0=__aud.get(SONG),t0=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms);__aud.set(SONG,v0*(1-k));if(k<1)requestAnimationFrame(f);else SONG.pause()};f()}catch(e){}}
async function hospital(w){
  buildHospital();const c=$('c'),X=HX;if(!CINE.on)await cineIn();   /* no walking in the hospital */
  HOSP.mama.userData.f0=215;HOSP.papa.userData.f0=105;const MA=HOSP.mama,PA=HOSP.papa;
  setTime('day');applyLights(1);bulbSet(1);scene.fog.density=.003;CINE.noclip=true;
  for(const [m,x,z] of[[HOSP.mama,X-.75,-1.9],[HOSP.papa,X+.85,-2.0]]){m.position.set(x,0,z);m.rotation.y=G.yawFrom(x,z,X,-.8);m.userData.head.rotation.x=.3}
  P.x=X;P.z=-.8;P.yaw=0;P.pitch=.6;EYE.y=1.0;
  /* straight to it: darkness, a faint monitor beep, then you blink your eyes open and Mama and Papa are right there */
  c.style.filter='blur(7px) brightness(1.1)';lids(0,0);
  w.style.transition='opacity 1.2s';w.style.opacity=0;
  let bp=true;(async()=>{while(bp){A.tone(900,900,.1,.07,'sine');await sleep(1100)}})();
  await sleep(2200);
  await lids(.3,700);await sleep(350);await lids(0,240);await sleep(550);
  tween(k=>{c.style.filter=`blur(${7*(1-k)}px) brightness(1.1)`;P.pitch=.6-.12*k},2600);
  await lids(1,1300);
  songIn();bp=false;
  const sw=(t,ms)=>say(t,ms);
  await vsay(MA,'MAMA','My love...? Can you hear Mama?',3000,1.3,.88);
  await vsay(PA,'PAPA','He is awake. Look... he is really awake.',3200,.65,.85);
  await vsay(MA,'MAMA','Four days. You slept four days, my love.',3200,1.3,.88);
  await sw(sp('YOU','...Mama?'),2000);
  await vsay(MA,'MAMA','Shh. Do not talk. Mama is here. Papa is here.',3200,1.3,.85);
  await sw(sp('YOU','Atuk...?'),2200);
  await csleep(900);
  await sw('Mama does not answer. She only holds your hand tighter.',3400);
  /* the TV */
  w.remove();c.style.filter='';HOSP.papa.position.set(X+.5,0,-3.0);
  await camTo(X+1.1,-.5,G.yawFrom(X+1.1,-.5,X+3,-.5),.5,2600);
  HOSP.show(0);A.tone(300,300,.05,.05,'square');
  await vsay(null,'NEWS','Four days ago, a lorry lost control and crashed into a kopitiam on Jalan Besar.',4200,1,1);
  HOSP.show(1);await vsay(null,'NEWS','Seven people died: the owner, five customers, and the lorry driver.',4000,1,1);
  HOSP.show(2);await vsay(null,'NEWS','The owner’s grandson was pulled from the fire. He is the only survivor.',4200,1,1);
  await csleep(900);
  HOSP.papa.position.set(X+.85,0,-2.0);await camTo(X,-.8,G.yawFrom(X,-.8,X-.75,-1.9),.42,1800);
  await say(sp('YOU','...I was there.'),2400);
  songTo(.45,2800);await vsay(MA,'MAMA','You were. And you came back to us, my love. That is enough.',3600,1.3,.85);
  await csleep(900);
  songOut(3000);$('fade').style.transition='opacity 2.8s';$('fade').style.opacity=1;await sleep(3200);
  scene.fog.density=.012;CINE.noclip=false;EYE.y=1.6;await cineOut()}
G.d5hospital=async()=>{const w=document.createElement('div');w.id='hosp';w.style.cssText='position:fixed;inset:0;z-index:60;background:#f4f7f9;opacity:1;pointer-events:none';document.body.appendChild(w);G.busy=true;
  await hospital(w);try{G.score.cue('end5')}catch(_){}$('endh').textContent='LAST ORDER';$('endp').textContent='Some goodbyes come too soon.';$('endl').innerHTML='If you are carrying one, talk to someone you trust.<br><span style="font-size:11px;opacity:.7">Music: “Forgotten Memories”</span>';$('end').style.display='flex';G.busy=false;G.state='end'};
G.day5=start}
