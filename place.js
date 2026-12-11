/* place.js — move furniture. Two jobs:
   1) ALWAYS (every game start): read layout.json (and, with ?edit=1, the copy saved in this browser) and put tables, stools and other things where it says.
   2) With ?edit=1: the "Place" tab in the editor uses ZS.mover to select a thing, move it, turn it, undo, save.
   layout.json looks like {"t0":{"x":-3,"z":-1.8},"s3":{"x":1,"z":2,"ry":0.5}}  (t = table, s = stool, g:... = any other single piece) */
export default async function install(ZS){
const G=()=>ZS.G||(window.__lo&&window.__lo.G)||{};
const T=()=>G().THREE,scene=()=>G().scene,cam=()=>G().camera;
const r2=n=>Math.round(n*100)/100;
const EDIT=/[?&]edit=1/.test(location.search);
let things=null;const gcache=new Map();
let selT=null,box=null,undo=[],start=new Map();   /* start: where each thing stood when the editor opened (for Reset) */

/* ---- the list of things you can move: 4 tables (with their stools and what sits on them), 8 stools alone ---- */
function build(){
  if(things)return things;
  const THREE=T(),sc=scene(),kids=sc.children.slice(),out=[];
  const big=m=>{const b=new THREE.Box3().setFromObject(m),s=b.getSize(new THREE.Vector3());return Math.max(s.x,s.y,s.z)>3};
  ZS.TABLES.forEach((_,i)=>{
    /* worked out each time, so cups and things the story puts on the table later move with it */
    const find=()=>{const x=ZS.TABLES[i][0],z=ZS.TABLES[i][1];
      const parts=sc.children.filter(m=>m!==box&&(m.isMesh||m.isGroup)&&!ZS.stools.includes(m)&&Math.abs(m.position.x-x)<.6&&Math.abs(m.position.z-z)<.6&&(m.isMesh?(m.position.y>-.01&&m.position.y<1.15):(m.position.y>.6&&m.position.y<1.15))&&!big(m));
      return [...parts,...[ZS.stools[2*i],ZS.stools[2*i+1]].filter(Boolean)]};
    const th={key:'t'+i,label:'Table '+(i+1)+' (with its stools)',canTurn:false,
      get parts(){return find()},
      pos:()=>[ZS.TABLES[i][0],ZS.TABLES[i][1]],
      setPos(nx,nz){const dx=nx-ZS.TABLES[i][0],dz=nz-ZS.TABLES[i][1];for(const p of find()){p.position.x+=dx;p.position.z+=dz}
        ZS.TABLES[i][0]=nx;ZS.TABLES[i][1]=nz;const a=ZS.AABB[i];if(a){a[0]=nx-.5;a[1]=nx+.5;a[2]=nz-.5;a[3]=nz+.5}},
      ry:()=>0,setRy(){}};
    out.push(th)});
  ZS.stools.forEach((s,j)=>{out.push({key:'s'+j,label:'Stool '+(j+1),parts:[s],canTurn:true,
    pos:()=>[s.position.x,s.position.z],setPos(nx,nz){s.position.x=nx;s.position.z=nz},ry:()=>s.rotation.y,setRy(v){s.rotation.y=v}})});
  things=out;return out}

/* any other single piece (fridge, shelf...): found by where it first stood, so the saved place stays valid */
const gkey=m=>m.userData.edKey||(m.userData.edKey='g:'+[m.position.x,m.position.y,m.position.z].map(n=>n.toFixed(2)).join(',')+':'+m.type);
function genericFor(m){
  const sc=scene();let o=m;while(o.parent&&o.parent!==sc)o=o.parent;if(o.parent!==sc)return null;
  const THREE=T(),b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3());if(Math.max(s.x,s.y,s.z)>3)return null;
  const k=gkey(o);if(gcache.has(k))return gcache.get(k);
  const th={key:k,label:'Single piece',parts:[o],canTurn:true,generic:true,pos:()=>[o.position.x,o.position.z],setPos(nx,nz){o.position.x=nx;o.position.z=nz},ry:()=>o.rotation.y,setRy(v){o.rotation.y=v}};
  gcache.set(k,th);return th}

/* ---- the saved layout ---- */
let layout={},fileLayout={};
function apply(lay){
  const list=build();
  for(const [k,v] of Object.entries(lay)){
    let th=list.find(t=>t.key===k);
    if(!th&&k[0]==='g'){const m=scene().children.find(c=>gkey(c)===k);if(m)th=genericFor(m)}
    if(!th)continue;
    if(typeof v.x==='number')th.setPos(v.x,v.z);
    if(typeof v.ry==='number'&&th.canTurn)th.setRy(v.ry)}}
try{const r=await fetch('layout.json'+(new URL(import.meta.url).search||''),{cache:'no-cache'});if(r.ok)fileLayout=await r.json()}catch(_){}
let saved={};if(EDIT){try{saved=JSON.parse(localStorage.lo_place||'{}')}catch(_){}}
layout=Object.assign({},fileLayout,saved);
try{apply(layout)}catch(e){console.error('layout',e)}

/* ---- used by the editor ---- */
const place={
  mode:false,
  sel:()=>selT,
  setMode(on){place.mode=on;ZS.placeMode=on;if(!on)place.select(null)},
  select(th){selT=th;if(box){scene().remove(box);box=null}
    if(th){if(!start.has(th.key)){const p=th.pos();start.set(th.key,{x:p[0],z:p[1],ry:th.ry()})}
      const THREE=T();box=new THREE.Group();for(const p of th.parts){const h=new THREE.BoxHelper(p,0xF2B531);box.add(h)}box.traverse(o=>{if(o.material){o.material.depthTest=false;o.material.transparent=true}});box.renderOrder=999;scene().add(box)}
    place.onChange&&place.onChange()},
  refreshBox(){if(box)box.children.forEach(h=>h.update())},
  /* tap on the screen: pick the thing under the finger */
  pick(cx,cy){
    const THREE=T(),rc=new THREE.Raycaster(),v=new THREE.Vector2(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);rc.layers.enableAll();rc.setFromCamera(v,cam());
    const hits=rc.intersectObjects(scene().children,true);
    const list=build();
    for(const h of hits){
      if(box&&box.children.some(b=>b===h.object||b.parent===h.object))continue;
      let o=h.object;
      for(const th of list){if(th.parts.some(p=>p===o||(p.isGroup||p.children.length)&&isIn(o,p)))return place.select(th),th}
      const g=genericFor(h.object);if(g)return place.select(g),g}
    place.select(null);return null},
  /* move on the floor, as seen from the camera: dx = right, dz = away from me */
  nudge(dx,dz){const th=selT;if(!th)return;push(th);const P=ZS.P,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),p=th.pos();
    th.setPos(r2(p[0]+rx*dx+fx*dz),r2(p[1]+rz*dx+fz*dz));after(th)},
  turn(a){const th=selT;if(!th||!th.canTurn)return;push(th);th.setRy(r2(th.ry()+a));after(th)},
  bring(d){const th=selT;if(!th)return;push(th);const P=ZS.P;th.setPos(r2(P.x-Math.sin(P.yaw)*d),r2(P.z-Math.cos(P.yaw)*d));after(th)},
  undo(){const u=undo.pop();if(!u)return false;u.th.setPos(u.x,u.z);if(u.th.canTurn)u.th.setRy(u.ry);record(u.th);place.refreshBox();place.onChange&&place.onChange();return true},
  reset(){const th=selT;if(!th)return;const s=start.get(th.key);if(!s)return;push(th);th.setPos(s.x,s.z);if(th.canTurn)th.setRy(s.ry);after(th)},
  text(){const o={};for(const [k,v] of Object.entries(Object.assign({},fileLayout,saved)))o[k]=v;return JSON.stringify(o,null,1)},
  clearSaved(){saved={};try{localStorage.removeItem('lo_place')}catch(_){}},
  count:()=>Object.keys(saved).length
};
function isIn(o,root){while(o){if(o===root)return true;o=o.parent}return false}
function push(th){const p=th.pos();undo.push({th,x:p[0],z:p[1],ry:th.ry()});if(undo.length>60)undo.shift()}
function record(th){const p=th.pos(),e={x:r2(p[0]),z:r2(p[1])};if(th.canTurn)e.ry=r2(th.ry());saved[th.key]=e;try{localStorage.lo_place=JSON.stringify(saved)}catch(_){}}
function after(th){record(th);place.refreshBox();place.onChange&&place.onChange()}
ZS.mover=place;window.__mover=place;

/* tap to pick (only while the Place tab is open). A short tap, not a drag, so looking around still works. */
if(EDIT){const cv=ZS.cv||document.querySelector('canvas');let d0=null;
  cv.addEventListener('pointerdown',e=>{d0={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId}},true);
  cv.addEventListener('pointerup',e=>{if(!place.mode||!d0||d0.id!==e.pointerId)return;const m=Math.hypot(e.clientX-d0.x,e.clientY-d0.y),t=performance.now()-d0.t;d0=null;if(m<10&&t<400)place.pick(e.clientX,e.clientY)},true);}
}
