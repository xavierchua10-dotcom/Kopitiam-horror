/* day4_red.js — part of the game (Day 4, installed by day4.js; shares one object with the other Day 4 parts) */
export default function install(S){
const {G}=S;
const {THREE,scene,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,FEET,shutter,
  $,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,tapOn,tapOff,lids,drawClock,
  showCrowd,drawBoard,day1Props,shutBlock,M,box,ctex}=G;
const yawFrom=G.yawFrom;

const card=async(h,sm,ms=2400)=>{const dc=$('dcard');dc.innerHTML=h+'<small>'+sm+'</small>';dc.style.opacity=1;await sleep(ms);dc.style.opacity=0};
const rnd=(a,b)=>a+Math.random()*(b-a);
const pace=(x,z,sp_=1.7)=>{const x0=P.x,z0=P.z,L=Math.hypot(x-x0,z-z0);if(L<.9)return Promise.resolve();let st=0;
  return tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;P.x=x0+(x-x0)*e;P.z=z0+(z-z0)*e;st++;EYE.y=1.6+Math.sin(performance.now()/110)*.035*Math.min(1,Math.min(k,1-k)*8);if(st%16===0)A.step()},Math.max(700,L/sp_*1000)).then(()=>{EYE.y=1.6})};

/* ================= the wrecked, red shop (built once, kept in a group so Day 5 can hide it) ================= */
const RED=new THREE.Group();scene.add(RED);RED.visible=false;const WORDS={};
let built=false,wrecked=[];
const setWreck=on=>{for(const w of wrecked){const [o,r,p,wr,wp]=w;if(on){o.rotation.copy(wr);o.position.copy(wp)}else{o.rotation.copy(r);o.position.copy(p)}}};
const PAL=new Image();PAL.src='tex/blood_palms.png';const JM=new Image();JM.src='tex/blood_jiuming.png';
function buildRed(){if(built)return;built=true;
  const R1='#4a0806',R2='#7a0d0a',R3='#a8160e';
  const dec=(w,h,px,py,fn,pos,ry,rx=0)=>{const c=document.createElement('canvas');c.width=px;c.height=py;const g=c.getContext('2d');fn(g,px,py);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.04,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));m.position.set(...pos);m.rotation.set(rx,ry,0);RED.add(m);return m};
  const drip=(g,x,y,l,w)=>{g.fillStyle=R1;g.fillRect(x-w/2,y,w,l);g.fillStyle=R2;g.fillRect(x-w/2+1,y,Math.max(1,w-2),l);g.fillStyle=R1;g.beginPath();g.arc(x,y+l,w*.8,0,7);g.fill()};
  const palm=(g,x,y,sc,rot,smear)=>{if(PAL.complete&&PAL.naturalWidth){const i=(Math.random()*4)|0,hh=46*sc,ww=hh*.8;g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=.92;g.drawImage(PAL,i*256,0,256,320,-ww/2,-hh*.55,ww,hh);g.restore();return}g.save();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);
    if(smear){g.fillStyle='rgba(90,10,8,.55)';g.fillRect(-9,0,18,smear)}
    g.fillStyle=R2;g.beginPath();g.ellipse(0,0,10,12,0,0,7);g.fill();
    for(const [fx,fy,fl,fr] of [[-9,-12,16,-.35],[-4,-16,19,-.1],[2,-17,19,.05],[8,-14,17,.25]]){g.save();g.translate(fx,fy);g.rotate(fr);g.fillStyle=R2;g.fillRect(-2.2,-fl,4.4,fl);g.beginPath();g.arc(0,-fl,2.2,0,7);g.fill();g.restore()}
    g.save();g.translate(-10,4);g.rotate(-1.1);g.fillRect(-2.4,-12,4.8,12);g.beginPath();g.arc(0,-12,2.4,0,7);g.fill();g.restore();
    g.fillStyle=R3;g.globalAlpha=.55;g.beginPath();g.ellipse(2,2,5,6,0,0,7);g.fill();g.globalAlpha=1;
    g.fillStyle=R1;for(let i=0;i<3;i++)drip(g,-8+i*8,10,6+Math.random()*10,2.2);g.restore()};
  const cjk=(g,txt,x,y,size)=>{if(txt==='救命'&&JM.complete&&JM.naturalWidth){const w=size*2.4,h=w*JM.naturalHeight/JM.naturalWidth;g.save();g.globalAlpha=.95;g.drawImage(JM,x-w/2,y-h*.4,w,h);g.restore();return}g.save();g.font=`900 ${size}px "Noto Serif CJK SC","Noto Sans CJK SC","Microsoft YaHei","PingFang SC",serif`;g.textAlign='center';g.textBaseline='middle';
    g.shadowColor=R1;g.shadowBlur=6;g.fillStyle=R1;g.fillText(txt,x+2,y+2);g.shadowBlur=0;g.fillStyle=R2;g.fillText(txt,x,y);g.strokeStyle=R3;g.lineWidth=2;g.globalAlpha=.55;g.strokeText(txt,x-1,y-1);g.globalAlpha=1;
    const w=g.measureText(txt).width;for(let i=0;i<Math.max(3,txt.length*2);i++)drip(g,x-w/2+Math.random()*w,y+size*.25+Math.random()*size*.2,20+Math.random()*60,3+Math.random()*3);g.restore()};
  const palms=n=>(g,px,py)=>{for(let i=0;i<n;i++)palm(g,Math.random()*px*.9+px*.05,Math.random()*py*.8+py*.15,1.2+Math.random()*1.3,(Math.random()-.5)*1.1,Math.random()<.4?10+Math.random()*30:0)};
  const scorch=(w,h,px,py,pos,ry)=>dec(w,h,px,py,(g,x,y)=>{const q=g.createRadialGradient(x*.5,y*.9,4,x*.5,y*.9,x*.55);q.addColorStop(0,'rgba(8,6,5,.9)');q.addColorStop(1,'rgba(8,6,5,0)');g.fillStyle=q;g.fillRect(0,0,x,y)},pos,ry);
  /* walls: the curse words and a few palms */
  WORDS.back=dec(3.6,2.3,512,328,(g,px,py)=>{cjk(g,'还我命',px*.5,py*.42,150);palms(4)(g,px,py)},[-3.1,1.55,-3.96],0);
  dec(2.0,2.0,256,256,palms(3),[2.3,1.45,-3.96],0);
  WORDS.left=dec(4.4,2.6,512,300,(g,px,py)=>{cjk(g,'冤',px*.34,py*.45,200);cjk(g,'救命',px*.74,py*.5,120);palms(5)(g,px,py)},[-4.96,1.6,-2.0],Math.PI/2);
  WORDS.right=dec(3.2,2.4,400,300,(g,px,py)=>{cjk(g,'对不起',px*.5,py*.4,100);palms(3)(g,px,py)},[4.96,1.5,-2.2],-Math.PI/2);
  WORDS.front=dec(3,2.4,360,288,(g,px,py)=>{cjk(g,'走',px*.5,py*.42,190);palms(3)(g,px,py)},[-3.5,1.5,3.96],Math.PI);
  /* more curse words: bathroom, kitchen, beside the TV, Atuk's corner, the trash lane */
  WORDS.wc1=dec(2.2,1.7,308,238,(g,px,py)=>{cjk(g,'好冷',px*.5,py*.42,120);palms(3)(g,px,py)},[-9.47,1.5,2.95],Math.PI/2);
  WORDS.wc2=dec(2.0,1.6,280,224,(g,px,py)=>{cjk(g,'别看',px*.5,py*.42,115);palms(3)(g,px,py)},[-8.25,1.55,3.94],Math.PI);
  WORDS.kit1=dec(3.4,1.5,476,210,(g,px,py)=>{cjk(g,'火',px*.3,py*.45,150);cjk(g,'好热',px*.68,py*.5,110);palms(3)(g,px,py)},[2.0,1.75,-8.96],0);
  WORDS.kit2=dec(2.0,1.2,280,168,(g,px,py)=>{cjk(g,'救我',px*.5,py*.44,100);palms(3)(g,px,py)},[-1.1,1.4,-8.96],0);   /* back wall, left of the stove: the side walls have the store room and lane doors */
  WORDS.tvs=dec(1.2,1.6,168,224,(g,px,py)=>{cjk(g,'看',px*.5,py*.42,130);palms(2)(g,px,py)},[4.96,1.55,1.6],-Math.PI/2);
  WORDS.atk=dec(1.4,1.6,196,224,(g,px,py)=>{cjk(g,'阿公',px*.5,py*.4,95);palms(2)(g,px,py)},[4.96,1.55,3.45],-Math.PI/2);
  WORDS.tr1=dec(4,2.0,560,280,(g,px,py)=>{cjk(g,'出不去',px*.5,py*.42,130);palms(4)(g,px,py)},[7.75,2.0,-9.44],0);
  WORDS.tr2=dec(3,2.0,420,280,(g,px,py)=>{cjk(g,'救命',px*.5,py*.42,120);palms(3)(g,px,py)},[10.44,1.9,-6.9],-Math.PI/2);
  /* ceiling: curse marks, scorch, a burnt hole glowing orange */
  WORDS.ceil=dec(5,3.2,640,410,(g,px,py)=>{cjk(g,'冤',px*.28,py*.5,170);palm(g,px*.62,py*.3,2.2,.4,24);palm(g,px*.72,py*.62,1.8,-.5,0);palm(g,px*.5,py*.82,1.4,.2,18);
    const sc=g.createRadialGradient(px*.78,py*.4,6,px*.78,py*.4,120);sc.addColorStop(0,'rgba(8,6,5,.95)');sc.addColorStop(.6,'rgba(18,14,12,.75)');sc.addColorStop(1,'rgba(18,14,12,0)');g.fillStyle=sc;g.fillRect(0,0,px,py);
    g.fillStyle='#050403';g.beginPath();g.moveTo(px*.7,py*.28);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=34+Math.random()*30;g.lineTo(px*.78+Math.cos(a)*r*1.3,py*.4+Math.sin(a)*r)}g.fill();
    const gl=g.createRadialGradient(px*.78,py*.4,2,px*.78,py*.4,44);gl.addColorStop(0,'rgba(255,150,40,.9)');gl.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=gl;g.fillRect(px*.6,py*.15,px*.36,py*.5)},[0,2.955,.2],0,Math.PI/2);
  dec(3,2,380,250,(g,px,py)=>{palm(g,px*.3,py*.5,2,.3,20);palm(g,px*.66,py*.35,1.6,-.4,0);cjk(g,'救命',px*.55,py*.72,70)},[-2.8,2.956,-2.2],0,Math.PI/2);
  scorch(3.4,1.6,340,160,[0,2.4,-3.95],0);scorch(2.6,1.8,260,180,[4.95,2.2,1.3],-Math.PI/2);
  /* floor: smeared trail, cracks */
  dec(1.6,6,160,600,(g,px,py)=>{g.fillStyle='rgba(74,8,6,.8)';for(let i=0;i<40;i++){const y=py-i*14-Math.random()*8;g.beginPath();g.ellipse(px*.5+(Math.random()-.5)*60+Math.sin(i)*20,y,10+Math.random()*16,5+Math.random()*7,0,0,7);g.fill()}g.fillStyle=R2;for(let i=0;i<60;i++){g.beginPath();g.arc(Math.random()*px,Math.random()*py,1+Math.random()*3,0,7);g.fill()}},[.4,.02,.6],0,-Math.PI/2);
  dec(3.5,3.5,350,350,(g,px,py)=>{g.strokeStyle='rgba(15,15,15,.85)';g.lineWidth=2;const cr=(x,y,n)=>{g.beginPath();g.moveTo(x,y);for(let i=0;i<n;i++){x+=(Math.random()-.4)*45;y+=(Math.random()-.5)*35;g.lineTo(x,y)}g.stroke()};for(let i=0;i<6;i++)cr(px*.5,py*.5,7)},[-.6,.017,-.2],0,-Math.PI/2);
  /* tables: smears, ash */
  for(const [x,z] of [[-3,-1.8],[-3,1.2],[2.8,-1.8],[-.7,-.1]]){const m=dec(1.1,.7,220,140,(g,px,py)=>{palm(g,30+Math.random()*(px-60),30+Math.random()*(py-60),.85,Math.random()*6,Math.random()<.5?14:0);g.fillStyle='rgba(60,60,60,.45)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(Math.random()*px,Math.random()*py,10+Math.random()*16,6+Math.random()*8,0,0,7);g.fill()}},[x,.79,z],0,-Math.PI/2);m.rotation.z=Math.random()*6}
  /* debris */
  const ashM=M(0x3a3836),plank=M(0x3a2a1c),shard=new THREE.MeshBasicMaterial({color:0xcfe6ee,transparent:true,opacity:.75});
  for(const [x,z,r] of [[-1.2,1.6,.35],[1.6,-.8,.3],[2.4,2.2,.3],[-3.9,-1.5,.3],[.5,-2.8,.4]]){const a=new THREE.Mesh(new THREE.SphereGeometry(r,8,5),ashM);a.scale.y=.22;a.position.set(x,.03,z);RED.add(a)}
  for(const [x,z,ry,l] of [[.9,.9,.6,1.2],[-.2,2.6,-.4,.9],[1.9,-2.3,1.2,1.1],[-2.3,3.1,.2,.8],[3.1,1,-.9,.7]]){const p=new THREE.Mesh(new THREE.BoxGeometry(l,.05,.12),plank);p.position.set(x,.04,z);p.rotation.y=ry;p.rotation.z=.04;RED.add(p)}
  for(let i=0;i<46;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.04+Math.random()*.05,.09,3),shard);t.position.set(-3+Math.random()*6,.03,-2.5+Math.random()*5.5);t.rotation.set(Math.PI/2*Math.random()+1.2,Math.random()*6,Math.random());RED.add(t)}
  /* amulets (yellow paper, red writing) stuck on every wall and drifting on the floor, plus extra blood on walls and floor */
  {let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
   const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
   const talis=[];for(let k=0;k<5;k++)talis.push(mk(64,176,(x,W,H)=>{
     x.fillStyle='#cdb877';x.fillRect(0,0,W,H);for(let i=0;i<260;i++){x.fillStyle=`rgba(${90+R()*40|0},${70+R()*30|0},30,${.05+R()*.12})`;x.fillRect(R()*W,R()*H,2+R()*6,1+R()*3)}
     x.strokeStyle='#a31616';x.lineWidth=2.4;x.strokeRect(4,4,W-8,H-8);x.lineWidth=1.2;x.strokeRect(8,8,W-16,H-16);
     x.lineCap='round';x.strokeStyle='#8f0f0f';x.lineWidth=4;
     for(let r=0;r<5;r++){const y=24+r*22;x.beginPath();x.moveTo(W/2-12+R()*6,y);x.quadraticCurveTo(W/2+R()*18-6,y+9,W/2+10-R()*6,y+R()*6);x.stroke();x.beginPath();x.moveTo(W/2+R()*8-4,y-8);x.lineTo(W/2+R()*8-4,y+12);x.stroke()}
     x.fillStyle='#a31616';x.fillRect(W/2-9,H-30,18,18);x.fillStyle='#cdb877';x.fillRect(W/2-5,H-26,10,3);x.fillRect(W/2-5,H-19,10,3);
     for(let i=0;i<3;i++){x.fillStyle='rgba(110,8,8,'+(.3+R()*.4)+')';x.beginPath();x.arc(R()*W,R()*H,3+R()*9,0,7);x.fill()}
     if(k%2)x.clearRect(0,H-14-R()*20,W,40)}));
   const blood=[];for(let k=0;k<4;k++)blood.push(mk(256,256,(x,W,H)=>{x.fillStyle='rgba(95,6,6,.92)';
     const cx=128,cy=90+R()*30;for(let i=0;i<9;i++){x.beginPath();x.ellipse(cx+(R()-.5)*70,cy+(R()-.5)*50,16+R()*34,12+R()*24,R()*3,0,7);x.fill()}
     for(let i=0;i<6;i++){const dx=cx+(R()-.5)*100,L=50+R()*110,w=4+R()*7;x.fillRect(dx-w/2,cy,w,L);x.beginPath();x.arc(dx,cy+L,w*.9,0,7);x.fill()}
     for(let i=0;i<30;i++){x.beginPath();x.arc(R()*W,R()*H*.7,1+R()*4,0,7);x.fill()}
     x.fillStyle='rgba(130,12,12,.55)';for(let i=0;i<4;i++){x.beginPath();x.arc(cx+(R()-.5)*50,cy+(R()-.5)*40,10+R()*14,0,7);x.fill()}}));
   const pm=m=>new THREE.MeshLambertMaterial({map:m,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:THREE.DoubleSide,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.32});
   /* one instanced mesh per picture: 9 draw calls in all, not one per amulet (phone lag) */
   const groups=new Map(),unit=new THREE.PlaneGeometry(1,1),dm=new THREE.Object3D();
   const pad=(m,w,h,x,y,z,ry,rx,rz)=>{let g=groups.get(m);if(!g)groups.set(m,g=[]);dm.position.set(x,y,z);dm.rotation.set(rx||0,ry||0,rz||0);dm.scale.set(w,h,1);dm.updateMatrix();g.push(dm.matrix.clone())};
   const E=.012,H=Math.PI/2;
   for(let i=0;i<34;i++){const t=talis[i%5],s=1.15+R()*.6,w=.15*s,h=.41*s,y=.55+R()*2.1,rz=(R()-.5)*.7,sd3=i%3;
     if(sd3===0)pad(t,w,h,-4.985+E,y,-3.6+R()*7.6,H,0,rz);else if(sd3===1)pad(t,w,h,4.985-E,y,-3.6+R()*7.6,-H,0,rz);else pad(t,w,h,-4.6+R()*9.2,y,-3.985+E,0,0,rz)}
   for(let i=0;i<12;i++){const s=.8+R()*.5;pad(talis[i%5],.19*s,.52*s,-4.5+R()*9,.018+i*.0002,-3.5+R()*7.4,0,-H,R()*6.28)}
   for(let i=0;i<8;i++){const b=blood[i%4],s=.8+R()*1.1,sd3=i%3;if(sd3===0)pad(b,s,s,-4.99+E*2,1.2+R()*1.1,-3.4+R()*6.8,H);else if(sd3===1)pad(b,s,s,4.99-E*2,1.2+R()*1.1,-3.4+R()*6.8,-H);else pad(b,s,s,-4.2+R()*8.4,1.3+R()*1,-3.99+E*2,0)}
   for(let i=0;i<12;i++){const b=blood[i%4],s=.6+R()*1.3;pad(b,s,s,-4.4+R()*8.8,.03,-3.6+R()*7.4,0,-H,R()*6.28)}
   for(const [m,mats] of groups){const im=new THREE.InstancedMesh(unit,pm(m),mats.length);mats.forEach((mt,i)=>im.setMatrixAt(i,mt));im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;RED.add(im)}}
  /* toppled stools, bent fan, a dead hanging tube */
  wrecked=[];const rec=(o,f)=>{const r=o.rotation.clone(),p=o.position.clone();f(o);wrecked.push([o,r,p,o.rotation.clone(),o.position.clone()])};
  [0,2,5,6].forEach((i,k)=>{const st=G.stools[i];if(st)rec(st,o=>{o.rotation.z=1.45;o.rotation.y=k*1.3;o.position.y=.17})});
  rec(G.fan,o=>{o.rotation.z=.32;o.position.y=2.6});
  const tube=scene.children.find(m=>m.isMesh&&Math.abs(m.position.y-2.94)<.01&&Math.abs(m.position.z-1.4)<.01);
  if(tube)rec(tube,o=>{o.rotation.z=.5;o.position.y=2.55});
}
G.unwreck=()=>{RED.visible=false;Object.values(WORDS).forEach(m=>{if(m)m.visible=false});S.goreHide();G.goreVis&&G.goreVis(false);try{FIRE.forEach(f=>f.visible=false)}catch(_){}};   /* Day 5: no blood, no words, no wounds anywhere */

/* ================= fire sprites for the street ================= */
const FIRE=[];let FFR=null,FGL,FSM,FEM;
/* real-looking fire: flipbook flames drawn from tiny particles + glow, embers and smoke that follow each flame */
function flameFrame(seed){const W=96,H=170,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.globalCompositeOperation='lighter';
  let sd=seed*9301+49297;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const sway=(r()-.5)*14;
  for(let i=0;i<240;i++){const u=Math.pow(r(),1.15),ph=r()*6,y=H-10-u*(H-26),wob=Math.sin(u*5.5+seed*1.7+ph*.2)*u*13+sway*u*u,spread=(1-u)*(1-u*.35)*20,px=W/2+wob+(r()+r()+r()-1.5)*spread*.9,rad=(1-u*.82)*13+2;
    const col=u<.18?[255,250,215]:u<.4?[255,214,110]:u<.65?[255,140,30]:[225,60,12],a=(1-u)*(1-u)*.5+.03,gr=x.createRadialGradient(px,y,0,px,y,rad);
    gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col[0]},${Math.max(30,col[1]-70)},10,0)`);x.fillStyle=gr;x.beginPath();x.arc(px,y,rad,0,7);x.fill()}
  for(let k=0;k<3;k++){const bx=W/2+(r()-.5)*22,top=30+r()*40,gr=x.createLinearGradient(0,H-20,0,top);gr.addColorStop(0,'rgba(255,200,80,0)');gr.addColorStop(.3,'rgba(255,170,50,.35)');gr.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=gr;x.beginPath();x.moveTo(bx-8,H-22);x.quadraticCurveTo(bx+(r()-.5)*14,(H+top)/2,bx+(r()-.5)*6,top);x.quadraticCurveTo(bx+(r()-.5)*16,(H+top)/2,bx+8,H-22);x.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function radTex(n,stops){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),gr=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([o,col])=>gr.addColorStop(o,col));x.fillStyle=gr;x.fillRect(0,0,n,n);return new THREE.CanvasTexture(c)}
const fMat=(map,add,op)=>new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,fog:false,opacity:op,blending:add?THREE.AdditiveBlending:THREE.NormalBlending});
function mkFire(){if(FIRE.length)return;
  FFR=[];for(let i=0;i<8;i++)FFR.push(flameFrame(i+3));
  FGL=radTex(64,[[0,'rgba(255,150,50,.55)'],[.5,'rgba(255,90,20,.18)'],[1,'rgba(255,60,10,0)']]);
  FSM=radTex(64,[[0,'rgba(30,26,24,.7)'],[1,'rgba(30,26,24,0)']]);
  FEM=radTex(16,[[0,'rgba(255,230,150,1)'],[1,'rgba(255,100,20,0)']]);
  for(let i=0;i<16;i++){const sp=new THREE.Sprite(fMat(FFR[0],true,1));sp.visible=false;const ph=Math.random()*6;
    const side=new THREE.Sprite(fMat(FFR[1],true,1)),gl=new THREE.Sprite(fMat(FGL,true,.85)),em=[],sm=[];
    for(let k=0;k<3;k++)em.push(new THREE.Sprite(fMat(FEM,true,1)));
    for(let k=0;k<(i%2?0:2);k++)sm.push(new THREE.Sprite(fMat(FSM,false,.4)));
    const comp=[side,gl,...em,...sm];comp.forEach(o=>{o.visible=false;scene.add(o)});
    sp.userData={ph,side,gl,em,sm,comp};scene.add(sp);FIRE.push(sp)}}
G.tick.push(()=>{if(!FFR)return;const t=performance.now()/1000;for(const f of FIRE){const u=f.userData;
  if(!f.visible){if(u.on){u.comp.forEach(o=>o.visible=false);u.on=false}continue}
  u.on=true;u.comp.forEach(o=>o.visible=true);const ph=u.ph,s=1+Math.sin(t*9+ph)*.1+Math.sin(t*21+ph)*.06,h=2.6*s*(1+Math.sin(t*5+ph)*.05),w=1.5*s;
  f.material.map=FFR[((t*11+ph*3)|0)%8];f.scale.set(w,h,1);
  const bx=f.position.x,by=f.position.y-h*.5,bz=f.position.z;
  u.side.material.map=FFR[((t*9+ph*5)|0)%8];u.side.scale.set(w*.6,h*.6,1);u.side.position.set(bx+.38+Math.sin(t*3+ph)*.05,by+h*.3,bz+.04);
  u.gl.material.opacity=.7+Math.sin(t*13+ph)*.12+Math.sin(t*29+ph*2)*.08;u.gl.scale.set(3.0,2.5,1);u.gl.position.set(bx,by+h*.5,bz+.1);
  u.em.forEach((e,k)=>{const q=((t*(.3+k*.18)+ph+k*.37)%1);e.position.set(bx+(k-1)*.35*(1+q)+Math.sin(t*3+ph*5+k)*.2*q,by+.6+q*2.6,bz+.1);e.material.opacity=1-q;const z=.08*(1-q*.6);e.scale.set(z,z,1)});
  u.sm.forEach((m,k)=>{const q=((t*.12+k*.5+ph*.1)%1);m.position.set(bx+Math.sin(t*.6+k*3)*.3*q+.1*q,by+h+.1+q*2.2,bz-.1);m.scale.set(1.2+q*2.2,1.2+q*2.2,1);m.material.opacity=Math.sin(q*Math.PI)*.4})}});
Object.assign(S,{THREE,scene,P,EYE,A,CINE,D,WPS,atuk,CROWD,HOME,FEET,shutter,$,sleep,say,sp,cineIn,cineOut,camTo,yawTo,csleep,tween,handAct,pose,objT,setClock,setTime,applyLights,bulbSet,flicker,tapOn,tapOff,lids,drawClock,showCrowd,drawBoard,day1Props,shutBlock,M,yawFrom,pace,RED,WORDS,setWreck,buildRed,FIRE,mkFire});
}
