import * as THREE from './three.module.min.js';
/* core.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const $=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cv=$('c');
ZS.renderer;
const PCm=matchMedia('(pointer:fine)').matches;ZS.PIX=PCm?1.5:1.25;ZS.AA=true;ZS.SHAD=true;
try{const p=parseFloat(localStorage.lo_pix);if(p>=.5&&p<=2)ZS.PIX=p;if(localStorage.lo_aa==='0')ZS.AA=false;if(localStorage.lo_shadow==='0')ZS.SHAD=false}catch(_){}
try{ZS.renderer=new THREE.WebGLRenderer({canvas:cv,antialias:ZS.AA,powerPreference:'low-power'})}catch(e){document.body.insertAdjacentHTML('beforeend','<div class="card"><p>This game needs WebGL, which your browser did not start.</p></div>');throw e}
ZS.RES=1;try{if(localStorage.lo_res_v!=='3'){localStorage.removeItem('lo_res');localStorage.lo_res_v='3'}const v=parseFloat(localStorage.lo_res);if(v>=.4&&v<=1)ZS.RES=v}catch(_){}
ZS.QM='auto';try{const v=localStorage.lo_q;if(v==='high'||v==='low')ZS.QM=v}catch(_){}if(ZS.QM==='high')ZS.RES=1;else if(ZS.QM==='low')ZS.RES=.6;
ZS.AL=0;ZS.AK=1;ZS.okT=0;ZS.cool=0;ZS.autoApply=()=>{ZS.AK=[1,1,.85,.7,.55][ZS.AL];window.__lite=ZS.AL>=1?1:0;resize()};
function resize(){ZS.renderer.setPixelRatio(Math.min(devicePixelRatio||1,ZS.PIX*ZS.AK));ZS.renderer.setSize(Math.max(120,Math.round(innerWidth*ZS.RES)),Math.max(200,Math.round(innerHeight*ZS.RES)),false);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect>1?68:88;camera.updateProjectionMatrix()}
const isLand=()=>innerWidth>innerHeight*1.1;
ZS.PC=matchMedia('(pointer:fine)').matches&&matchMedia('(hover:hover)').matches&&!/[?&]touch/.test(location.search);if(ZS.PC)document.body.classList.add('pc');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05070a);scene.fog=new THREE.FogExp2(0x05070a,.075);
const camera=new THREE.PerspectiveCamera(88,1,.12,160);camera.rotation.order='YXZ';scene.add(camera);
addEventListener('resize',resize);

/* ---------- helpers ---------- */
const M=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o));
const B=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:c},o));
ZS.SMOOTH=true;try{const v=localStorage.lo_smooth;if(v==='0')ZS.SMOOTH=false;else if(v==null&&navigator.deviceMemory&&navigator.deviceMemory<=2)ZS.SMOOTH=false}catch(_){}
function ctex(w,h,draw,rx=1,ry=1){const S=ZS.SMOOTH?4:1,c=document.createElement('canvas');c.width=w*S;c.height=h*S;const g=c.getContext('2d');g.save();g.scale(S,S);draw(g);g.restore();
  if(ZS.SMOOTH&&ry===1&&h>=20&&w>=24){const d=g.createLinearGradient(0,c.height*.62,0,c.height);d.addColorStop(0,'rgba(50,38,26,0)');d.addColorStop(1,'rgba(50,38,26,.30)');g.fillStyle=d;g.fillRect(0,c.height*.62,c.width,c.height*.38);
    for(let i=0;i<Math.max(3,w/8|0);i++){const sx=Math.random()*c.width,sw=3+Math.random()*10,sg=g.createLinearGradient(0,0,0,c.height);sg.addColorStop(0,'rgba(40,30,20,0)');sg.addColorStop(1,'rgba(40,30,20,.12)');g.fillStyle=sg;g.fillRect(sx,0,sw,c.height)}}
  if(ZS.SMOOTH&&w>=16){const id=g.getImageData(0,0,c.width,c.height),dd=id.data;for(let i=0;i<dd.length;i+=4){const n=(Math.random()-.5)*14;dd[i]+=n;dd[i+1]+=n;dd[i+2]+=n}g.putImageData(id,0,0)}
  const t=new THREE.CanvasTexture(c);if(ZS.SMOOTH){t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4}else t.magFilter=t.minFilter=THREE.NearestFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=THREE.SRGBColorSpace;return t}
function box(w,h,d,mat,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);parent.add(m);return m}
const wallDraw=c=>{c.fillStyle='#8d8672';c.fillRect(0,0,32,32);c.fillStyle='#3f5f55';c.fillRect(0,17,32,15);c.fillStyle='#2a4038';for(let y=17;y<32;y+=5)c.fillRect(0,y,32,1);for(let x=0;x<32;x+=8)c.fillRect(x,17,1,15);c.fillStyle='#6b6553';c.fillRect(0,15,32,2)};
function wall(w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M(0xffffff,{map:ctex(32,32,wallDraw,w/2.4,h/3),side:THREE.DoubleSide}));m.userData.wl=1;m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m}
/* iPhone Safari ignores audio.volume (it is always 1), so a "quiet" looping track played at full volume and a fade-out never ended.
   __aud.set/get use the volume when the browser honours it, else route the element through the Web Audio gain; __aud.can() says whether quiet play is possible at all. */
{const VOLOK=(()=>{try{const a=new Audio();a.volume=.5;return a.volume===.5}catch(_){return true}})();
window.__aud={ok:VOLOK,can:()=>VOLOK||!!ZS.ac,
 set(el,v){v=Math.max(0,Math.min(1,v));el.__v=v;if(VOLOK){try{el.volume=v}catch(_){}return}
  if(!el.__g&&ZS.ac){try{const s=ZS.ac.createMediaElementSource(el),g=ZS.ac.createGain();s.connect(g);g.connect(ZS.ac.destination);el.__g=g}catch(_){}}
  if(el.__g)el.__g.gain.value=v;else if(v<=.004)try{el.pause()}catch(_){}},
 get(el){return el.__v==null?(VOLOK?el.volume:1):el.__v}}}
Object.assign(ZS,{THREE,$,sleep,cv,resize,isLand,scene,camera,M,B,ctex,box,wall,THREE});
}
