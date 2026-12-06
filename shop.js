/* shop.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,scene,camera,M,B,ctex,box,wall}=ZS;
/* ---------- room: x -5..5, z -4..4, height 3 ---------- */
const floor=new THREE.Mesh(new THREE.PlaneGeometry(10,8),M(0xffffff,{map:ctex(16,16,c=>{c.fillStyle='#5b5b61';c.fillRect(0,0,16,16);c.fillStyle='#3b3b41';c.fillRect(0,0,8,8);c.fillRect(8,8,8,8)},10,8)}));
floor.rotation.x=-Math.PI/2;scene.add(floor);
const ceil=new THREE.Mesh(new THREE.PlaneGeometry(10,8),M(0x2a2d3a));ceil.rotation.x=Math.PI/2;ceil.position.y=3;scene.add(ceil);
wall(6,3,-5,1.5,-1,Math.PI/2);wall(1,3,-5,1.5,3.5,Math.PI/2);wall(1,.6,-5,2.7,2.5,Math.PI/2);wall(8,3,5,1.5,0,-Math.PI/2);
wall(3.8,3,-3.1,1.5,-4,0);wall(2.1,3,2.25,1.5,-4,0);wall(.7,3,4.65,1.5,-4,0);wall(1,.6,3.8,2.7,-4,0);wall(2.4,1,0,.5,-4,0);wall(2.4,1,0,2.5,-4,0);
wall(3,3,-3.5,1.5,4,Math.PI);wall(3,3,3.5,1.5,4,Math.PI);wall(4,.6,0,2.7,4,Math.PI);
const ledge=box(2.6,.06,.5,M(0x5a4a30),0,1.0,-3.8);
const shutter=new THREE.Mesh(new THREE.PlaneGeometry(4,2.4),M(0xffffff,{map:ctex(8,16,c=>{c.fillStyle='#6a6e74';c.fillRect(0,0,8,16);c.fillStyle='#4b4f55';for(let y=0;y<16;y+=3)c.fillRect(0,y,8,1)},1,6),side:THREE.DoubleSide}));
shutter.position.set(0,3.6,3.96);shutter.rotation.y=Math.PI;scene.add(shutter);
/* menu board + clock */
const menu=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.1),M(0xffffff,{map:ctex(64,80,c=>{c.fillStyle='#1a1a15';c.fillRect(0,0,64,80);c.fillStyle='#e8c35a';c.font='bold 9px monospace';c.fillText('KOPI  2.20',6,16);c.fillText('TEH   2.00',6,30);c.fillText('MILO  2.80',6,44);c.fillText('ROTI BAKAR',6,58);c.fillText('3.50',6,70)})}));menu.position.set(2.0,1.9,-3.97);scene.add(menu);
const clock=new THREE.Mesh(new THREE.CircleGeometry(.24,20),new THREE.MeshBasicMaterial({map:ctex(64,64,c=>{c.fillStyle='#f3efe2';c.beginPath();c.arc(32,32,30,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=3;c.stroke();c.fillStyle='#222';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(32+Math.sin(a)*24-1.4,32-Math.cos(a)*24-1.4,2.8,2.8)}})}));clock.position.set(-3.2,2.3,-3.96);scene.add(clock);
{const gp=new THREE.Group();gp.position.set(-3.2,2.3,-3.95);gp.name='shopClock';scene.add(gp);
 const hh=new THREE.Group(),mh=new THREE.Group();gp.add(hh,mh);box(.028,.11,.008,B(0x111111),0,.05,0,hh);box(.016,.17,.008,B(0x111111),0,.08,0,mh);box(.04,.04,.01,B(0x111111),0,0,0,gp);
 gp.userData={hh,mh}}
/* tables + stools */
const TABLES=[[-3,-1.8],[-3,1.2],[2.8,-1.8],[-.7,-.1]],AABB=[];
const stools=[];
const tm=M(0x6b5a3a),lm=M(0x3a301f),sm=M(0x8a2f2f);
/* real kopitiam furniture: round marble-top tables on a cast-iron pedestal, red moulded plastic stools */
const marbleT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#d8d4c8';g.fillRect(0,0,128,128);
  let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;
  for(let i=0;i<7;i++){g.strokeStyle='rgba(95,100,105,'+(.12+r()*.18)+')';g.lineWidth=.8+r()*1.4;g.beginPath();let x=r()*128,y=0;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(r()-.5)*40;y+=22+r()*10;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<30;i++){g.fillStyle='rgba(120,118,108,'+(r()*.08)+')';g.beginPath();g.arc(r()*128,r()*128,2+r()*7,0,7);g.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
const marbleM=M(0xffffff,{map:marbleT,flatShading:false}),ironM=M(0x1c1c20,{flatShading:false}),apronM=M(0x3a2a1c,{flatShading:false});
const V2=(a)=>a.map(p=>new THREE.Vector2(p[0],p[1]));
const pedG=new THREE.LatheGeometry(V2([[0,0],[.27,0],[.27,.02],[.22,.045],[.09,.1],[.05,.17],[.045,.3],[.05,.55],[.09,.62],[.2,.7],[.2,.72],[0,.72]]),16);
const topG=new THREE.CylinderGeometry(.45,.45,.04,28),apG=new THREE.CylinderGeometry(.4,.4,.05,20);
const stoolG=(()=>{const gs=[];const add=(g,x,y,z,rx=0,rz=0)=>{g=g.toNonIndexed();const m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,0,rz));m.setPosition(x,y,z);g.applyMatrix4(m);gs.push(g)};
  add(new THREE.CylinderGeometry(.21,.21,.05,18),0,.425,0);add(new THREE.CylinderGeometry(.19,.21,.03,18),0,.39,0);   /* seat + lip */
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,sx=Math.cos(a),sz=Math.sin(a),sp=.075;
    const g=new THREE.CylinderGeometry(.018,.014,.4,6);g.translate(0,-.2,0);
    const gg=g.toNonIndexed();const m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(sz*sp*1.0,0,-sx*sp*1.0));m.setPosition(sx*.135,.38,sz*.135);gg.applyMatrix4(m);gs.push(gg)}
  const ring=new THREE.TorusGeometry(.15,.01,5,14);ring.rotateX(Math.PI/2);add(ring,0,.17,0);
  let n=0;gs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;
  gs.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.translate(0,-.225,0);return G})();
sm.side=THREE.DoubleSide;sm.flatShading=false;sm.needsUpdate=true;
for(const [x,z] of TABLES){
  const top=new THREE.Mesh(topG,marbleM);top.position.set(x,.76,z);scene.add(top);
  const ap=new THREE.Mesh(apG,apronM);ap.position.set(x,.715,z);scene.add(ap);
  const pd=new THREE.Mesh(pedG,ironM);pd.position.set(x,0,z);scene.add(pd);
  for(const dz of[-.8,.8]){const s=new THREE.Mesh(stoolG,sm);s.position.set(x,.23,z+dz);scene.add(s);stools.push(s)}
  AABB.push([x-.5,x+.5,z-.5,z+.5])}
const seat=stools[5]; /* table 3, south stool: z -1.0 */
box(1.0,1.0,3.0,M(0x4a3d27),4.2,.5,.5);box(1.04,.06,3.04,M(0x7a6745),4.2,1.02,.5);AABB.push([3.65,4.75,-1.05,2.05]);
/* ---------- kitchen, hall, bathroom ---------- */
function flo(x0,x1,z0,z1,ca,cb){const t=ctex(16,16,c=>{c.fillStyle=ca;c.fillRect(0,0,16,16);c.fillStyle=cb;c.fillRect(0,0,8,8);c.fillRect(8,8,8,8)},(x1-x0)*2,(z1-z0)*2);const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),M(0xffffff,{map:t}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,0,(z0+z1)/2);scene.add(m);
  const c=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),M(0x2a2d3a));c.rotation.x=Math.PI/2;c.position.set((x0+x1)/2,3,(z0+z1)/2);scene.add(c)}
const steel=M(0x9aa0a6),dsteel=M(0x6b7075);
/* kitchen: x -2.5..5, z -7..-4 */
flo(-2.5,5,-9,-4,'#8a928c','#6d7570');wall(7.5,3,1.25,1.5,-9,0);wall(3,3,-2.5,1.5,-5.5,Math.PI/2);wall(3,3,5,1.5,-5.5,-Math.PI/2);wall(2,3,-2.49,1.5,-8,Math.PI/2);wall(2,3,4.98,1.5,-8,-Math.PI/2);
box(4.4,.9,.6,dsteel,-.2,.45,-8.65);box(4.5,.05,.65,steel,-.2,.92,-8.65);
/* kitchen objects: kopi machine, steel sink + tap, cups on saucers, glasses, kettle, jars, plates (shared geometry, few materials) */
{const T=THREE,V=a=>a.map(p=>new T.Vector2(p[0],p[1])),SM=(o)=>new T.MeshStandardMaterial(o);
 const steelO=SM({color:0xaab0b6,metalness:.9,roughness:.32}),dsteelO=SM({color:0x6a7076,metalness:.85,roughness:.4}),whiteO=SM({color:0xe9e6dc,roughness:.22}),glassO=SM({color:0xcfe4ea,roughness:.05,transparent:true,opacity:.42,depthWrite:false}),brewO=SM({color:0x2a1608,roughness:.3}),teaO=SM({color:0xb7864a,roughness:.3}),brassO=SM({color:0xb08a4a,metalness:.9,roughness:.35}),darkO=SM({color:0x151618,roughness:.5,metalness:.4});
 const put=(g,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.userData.noSoot=1;scene.add(o);return o};
 const Z=-8.65,Y=.945;
 /* shared cup-and-saucer geometry for every cup in the game */
 {const hs=[],mg=(g,rx=0,rz=0,x=0,y=0,z=0)=>{g=g.toNonIndexed();const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz));m.setPosition(x,y,z);g.applyMatrix4(m);hs.push(g)};
  mg(new T.LatheGeometry(V([[0,0],[.035,0],[.04,.01],[.05,.045],[.055,.07],[.056,.075],[.05,.075],[.048,.07],[.04,.02],[0,.012]]),16),0,0,0,.012,0);
  mg(new T.LatheGeometry(V([[0,0],[.06,0],[.08,.012],[.085,.016],[.08,.014],[.058,.006],[0,.006]]),16));
  mg(new T.TorusGeometry(.02,.006,6,10,Math.PI),0,-Math.PI/2,.06,.057,0);
  let n=0;hs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;hs.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count});
  ZS.mkCupG=(sc=1.2,cy=.045)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P.slice(),3));g.setAttribute('normal',new T.BufferAttribute(N.slice(),3));g.scale(sc,sc,sc);g.translate(0,-cy,0);return g}}
 /* kopi machine (where the old grey block stood, x -1.4) */
 const MX=-1.4,MZ=Z+.05;put(new T.CylinderGeometry(.16,.16,.3,18),dsteelO,MX,Y+.15,MZ);put(new T.CylinderGeometry(.13,.16,.08,18),steelO,MX,Y+.34,MZ);put(new T.CylinderGeometry(.035,.035,.04,12),brassO,MX,Y+.4,MZ);put(new T.CylinderGeometry(.015,.015,.1,8),brassO,MX,Y+.12,MZ+.17,Math.PI/2);
 /* tea machine (teh tarik / teh ais), right next to the kopi machine */
 {const TX=-.95,TZ=Z+.05;
  put(new T.BoxGeometry(.42,.03,.38),dsteelO,TX,Y+.015,TZ);
  put(new T.CylinderGeometry(.15,.15,.46,20),steelO,TX,Y+.26,TZ);
  put(new T.CylinderGeometry(.12,.15,.06,20),dsteelO,TX,Y+.52,TZ);put(new T.SphereGeometry(.025,10,8),brassO,TX,Y+.57,TZ);
  put(new T.CylinderGeometry(.016,.016,.1,10),brassO,TX,Y+.2,TZ+.17,Math.PI/2);put(new T.CylinderGeometry(.012,.012,.05,10),brassO,TX,Y+.17,TZ+.22);
  put(new T.BoxGeometry(.05,.04,.02),SM({color:0xb23a2a,roughness:.4,emissive:0x501208}),TX,Y+.36,TZ+.151);
  put(new T.BoxGeometry(.3,.015,.14),steelO,TX,Y+.037,TZ+.24)}
 /* things on the prep table: Milo tin, ice bucket with cubes, bread bag (table top y .93, z -6.3) */
 {const TY=.93,iceO=SM({color:0xdff3ff,roughness:.12,transparent:true,opacity:.72,depthWrite:false});
  put(new T.CylinderGeometry(.07,.07,.14,16),SM({color:0x2f6b3a,roughness:.5}),.88,TY+.07,-6.3);put(new T.CylinderGeometry(.072,.072,.03,16),SM({color:0x6a3a1a,roughness:.5}),.88,TY+.155,-6.3);
  put(new T.CylinderGeometry(.11,.085,.2,18),steelO,1.2,TY+.1,-6.3);put(new T.CylinderGeometry(.095,.095,.01,18),iceO,1.2,TY+.205,-6.3);
  for(const [dx,dz,r] of [[-.04,-.02,.3],[.03,.03,.8],[.0,-.05,1.2],[.05,-.03,.5],[-.03,.04,1.0]])put(new T.BoxGeometry(.04,.04,.04),iceO,1.2+dx,TY+.225,-6.3+dz,r,r*.7,0);
  put(new T.BoxGeometry(.22,.13,.1),SM({color:0xf1ead6,roughness:.7}),2.0,TY+.065,-6.52);put(new T.BoxGeometry(.22,.03,.11),SM({color:0xb8452e,roughness:.6}),2.0,TY+.12,-6.52)}
 /* sink at x .95 */
 const SX=.95;put(new T.BoxGeometry(.9,.03,.55),steelO,SX,Y,Z);put(new T.BoxGeometry(.7,.02,.4),darkO,SX,Y+.02,Z);
 for(const [dx,dz,w,d] of [[0,-.2,.74,.04],[0,.2,.74,.04],[-.36,0,.04,.4],[.36,0,.04,.4]])put(new T.BoxGeometry(w,.05,d),steelO,SX+dx,Y+.03,Z+dz);
 put(new T.CylinderGeometry(.05,.05,.01,16),dsteelO,SX,Y+.031,Z);
 for(let i=0;i<7;i++)put(new T.BoxGeometry(.4,.008,.014),steelO,SX-.5,Y+.02,Z-.2+i*.065);
 put(new T.CylinderGeometry(.035,.045,.07,14),steelO,SX,Y+.06,Z-.22);put(new T.CylinderGeometry(.016,.016,.34,10),steelO,SX,Y+.26,Z-.22);
 put(new T.TorusGeometry(.12,.016,8,18,Math.PI),steelO,SX,Y+.43,Z-.1,0,Math.PI/2,0);put(new T.CylinderGeometry(.02,.016,.06,10),steelO,SX,Y+.36,Z+.02);
 for(const dx of[-.16,.16]){put(new T.CylinderGeometry(.018,.018,.05,8),brassO,SX+dx,Y+.06,Z-.22);put(new T.CylinderGeometry(.035,.035,.025,10),brassO,SX+dx,Y+.1,Z-.22)}
 /* cups, saucers, glasses */
 const cupG=new T.LatheGeometry(V([[0,0],[.035,0],[.04,.01],[.05,.045],[.055,.07],[.056,.075],[.05,.075],[.048,.07],[.04,.02],[0,.012]]),16),saucG=new T.LatheGeometry(V([[0,0],[.06,0],[.08,.012],[.085,.016],[.08,.014],[.058,.006],[0,.006]]),16),handG=new T.TorusGeometry(.02,.006,6,10,Math.PI);
 for(const [x,z] of [[-.55,.0],[-.15,.04]]){put(saucG,whiteO,x,Y,Z+z);put(cupG,whiteO,x,Y+.012,Z+z);put(new T.CylinderGeometry(.047,.047,.004,16),brewO,x,Y+.072,Z+z);put(handG,whiteO,x+.06,Y+.045,Z+z,0,0,-Math.PI/2)}
 const glG=new T.LatheGeometry(V([[0,0],[.028,0],[.032,.005],[.04,.11],[.041,.12],[.038,.12],[.03,.012],[0,.01]]),14);
 put(glG,glassO,-.35,Y,Z+.12);put(new T.CylinderGeometry(.034,.03,.07,12),teaO,-.35,Y+.04,Z+.12);put(glG,glassO,-.28,Y,Z-.1);
 /* kettle on the stove, jars on the shelf, plates by the sink */
 put(new T.LatheGeometry(V([[0,0],[.12,0],[.14,.03],[.15,.1],[.12,.17],[.05,.2],[.03,.23],[0,.235]]),16),steelO,2.9,.935,Z);put(new T.SphereGeometry(.025,10,8),darkO,2.9,.935+.245,Z);
 put(new T.CylinderGeometry(.012,.02,.14,8),steelO,3.07,.935+.15,Z,0,0,-1.0);put(new T.TorusGeometry(.09,.012,6,14,Math.PI),darkO,2.9,.935+.16,Z);
 const jar=new T.LatheGeometry(V([[0,0],[.06,0],[.065,.02],[.065,.16],[.05,.18],[.04,.2],[.04,.22],[0,.22]]),14);
 for(let i=0;i<3;i++)put(jar,[whiteO,glassO,glassO][i],-1.7+i*.2,1.93,-8.85);
 for(let i=0;i<7;i++)put(new T.CylinderGeometry(.11,.11,.012,16),whiteO,SX-.8+i*.0,Y+.01+i*.012,Z+.2)}
box(1.2,.9,.6,M(0x3a3d42),3.2,.45,-8.65);for(const x of[2.9,3.5]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.02,8),M(0x111214));b.position.set(x,.92,-8.65);scene.add(b)}
box(.9,.9,.6,dsteel,4.5,.45,-8.65);box(.7,.04,.4,M(0x0e1113),4.5,.93,-8.65);box(.04,.3,.04,steel,4.5,1.08,-8.9);
/* prep table in the middle of the kitchen (sugar, ice, toaster sit on it) */
box(1.8,.06,.8,steel,1.25,.9,-6.3);for(const dx of[-.8,.8])for(const dz of[-.33,.33])box(.05,.9,.05,dsteel,1.25+dx,.45,-6.3+dz);box(1.7,.04,.7,dsteel,1.25,.2,-6.3);
box(1.6,.05,.3,M(0x5a4a30),-1.2,1.9,-8.85);box(1.6,.05,.3,M(0x5a4a30),-1.2,2.35,-8.85);
AABB.push([-2.4,2.0,-9,-8.3],[2.6,3.8,-9,-8.3],[4.05,4.95,-9,-8.3],[.3,2.2,-6.75,-5.85]);
/* the kitchen hatch: a serving window in the wall between the kitchen and the dining area (x -1.2..1.2, z -4) */
{const tile=M(0x3f5a4a),wood=M(0x6b4a2e),top=M(0xb08a5a);
 box(2.4,1.0,.25,tile,0,.5,-4.0);box(2.7,.07,.8,top,0,1.035,-3.8);box(2.5,.05,.32,top,0,1.035,-4.3);
 box(2.6,.1,.14,wood,0,2.0,-4.0);box(.08,1.0,.14,wood,-1.25,1.5,-4.0);box(.08,1.0,.14,wood,1.25,1.5,-4.0)}
/* hall: x -7..-5, z 2..3 */
flo(-7,-5,2,3,'#6a6a70','#55555b');wall(2,3,-6,1.5,2,0);wall(2,3,-6,1.5,3,Math.PI);
/* bathroom: x -9.5..-7, z 1..4 */
flo(-9.5,-7,1,4,'#cfd8dc','#aeb8bd');wall(3,3,-9.5,1.5,2.5,Math.PI/2);wall(2.5,3,-8.25,1.5,1,0);wall(2.5,3,-8.25,1.5,3.97,Math.PI);wall(1,3,-7,1.5,1.5,-Math.PI/2);wall(1,3,-7,1.5,3.5,-Math.PI/2);wall(1,.6,-7,2.7,2.5,-Math.PI/2);
const por=M(0xdfe4e6);
/* real toilet (oval bowl, closed lid, rounded cistern) and a round pedestal basin, in smooth porcelain */
{const pm=new THREE.MeshLambertMaterial({color:0xd8dcd8,emissive:0x101210}),pd2=new THREE.MeshLambertMaterial({color:0xd8dcd8,emissive:0x101210,side:THREE.DoubleSide}),cm=new THREE.MeshPhongMaterial({color:0x8a9296,specular:0xffffff,shininess:90});
 const V2=a=>a.map(p=>new THREE.Vector2(p[0],p[1])),ad=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);scene.add(o);return o};
 const ell=(rx,rz,h)=>{const s=new THREE.Shape();s.absellipse(0,0,rx,rz,0,Math.PI*2,false);if(h){const p=new THREE.Path();p.absellipse(0,0,h[0],h[1],0,Math.PI*2,true);s.holes.push(p)}return s};
 const flat=(sh,d,b)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:24});g.rotateX(-Math.PI/2);return g};
 const rr=(w,h,r)=>{const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
 const tx=-9.1,tz=1.0;
 ad(new THREE.LatheGeometry(V2([[.001,0],[.07,0],[.11,.02],[.13,.12],[.15,.26],[.175,.34],[.19,.385],[.2,.4]]),32),pm,tx,0,tz+.40).scale.set(1,1,1.38);
 ad(new THREE.LatheGeometry(V2([[.001,0],[.12,0],[.12,.05],[.09,.2],[.11,.3]]),20),pm,tx,0,tz+.2);
 ad(flat(ell(.205,.28,[.135,.2]),.02,.012),pm,tx,.405,tz+.39);ad(flat(ell(.2,.275),.015,.01),pm,tx,.445,tz+.39);
 ad(new THREE.ExtrudeGeometry(rr(.38,.44,.04),{depth:.14,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:10}),pm,tx,.72,tz+.02);
 ad(new THREE.BoxGeometry(.41,.025,.19),pm,tx,.945,tz+.1);ad(new THREE.CylinderGeometry(.028,.028,.02,14),cm,tx,.96,tz+.1);
 const sx=-7.7,sz=1.0;
 ad(new THREE.SphereGeometry(1,32,14,0,Math.PI*2,Math.PI/2,Math.PI/2),pd2,sx,.86,sz+.22).scale.set(.27,.14,.2);
 const rim=ad(new THREE.TorusGeometry(1,.06,8,40),pm,sx,.86,sz+.22);rim.rotation.x=Math.PI/2;rim.scale.set(.27,.2,.28);
 ad(new THREE.ExtrudeGeometry(rr(.56,.12,.03),{depth:.12,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelSegments:2,curveSegments:8}),pm,sx,.86,sz+.06);
 ad(new THREE.LatheGeometry(V2([[.001,0],[.085,0],[.07,.06],[.05,.2],[.045,.5],[.06,.66],[.001,.7]]),20),pm,sx,0,sz+.1);
 ad(new THREE.CylinderGeometry(.03,.03,.01,14),cm,sx,.8,sz+.22);
 ad(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,.12,0),new THREE.Vector3(0,.18,.04),new THREE.Vector3(0,.17,.1),new THREE.Vector3(0,.13,.13)]),20,.011,8),cm,sx,.95,sz+.03);
 ad(new THREE.CylinderGeometry(.03,.034,.03,14),cm,sx,.97,sz+.03);
 for(const d of[-1,1]){ad(new THREE.CylinderGeometry(.009,.009,.06,8),cm,sx+d*.055,1.0,sz+.03).rotation.z=Math.PI/2;ad(new THREE.SphereGeometry(.018,10,8),cm,sx+d*.09,1.0,sz+.03)}}
box(.68,.88,.02,M(0x444a4f),-7.7,1.65,1.02);{const mr=new THREE.Mesh(new THREE.PlaneGeometry(.6,.8),B(0x182126));mr.position.set(-7.7,1.65,1.035);scene.add(mr)}
{const pc=document.createElement('canvas');pc.width=128;pc.height=256;const pg=pc.getContext('2d');pg.fillStyle='#7f939c';pg.fillRect(0,0,128,256);
 let q=23;const r=()=>(q=(q*16807)%2147483647)/2147483647;
 for(let i=0;i<500;i++){pg.fillStyle='rgba('+(r()<.5?'40,52,58':'170,190,196')+','+(.04+r()*.09)+')';pg.fillRect(r()*128,r()*256,1+r()*8,1+r()*14)}
 const rg=pg.createLinearGradient(0,170,0,256);rg.addColorStop(0,'rgba(110,60,25,0)');rg.addColorStop(1,'rgba(105,55,22,.55)');pg.fillStyle=rg;pg.fillRect(0,170,128,86);
 for(let i=0;i<40;i++){pg.fillStyle='rgba(120,62,24,'+(.1+r()*.25)+')';pg.beginPath();pg.arc(r()*128,190+r()*66,1+r()*3,0,7);pg.fill()}
 for(let i=0;i<14;i++){pg.strokeStyle='rgba(215,225,228,'+(.12+r()*.18)+')';pg.lineWidth=.8;pg.beginPath();const x=r()*128,y=r()*200;pg.moveTo(x,y);pg.lineTo(x+(r()-.5)*40,y+(r()-.5)*40);pg.stroke()}
 for(let i=0;i<9;i++){const x=10+r()*108;pg.fillStyle='rgba(60,50,40,.18)';pg.fillRect(x,0,1.5,30+r()*80)}
 pg.fillStyle='#4a4f52';pg.fillRect(8,118,10,18);pg.fillStyle='#8e9598';pg.fillRect(10,120,6,14);
 const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;pt.anisotropy=4;
 box(.05,1.9,1.1,M(0xffffff,{map:pt}),-8.5,.95,1.55)}
AABB.push([-9.45,-8.75,1,1.7],[-8.55,-8.45,1,2.1],[-8.0,-7.4,1,1.5]);
const bulbM=B(0xfff0c0,{fog:false}),BULB=new THREE.Group();BULB.position.set(-8.25,2.98,2.5);scene.add(BULB);
{box(.012,.62,.012,M(0x222222),0,-.31,0,BULB);const bb=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),bulbM);bb.position.y=-.68;BULB.add(bb);box(.2,.02,.2,M(0x888888),0,-.005,0,BULB)}
const GLOW=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(.35,'rgba(255,230,160,.35)');g.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));sp.scale.set(1.1,1.1,1);sp.position.y=-.68;BULB.add(sp);return sp})();
function bulbSet(f){GLOW.material.opacity=f;bulbM.color.setRGB(1*f+.06*(1-f),.94*f+.06*(1-f),.75*f+.06*(1-f))}

const STREAM=new THREE.Mesh(new THREE.CylinderGeometry(.007,.012,.27,10).translate(0,-.135,0),B(0xa8dcf0,{transparent:true,opacity:.7,fog:false}));STREAM.position.set(-7.7,1.07,1.172);   /* hangs from the spout tip (y 1.08, z 1.16) down to the basin floor */
STREAM.visible=false;scene.add(STREAM);
let tapTI=0,tapN=null;
/* running water: a steady soft band of sound plus little drips, not hissing bursts */
function tapSnd(on){if(!ZS.ac||!ZS.A.nb)return;
  if(on&&!tapN){
    if(ZS.G.SFX&&ZS.G.SFX.has('loop_rain'))tapN=ZS.G.SFX.loop('loop_rain',{g:.55,lp:2800,hp:350,rate:1.1,fade:.3});
    else{const s=ZS.ac.createBufferSource();s.buffer=ZS.A.nb;s.loop=true;const hp=ZS.ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=600;const lp=ZS.ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;const g=ZS.ac.createGain();g.gain.value=0;s.connect(hp);hp.connect(lp);lp.connect(g);g.connect(ZS.master);s.start();g.gain.setTargetAtTime(.04,ZS.ac.currentTime,.2);tapN={stop(){g.gain.setTargetAtTime(0,ZS.ac.currentTime,.1);setTimeout(()=>{try{s.stop()}catch(e){}},600)}}}}
  else if(!on&&tapN){const n=tapN;tapN=null;n.stop(.25)}}
function tapOn(){tapOff();tapSnd(true);tapTI=setInterval(()=>{if(ZS.G.SFX&&ZS.G.SFX.has('tap_drip')&&Math.random()<.06)ZS.G.SFX.play('tap_drip',{g:.5,wet:.3});else if(Math.random()<.5)ZS.A.tone(1500+Math.random()*1300,900+Math.random()*500,.06,.012,'sine');STREAM.scale.y=.85+Math.random()*.3},300);STREAM.visible=true}
function tapOff(){clearInterval(tapTI);tapTI=0;tapSnd(false);STREAM.visible=false}

const radio=new THREE.Group();radio.position.set(4.15,1.05,-.2);scene.add(radio);
box(.3,.2,.5,M(0x6b4a2b),0,.1,0,radio);box(.02,.14,.28,M(0x111111),-.16,.1,0,radio);box(.02,.04,.1,B(0xe8b44a),-.16,.17,.2,radio);box(.02,.3,.02,M(0x999999),.1,.3,-.2,radio);
const register=box(.4,.28,.34,M(0x3b3f45),4.2,1.19,1.3);
/* fuse box */
const fuse=new THREE.Group();fuse.position.set(-4.9,1.5,.5);scene.add(fuse);
box(.12,.7,.5,M(0x55595e),0,0,0,fuse);box(.02,.5,.34,M(0x3f4247),.07,0,0,fuse);const led=box(.02,.06,.06,B(0xff3b30),.08,.22,.14,fuse);for(let i=0;i<3;i++){box(.02,.05,.16,M(0x1d1f22),.085,.12-i*.15,-.02,fuse);box(.03,.07,.05,M(0xc9ccd1),.1,.12-i*.15,-.06,fuse)}
/* fan */
const fan=new THREE.Group();fan.position.set(0,2.78,-.3);scene.add(fan);
{const fc=document.createElement('canvas');fc.width=128;fc.height=32;const fg=fc.getContext('2d');fg.fillStyle='#4a3b2c';fg.fillRect(0,0,128,32);
 let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;
 for(let i=0;i<260;i++){fg.fillStyle='rgba('+(r()<.5?'30,22,14':'120,100,80')+','+(.06+r()*.14)+')';fg.fillRect(r()*128,r()*32,2+r()*14,1+r()*2)}
 for(let i=0;i<22;i++){fg.fillStyle='rgba(150,60,20,'+(.12+r()*.18)+')';fg.beginPath();fg.arc(r()*128,r()*32,1+r()*3.5,0,7);fg.fill()}
 fg.fillStyle='rgba(165,160,148,.22)';fg.fillRect(0,0,128,5);fg.fillRect(0,27,128,5);
 const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;ft.wrapS=ft.wrapT=THREE.RepeatWrapping;
 const bm=new THREE.MeshLambertMaterial({map:ft,color:0xffffff,side:THREE.DoubleSide}),mm=new THREE.MeshLambertMaterial({color:0x2b2b2e}),dm=new THREE.MeshLambertMaterial({color:0xc9bb88});
 const sh=new THREE.Shape();sh.moveTo(.12,-.062);sh.lineTo(.9,-.07);sh.quadraticCurveTo(1.0,-.07,1.0,0);sh.quadraticCurveTo(1.0,.07,.9,.075);sh.lineTo(.12,.066);sh.lineTo(.12,-.062);
 const bg=new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false});bg.rotateX(-Math.PI/2);
 const hub=new THREE.Mesh(new THREE.LatheGeometry([[0,.05],[.075,.05],[.1,.0],[.1,-.04],[.08,-.1],[.045,-.125],[0,-.125]].map(p=>new THREE.Vector2(p[0],p[1])),18),mm);fan.add(hub);
 const rod=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.22,8),mm);rod.position.y=.16;fan.add(rod);
 const can=new THREE.Mesh(new THREE.CylinderGeometry(.06,.085,.05,14),mm);can.position.y=.27;fan.add(can);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.07,12,8,0,Math.PI*2,Math.PI/2,Math.PI/2),dm);dome.position.y=-.125;fan.add(dome);
 for(let i=0;i<3;i++){const g=new THREE.Group();g.rotation.y=i*Math.PI*2/3;
  const bl=new THREE.Mesh(bg,bm);bl.position.y=-.052;bl.rotation.x=.0;bl.rotation.z=.11;g.add(bl);
  const br=new THREE.Mesh(new THREE.BoxGeometry(.2,.012,.05),mm);br.position.set(.12,-.04,0);g.add(br);fan.add(g)}}
/* tubes + lights */
const tubeMat=[B(0xdff3ff),B(0xdff3ff)];
box(1.4,.05,.14,tubeMat[0],0,2.94,1.4);box(1.4,.05,.14,tubeMat[1],0,2.94,-1.7);
const L1=new THREE.PointLight(0xcfe8ff,0,16,2);L1.position.set(0,2.6,1.4);scene.add(L1);
const L2=new THREE.PointLight(0xcfe8ff,0,16,2);L2.position.set(0,2.6,-1.7);scene.add(L2);
box(1.4,.05,.14,(tubeMat[2]=B(0xdff3ff)),1.25,2.94,-5.5);box(.7,.05,.12,(tubeMat[3]=B(0xdff3ff)),-8.25,2.94,2.5);
const LZ=new THREE.PointLight(0xdfeee0,0,18,2);LZ.position.set(1.25,2.5,-5.5);scene.add(LZ);
ZS.ZK=0;ZS.ZKc=0;var POOLS=[];ZS.LAMPK=0;
const amb=new THREE.AmbientLight(0x6070a0,.02);scene.add(amb);
const torch=new THREE.SpotLight(0xfff4d6,0,14,.45,.55,1.4);torch.position.set(.15,-.1,0);camera.add(torch);torch.target.position.set(0,0,-5);camera.add(torch.target);
const dawn=new THREE.PointLight(0x7f9bff,0,10,2);dawn.position.set(0,1.6,4.6);scene.add(dawn);
/* things revealed later */
const cup=new THREE.Mesh(ZS.mkCupG(1.4,.055),M(0xe4e0d2,{flatShading:false}));cup.position.set(0,1.09,-3.85);cup.visible=false;scene.add(cup);
const slip=box(.1,.005,.07,M(0xf1e9c8),.12,1.04,-3.78);slip.visible=false;
const fig=new THREE.Group();fig.position.set(2.8,0,-1.0);scene.add(fig);
const figM=M(0xc7c7d2,{emissive:0x15151c});box(.5,.62,.28,figM,0,.82,.02,fig);box(.46,.1,.46,figM,0,.52,-.12,fig);
const head=new THREE.Mesh(new THREE.SphereGeometry(.17,6,5),figM);head.position.set(0,1.3,.02);fig.add(head);
box(.14,.5,.14,figM,-.34,.82,-.08,fig);box(.14,.5,.14,figM,.34,.82,-.08,fig);fig.visible=false;
Object.assign(ZS,{floor,ceil,ledge,shutter,TABLES,AABB,stools,tm,lm,seat,flo,BULB,GLOW,bulbSet,STREAM,tapOn,tapOff,radio,fuse,led,fan,tubeMat,L1,L2,LZ,POOLS,amb,torch,dawn,cup,slip,fig});
}
