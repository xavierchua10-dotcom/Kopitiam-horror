/* people.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,scene,box,AABB,tm,lm}=ZS;
/* ---------- Atuk's table + people (hidden until the story uses them) ---------- */
box(1.2,.06,.8,tm,3.9,.75,2.9);for(const dx of[-.52,.52])for(const dz of[-.32,.32])box(.06,.75,.06,lm,3.9+dx,.37,2.9+dz);
AABB.push([3.25,4.55,2.45,3.35]);
function faceTex(o){const ct=document.createElement('canvas');ct.width=64;ct.height=32;const c=ct.getContext('2d');c.fillStyle=o.skin;c.fillRect(0,0,64,32);
  const cx=16;c.fillStyle=o.hair;c.fillRect(0,0,64,6);if(o.sides){c.fillRect(cx-13,0,5,15);c.fillRect(cx+8,0,5,15);c.fillRect(32,0,32,22)}else{c.fillRect(32,0,32,18)}
  c.fillStyle=o.brow;c.fillRect(cx-7,9,5,1);c.fillRect(cx+2,9,5,1);
  c.fillStyle='#fff';c.fillRect(cx-6,11,4,2);c.fillRect(cx+2,11,4,2);c.fillStyle='#161616';c.fillRect(cx-5,11,2,2);c.fillRect(cx+3,11,2,2);
  if(o.glasses){c.fillStyle='#2a2a2a';c.fillRect(cx-8,10,7,1);c.fillRect(cx+1,10,7,1);c.fillRect(cx-8,14,7,1);c.fillRect(cx+1,14,7,1);c.fillRect(cx-8,10,1,5);c.fillRect(cx-2,10,1,5);c.fillRect(cx+1,10,1,5);c.fillRect(cx+7,10,1,5);c.fillRect(cx-1,11,2,1)}
  c.fillStyle='rgba(110,65,45,.5)';c.fillRect(cx-1,14,2,3);c.fillStyle=o.mouth||'#6a3028';c.fillRect(cx-3,20,6,1);if(o.smile){c.fillRect(cx-4,19,1,1);c.fillRect(cx+3,19,1,1)}
  if(o.lash){c.fillStyle='#161616';c.fillRect(cx-7,10,6,1);c.fillRect(cx+1,10,6,1);c.fillRect(cx-8,11,1,1);c.fillRect(cx+7,11,1,1);c.fillRect(cx-8,10,1,1);c.fillRect(cx+7,10,1,1)}
  if(o.lips){c.fillStyle=o.mouth||'#b0404a';c.fillRect(cx-3,19,6,3);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(cx-1,19,2,1)}
  if(o.wrinkle){c.fillStyle='rgba(90,60,40,.45)';c.fillRect(cx-8,16,2,1);c.fillRect(cx+6,16,2,1);c.fillRect(cx-5,7,10,1)}
  c.fillStyle='rgba(200,110,90,.25)';c.fillRect(cx-8,16,3,2);c.fillRect(cx+5,16,3,2);
  const t=new THREE.CanvasTexture(ct);t.magFilter=t.minFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;return t}
const nsph=(r,m,x,y,z,p,sx=1,sy=1,sz=1,ws=9,hs=7)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,Math.max(ws,16),Math.max(hs,11)),m);s.position.set(x,y,z);s.scale.set(sx,sy,sz);p.add(s);return s};
const ncyl=(rt,rb,h,m,x,y,z,p,seg=8)=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,Math.max(seg,16)),m);s.position.set(x,y,z);p.add(s);return s};
const NM=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c},o));
/* ---- character polish: cloth folds, collar/buttons/cuffs/belt, eye shine, hair sheen, soft foot shadow (skipped for the black figure and the driver) ---- */
let FABT=null,SKNT=null,FSHT=null;const PSH={};
function polishPerson(P_,shirt,skin,hair,o){try{const T=THREE;
  if(!FABT){const rnd=(a,b)=>a+Math.random()*(b-a);
    let c=document.createElement('canvas');c.width=c.height=128;let x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#bdbdbd');x.fillStyle=gr;x.fillRect(0,0,128,128);
    for(let i=0;i<14;i++){x.strokeStyle='rgba(0,0,0,'+rnd(.03,.08)+')';x.lineWidth=rnd(1,3);x.beginPath();const px=rnd(0,128),py=rnd(0,128);x.moveTo(px,py);x.quadraticCurveTo(px+rnd(-18,18),py+rnd(10,30),px+rnd(-14,14),py+rnd(30,60));x.stroke()}
    for(let i=0;i<400;i++){x.fillStyle='rgba('+(Math.random()<.5?0:255)+','+(Math.random()<.5?0:255)+','+(Math.random()<.5?0:255)+',.035)';x.fillRect(rnd(0,128),rnd(0,128),1,1)}
    FABT=new T.CanvasTexture(c);FABT.colorSpace=T.SRGBColorSpace;FABT.wrapS=FABT.wrapT=T.RepeatWrapping;FABT.userData.cloth=1;
    c=document.createElement('canvas');c.width=c.height=64;x=c.getContext('2d');const g2=x.createLinearGradient(0,0,0,64);g2.addColorStop(0,'#ffffff');g2.addColorStop(1,'#cfcfcf');x.fillStyle=g2;x.fillRect(0,0,64,64);SKNT=new T.CanvasTexture(c);SKNT.colorSpace=T.SRGBColorSpace;SKNT.userData.cloth=1;
    c=document.createElement('canvas');c.width=c.height=64;x=c.getContext('2d');const g3=x.createRadialGradient(32,32,2,32,32,32);g3.addColorStop(0,'rgba(0,0,0,.5)');g3.addColorStop(.6,'rgba(0,0,0,.22)');g3.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g3;x.fillRect(0,0,64,64);FSHT=new T.CanvasTexture(c);
    PSH.collarG=new T.TorusGeometry(.095,.02,6,12);PSH.btnG=new T.SphereGeometry(.014,5,4);PSH.cuffG=new T.CylinderGeometry(.068,.068,.035,8);PSH.buckG=new T.BoxGeometry(.06,.045,.02);PSH.soleG=new T.BoxGeometry(.11,.025,.25);PSH.eyeG=new T.SphereGeometry(.0075,5,4);
    PSH.btnM=new T.MeshLambertMaterial({color:0xe8e2d0});PSH.buckM=new T.MeshLambertMaterial({color:0xcaa84a});PSH.soleM=new T.MeshLambertMaterial({color:0x3a352f});PSH.eyeM=new T.MeshBasicMaterial({color:0xffffff});
    PSH.shG=new T.PlaneGeometry(.95,.7);PSH.shM=new T.MeshBasicMaterial({map:FSHT,transparent:true,depthWrite:false})}
  const {body,head,L,R,aL,aR,top,bot,sk,hm}=P_;
  top.map=FABT;bot.map=FABT;sk.map=SKNT;
  const dark=new T.MeshLambertMaterial({color:new T.Color(shirt).multiplyScalar(.7)});
  const add=(geo,m,p,par,rot)=>{const q=new T.Mesh(geo,m);q.position.set(p[0],p[1],p[2]);if(rot)q.rotation.set(rot[0],rot[1],rot[2]);par.add(q);return q};
  if(!o.vest&&!o.sarong){const cl=add(PSH.collarG,dark,[0,1.53,0],body,[Math.PI/2.2,0,0]);cl.scale.set(1,.8,1);for(let i=0;i<3;i++)add(PSH.btnG,PSH.btnM,[0,1.32-i*.13,.166],body)}
  add(PSH.buckG,PSH.buckM,[0,.89,.162],body);
  if(o.sleeve!==0){add(PSH.cuffG,dark,[0,-.2,0],aL.fo);add(PSH.cuffG,dark,[0,-.2,0],aR.fo)}
  add(PSH.soleG,PSH.soleM,[0,-.43,.07],L.sh);add(PSH.soleG,PSH.soleM,[0,-.43,.07],R.sh);
// eye shine removed (Build 269)
  //for(const q of[-1,1])add(PSH.eyeG,PSH.eyeM,[q*.05,.036,.1695],head);
  if(!o.tudung&&!o.long){const hs=new T.Mesh(new T.SphereGeometry(.178,10,5,0,6.283,0,.9),new T.MeshLambertMaterial({color:new T.Color(hair).multiplyScalar(1.5)}));hs.position.set(0,.05,-.03);hs.scale.set(1,.86,1.03);hs.material.transparent=true;hs.material.opacity=.35;head.add(hs)}
  const sh=new T.Mesh(PSH.shG,PSH.shM);sh.rotation.x=-Math.PI/2;sh.position.y=.055;sh.userData.footShadow=1;body.parent.add(sh)
}catch(e){console.warn('polish',e)}}
function person(x,z,rot,shirt,hair=0x222222,skin=0xc9a27e,o={}){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
  const inner=new THREE.Group();inner.rotation.y=Math.PI;g.add(inner);const body=new THREE.Group();inner.add(body);
  const sk=NM(skin),top=NM(shirt),bot=NM(o.bot||0x2a2a30),shoe=NM(o.shoe||0x222222),hm=NM(hair);
  const legM=o.shorts?sk:bot;
  const leg=sx=>{const th=new THREE.Group();th.position.set(sx,.86,0);body.add(th);nsph(.1,legM,0,0,0,th);ncyl(.1,.078,.4,legM,0,-.2,0,th,7);
    const sh=new THREE.Group();sh.position.y=-.4;th.add(sh);nsph(.078,legM,0,0,0,sh);ncyl(.078,.062,.4,legM,0,-.2,0,sh,7);nsph(.075,shoe,0,-.41,.05,sh,1,.6,1.8);
    if(o.shorts)ncyl(.108,.1,.38,bot,0,-.19,0,th,7);return{th,sh}};
  const L=leg(-.1),R=leg(.1);
  if(o.sarong){ncyl(.21,.31,.5,NM(o.sarong),0,.62,0,body,10).scale.z=.85;ncyl(.215,.215,.05,NM(0x2a2a2a),0,.87,0,body,10).scale.z=.8}
  else{nsph(.21,bot,0,.86,0,body,1,.6,.78);ncyl(.2,.2,.05,NM(0x1c1c1c),0,.89,0,body,10).scale.z=.78}
  {const pts=[[.001,.9],[.19,.92],[.2,.98],[.188,1.06],[.2,1.16],[.232,1.28],[.255,1.38],[.215,1.45],[.1,1.5],[.001,1.52]].map(a=>new THREE.Vector2(a[0],a[1]));const tz=new THREE.Mesh(new THREE.LatheGeometry(pts,22),top);tz.scale.z=.72;body.add(tz)}
  if(o.vest)ncyl(.05,.07,.28,sk,0,1.2,.17,body,6).scale.z=.3;
  const arm=sx=>{const up=new THREE.Group();up.position.set(sx,1.4,0);body.add(up);const am=o.sleeve===0?sk:top;nsph(.078,am,0,0,0,up);ncyl(.078,.062,.26,am,0,-.13,0,up,7);
    const fo=new THREE.Group();fo.position.y=-.26;up.add(fo);nsph(.062,sk,0,0,0,fo);ncyl(.062,.052,.24,sk,0,-.12,0,fo,7);{const pm=nsph(.052,sk,0,-.29,.005,fo,1.15,1,.62);const fg=new THREE.Mesh(new THREE.CapsuleGeometry(.03,.045,3,8),sk);fg.position.set(0,-.35,.012);fg.scale.set(1.5,1,.5);fo.add(fg);const th=new THREE.Mesh(new THREE.CapsuleGeometry(.014,.04,3,6),sk);th.position.set(sx<0?.05:-.05,-.3,.02);th.rotation.z=sx<0?.5:-.5;fo.add(th)}return{up,fo}};
  const aL=arm(-.3),aR=arm(.3);
  ncyl(.06,.07,.1,sk,0,1.52,0,body,6);
  const head=new THREE.Group();head.position.y=1.7;body.add(head);
  nsph(.17,new THREE.MeshLambertMaterial({map:faceTex(Object.assign({skin:'#'+skin.toString(16).padStart(6,'0'),hair:'#'+hair.toString(16).padStart(6,'0'),brow:'#111'},o.f||{}))}),0,0,0,head,1,1.08,1,12,9);
  nsph(.03,sk,0,-.01,.17,head,1,1,1.2,5,4);nsph(.085,sk,0,-.115,.075,head,1,.62,.85,10,6);for(const q of[-1,1])nsph(.035,sk,q*.168,-.01,0,head,.5,1,.8,5,4);
  nsph(.18,hm,0,.045,-.03,head,1,.86,1.03,12,7);nsph(.15,hm,0,-.02,-.07,head,1,1,.9,8,6);if(o.hairUp)nsph(.1,hm,0,.16,0,head,1,.6,1,7,5);
  if(o.long)nsph(.19,hm,0,-.17,-.09,head,1,1.55,.8,10,8);
  if(o.tudung){nsph(.2,hm,0,.03,-.05,head,1,.95,1.02,12,8);nsph(.2,hm,0,-.17,-.05,head,1,.62,.95,10,7)}
  const mouth=nsph(.04,NM(0x3a0f0c),0,-.075,.158,head,1.5,.08,.5,6,4);mouth.visible=false;
  if(shirt!==0x050506)polishPerson({body,head,L,R,aL,aR,top,bot,sk,hm},shirt,skin,hair,o);
  g.userData={L,R,aL,aR,body,head,mouth,f0:120,talk:null,sit:!!o.sit};pose(g,0,o.sit?'sit':'stand');g.visible=false;return g}
function pose(g,t,mode){const u=g.userData,s=mode==='walk'?Math.sin(t):0;u.mode=mode;if(u.rig)u.rig(mode,t);
  if(mode==='sit'){u.L.th.rotation.x=u.R.th.rotation.x=-1.5;u.L.sh.rotation.x=u.R.sh.rotation.x=1.5;u.aL.up.rotation.x=u.aR.up.rotation.x=-.5;u.aL.fo.rotation.x=u.aR.fo.rotation.x=-1.0;u.body.position.y=-.34;u.body.rotation.set(0,0,0);return}
  u.L.th.rotation.x=s*.65;u.R.th.rotation.x=-s*.65;u.L.sh.rotation.x=Math.max(0,-s)*.7;u.R.sh.rotation.x=Math.max(0,s)*.7;
  u.aL.up.rotation.x=-s*.55;u.aR.up.rotation.x=s*.55;u.aL.fo.rotation.x=-.15-Math.max(0,s)*.5;u.aR.fo.rotation.x=-.15-Math.max(0,-s)*.5;
  u.body.position.y=mode==='walk'?Math.abs(Math.cos(t))*.03:0;u.body.rotation.z=s*.03;u.body.rotation.y=s*.07}
const CROWD=[person(-3,-1.0,0,0x3b5a7a,0x1a1a1a,0xc9a27e,{sit:1,sleeve:1,f:{smile:1}}),person(-3,-2.6,Math.PI,0x7a3b3b,0xb9b2c8,0xd8b08a,{sit:1,tudung:1,sarong:0x5a2a2a,f:{wrinkle:1,sides:1,brow:'#777',lash:1,lips:1,mouth:'#9a4a4a'}}),person(-3,.4,Math.PI,0x4a6a3b,0x111111,0x8a5836,{sit:1,shorts:1}),person(-.7,-.9,Math.PI,0x6a5a3b,0x111111,0xc9a27e,{sit:1,f:{wrinkle:1}}),person(-.7,.7,0,0x5a3b6a,0x3a2a1a,0xc9a27e,{sit:1,hairUp:1,long:1,sarong:0x2f2a3d,f:{smile:1,sides:1,lash:1,lips:1,mouth:'#c0485a'}})];
const atuk=person(3.9,3.5,1.0,0xf1efe6,0xe6e6e6,0xb89572,{vest:1,bot:0x6b6f76,shoe:0x6a4a2a,f:{glasses:1,wrinkle:1,sides:1,brow:'#d8d8d8',mouth:'#6a3a2a'}});
const NAMEOF=new Map(CROWD.map((c,i)=>[c,['AH SENG','MAK CIK','RAJ','PAK HASSAN','MEI LING'][i]]));
const NPCS=CROWD.concat([atuk]);[118,98,135,108,185].forEach((f,i)=>CROWD[i].userData.f0=f);atuk.userData.f0=92;
const HOME=CROWD.map(c=>[c.position.x,c.position.z,c.rotation.y]);
/* the customers outside ARE the crowd: they queue, walk in, and sit */
const QI=[2,0,3,4,1],QUEUE=QI.map(i=>CROWD[i]),QPOS=[[-1.1,5.2,.1],[-2,6.05,2.64],[1.85,6.05,-1.7355],[3.9,5.85,3.54],[2.75,6.2,1.4061]];
const QROUTE=[[[-1.85,2.0],[-1.85,-1.0],[-2.5,-1.0],[-2.6,-.2]],[[-1.85,2.0],[-1.85,-1.0],[-2.4,-1.0]],[[.2,1.2],[.2,-.9]],[],[[-1.85,2.0],[-1.85,-1.0],[-2.1,-1.0],[-2.1,-2.6]]];

function showCrowd(v){CROWD.forEach(c=>c.visible=v);atuk.visible=v}
const ZONES=[[-4.65,4.65,-3.65,3.6],[-2.2,4.65,-8.65,-4.35],[3.45,4.15,-4.4,-3.6],[-7.15,-4.35,2.15,2.85],[-9.15,-7.15,1.35,3.65]];
Object.assign(ZS,{NM,person,pose,CROWD,atuk,NAMEOF,NPCS,HOME,QI,QUEUE,QPOS,QROUTE,showCrowd,ZONES});
}
