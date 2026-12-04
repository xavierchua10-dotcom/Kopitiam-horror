/* tex.js — part of the game (installed by game.js, shares one object S with the other parts)
   Real-looking surfaces: three small photo textures (wall, floor, road) put on the shop, the house and the road.
   Off with ?notex or localStorage.lo_tex='0'. If a picture fails to load the old drawn surface stays. */
export default async function install(ZS){
const {THREE,scene}=ZS;
try{if(/[?&]notex\b/.test(location.search)||localStorage.lo_tex==='0')return}catch(_){}
const load=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const [wi,fi,ri]=await Promise.all([load('tex/wall.jpg'),load('tex/floor.jpg'),load('tex/road.jpg')]);
const aniso=ZS.SMOOTH?4:2;
const prep=(t,rx,ry)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;t.repeat.set(rx,ry);return t};
const base=(img)=>{const t=new THREE.Texture(img);t.needsUpdate=true;return prep(t,1,1)};
/* walls: photo plaster on top, the old dado kept at the bottom (green tile in the shop, plain band in the house) */
function wallBase(tint,dado){
  const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const cut=dado==='tile'?Math.round(S*17/32):Math.round(S*10/16);
  g.drawImage(wi,0,0,wi.width,wi.height,0,0,S,S);
  g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,S,S);g.globalCompositeOperation='source-over';
  if(dado==='tile'){
    g.fillStyle='#3f5f55';g.fillRect(0,cut,S,S-cut);g.fillStyle='#2a4038';
    for(let y=cut;y<S;y+=40)g.fillRect(0,y,S,6);for(let x=0;x<S;x+=64)g.fillRect(x,cut,6,S-cut);
    g.globalAlpha=.35;g.globalCompositeOperation='multiply';g.drawImage(wi,0,0,wi.width,wi.height,0,cut,S,S-cut);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    g.fillStyle='#6b6553';g.fillRect(0,cut-16,S,16);
  }else{
    g.fillStyle='rgba(70,60,44,.55)';g.fillRect(0,cut,S,S-cut);g.fillStyle='#5a5446';g.fillRect(0,cut,S,6);
  }
  const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;return prep(t,1,1);
}
let n={walls:0,floors:0,road:0};
try{
  if(wi){
    const shopW=wallBase('#a4a29a','tile'),houseW=wallBase('#d0cab8','band');
    scene.traverse(o=>{
      if(!o.isMesh||!o.material||!o.material.map)return;
      const u=o.userData,tw=u.wl?shopW:u.hw?houseW:null;if(!tw)return;
      const old=o.material.map,t=tw.clone();t.needsUpdate=true;t.repeat.set(old.repeat.x*.5,old.repeat.y);
      o.material.map=t;o.material.color.setHex(0xffffff);o.material.needsUpdate=true;n.walls++;
    });
  }
  if(fi){
    const fb=base(fi);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||!o.material.isMeshStandardMaterial||!o.material.map)return;
      if(o.userData.noSoot||o.position.y>.02||Math.abs(o.rotation.x+Math.PI/2)>.01)return;
      const p=o.geometry.parameters;if(p.width<1.8||p.width>15||p.height<1.8||p.height>10)return;
      const t=fb.clone();t.needsUpdate=true;t.repeat.set(p.width/3.5,p.height/3.5);
      o.material.map=t;o.material.color.setHex(0xc4c0ba);o.material.needsUpdate=true;n.floors++;
    });
  }
  if(ri){
    const rb=base(ri);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||!o.material.map)return;
      const p=o.geometry.parameters;if(p.width!==120||Math.abs(p.height-6.5)>.01||o.position.y>.02)return;
      const t=rb.clone();t.needsUpdate=true;t.repeat.set(p.width/4,p.height/4);
      o.material.map=t;o.material.color.setHex(0xd8d8de);o.material.needsUpdate=true;n.road++;
    });
  }
}catch(e){console.warn('tex',e)}
ZS.TEXN=n;
}
