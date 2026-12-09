/* world.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,$,scene,M,B,ctex,box,wall,AABB,GLOW,POOLS,ZONES}=ZS;
/* ---------- the street, the empty city, your house ---------- */
const LAMPS=[-20,-8,8,20];
const glowTex=ctex(32,32,c=>{const g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,214,130,.95)');g.addColorStop(1,'rgba(255,214,130,0)');c.fillStyle=g;c.fillRect(0,0,32,32)});glowTex.repeat.set(1,1);
function fl(x0,x1,z0,z1,mat,y=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),mat);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);scene.add(m);return m}
function cl(x0,x1,z0,z1,mat,y=3){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),mat);m.rotation.x=Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);scene.add(m)}
const chk=(a,b,rx,ry)=>M(0xffffff,{map:ctex(16,16,c=>{c.fillStyle=a;c.fillRect(0,0,16,16);c.fillStyle=b;c.fillRect(0,0,8,8);c.fillRect(8,8,8,8)},rx,ry)});
fl(-26,26,4,6.5,chk('#d9b48a','#b86f50',52,5));            /* five-foot way */
cl(-26,26,4,6.6,M(0x23252e));
for(const x of[-25,-15,-5,5,15,25]){box(.3,2.7,.3,M(0xe3d8bd),x,1.5,6.4);box(.46,.25,.46,M(0xb4a584),x,.125,6.4);box(.44,.14,.44,M(0xb4a584),x,2.78,6.4);box(.5,.08,.5,M(0x8f2f22),x,2.9,6.4);AABB.push([x-.4,x+.4,6,6.8])}
fl(-60,60,6.5,13,ZS.SMOOTH?M(0xffffff,{map:ctex(32,32,c=>{c.fillStyle='#4d5059';c.fillRect(0,0,32,32);for(let i=0;i<40;i++){c.fillStyle='rgba(0,0,0,'+(.04+Math.random()*.08)+')';c.fillRect(Math.random()*32,Math.random()*32,2+Math.random()*5,1+Math.random()*3)}c.strokeStyle='rgba(20,20,24,.5)';c.lineWidth=.3;c.beginPath();c.moveTo(4,0);c.lineTo(9,14);c.lineTo(6,32);c.stroke()},40,5)}):M(0x4b4e57));if(ZS.SMOOTH){box(120,.16,.22,M(0xb7b4a8),0,.08,6.55);box(120,.16,.22,M(0xb7b4a8),0,.08,12.95)}
fl(-60,60,9.6,9.9,M(0xffffff,{map:ctex(32,2,c=>{c.fillStyle='#1c1d21';c.fillRect(0,0,32,2);c.fillStyle='#b9b6a4';c.fillRect(0,0,16,2)},60,1),transparent:false}),.01);
fl(-60,60,13,14.6,chk('#c9c3b4','#a7a090',100,2));
/* neighbour shoplots: closed shutters, dark signs */
const shutTex=(a='#5a5e64',b='#43474d')=>M(0xffffff,{map:ctex(8,16,c=>{c.fillStyle=a;c.fillRect(0,0,8,16);c.fillStyle=b;for(let y=0;y<16;y+=3)c.fillRect(0,y,8,1)},1,6)});
function facade(cx,w,col){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,3),M(0xffffff,{map:ctex(32,24,c=>{c.fillStyle=col;c.fillRect(0,0,32,24);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,17,32,7);c.fillStyle='#fff';c.fillRect(0,0,32,2);c.fillStyle='rgba(255,255,255,.35)';for(let x=2;x<32;x+=8)c.fillRect(x,5,4,8)},1,1)}));m.userData.fc=1;m.position.set(cx,1.5,4.03);scene.add(m)}
function sign(txt,x,bg,fg){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.55),M(0xffffff,{map:ctex(136,22,c=>{c.fillStyle=bg;c.fillRect(0,0,136,22);c.fillStyle=fg;c.font='bold 14px monospace';c.textAlign='center';c.fillText(txt,68,16)})}));m.position.set(x,2.78,4.06);scene.add(m)}
{const t=ctex(256,35,c=>{c.fillStyle='#5a1414';c.fillRect(0,0,256,35);c.strokeStyle='#e8c35a';c.lineWidth=2;c.strokeRect(3,3,250,29);c.fillStyle='#ffe9a8';c.font='bold 21px monospace';c.textAlign='center';c.fillText('ATUK KOPITIAM',128,25)});
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.6),new THREE.MeshBasicMaterial({map:t}));sg.position.set(0,2.7,4.07);scene.add(sg);
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:.35,color:0xff6a4a}));gl.position.set(0,2.7,4.3);gl.scale.set(7,2.2,1);scene.add(gl);window.__sg=gl}
[[-20,'KEDAI RUNCIT','#3f8fd0','#2d6aa0','#1d4f86','#ffffff'],[-10,'FARMASI','#2fae8a','#1f8a6c','#0e6e52','#f4fff8'],[10,'GUNTING RAMBUT','#d9577f','#b23f64','#9a2a50','#fff2f6'],[20,'KEDAI EMAS','#e89a2a','#c27a18','#8a1f1f','#ffe08a']].forEach(([cx,t,c1,c2,sb,sf])=>{
  wall(10,3,cx,1.5,4,0);const sh=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.4),shutTex());sh.position.set(cx,1.2,4.04);scene.add(sh);sign(t,cx,sb,sf);facade(cx,10,c1);
  wall(10,.01,cx,.01,4.05,0).visible=false});
/* the CCTV camera in the back corner: its red light blinks all through Day 1 */
box(.22,.16,.4,M(0x2a2a2e),3.0,2.72,-3.42);box(.06,.2,.06,M(0x222222),3.0,2.9,-3.55);
const CCLED=new THREE.Mesh(new THREE.SphereGeometry(.03,6,5),B(0xff2a1a,{fog:false}));CCLED.position.set(3.07,2.74,-3.22);scene.add(CCLED);
/* A-frame chalkboard beside the door (fades day by day) */
const boardCv=document.createElement('canvas');boardCv.width=256;boardCv.height=336;
const boardTex=new THREE.CanvasTexture(boardCv);boardTex.magFilter=boardTex.minFilter=THREE.NearestFilter;boardTex.colorSpace=THREE.SRGBColorSpace;
function drawBoard(day){const c=boardCv.getContext('2d'),w=256,h=336;c.clearRect(0,0,w,h);c.fillStyle='#6b5a3a';c.fillRect(0,0,w,h);c.fillStyle='#1f2a24';c.fillRect(10,10,w-20,h-20);
  const al=[1,.9,.65,.4,.0][Math.max(0,Math.min(4,day-1))];c.globalAlpha=al;c.fillStyle='#f3ead0';c.textAlign='center';
  c.strokeStyle='rgba(243,234,208,.45)';c.setLineDash([4,4]);c.strokeRect(20,20,w-40,h-40);c.setLineDash([]);
  c.font='bold 44px "Noto Sans CJK SC","Noto Sans SC","PingFang SC","Microsoft YaHei","Heiti SC",sans-serif';c.fillText('\u963f\u516c\u8336\u9910\u9986',w/2,110);
  c.font='bold 23px monospace';c.fillText('ATUK KOPITIAM',w/2,148);c.fillRect(48,168,160,2);
  c.font='bold 18px monospace';c.fillText('Kopi  Teh  Roti Bakar',w/2,206);
  if(day<4){c.font='bold 19px monospace';c.fillText(day<2?'7am - 5pm':'8pm - 2am',w/2,244)}
  if(day<2){c.beginPath();c.arc(w/2-8,278,12,0,Math.PI);c.lineWidth=2;c.strokeStyle='#f3ead0';c.stroke();c.fillRect(w/2+4,268,8,2)}
  c.globalAlpha=1;boardTex.needsUpdate=true}
drawBoard(1);
{const g=new THREE.Group();g.position.set(2.9,0,5.2);g.rotation.y=-.12;scene.add(g);const wood=M(0x6b5a3a);
 const fr=box(.74,.95,.05,wood,0,.46,.14,g);fr.rotation.x=-.27;const bk=box(.74,.95,.05,wood,0,.46,-.14,g);bk.rotation.x=.27;
 const face=new THREE.Mesh(new THREE.PlaneGeometry(.7,.92),new THREE.MeshBasicMaterial({map:boardTex,color:0xcfcfcf}));face.position.set(0,0,.03);fr.add(face);
 AABB.push([2.5,3.3,4.9,5.5])}

/* ---- colour pass ---- */
{const gnd=new THREE.Mesh(new THREE.PlaneGeometry(280,280),M(0x5f6459));gnd.rotation.x=-Math.PI/2;gnd.position.set(0,-.03,10);scene.add(gnd)}
facade(-3.5,3,'#f1deb0');facade(3.5,3,'#f1deb0');
{const m=new THREE.Mesh(new THREE.PlaneGeometry(4,.6),M(0xffffff,{map:ctex(32,6,c=>{c.fillStyle='#f1deb0';c.fillRect(0,0,32,6);c.fillStyle='#c4352a';c.fillRect(0,0,32,1)})}));m.position.set(0,2.7,4.03);scene.add(m)}
/* red paper lanterns: the textured paper (tex/lantern.jpg: ribs, worn gold 福) wraps a round body; dir = which way the 福 faces (1 = towards -z, -1 = towards +z) */
const LANTEX=(()=>{const t=new THREE.TextureLoader().load('tex/lantern.jpg');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
const hangLantern=(x,y,z,r,top,dir)=>{const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const body=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshBasicMaterial({map:LANTEX,color:0xffc8b8}));body.scale.set(1,.85,1);body.rotation.y=dir*Math.PI/2;g.add(body);
  const gold=new THREE.MeshBasicMaterial({color:0xc9a23e});
  for(const yy of[1,-1]){const cap=new THREE.Mesh(new THREE.CylinderGeometry(r*.42,r*.42,.05,12),gold);cap.position.y=yy*r*.83;g.add(cap)}
  const tas=new THREE.Mesh(new THREE.CylinderGeometry(.012,.022,.22,6),new THREE.MeshBasicMaterial({color:0xb02a1c}));tas.position.y=-r*.83-.14;g.add(tas);
  const L=top-(y+r*.83+.02),str=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,L,4),new THREE.MeshBasicMaterial({color:0x222222}));str.position.y=r*.83+.02+L/2;g.add(str);return g};
for(const lx of[-1.9,1.9])hangLantern(lx,2.45,5.0,.24,3.05,-1);
function plant(x,z){const pot=new THREE.Mesh(new THREE.CylinderGeometry(.28,.2,.4,8),M(0xb85a3a));pot.position.set(x,.2,z);scene.add(pot);
  for(const [dx,dy,dz,r] of[[0,.75,0,.38],[.18,.6,.1,.28],[-.18,.62,-.08,.26]]){const l=new THREE.Mesh(new THREE.SphereGeometry(r,7,5),M(0x3da34f));l.position.set(x+dx,dy,z+dz);scene.add(l)}
  for(const [dx,dy,dz] of[[.12,.95,.2],[-.2,.8,.15],[.22,.7,-.1]]){const f=new THREE.Mesh(new THREE.SphereGeometry(.07,5,4),B(0xff6f91));f.position.set(x+dx,dy,z+dz);scene.add(f)}}
/* walkway plants removed: street kept clean */
function bike(x,z,col,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
  const dk=M(0x24262b);
  box(.2,.16,.6,dk,0,.34,.02,g);                                   /* floor board / frame */
  box(.3,.5,.22,M(col),0,.55,.34,g);                               /* front cowl */
  box(.26,.1,.46,M(0x1a1a1a),0,.74,-.12,g);                        /* seat */
  box(.3,.2,.34,M(col),0,.5,-.3,g);                                /* rear body */
  box(.5,.035,.035,dk,0,.96,.36,g);                                /* handlebar */
  const hl=new THREE.Mesh(new THREE.SphereGeometry(.07,7,5),B(0xfff2c0));hl.position.set(0,.8,.47);g.add(hl);
  box(.07,.05,.04,B(0xd02020),0,.58,-.5,g);                        /* tail light */
  for(const zz of[-.42,.46]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.06,14),M(0x1a1a1a));w.rotation.z=Math.PI/2;w.position.set(0,.25,zz);g.add(w);
    const h=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.075,8),M(0xb8bcc2));h.rotation.z=Math.PI/2;h.position.set(0,.25,zz);g.add(h)}}
/* parked motorbikes removed: street kept clean */
function tree(x,z){const t=new THREE.Mesh(new THREE.CylinderGeometry(.14,.2,2.4,6),M(0x6b4a2e));t.position.set(x,1.2,z);scene.add(t);
  for(const [dx,dy,dz,r,c] of[[0,3.3,0,1.05,0x3f9a4a],[.75,2.85,.3,.8,0x4fae58],[-.75,2.9,-.2,.85,0x378a43],[.1,3.85,.1,.7,0x57b862],[-.3,2.6,.7,.6,0x2f7a3a],[.45,3.55,-.5,.6,0x46a552]]){const l=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),M(c));l.position.set(x+dx,dy,z+dz);scene.add(l)}}
for(const x of[-26,-14,-1,14,26])tree(x,x===14?12.9:13.9);
const SKYT={};ZS.DOME;
{const mk=(stops,cl)=>{const t=ctex(256,128,c=>{const g=c.createLinearGradient(0,0,0,128);stops.forEach(([o,col])=>g.addColorStop(o,col));c.fillStyle=g;c.fillRect(0,0,256,128);c.fillStyle=cl;
   for(const [x,y,w] of[[30,40,34],[90,30,28],[150,50,40],[210,34,30],[60,62,26],[190,70,32]]){for(let k=0;k<4;k++){c.beginPath();c.ellipse(x+k*10-14,y+(k%2)*3,w/2.6,7,0,0,7);c.fill()}}});t.wrapS=THREE.RepeatWrapping;return t};
 SKYT.day=mk([[0,'#3d86d6'],[.55,'#8fc8f0'],[1,'#e4f3ff']],'rgba(255,255,255,.9)');
 SKYT.dusk=mk([[0,'#3e3a78'],[.5,'#c9707a'],[1,'#f6b878']],'rgba(255,190,160,.75)');
 ZS.DOME=new THREE.Mesh(new THREE.SphereGeometry(140,16,10),new THREE.MeshBasicMaterial({map:SKYT.day,side:THREE.BackSide,fog:false}));ZS.DOME.position.y=-10;ZS.DOME.visible=false;scene.add(ZS.DOME)}
/* ---- upper floors + longer shop row ---- */
{const COLS=['#f1deb0','#7fd1b9','#79b8e8','#f08fb0','#f2a65a','#c9b8e8','#f2d46a','#9fd08a','#f0a090'];
 const NAMES=['BAKERI','KEDAI KASUT','CAFE 24','SALON','KEDAI BUKU','LAUNDRI','MINIMART','KLINIK'];
 const upTex=col=>M(0xffffff,{map:ctex(40,24,c=>{c.fillStyle=col;c.fillRect(0,0,40,24);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,20,40,4);c.fillStyle='#fff';c.fillRect(0,0,40,2);
   for(const wx of[5,27]){c.fillStyle='#fff';c.fillRect(wx-1,5,10,14);c.fillStyle='#2b3947';c.fillRect(wx,6,8,12);c.fillStyle='rgba(255,255,255,.25)';for(let y=7;y<18;y+=3)c.fillRect(wx,y,8,1);c.fillStyle='#fff';c.fillRect(wx+3,6,1,12)}})});
 const AC_TEX=ctex(56,36,c=>{c.fillStyle='#dfe3e8';c.fillRect(0,0,56,36);c.strokeStyle='#8d949c';c.lineWidth=1;c.strokeRect(1,1,54,34);c.fillStyle='#2a2e34';c.beginPath();c.arc(20,18,13,0,7);c.fill();c.strokeStyle='#6b727a';c.lineWidth=1;c.beginPath();c.arc(20,18,13,0,7);c.stroke();c.fillStyle='#9aa1a9';for(let a=0;a<4;a++){c.beginPath();c.moveTo(20,18);c.arc(20,18,11,a*1.57,a*1.57+.9);c.fill()}c.fillStyle='#c4c9cf';c.beginPath();c.arc(20,18,2.5,0,7);c.fill();c.fillStyle='#8d949c';for(let y=6;y<32;y+=4)c.fillRect(38,y,14,2)});
 const ext=[];for(let cx=-65;cx<=65;cx+=10){const i=Math.round((cx+65)/10),col=COLS[i%COLS.length];
   if(Math.abs(cx)>25){ext.push(cx);facade(cx,10,col);const sh=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.4),shutTex());sh.position.set(cx,1.2,4.04);scene.add(sh);sign(NAMES[i%NAMES.length],cx,'#1d4f86','#ffffff')}
   const f=new THREE.Mesh(new THREE.PlaneGeometry(10,3.7),upTex(cx===0?'#f1deb0':col));f.userData.fc=1;f.position.set(cx,4.85,6.56);scene.add(f);
   box(10,.5,.4,M(0xffffff),cx,6.8,6.55);{const am=M(0xe4e8ec),fm=M(0xffffff,{map:AC_TEX}),u=new THREE.Mesh(new THREE.BoxGeometry(.7,.45,.5),[am,am,am,am,fm,am]);u.position.set(cx-2.75,3.75,6.8);scene.add(u);box(.05,.55,.05,M(0x8a8f96),cx-2.55,3.4,6.62)}
   box(2,.04,.04,M(0x555555),cx+2.75,5.55,6.9);[0xe84a5f,0x2a9d8f,0xf4d35e].forEach((cc,k)=>box(.4,.55,.02,B(cc),cx+2.2+k*.5,5.25,6.9));
   if(i%2===0){const t=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,1.1,8),M(0x3a7bbf));t.position.set(cx+3,7.5,5.6);scene.add(t);box(.1,.5,.1,M(0x444444),cx+3,6.95,5.6)}}
 fl(26,66,4,6.5,chk('#d9b48a','#b86f50',40,5));fl(-66,-26,4,6.5,chk('#d9b48a','#b86f50',40,5));cl(26,66,4,6.6,M(0x23252e));cl(-66,-26,4,6.6,M(0x23252e));
 for(const x of[-65,-55,-45,-35,35,45,55,65])box(.35,3,.35,M(0x5d5a52),x,1.5,6.4)}
/* lamps (cheap glow, no extra lights) */
const GLOWS=[];
const POOLT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,205,125,.85)');g.addColorStop(.45,'rgba(255,185,100,.32)');g.addColorStop(1,'rgba(255,170,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function lightPool(x,y,z,r,b,st,down){const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:POOLT,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.rotation.x=down?Math.PI/2:-Math.PI/2;m.position.set(x,y,z);scene.add(m);POOLS.push({m,b,st});return m}
lightPool(-8.25,.04,2.5,2.0,.6,0);lightPool(1.25,.04,-5.5,2.6,.5,0);
for(const x of LAMPS){box(.12,3.6,.12,M(0x222428),x,1.8,13.6);box(.5,.1,.2,M(0x222428),x,3.6,13.4);box(.3,.08,.14,B(0xffd27a),x,3.52,13.3);
  const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));g.position.set(x,3.45,13.3);g.scale.set(4,4,1);scene.add(g);GLOWS.push(g);lightPool(x,.04,12.6,3.6,.7,1)}
/* empty city blocks (dark windows) */
const winTex=(rx,ry,col='#15171d')=>M(0xffffff,{map:ctex(16,16,c=>{c.fillStyle=col;c.fillRect(0,0,16,16);c.fillStyle='#41627f';c.fillRect(3,3,10,10);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(3,8,10,1)},rx,ry)});
(()=>{let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const PAL=['#e07a5f','#81b29a','#f2cc8f','#7b9acc','#d98fb0','#f4a259','#9bc4a8','#c98bb9','#e9c46a','#6d9dc5','#e8a0a0','#a3c4a0'];
 const stripe=(c1)=>M(0xffffff,{map:ctex(8,8,c=>{c.fillStyle=c1;c.fillRect(0,0,8,8);c.fillStyle='#fff';c.fillRect(0,0,4,8)},4,1),side:THREE.DoubleSide});
 /* front row across the road: z 15..23, leaves the house gap alone */
 let x=-62;while(x<62){const w=5.5+R()*4,h=5+Math.floor(R()*5)*1.2,x0=x,x1=x+w;x=x1+.15;
   if(x1>1.5&&x0<16.5)continue;
   const col=PAL[Math.floor(R()*PAL.length)],m=new THREE.Mesh(new THREE.BoxGeometry(w,h,8),winTex(w/2.5,h/2.5,col));m.userData.fc=1;m.position.set((x0+x1)/2,h/2,19);scene.add(m);
   /* ground-floor shutter + awning facing the street */
   const sh=new THREE.Mesh(new THREE.PlaneGeometry(w*.7,2.3),shutTex());sh.position.set((x0+x1)/2,1.15,14.97);sh.rotation.y=Math.PI;scene.add(sh);
   const aw=new THREE.Mesh(new THREE.BoxGeometry(w*.85,.08,1.0),stripe(PAL[Math.floor(R()*PAL.length)]));aw.position.set((x0+x1)/2,2.75,14.5);aw.rotation.x=.3;scene.add(aw)}
 /* tall back row for a real skyline */
 x=-80;while(x<80){const w=7+R()*7,h=12+R()*14,x0=x,x1=x+w;x=x1+.2;const col=['#b9a99a','#9fb0b8','#c4b5a0','#a9a2b8','#b2b9a4'][Math.floor(R()*5)],m=new THREE.Mesh(new THREE.BoxGeometry(w,h,9),winTex(w/2.5,h/2.5,col));m.userData.fc=1;m.position.set((x0+x1)/2,h/2,29);scene.add(m)}
})();
/* far hills */
for(const [hx,hr,hh] of[[-110,40,26],[-60,34,20],[-10,46,30],[45,38,22],[100,44,28]]){const c=new THREE.Mesh(new THREE.ConeGeometry(hr,hh,7),M(0x5f8f84));c.position.set(hx,hh/2-2,125);scene.add(c)}
/* utility poles + wires on the far pavement */
{const pm=M(0x6b5a4a);for(let px=-50;px<=46;px+=12){box(.16,6.4,.16,pm,px,3.2,14.2);box(1.3,.1,.1,pm,px,5.9,14.2);if(px<46)for(const wz of[-.5,0,.5])box(12,.025,.025,B(0x1a1a1a),px+6,5.85-Math.abs(wz)*.1,14.2+wz)}}
/* parked cars + zebra crossing */
/* parked sedan: extruded side profile (sloped hood/trunk), glass cabin, roof, arches, wheels, lights, bumpers (geometry shared by all cars) */
const CARG=(()=>{const ext=(pts,depth,bev)=>{const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],pts[i][1]);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:depth-2*bev,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:3,steps:1});g.translate(0,0,-(depth-2*bev)/2);return g};
 const cyl=(r,h,seg)=>{const g=new THREE.CylinderGeometry(r,r,h,seg);g.rotateX(Math.PI/2);return g};
 return{body:ext([[-2.1,.3],[2.1,.3],[2.12,.62],[1.55,.8],[.75,.86],[-1.5,.9],[-2.08,.84],[-2.12,.55]],1.68,.07),glass:ext([[.62,.86],[.28,1.36],[-.95,1.38],[-1.42,.9]],1.5,.03),roof:ext([[.3,1.36],[.26,1.42],[-.93,1.44],[-.97,1.38]],1.52,.02),
  arch:cyl(.4,.1,18),tire:cyl(.32,.24,20),hub:cyl(.19,.26,14),hl:new THREE.BoxGeometry(.06,.12,.34),tl:new THREE.BoxGeometry(.05,.14,.36),mir:new THREE.BoxGeometry(.14,.1,.18),bump:new THREE.BoxGeometry(.12,.16,1.7),plate:new THREE.BoxGeometry(.03,.14,.42)}})();
const CARM={glass:new THREE.MeshPhongMaterial({color:0x18222c,shininess:90,specular:0x6688aa}),dark:new THREE.MeshLambertMaterial({color:0x111111}),chrome:new THREE.MeshPhongMaterial({color:0xaaaaaa,shininess:80}),hl:new THREE.MeshBasicMaterial({color:0xfff4d0}),tl:new THREE.MeshBasicMaterial({color:0xc01818}),plate:new THREE.MeshLambertMaterial({color:0xeeeeee})};
function car(x,z,col){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const paint=new THREE.MeshPhongMaterial({color:col,shininess:60,specular:0x444444});
  const add=(geo,mat,px,py,pz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);g.add(m);return m};
  add(CARG.body,paint,0,0,0);add(CARG.glass,CARM.glass,0,0,0);add(CARG.roof,paint,0,0,0);
  for(const wx of[-1.28,1.28])for(const s of[-1,1]){add(CARG.arch,CARM.dark,wx,.36,s*.86);add(CARG.tire,CARM.dark,wx,.32,s*.82);add(CARG.hub,CARM.chrome,wx,.32,s*.82)}
  for(const s of[-1,1]){add(CARG.hl,CARM.hl,2.1,.66,s*.6);add(CARG.tl,CARM.tl,-2.1,.7,s*.62);add(CARG.mir,paint,.55,.98,s*.9)}
  add(CARG.bump,CARM.dark,2.1,.4,0);add(CARG.bump,CARM.dark,-2.1,.4,0);add(CARG.plate,CARM.plate,-2.15,.5,0)}
car(-6,12.2,0xd9382a);car(11,12.3,0xe9e9ee);car(26,12.2,0x2a6fd0);car(-30,12.3,0xf0b020);
for(let i=0;i<5;i++)box(.5,.02,6.3,B(0xe8e6da),11+i*.95,.03,9.75);
for(const cx of[-6,11])AABB.push([cx-1.9,cx+1.9,11.3,13.2]);for(const px of[-14,-2,10,22])AABB.push([px-.3,px+.3,13.9,14.5]);

box(30,.2,10,M(0x15171d),-8,.1,32);
/* sky */
ZS.STARS;ZS.MOON;
{const g=new THREE.BufferGeometry(),n=220,a=new Float32Array(n*3);for(let i=0;i<n;i++){const th=Math.random()*Math.PI*2,ph=Math.random()*1.2+.15,r=110;a[i*3]=Math.cos(th)*Math.cos(ph)*r;a[i*3+1]=Math.sin(ph)*r;a[i*3+2]=Math.sin(th)*Math.cos(ph)*r}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));ZS.STARS=new THREE.Points(g,new THREE.PointsMaterial({color:0x9aa6c8,size:1.6,sizeAttenuation:false,fog:false}));scene.add(ZS.STARS);
 ZS.MOON=new THREE.Mesh(new THREE.SphereGeometry(4,8,6),new THREE.MeshBasicMaterial({color:0xcfd6e8,fog:false}));ZS.MOON.position.set(-55,45,95);scene.add(ZS.MOON)}
/* your house: x 3..15, z 15..23 */
const hwT=(w,h)=>M(0xffffff,{map:ctex(16,16,c=>{c.fillStyle='#b0a58c';c.fillRect(0,0,16,16);c.fillStyle='#8a8070';c.fillRect(0,10,16,6);c.fillStyle='#5a5446';c.fillRect(0,10,16,1)},w/2.4,1),side:THREE.DoubleSide});
function hw(w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),hwT(w,h));m.userData.hw=1;m.position.set(x,y,z);m.rotation.y=ry;scene.add(m)}
hw(2.5,3,4.25,1.5,15,0);hw(8.3,3,10.85,1.5,15,0);hw(1.2,.8,6.1,2.6,15,0);hw(12,3,9,1.5,23,0);hw(8,3,3,1.5,19,Math.PI/2);hw(8,3,15,1.5,19,Math.PI/2);
/* new layout: dining x3..7.2 | Atuk x7.2..11.2 + mine x11.2..15 (z15..19.4) | back hall z19.4..23 */
hw(4.9,3,7.2,1.5,17.45,Math.PI/2);hw(1.9,3,7.2,1.5,22.05,Math.PI/2);hw(1.2,.8,7.2,2.6,20.5,Math.PI/2);
hw(4.4,3,11.2,1.5,17.2,Math.PI/2);
hw(1.4,3,7.9,1.5,19.4,0);hw(3,3,11.1,1.5,19.4,0);hw(1.4,3,14.3,1.5,19.4,0);hw(1,.8,9.1,2.6,19.4,0);hw(1,.8,13.1,2.6,19.4,0);
for(const dx of[8.6,9.6,12.6,13.6])box(.08,2.2,.12,M(0x5a3a28),dx,1.1,19.4);box(1.2,.08,.12,M(0x5a3a28),9.1,2.2,19.4);box(1.2,.08,.12,M(0x5a3a28),13.1,2.2,19.4);
function doorLeaf(hx,hz,th,w){const g=new THREE.Group();g.position.set(hx,0,hz);g.rotation.y=th;scene.add(g);box(w,2.1,.05,M(0x6a4630),w/2,1.05,0,g);box(.05,.12,.09,M(0xc9a24a),w-.1,1.0,0,g);return g}
const D_ATUK=doorLeaf(8.6,19.4,1.45,1.0),D_ME=doorLeaf(12.6,19.4,1.45,1.0);doorLeaf(-7,2.0,-.12,1.0);
const RLGT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(.4,'rgba(255,225,150,.28)');g.addColorStop(1,'rgba(255,225,150,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const ROOMLAMPS=[];
function roomLamp(x,z){const g=new THREE.Group();g.position.set(x,2.97,z);scene.add(g);
 /* Malaysian batten tube light, flat on the ceiling */
 box(1.3,.035,.11,M(0xdedede),0,-.018,0,g);
 const tb=new THREE.Mesh(new THREE.CylinderGeometry(.021,.021,1.2,10),B(0xf4faff,{fog:false}));tb.rotation.z=Math.PI/2;tb.position.y=-.052;g.add(tb);
 box(.05,.03,.05,M(0x777777),-.62,-.04,0,g);box(.05,.03,.05,M(0x777777),.62,-.04,0,g);
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:RLGT,color:0xd2ebff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));gl.scale.set(1.5,.7,1);gl.material.opacity=.45;gl.position.y=-.12;g.add(gl);ROOMLAMPS.push(g);
 lightPool(x,.04,z,2.6,.75,0);lightPool(x,2.94,z,1.9,.55,0,1)}
roomLamp(5.2,19);roomLamp(9.1,17.2);roomLamp(13.1,17.2);roomLamp(11,21.2);
fl(3,15,15,23,chk('#6b5a44','#5e4e3a',24,16));const HCEIL=new THREE.MeshBasicMaterial({color:0xcfc8b8});cl(3,15,15,23,HCEIL,2.97);
/* house dressing: grimy plaster ceiling + rail, family pictures, calendar, shelf, rug (all Lambert so the borrowed shop lights shade them) */
{const mkT=(w,h,fn,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t};
 let s=11;const rr=()=>(s=(s*16807)%2147483647)/2147483647;
 HCEIL.map=mkT(32,32,(x)=>{x.fillStyle='#e2d5b4';x.fillRect(0,0,32,32);for(let i=0;i<26;i++){x.fillStyle='rgba(90,78,56,'+(.08+rr()*.12)+')';x.fillRect(rr()*32|0,rr()*32|0,2+rr()*5|0,2+rr()*4|0)}x.fillStyle='rgba(70,58,40,.28)';x.fillRect(6,10,6,4);x.fillRect(20,21,6,4)},[5,3.3]);HCEIL.needsUpdate=true;
 const LM=(o)=>new THREE.MeshLambertMaterial(Object.assign({flatShading:true},o));
 const bx=(w,h,d,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),LM({color:col}));m.position.set(x,y,z);m.userData.noSoot=1;scene.add(m);return m};
 const rm=LM({color:0x6b6553}),rg=[];const rb=(w,h,d,x,y,z)=>{const b=new THREE.BoxGeometry(w,h,d);b.translate(x,y,z);rg.push(b)};
 rb(12,.1,.1,9,2.92,15.05);rb(12,.1,.1,9,2.92,22.95);rb(.1,.1,8,3.05,2.92,19);rb(.1,.1,8,14.95,2.92,19);
 {const pos=[],nor=[],idx=[];let o=0;rg.forEach(b=>{const p=b.attributes.position,n=b.attributes.normal;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}b.index.array.forEach(i=>idx.push(i+o));o+=p.count});
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));mg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));mg.setIndex(idx);const r=new THREE.Mesh(mg,rm);r.userData.noSoot=1;scene.add(r)}
 const frame=(x,y,z,ry,w,h,fn)=>{const gp=new THREE.Group();gp.position.set(x,y,z);gp.rotation.y=ry;scene.add(gp);gp.userData.noSoot=1;
  const f=new THREE.Mesh(new THREE.BoxGeometry(w+.06,h+.06,.04),LM({color:0x4a3220}));f.userData.noSoot=1;gp.add(f);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),LM({map:mkT(40,Math.max(8,Math.round(40*h/w)),fn)}));p.position.z=.025;p.userData.noSoot=1;gp.add(p);return gp};
 const fam=(x,w,h)=>{x.fillStyle='#b9ae93';x.fillRect(0,0,w,h);x.fillStyle='#8d8672';x.fillRect(2,2,w-4,h-4);for(let i=0;i<4;i++){x.fillStyle=['#a8795a','#c9a27e','#7a8aa0','#9a5a5a'][i];x.fillRect(5+i*8,h*.35,5,h*.5);x.fillStyle='#e3c7a8';x.fillRect(5+i*8,h*.2,5,5)}};
 const sea=(x,w,h)=>{x.fillStyle='#8fb0b8';x.fillRect(0,0,w,h);x.fillStyle='#d9c9a0';x.fillRect(0,h*.65,w,h);x.fillStyle='#4a7a8a';x.fillRect(0,h*.5,w,h*.15);x.fillStyle='#f0e4b8';x.fillRect(w*.7,6,6,6)};
 const cal=(x,w,h)=>{x.fillStyle='#e8dfc6';x.fillRect(0,0,w,h);x.fillStyle='#a02a20';x.fillRect(0,0,w,Math.round(h*.25));x.fillStyle='#555';for(let i=0;i<4;i++)for(let j=0;j<5;j++)x.fillRect(4+j*7,h*.38+i*6,4,3)};
 /* family photos (your game people, real places) */
 const pframe=(x,y,z,ry,w,h,url)=>{const gp=new THREE.Group();gp.position.set(x,y,z);gp.rotation.y=ry;scene.add(gp);gp.userData.noSoot=1;
  const fr=new THREE.Mesh(new THREE.BoxGeometry(w+.05,h+.05,.04),LM({color:0x4a3220}));fr.userData.noSoot=1;gp.add(fr);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),LM({color:0xb8b0a0}));pl.position.z=.025;pl.userData.noSoot=1;gp.add(pl);
  new THREE.TextureLoader().load(url,t=>{t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;pl.material=LM({map:t})});return gp};
 pframe(8.5,1.65,15.04,0,.5,.41,'./photos/p4.png');pframe(9.5,1.65,15.04,0,.5,.41,'./photos/p1.png');
 pframe(12.2,1.65,15.04,0,.5,.41,'./photos/p2.png');pframe(12.95,1.62,15.04,0,.5,.41,'./photos/p3.png');frame(13.62,1.55,15.04,0,.3,.42,cal);
 pframe(4.55,1.95,22.96,Math.PI,.62,.51,'./photos/p5.png');
 frame(12.5,1.6,22.96,Math.PI,.6,.45,sea);   /* the family frame that sat behind the altar is gone */
 bx(.09,.13,.02,0xd9d2bf,7.0,1.25,15.03);
 bx(.18,.04,.9,0x6b4a30,3.1,1.5,16.2);bx(.14,.14,.14,0x9a5a3a,3.1,1.6,16.0);bx(.18,.16,.18,0x3f7a45,3.1,1.74,16.0);
 const rug=mkT(32,40,(x,w,h)=>{x.fillStyle='#7a2f2a';x.fillRect(0,0,w,h);x.fillStyle='#b9893e';x.fillRect(2,2,w-4,2);x.fillRect(2,h-4,w-4,2);x.fillRect(2,2,2,h-4);x.fillRect(w-4,2,2,h-4);x.fillStyle='#d9c08a';x.fillRect(8,10,w-16,h-20);x.fillStyle='#7a2f2a';x.fillRect(10,12,w-20,h-24);x.fillStyle='#b9893e';x.fillRect(13,16,w-26,h-32)});
 const ru=new THREE.Mesh(new THREE.PlaneGeometry(2,2.5),LM({map:rug}));ru.rotation.x=-Math.PI/2;ru.position.set(4.35,.025,18.4);ru.userData.noSoot=1;scene.add(ru)}

{const g=new THREE.Group();g.position.set(5.5,0,15);g.rotation.y=-1.25;scene.add(g);box(1.2,2.1,.06,M(0x5a3a28),.6,1.05,0,g);g.traverse(n=>{});window.__doorG=g}
const doorMesh=window.__doorG.children[0];
/* Chinese touches: red couplets beside the front door and the altar, a fu diamond on the door, red lanterns hung outside under the porch */
{const FONT='900 %spx "Noto Serif CJK SC","Noto Sans CJK SC","Microsoft YaHei","PingFang SC",serif';
 const tx=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
 const couplet=(txt,x,y,z)=>{const t=tx(64,256,(g,w,h)=>{g.fillStyle='#b01a14';g.fillRect(0,0,w,h);g.strokeStyle='#e0b84a';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#f0cc62';g.font=FONT.replace('%s',34);g.textAlign='center';g.textBaseline='middle';[...txt].forEach((c,i)=>g.fillText(c,w/2,26+i*34))});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.9),new THREE.MeshLambertMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=Math.PI;m.userData.noSoot=1;scene.add(m)};
 couplet('天增岁月人增寿',5.1,1.55,14.94);couplet('春满乾坤福满门',7.1,1.55,14.94);
 couplet('祖德流芳远',5.22,1.58,22.93);couplet('子孙绳武长',7.0,1.58,22.93);
 const fu=new THREE.Mesh(new THREE.PlaneGeometry(.26,.26),new THREE.MeshBasicMaterial({map:tx(64,64,(g,w,h)=>{g.translate(32,32);g.rotate(Math.PI/4);g.fillStyle='#c01a14';g.fillRect(-22,-22,44,44);g.rotate(-Math.PI/4);g.fillStyle='#f0cc62';g.font=FONT.replace('%s',34);g.textAlign='center';g.textBaseline='middle';g.fillText('福',0,2)}),transparent:true}));
 fu.position.set(.6,1.3,-.04);fu.rotation.y=Math.PI;fu.userData.noSoot=1;window.__doorG.add(fu);
 hangLantern(4.75,2.3,14.2,.22,2.92,1);hangLantern(7.45,2.3,14.2,.22,2.92,1)}
/* sofa faces the TV; the aisle from the front door to the altar stays clear */
{const SC=0x6a5a7a,SD=0x5a4a6a;box(.8,.42,1.8,M(SC),4.6,.21,18.5);box(.2,.58,1.8,M(SC),5.1,.71,18.5);box(.8,.18,.2,M(SD),4.6,.5,17.7);box(.8,.18,.2,M(SD),4.6,.5,19.3);box(.6,.12,.62,M(0x7a6a8a),4.55,.48,18.15);box(.6,.12,.62,M(0x7a6a8a),4.55,.48,18.85);AABB.push([4.0,5.2,17.6,19.4])}
/* dining table + chairs + clock */
/* the dining table sits in the kitchen corner, beside the fridge */
box(1.6,.06,.95,M(0x7a5a38),11.1,.75,21.3);for(const dx of[-.7,.7])for(const dz of[-.4,.4])box(.07,.72,.07,M(0x4a3420),11.1+dx,.36,21.3+dz);AABB.push([10.3,11.9,20.8,21.8]);
for(const [cx,cz] of[[10.55,22.150000000000002],[11.65,22.150000000000002],[10.55,20.45],[11.65,20.45]]){box(.42,.05,.42,M(0xb0453a),cx,.45,cz);box(.42,.5,.05,M(0xb0453a),cx,.72,cz+(cz>21.3?.2:-.2));for(const dx of[-.17,.17])for(const dz of[-.17,.17])box(.04,.43,.04,M(0x3a2a18),cx+dx,.22,cz+dz)}
{const ck=ctex(32,32,c=>{c.fillStyle='#f3efe2';c.beginPath();c.arc(16,16,15,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=1.5;c.stroke();c.fillStyle='#222';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(16+Math.sin(a)*12.5-.8,16-Math.cos(a)*12.5-.8,1.6,1.6)}});

 /* big wall clock above sofa */const wc=new THREE.Mesh(new THREE.CircleGeometry(.32,24),new THREE.MeshBasicMaterial({map:(()=>{const t=new THREE.TextureLoader().load('tex/clockface.jpg');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})()}));wc.position.set(3.04,2.05,18.5);wc.rotation.y=Math.PI/2;scene.add(wc);
 /* the living-room clock keeps real time (the shop clock stays stopped at 5:48) */
 {const gp=new THREE.Group();gp.position.set(3.05,2.05,18.5);gp.rotation.y=Math.PI/2;gp.name='lrClock';scene.add(gp);
  const hh=new THREE.Group(),mh=new THREE.Group();gp.add(hh,mh);box(.022,.14,.006,B(0x111111),0,.063,.006,hh);box(.012,.24,.006,B(0x111111),0,.105,.007,mh);box(.04,.04,.01,B(0x111111),0,0,.006,gp);gp.userData={hh,mh}}}
/* TV cupboard on the west wall (where the photo table used to be) */
box(.5,.7,1.4,M(0x5a3a28),3.3,.35,18.5);box(.56,.05,1.5,M(0x6b4a30),3.3,.72,18.5);box(.04,.5,.04,M(0x3a2a18),3.3,.77,18.5);
box(.1,.56,.98,M(0x111114),3.42,1.04,18.5);{const sc=new THREE.Mesh(new THREE.BoxGeometry(.02,.48,.88),new THREE.MeshBasicMaterial({color:0x232b2e}));sc.position.set(3.475,1.04,18.5);scene.add(sc)}
AABB.push([3,3.7,17.7,19.3]);
/* photo table beside the altar, on the south wall */
box(1.3,.9,.5,M(0x5a3a28),4.55,.45,22.4);box(1.4,.05,.6,M(0x6b4a30),4.55,.92,22.4);const PHOTO=[];
{const fr=box(.54,.46,.04,M(0x222222),4.55,1.2,22.45);PHOTO.push(fr);
 const ph=new THREE.Mesh(new THREE.PlaneGeometry(.46,.38),B(0x9a9486));ph.position.set(4.55,1.2,22.42);ph.rotation.y=Math.PI;scene.add(ph);PHOTO.push(ph);
 /* the memory photo: you and Atuk in front of the shop */
 new THREE.TextureLoader().load('./photo.png',t=>{t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;ph.material=new THREE.MeshBasicMaterial({map:t})})}
box(.12,.07,.12,M(0xd2a640),4.05,.985,22.4);for(const dx of[-.03,0,.03])box(.01,.2,.01,B(0xff5a3a),4.05+dx,1.12,22.4);
AABB.push([3.9,5.2,22.1,22.7]);

/* leaving the house at the start of every new day: open the door, step out, close it behind you */
const doorSeen={};
async function doorOut(){ZS.busy=true;await ZS.cineIn();const dg=window.__doorG;dg.rotation.y=0;
  const walk=(x,z,ms)=>{const x0=ZS.P.x,z0=ZS.P.z;let st=0;return ZS.tween(k=>{const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;ZS.P.x=x0+(x-x0)*e;ZS.P.z=z0+(z-z0)*e;st++;ZS.EYE.y=1.6+Math.sin(performance.now()/110)*.03;if(st%16===0)ZS.A.step()},ms).then(()=>{ZS.EYE.y=1.6})};
  ZS.CINE.noclip=true;await ZS.camTo(6.0,15.75,0,0,500);
  ZS.handAct('reach',1500);await ZS.csleep(450);ZS.A.click();ZS.A.nz(.8,300,520,.1,'bandpass',4);
  ZS.A.door();await ZS.tween(k=>{dg.rotation.y=-1.25*Math.min(1,k*1.15)},1000);
  await walk(6.1,14.5,1500);
  await ZS.camTo(6.1,14.5,Math.PI,0,750);ZS.handAct('reach',1500);await ZS.csleep(450);
  await ZS.tween(k=>{const e=k*k*(3-2*k);dg.rotation.y=-1.25*(1-e)},850);ZS.A.knock();ZS.A.nz(.18,160,60,.4,'lowpass');await ZS.csleep(500);
  await ZS.camTo(6.1,14.5,0,0,700);ZS.CINE.noclip=false;ZS.busy=false;await ZS.cineOut()}
/* family altar facing the front door: red cabinet, plaque, candles, burning joss sticks */
const ALT={fl:[],sm:[],tip:[]};
{const gp=new THREE.Group();gp.position.set(6.1,0,22.6);scene.add(gp);
 const bx=(w,h,d,c,x,y,z,e)=>box(w,h,d,M(c,e?{emissive:e}:{}),x,y,z,gp);
 const cy=(r,h,c,x,y,z,e,r2)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r2||r,r,h,10),M(c,e?{emissive:e}:{}));m.position.set(x,y,z);gp.add(m);return m};
 const RED=0x8a1a14,DR=0x5e0f0b,GOLD=0xd2a640;
 /* the altar cabinet is one flat picture (tex/altar_home.webp: carved gold, dragon doors, plaque, couplets) against the wall, with a real shelf slab in front for the offerings */
 {const at=new THREE.TextureLoader().load('tex/altar_home.webp');at.colorSpace=THREE.SRGBColorSpace;at.anisotropy=4;
  /* a solid block: the picture is the front, the sides and top are plain dark red lacquer */
  const cab=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.3),new THREE.MeshLambertMaterial({map:at,alphaTest:.5,emissive:0xffffff,emissiveMap:at,emissiveIntensity:.32}));cab.position.set(0,1.15,-.004);cab.rotation.y=Math.PI;gp.add(cab);
  /* the niche is a real hole (40 x 43 cm, 30 cm deep): the front picture is see-through there, the block is built around it, and the back of the niche shows the dark wood from the picture */
  bx(1.1,1.17,.35,0x5a1812,0,.585,.175);bx(1.1,.52,.35,0x5a1812,0,1.86,.175);bx(.45,.43,.35,0x5a1812,-.425,1.385,.175);bx(.45,.43,.35,0x5a1812,.425,1.385,.175);bx(1.2,.07,.35,0x4a1410,0,2.15,.175);
  const nt=at.clone();nt.needsUpdate=true;nt.repeat.set(214/640,232/1230);nt.offset.set(213/640,1-604/1230);
  const nb=new THREE.Mesh(new THREE.PlaneGeometry(.4,.43),new THREE.MeshLambertMaterial({map:nt,emissive:0xffffff,emissiveMap:nt,emissiveIntensity:.22}));nb.position.set(0,1.385,.3);nb.rotation.y=Math.PI;gp.add(nb);
  bx(1.1,.05,.3,0x6a1a14,0,.93,-.15);bx(1.14,.025,.34,GOLD,0,.9,-.15)}
 cy(.09,.04,GOLD,0,1.19,.12,0x3a2a08);cy(.07,.22,GOLD,0,1.32,.12,0x3a2a08,.1);{const hd=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),M(GOLD,{emissive:0x3a2a08}));hd.position.set(0,1.49,.12);gp.add(hd)}
 const stex=d=>{const cv=document.createElement('canvas');cv.width=cv.height=64;d(cv.getContext('2d'));return new THREE.CanvasTexture(cv)};
 const fxT=stex(c=>{const gr=c.createRadialGradient(32,36,2,32,34,28);gr.addColorStop(0,'rgba(255,240,170,1)');gr.addColorStop(.4,'rgba(255,150,40,.8)');gr.addColorStop(1,'rgba(255,70,10,0)');c.fillStyle=gr;c.fillRect(0,0,64,64)});
 const smT=stex(c=>{const gr=c.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(235,235,235,.5)');gr.addColorStop(1,'rgba(235,235,235,0)');c.fillStyle=gr;c.fillRect(0,0,64,64)});
 const sp=(x,y,z,s,tex,op,add)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,opacity:op,depthWrite:false,fog:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));m.position.set(x,y,z);m.scale.set(s,s,1);gp.add(m);return m};
 for(const [x,y,h] of[[-.2,1.27,.2],[.2,1.27,.2],[-.55,1.01,.16],[.55,1.01,.16]]){const zz=y>1.2?.1:-.04;cy(.035,h,0xc0201a,x,y,zz,0x300604);const f=sp(x,y+h/2+.13,zz,.22,fxT,1,1);ALT.fl.push([f,.22])}
 cy(.1,.1,GOLD,0,.99,-.08,0x3a2a08,.12);cy(.085,.02,0x3a2a14,0,1.045,-.08);
 for(const [dx,dz] of[[-.04,0],[0,-.03],[.04,0],[-.02,.03],[.02,.03]]){cy(.005,.26,0x9a2a1a,dx,1.18,-.08+dz,0x200604);const tp=sp(dx,1.31,-.08+dz,.1,fxT,.9,1);ALT.tip.push(tp)}
 cy(.14,.015,0xe8e0d0,-.4,.96,-.08);for(const [x,z] of[[-.45,-.1],[-.35,-.1],[-.4,-.02]]){const o=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0xf08a1a,{emissive:0x301800}));o.position.set(x,1.01,z);gp.add(o)}
 for(const x of[.3,.4,.5])cy(.03,.04,0xf2f0e8,x,.96,-.14);bx(.09,.13,.01,0xc0201a,.28,.98,-.18);
 for(let i=0;i<9;i++){const s=sp(0,1.4+i*.14,-.08,.12+i*.045,smT,Math.max(.1,.5-i*.05));ALT.sm.push([s,i])}
 const halo=sp(0,1.3,-.5,3.4,fxT,.2,1);ALT.halo=halo;
 AABB.push([5.4,6.8,22.2,23.1]);ALT.gp=gp}
function animAltar(t){for(const [f,s] of ALT.fl){const k=1+Math.sin(t*11+f.position.x*7)*.12+Math.sin(t*23+f.position.x)*.08;f.scale.set(s*k,s*1.5*k,1)}
  for(const tp of ALT.tip)tp.material.opacity=.7+Math.sin(t*3+tp.position.x*40)*.2;
  for(const [s,i] of ALT.sm){const ph=(t*.18+i*.11)%1.2;s.position.x=Math.sin(t*.9+i*1.3)*.05*(1+i*.4);s.material.opacity=Math.max(.06,.5-i*.05)*(.8+Math.sin(t*1.7+i)*.2)}
  if(ALT.halo)ALT.halo.material.opacity=.17+Math.sin(t*5)*.03}

/* Atuk's room */
box(1.0,.35,2.0,M(0x6a5a44),7.75,.18,16.15);box(.95,.12,1.9,M(0x3f6f8a),7.75,.42,16.25);box(.6,.12,.35,M(0xe8e4d8),7.75,.52,15.4);AABB.push([7.2,8.28,15.1,17.2]);
box(.9,2.0,.5,M(0x5a3a28),10.6,1.0,15.4);AABB.push([10.1,11.1,15.15,15.65]);box(.45,.5,.45,M(0x5a3a28),8.6,.25,15.4);box(.22,.04,.22,M(0xf2d48a),8.6,.55,15.4);AABB.push([8.35,8.85,15.15,15.65]);
box(.5,.02,.7,M(0x8a3a3a),8.95,.011,16.6);
/* my room extras */
box(1.1,.05,.5,M(0x6b4a30),12.0,.72,15.5);for(const dx of[-.5,.5])box(.05,.7,.05,M(0x3a301f),12.0+dx,.35,15.5);box(.35,.04,.35,M(0xf2d48a),12.3,.77,15.5);AABB.push([11.4,12.65,15.15,15.85]);
box(.7,1.7,.45,M(0x5a3a28),11.7,.85,18.95);AABB.push([11.35,12.05,18.7,19.2]);
box(2.2,.4,1.2,M(0x6a6f8a),13.9,.2,17);box(.3,.1,.8,M(0xd8d8d8),14.8,.45,17);AABB.push([12.8,15,16.4,17.6]);
box(.7,1.8,.7,M(0xc8ccd0),14.5,.9,22.5);AABB.push([14.1,15,22.1,22.9]);
ZONES.push([-1.7,1.7,3.5,4.45],[-14,14,4.4,14.3],[5.65,6.55,14.2,15.4],[3.35,6.85,15.35,22.65],[6.8,7.6,20.15,20.85],[7.55,10.85,15.35,19.05],[11.55,14.65,15.35,19.05],[7.55,14.65,19.75,22.65],[8.75,9.45,19.0,19.8],[12.75,13.45,19.0,19.8]);

const BALC=[];
/* ---- house exterior: upper floor, hip roof, balcony, porch, garden ---- */
{const paint='#f6e3a1';
 const front=M(0xffffff,{map:ctex(48,13,c=>{c.fillStyle=paint;c.fillRect(0,0,48,13);c.fillStyle='rgba(0,0,0,.1)';c.fillRect(0,11,48,2);c.fillStyle='#fff';c.fillRect(0,0,48,1);
   for(const wx of[6,34]){c.fillStyle='#fff';c.fillRect(wx-1,2,10,9);c.fillStyle='#2b3947';c.fillRect(wx,3,8,7);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(wx,6,8,1);c.fillStyle='#fff';c.fillRect(wx+3,3,2,7);c.fillStyle='#b5651d';c.fillRect(wx-2,2,1,9);c.fillRect(wx+9,2,1,9)}
   c.fillStyle='#fff';c.fillRect(19,1,10,11);c.fillStyle='#e8c35a';c.fillRect(20,2,8,10);c.fillStyle='rgba(120,70,20,.5)';c.fillRect(23,2,2,10);c.fillStyle='#fff';c.fillRect(19,1,10,1)})});
 const sideM=M(0xf6e3a1),topM=M(0xd9c98a);
 const up=new THREE.Mesh(new THREE.BoxGeometry(12.1,3.2,8.1),[sideM,sideM,topM,topM,sideM,front]);up.position.set(9,4.6,19);scene.add(up);
 const rg=new THREE.ConeGeometry(1,2.3,4);rg.rotateY(Math.PI/4);
 const roof=new THREE.Mesh(rg,M(0xffffff,{map:ctex(16,16,c=>{c.fillStyle='#b5532f';c.fillRect(0,0,16,16);c.fillStyle='#8f3d20';for(let y=0;y<16;y+=4)c.fillRect(0,y,16,1);for(let x=0;x<16;x+=4)c.fillRect(x,0,1,16)},8,2)}));
 roof.userData.rf=1;roof.scale.set(7.4/.7071,1,5.4/.7071);roof.position.set(9,7.35,19);scene.add(roof);
 box(14.2,.25,10.2,M(0x8f3d20),9,6.25,19);
 /* balcony + railing */
 box(4.6,.18,1.0,M(0xd9c98a),9,3.1,14.55);for(let i=0;i<=8;i++)box(.06,.7,.06,M(0xffffff),6.95+i*.55,3.5,14.1);box(4.6,.06,.08,M(0xffffff),9,3.85,14.1);
 for(const [px,col] of[[7.4,0xff6f91],[10.6,0xffb703]]){const pt=new THREE.Mesh(new THREE.CylinderGeometry(.15,.11,.22,7),M(0xb85a3a));pt.position.set(px,4.0,14.2);scene.add(pt);const b=new THREE.Mesh(new THREE.SphereGeometry(.2,6,5),M(0x3da34f));b.position.set(px,4.25,14.2);scene.add(b);const f=new THREE.Mesh(new THREE.SphereGeometry(.07,5,4),B(col));f.position.set(px+.08,4.4,14.28);scene.add(f);BALC.push(pt,b,f)}
 /* porch over the door + pillars */
 box(3.2,.14,1.3,M(0x8f3d20),6.1,2.85,14.45);for(const px of[4.6,7.6])box(.18,2.8,.18,M(0xffffff),px,1.4,13.9);AABB.push([4.45,4.75,13.75,14.05],[7.45,7.75,13.75,14.05]);
 /* low gate wall + plants + number plate */
 for(const px of[3.4,8.8,10.6,12.4,14.2]){const pt=new THREE.Mesh(new THREE.CylinderGeometry(.28,.2,.4,8),M(0xb85a3a));pt.position.set(px,.2,14.6);scene.add(pt);for(const [dx,dy,r] of[[0,.75,.36],[.16,.6,.26]]){const l=new THREE.Mesh(new THREE.SphereGeometry(r,7,5),M(0x3da34f));l.position.set(px+dx,dy,14.6);scene.add(l)}}
 const plate=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),B(0xffffff));plate.position.set(6.1,2.38,14.93);plate.rotation.y=Math.PI;scene.add(plate);
 const pt2=new THREE.Mesh(new THREE.PlaneGeometry(.46,.26),new THREE.MeshBasicMaterial({map:ctex(46,26,c=>{c.fillStyle='#f5f5f0';c.fillRect(0,0,46,26);c.fillStyle='#8f3d20';c.font='bold 18px monospace';c.textAlign='center';c.fillText('No.7',23,19)})}));pt2.position.set(6.1,2.38,14.92);pt2.rotation.y=Math.PI;scene.add(pt2);
 /* lit upstairs window (warm) */
 const lw=new THREE.Mesh(new THREE.PlaneGeometry(.8,.65),B(0xf2d48a));lw.position.set(9,4.55,14.93);lw.rotation.y=Math.PI;scene.add(lw)}
/* ---- waypoint: walk-to marker ---- */
const WPS={d1_go:{x:.9,z:5.5,r:.6,go:1,fn:((...a)=>ZS.d1Knock(...a))},d1_greet:{x:2.8,z:3.05,r:.6,go:1,fn:((...a)=>ZS.cineAtuk(...a))},d1_report:{x:2.8,z:3.05,r:.6,go:1,fn:((...a)=>ZS.cineAtuk(...a))},d1_back:{x:2.8,z:3.05,r:.6,go:1,fn:((...a)=>ZS.cineAtuk(...a))},d1_rule:{x:2.8,z:3.05,r:.6,go:1,fn:((...a)=>ZS.cineAtuk(...a))},d1_bath:{x:-8.2,z:2.5,r:.6,go:1,fn:((...a)=>ZS.cineBath(...a))},d1_fuse:{x:-4.0,z:.5,r:.7,go:1,fn:((...a)=>ZS.d1FuseAct(...a))},d1_lock:{x:.3,z:5.3,r:.6,go:1,fn:((...a)=>ZS.cineLock(...a))},d1_home:{x:6.1,z:14.0,r:.6,go:1,fn:((...a)=>ZS.cineHome(...a))}};
const WP={x:0,z:0,r:.6};
const WPG=new THREE.Group();WPG.position.set(WP.x,0,WP.z);scene.add(WPG);
{const ring=new THREE.Mesh(new THREE.RingGeometry(WP.r-.04,WP.r,48),new THREE.MeshBasicMaterial({color:0xFFC83A,transparent:true,opacity:.6,depthWrite:false,fog:false,side:THREE.DoubleSide}));ring.material.opacity=.32;ring.rotation.x=-Math.PI/2;ring.position.y=.04;WPG.add(ring);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(WP.r-.05,40),new THREE.MeshBasicMaterial({color:0xFFC83A,transparent:true,opacity:.1,depthWrite:false,fog:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.035;WPG.add(disc);
 const bt=ctex(8,64,c=>{const g=c.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(255,205,90,0)');g.addColorStop(1,'rgba(255,205,90,.9)');c.fillStyle=g;c.fillRect(0,0,8,64)});
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,2.6,10,1,true),new THREE.MeshBasicMaterial({map:bt,transparent:true,opacity:.3,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));beam.visible=false;WPG.add(beam);
 const chev=new THREE.Mesh(new THREE.ConeGeometry(.1,.19,4),new THREE.MeshBasicMaterial({color:0xFFD24A,transparent:true,opacity:.95,fog:false,depthWrite:false}));chev.scale.setScalar(1.0);chev.rotation.x=Math.PI;chev.rotation.y=Math.PI/4;chev.position.y=1.05;WPG.add(chev);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW.material.map,color:0xffc850,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,opacity:.5}));halo.scale.set(.7,.7,1);chev.add(halo);chev.userData.halo=halo;
 WPG.userData={ring,disc,beam,chev}}
function wpTick(){const w=ZS.wpFix?ZS.wpFix(WPS[ZS.state]):WPS[ZS.state];if(ZS.CINE.on){WPG.visible=false;return}if(!w||ZS.busy){WPG.visible=false;if(!w&&$('obj').textContent!==ZS.OBJB)$('obj').textContent=ZS.OBJB;return}
  const d=Math.hypot(ZS.P.x-w.x,ZS.P.z-w.z);WP.x=w.x;WP.z=w.z;WP.r=w.r;WPG.position.set(w.x,0,w.z);WPG.visible=!(w.manual&&w.auto)&&(w.go||d>w.r);
  const t=performance.now()/1000,k=1+Math.sin(t*3)*.04;WPG.userData.ring.scale.set(k,k,1);{const fd=Math.max(.2,Math.min(1,(d-.7)/1.6)),pl=.75+Math.sin(t*3)*.25,c=WPG.userData.chev;c.position.y=1.05+Math.sin(t*2.4)*.05;c.rotation.y=t*1.2;c.material.opacity=Math.min(1,.95*Math.max(.8,fd)*(.9+.1*pl));c.userData.halo.material.opacity=.55*Math.max(.7,fd)*pl;WPG.userData.ring.material.opacity=.38+.17*fd;WPG.userData.disc.material.opacity=.02+.03*fd}
  const txt=ZS.OBJB&&WPG.visible?ZS.OBJB+'  ·  '+Math.max(0,Math.round(d-w.r))+' m':ZS.OBJB;if($('obj').textContent!==txt)$('obj').textContent=txt}
Object.assign(ZS,{LAMPS,CCLED,drawBoard,SKYT,GLOWS,doorLeaf,D_ATUK,D_ME,HCEIL,doorMesh,PHOTO,doorSeen,doorOut,animAltar,BALC,WPS,wpTick});
}
