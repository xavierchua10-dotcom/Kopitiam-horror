/* tex.js — part of the game (installed by game.js, shares one object S with the other parts)
   Real-looking surfaces: three small photo textures (wall, floor, road) put on the shop, the house and the road.
   Off with ?notex or localStorage.lo_tex='0'. If a picture fails to load the old drawn surface stays. */
export default async function install(ZS){
const {THREE,scene}=ZS;
try{if(/[?&]notex\b/.test(location.search)||localStorage.lo_tex==='0')return}catch(_){}
const load=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const [wi,fi,ri,ti,si,di,wo,ci,ki,rfi,wc,cc]=await Promise.all([load('tex/wall.jpg'),load('tex/floor.jpg'),load('tex/road.jpg'),load('tex/tile.jpg'),load('tex/shutter.jpg'),load('tex/wood.jpg'),load('tex/wallout.jpg'),load('tex/ceil.jpg'),load('tex/kaki.jpg'),load('tex/roof.jpg'),load('tex/wallclean.jpg'),load('tex/ceilclean.jpg')]);
const WI0=wi;
const aniso=ZS.SMOOTH?4:2;
const prep=(t,rx,ry)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;t.repeat.set(rx,ry);return t};
const base=(img)=>{const t=new THREE.Texture(img);t.needsUpdate=true;return prep(t,1,1)};
/* walls: photo plaster on top, the old dado kept at the bottom (green tile in the shop, plain band in the house) */
function wallBase(tint,dado,src){const wi=src||WI0;
  const S=512,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const cut=dado==='tile'?Math.round(S*17/32):Math.round(S*10/16);
  g.drawImage(wi,0,0,wi.width,wi.height,0,0,S,S);
  g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,S,S);g.globalCompositeOperation='source-over';
  if(dado==='tile'){
    g.fillStyle='#3f5f55';g.fillRect(0,cut,S,S-cut);
    if(ti){ /* real glazed tile, about 18 cm per tile on the wall */
      const tw=Math.round(S/4.8*.18*12),th=Math.round(S/3*.18*12);
      g.save();g.beginPath();g.rect(0,cut,S,S-cut);g.clip();
      for(let y=cut;y<S;y+=th)for(let x=0;x<S;x+=tw)g.drawImage(ti,x,y,tw,th);
      g.fillStyle='rgba(18,38,30,.38)';g.fillRect(0,cut,S,S-cut);g.restore();
    }else{
      g.fillStyle='#2a4038';for(let y=cut;y<S;y+=80)g.fillRect(0,y,S,12);for(let x=0;x<S;x+=128)g.fillRect(x,cut,12,S-cut);
    }
    g.fillStyle='#6b6553';g.fillRect(0,cut-24,S,24);
  }else{
    g.fillStyle='rgba(70,60,44,.55)';g.fillRect(0,cut,S,S-cut);g.fillStyle='#5a5446';g.fillRect(0,cut,S,6);
  }
  const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;return prep(t,1,1);
}
let n={walls:0,floors:0,road:0};
try{
  if(wi){
    const shopW=wallBase('#a4a29a','tile'),houseW=wallBase('#f2ede2','band',wc||wi);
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

  if(si){
    const sb=base(si);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||!o.material.map)return;
      const r=o.material.map.repeat;if(r.x!==1||r.y!==6)return;
      const p=o.geometry.parameters,t=sb.clone();t.needsUpdate=true;t.repeat.set(p.width/1.6,p.height/1.1);
      o.material.map=t;o.material.color.setHex(0xffffff);o.material.needsUpdate=true;n.shutters=(n.shutters||0)+1;
    });
  }
  if(di){
    const WOOD=new Set([0x6b5a3a,0x3a301f,0x5a4a30,0x5a3a28,0x6a4630,0x6b4a30,0x4a3420,0x7a5a38,0x3a2a18,0x6b5a4a,0x6a5a44]),db=base(di),done=new Set();
    scene.traverse(o=>{
      const m=o.isMesh&&o.material;if(!m||!m.isMeshLambertMaterial||m.map||done.has(m))return;
      if(!WOOD.has(m.color.getHex()))return;
      done.add(m);m.map=db.clone();m.map.needsUpdate=true;m.color.setHex(0xffffff);m.flatShading=false;m.needsUpdate=true;n.wood=(n.wood||0)+1;
    });
  }

  if(ci){ /* ceilings: old stained panels */
    const cb=base(ci);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||Math.abs(o.rotation.x-Math.PI/2)>.01||Math.abs(o.position.y-3)>.05)return;
      const p=o.geometry.parameters;if(p.width<1.8||p.width>15||p.height<1.8||p.height>10)return;
      const house=o.position.z>=14.9&&cc,t=(house?base(cc):cb.clone());t.needsUpdate=true;t.repeat.set(p.width/3.6,p.height/3.6);
      o.material.map=t;o.material.color.setHex(house?0xffefd8:0x74747c);o.material.needsUpdate=true;n.ceil=(n.ceil||0)+1;
    });
  }
  if(ki){ /* five-foot-way floor outside the shops */
    const kb=base(ki);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||!o.material.map)return;
      const p=o.geometry.parameters;if(p.width!==52||Math.abs(p.height-2.5)>.01||o.position.y>.02)return;
      const t=kb.clone();t.needsUpdate=true;t.repeat.set(p.width/1.8,p.height/1.8);
      o.material.map=t;o.material.color.setHex(0xd4d0ca);o.material.needsUpdate=true;n.kaki=(n.kaki||0)+1;
    });
  }
  if(rfi){ /* house roof */
    const rb=base(rfi);
    scene.traverse(o=>{
      if(!o.isMesh||!o.userData.rf||!o.material||!o.material.map)return;
      const t=rb.clone();t.needsUpdate=true;t.repeat.set(3,2);
      o.material.map=t;o.material.color.setHex(0xffffff);o.material.needsUpdate=true;n.roof=(n.roof||0)+1;
    });
  }
  if(wo){ /* street shop-front and building walls: keep the old colours + windows, add peeling plaster and mould on top (one extra texture lookup, no extra objects) */
    const pt=base(wo),U={pm:{value:pt}},seen=new Set();
    scene.traverse(o=>{
      const m=o.isMesh&&o.userData.fc&&o.material;if(!m||seen.has(m))return;seen.add(m);
      m.onBeforeCompile=sh=>{
        sh.uniforms.pm=U.pm;
        sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;')
          .replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
        sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform sampler2D pm;')
          .replace('#include <map_fragment>','#include <map_fragment>\n{vec2 pu=abs(vWN.z)>.5?vec2(vWP.x,vWP.y):vec2(vWP.z,vWP.y);pu/=4.5;vec3 pc=texture2D(pm,pu).rgb;diffuseColor.rgb*=mix(vec3(1.),pc*1.45,.85);}');
      };
      m.customProgramCacheKey=()=>'fc1';m.needsUpdate=true;n.fc=(n.fc||0)+1;
    });
  }
}catch(e){console.warn('tex',e)}
ZS.TEXN=n;
}
