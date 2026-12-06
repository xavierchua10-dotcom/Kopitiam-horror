/* tex.js — part of the game (installed by game.js, shares one object S with the other parts)
   Real-looking surfaces: three small photo textures (wall, floor, road) put on the shop, the house and the road.
   Off with ?notex or localStorage.lo_tex='0'. If a picture fails to load the old drawn surface stays. */
export default async function install(ZS){
const {THREE,scene}=ZS;
try{if(/[?&]notex\b/.test(location.search)||localStorage.lo_tex==='0')return}catch(_){}
const load=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const [wi,fi,ri,ti,si,di,wo,ci,ki,rfi,wc,cc,cns,cnh]=await Promise.all([load('tex/wall.jpg'),load('tex/floor.jpg'),load('tex/road.jpg'),load('tex/tile.jpg'),load('tex/shutter.jpg'),load('tex/wood.jpg'),load('tex/wallout.jpg'),load('tex/ceil.jpg'),load('tex/kaki.jpg'),load('tex/roof.jpg'),load('tex/wallclean.jpg'),load('tex/ceilclean.jpg'),load('tex/ceil_shop.jpg'),load('tex/ceil_home.jpg')]);
const WI0=wi,WINON=true;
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
    const shopW=wallBase('#e6e2d4','tile',wc||wi),dirtyW=wallBase('#a4a29a','tile'),houseW=wallBase('#f2ede2','band',wc||wi);
    const fixWalls=()=>scene.traverse(o=>{
      if(!o.isMesh||!o.material||!o.material.map||o.userData.__wt)return;
      const u=o.userData;let isW=!!u.wl||!!u.hw;
      /* rear-room wall pieces (store room, kitchen doors, back door) are made without the wall flag: find them by shape, a vertical plane that stands on the floor or reaches the ceiling */
      if(!isW&&o.geometry.type==='PlaneGeometry'&&!u.noSoot&&Math.abs(o.rotation.x)<.01&&Math.abs(o.rotation.z)<.01&&o.position.x>-10&&o.position.x<6&&o.position.z<-3.4&&o.position.z>-9.6){
        const p=o.geometry.parameters,y0=o.position.y-p.height/2,y1=o.position.y+p.height/2;
        if(p.width*p.height>=.4&&p.width>=.5&&p.height>=.8&&!o.material.transparent&&!Array.isArray(o.material)&&(Math.abs(y0)<.02||Math.abs(y1-3)<.02)&&o.material.map.image&&!(o.material.color&&o.material.color.getHex()!==0xffffff))isW=true}
      if(!isW)return;
      const back=o.position.x<-5.2,tw=u.hw?houseW:(back?dirtyW:shopW);
      o.material=o.material.clone();const old=o.material.map,t=tw.clone();t.needsUpdate=true;t.repeat.set(old.repeat.x*.5,old.repeat.y);
      /* map every wall piece by its place in the world (2.4 x 3 m per picture) so short pieces over doors and hatches show plaster, not the tile band, and neighbours line up */
      if(o.geometry.type==='PlaneGeometry'){const p=o.geometry.parameters,ry=o.rotation.y,s0=o.position.x*Math.cos(ry)-o.position.z*Math.sin(ry)-p.width/2;t.repeat.set(p.width/4.8,p.height/3);t.offset.set(s0/4.8,(o.position.y-p.height/2)/3)}
      o.material.map=t;o.material.color.setHex(0xffffff);o.material.needsUpdate=true;n.walls++;o.userData.__wt=1;
    });
    fixWalls();setTimeout(fixWalls,2500);setTimeout(fixWalls,7000);setTimeout(fixWalls,15000);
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

  if(cns){ /* dev.js builds the named shop ceiling later or earlier than this block: let either side apply the picture */
    ZS.ceilApply=o=>{const p=o.geometry.parameters,t=base(cns);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(p.width/5.4,p.height/3.0);o.material.map=t;o.material.color.setHex(0xd0d0d0);o.material.flatShading=false;o.material.needsUpdate=true;n.ceil=(n.ceil||0)+1};
    const c0=scene.getObjectByName('ceiling');if(c0)ZS.ceilApply(c0);
  }
  if(ci){ /* ceilings: old stained panels */
    const cb=base(ci);
    scene.traverse(o=>{
      if(!o.isMesh||o.geometry.type!=='PlaneGeometry'||!o.material||Math.abs(o.rotation.x-Math.PI/2)>.01||Math.abs(o.position.y-3)>.05)return;
      const p=o.geometry.parameters;if(p.width<1.8||p.width>15||p.height<1.8||p.height>10)return;
      const house=o.position.z>=14.9&&cc,nw=house?cnh:cns,t=(house?base(nw||cc):(nw?base(nw):cb.clone()));t.needsUpdate=true;
      if(nw){t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(house?p.width/8:p.width/5.4,house?p.height/6.67:p.height/3.0)}else t.repeat.set(p.width/3.6,p.height/3.6);
      o.material.map=t;o.material.color.setHex(nw?(house?0xffffff:0xd0d0d0):(house?0xffefd8:0x74747c));o.material.needsUpdate=true;n.ceil=(n.ceil||0)+1;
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
    const pt=base(wc||wo),U={pm:{value:pt}},seen=new Set();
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

  /* price board + shop sign: Gemini pictures of a chalkboard and a weathered signboard, with the writing drawn on top so it is sharp and correct */
  {const [bi,sgi]=await Promise.all([load('tex/boardraw.jpg'),load('tex/signraw.jpg')]);
   const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return t};
   let q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647;
   if(bi){const W=512,H=bi.height;
    const mt=cvs(W,H,g=>{g.drawImage(bi,0,0,W,H);
     const L=W*.15,R=W*.85,T=H*.11;g.textAlign='center';g.shadowColor='rgba(255,255,255,.35)';g.shadowBlur=3;
     g.fillStyle='#efe9d2';g.font='bold 50px serif';g.fillText('咖啡 · 茶 · 美禄',W/2,T+44);
     g.font='bold 26px sans-serif';g.fillStyle='#e8c35a';g.fillText('ATUK KOPITIAM',W/2,T+82);
     g.strokeStyle='rgba(239,233,210,.55)';g.lineWidth=2.5;g.beginPath();g.moveTo(L,T+100);g.lineTo(R,T+100);g.stroke();
     [['咖啡','KOPI','2.20'],['茶','TEH','2.00'],['美禄','MILO','2.80'],['烤面包','ROTI BAKAR','3.50']].forEach(([cn,en,p],i)=>{const y=T+170+i*88;g.textAlign='left';g.fillStyle='#efe9d2';g.font='bold 38px serif';g.fillText(cn,L,y);g.font='bold 24px sans-serif';g.fillStyle='#d9ceaa';g.fillText(en,L,y+31);
      g.textAlign='right';g.fillStyle='#ffd55a';g.font='bold 46px sans-serif';g.fillText(p,R,y+10);
      g.strokeStyle='rgba(239,233,210,.25)';g.setLineDash([3,6]);g.beginPath();g.moveTo(L,y+46);g.lineTo(R,y+46);g.stroke();g.setLineDash([])});
     g.shadowBlur=0;g.textAlign='center';g.fillStyle='rgba(239,233,210,.7)';g.font='italic 22px serif';g.fillText('Hot / Ais +0.30',W/2,H*.9);
     g.globalCompositeOperation='destination-out';for(let i=0;i<1600;i++){g.fillStyle='rgba(0,0,0,'+(r()*.5)+')';g.fillRect(L+(R-L)*r(),T+r()*(H*.82-T),1+r()*2,1+r()*2)}});
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.geometry.parameters.width-.9)<.01&&Math.abs(o.geometry.parameters.height-1.1)<.01&&Math.abs(o.position.x-2)<.05&&Math.abs(o.position.z+3.97)<.05){
      o.geometry=new THREE.PlaneGeometry(.9,.9*H/W);o.material.map=mt;o.material.needsUpdate=true;n.menu=1;
      const wm=new THREE.MeshLambertMaterial({color:0x222222});for(const dx of[-.32,.32]){const wr=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,3-(o.position.y+.45*H/W),5),wm);wr.position.set(o.position.x+dx,(3+o.position.y+.45*H/W)/2,o.position.z+.01);scene.add(wr)}}})}
   if(sgi){const SW=1280,SH=sgi.height;
    const stt=cvs(SW,SH,g=>{g.drawImage(sgi,0,0,SW,SH);
     g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=5;g.shadowOffsetY=3;
     g.fillStyle='#e8bf58';g.textAlign='left';g.font='bold '+Math.round(SH*.56)+'px serif';g.fillText('阿叔茶室',SW*.17,SH/2+2);
     g.textAlign='right';g.font='bold '+Math.round(SH*.30)+'px serif';g.fillStyle='#f0d890';g.fillText('ATUK KOPITIAM',SW*.83,SH*.36);
     g.font='bold '+Math.round(SH*.15)+'px sans-serif';g.fillStyle='#d8aa48';g.fillText('KOPI  ·  TEH  ·  ROTI BAKAR',SW*.83,SH*.68);
     g.shadowColor='transparent';g.globalCompositeOperation='destination-out';for(let i=0;i<500;i++){g.fillStyle='rgba(0,0,0,'+(r()*.5)+')';g.fillRect(SW*.05+SW*.9*r(),SH*.2+SH*.6*r(),1+r()*4,1+r()*2)}});
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.geometry.parameters.width-4.4)<.01&&Math.abs(o.geometry.parameters.height-.6)<.01&&Math.abs(o.position.z-4.07)<.05&&o.material&&o.material.isMeshBasicMaterial){
      o.geometry=new THREE.PlaneGeometry(4.6,4.6*SH/SW);o.material.map=stt;o.material.needsUpdate=true;n.sign=1}})}}

  /* street upper floors: smooth painted wall with a real louvre window (open shutters, grille) and a plain plaster parapet band, from two Gemini pictures */
  if(/[?&]win\b/.test(location.search)||WINON){const [fw,pp]=await Promise.all([load('tex/facewin.jpg'),load('tex/parapet.jpg')]);
   if(fw){const CW=768,CH=Math.round(768*3.7/10),cache={};
    const bandTex=pp?base(pp):null;
    /* turn the photo's peach wall into white, so multiplying it onto each building colour keeps the window + shutters but takes that building's paint colour */
    const nc=document.createElement('canvas');nc.width=fw.width;nc.height=fw.height;const ng=nc.getContext('2d');ng.drawImage(fw,0,0);
    {const id=ng.getImageData(0,0,nc.width,nc.height),dd=id.data,W0=nc.width;let r0=0,g0=0,b0=0,k=0;for(let y=2;y<10;y++)for(let x=2;x<10;x++){const i=(y*W0+x)*4;r0+=dd[i];g0+=dd[i+1];b0+=dd[i+2];k++}r0/=k;g0/=k;b0/=k;
     for(let i=0;i<dd.length;i+=4){dd[i]=Math.min(255,dd[i]/r0*255);dd[i+1]=Math.min(255,dd[i+1]/g0*255);dd[i+2]=Math.min(255,dd[i+2]/b0*255)}ng.putImageData(id,0,0)}
    scene.traverse(o=>{
      if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.userData.fc&&Math.abs(o.geometry.parameters.width-10)<.01&&Math.abs(o.geometry.parameters.height-3.7)<.01&&o.material&&o.material.map&&o.material.map.image&&o.material.map.image.getContext){
        let col;try{const d=o.material.map.image.getContext('2d').getImageData(1,10,1,1).data;col='rgb('+d[0]+','+d[1]+','+d[2]+')'}catch(_){return}
        let t=cache[col];
        if(!t){const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,CW,CH);
          const gr=g.createLinearGradient(0,0,0,CH);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(.12,'rgba(255,255,255,0)');gr.addColorStop(.85,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=gr;g.fillRect(0,0,CW,CH);
          const ww=1.83/10*CW,wh=2.4/3.7*CH;g.globalCompositeOperation='multiply';for(const u of[.225,.775])g.drawImage(nc,u*CW-ww/2,CH/2-wh/2,ww,wh);g.globalCompositeOperation='source-over';
          t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;cache[col]=t}
        o.material.map=t;o.material.needsUpdate=true;n.win=(n.win||0)+1}
      if(o.isMesh&&o.name==='thick_win')o.visible=false;
      if(bandTex&&o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.geometry.parameters.width-10)<.01&&Math.abs(o.geometry.parameters.height-.5)<.01&&Math.abs(o.geometry.parameters.depth-.4)<.01&&!Array.isArray(o.material)){
        const bm=new THREE.MeshLambertMaterial({map:bandTex});o.material=[o.material,o.material,o.material,o.material,bm,o.material];n.band=(n.band||0)+1}
    })}}

  /* five Gemini pictures: panelled wood door, floral sofa fabric, framed family photo, neighbour sign strips (bathroom stays as it was) */
  {const im=k=>load('tex/'+k+'.jpg');const [dp,fb,fm,sp,sg,sb]=await Promise.all([im('doorpanel'),im('fabric'),im('family'),im('sign_pink'),im('sign_green'),im('sign_blue')]);
   const st=(i,rx,ry)=>{const t=new THREE.Texture(i);t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;if(rx)t.repeat.set(rx,ry);return t};
   const SG={'-20':[sb,'KEDAI RUNCIT','#ffffff','rgba(10,30,60,.9)'],'-10':[sg,'FARMASI','#0c3524','rgba(255,255,255,.9)'],'10':[sp,'GUNTING RAMBUT','#3a1226','rgba(255,255,255,.9)']};
   let dTm=null;const dT=dp?st(dp):null,fT=fb?st(fb,1.2,1.2):null,mT=fm?st(fm):null,bb=new THREE.Box3(),sz=new THREE.Vector3(),gp=new THREE.Vector3();
   scene.traverse(o=>{if(!o.isMesh||!o.material||o.geometry.type!=='BoxGeometry'&&o.geometry.type!=='PlaneGeometry')return;
     const m0=Array.isArray(o.material)?o.material[0]:o.material,hx=m0.color?m0.color.getHex():-1;o.getWorldPosition(gp);const p=o.geometry.parameters;
     if(dT&&o.geometry.type==='BoxGeometry'&&o.parent!==scene&&Math.abs(p.height-2.1)<.01&&Math.abs(p.depth-.05)<.01){const nm=m0.clone();nm.map=dT;nm.color.set(0xffffff);nm.needsUpdate=true;if(!dTm){dTm=dT.clone();dTm.repeat.x=-1;dTm.offset.x=1;dTm.needsUpdate=true}const mm=nm.clone();mm.map=dTm;mm.needsUpdate=true;o.material=[nm,nm,nm,nm,nm,mm];n.door=(n.door||0)+1;return}
     if(fT&&o.geometry.type==='BoxGeometry'&&(hx===0x6a5a7a||hx===0x5a4a6a||hx===0x7a6a8a)&&gp.x>3&&gp.x<6&&gp.z>17&&gp.z<20){const nm=m0.clone();nm.map=fT;nm.color.set(0xd8c8b8);nm.needsUpdate=true;o.material=nm;n.sofa=(n.sofa||0)+1;return}
     if(o.geometry.type==='PlaneGeometry'&&Math.abs(p.width-3.4)<.01&&Math.abs(p.height-.55)<.01&&Math.abs(gp.y-2.78)<.05){const e=SG[Math.round(gp.x)];if(!e||!e[0])return;
       const c=document.createElement('canvas');c.width=1280;c.height=206;const x=c.getContext('2d');x.drawImage(e[0],0,0,1280,206);x.font='bold 96px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=14;x.strokeStyle=e[3];x.strokeText(e[1],640,104);x.fillStyle=e[2];x.fillText(e[1],640,104);
       const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;const nm=o.material.clone();nm.map=t;nm.color.setRGB(1.7,1.7,1.7);nm.needsUpdate=true;o.material=nm;n.sign2=(n.sign2||0)+1}});
   /* family photo: the frame at (9.5, 15.04) in the house gets the real photo, sized to its shape */
   if(mT)scene.traverse(o=>{if(!o.isGroup||Math.abs(o.position.x-9.5)>.02||Math.abs(o.position.z-15.04)>.02)return;
     o.children.forEach(c=>{if(!c.geometry)return;if(c.geometry.type==='PlaneGeometry'){c.geometry=new THREE.PlaneGeometry(.33,.41);const nm=new THREE.MeshLambertMaterial({map:mT,flatShading:true});c.material=nm}else if(c.geometry.type==='BoxGeometry')c.geometry=new THREE.BoxGeometry(.38,.46,.04)});n.fam=1})}

  /* counter + menu board: Gemini pictures. Counter front/top wood, register and biscuit jar as cut-outs; the back-wall chalk menu is the real painted board */
  {const [cf,ct,rb,rd,bi2,mb,ce,stv,sfr,mrb,stl,sdt]=await Promise.all([load('tex/counter_front.jpg'),load('tex/counter_top.jpg'),load('tex/reg_base.jpg'),load('tex/reg_body.jpg'),load('tex/biscuits.jpg'),load('tex/menuboard.jpg'),load('tex/counter_edge.jpg'),load('tex/stove_splash.png'),load('tex/stove_front.jpg'),load('tex/marble.jpg'),load('tex/steel.jpg'),load('tex/stool_dirt.png')]);
   const tx=(i,rep)=>{const t=new THREE.Texture(i);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t};
   if(cf&&ct){const front=new THREE.Mesh(new THREE.PlaneGeometry(3.0,1.0*.99),new THREE.MeshLambertMaterial({map:tx(cf)}));front.rotation.y=-Math.PI/2;front.position.set(3.697,.5,.5);scene.add(front);
    const top=new THREE.Mesh(new THREE.PlaneGeometry(1.06,3.06),new THREE.MeshLambertMaterial({map:tx(ct,1)}));top.rotation.x=-Math.PI/2;top.position.set(4.2,1.052,.5);scene.add(top);
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.x-4.2)<.01&&Math.abs(o.position.z-.5)<.01&&Math.abs(o.geometry.parameters.depth-3)<.01&&Math.abs(o.geometry.parameters.height-1)<.01&&!Array.isArray(o.material)){o.material=o.material.clone();o.material.color.set(0x5a3f28)}});n.counter=1}
   if(rb&&rd&&bi2){const X=4.05,Y=1.05,ZC=1.15,mt=c=>new THREE.MeshLambertMaterial({color:c}),dark=mt(0x26262a),tm=i=>new THREE.MeshLambertMaterial({map:tx(i)});
    const bx=(w,h,d,mats,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(d,h,w),mats);m.position.set(x,y,z);scene.add(m);return m};
    /* box faces: +x,-x,+y,-y,+z,-z ; the picture goes on -x (toward the shop) */
    const fb=tm(rb),fd=tm(rd);
    bx(.54,.15,.38,[dark,fb,dark,dark,dark,dark],X,Y+.075,ZC);
    bx(.35,.31,.3,[dark,fd,dark,dark,dark,dark],X+.02,Y+.15+.155,ZC);
    const dr=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.08,14),new THREE.MeshPhongMaterial({color:0x6c6a62,shininess:30}));dr.rotation.x=Math.PI/2;dr.position.set(X-.02,Y+.15+.16,ZC-.215);scene.add(dr);
    const pr=new THREE.Mesh(new THREE.BoxGeometry(.03,.07,.06),mt(0xe8e2d0));pr.position.set(X+.12,Y+.15+.34,ZC);scene.add(pr);
    const jz=ZC+.43,jt=new THREE.Texture(bi2);jt.needsUpdate=true;jt.colorSpace=THREE.SRGBColorSpace;jt.wrapS=THREE.RepeatWrapping;
    const bis=new THREE.Mesh(new THREE.CylinderGeometry(.112,.112,.2,16),new THREE.MeshLambertMaterial({map:jt,color:0xffffff,emissive:0x3a2a18}));bis.position.set(X,Y+.1,jz);scene.add(bis);
    const gl=new THREE.Mesh(new THREE.CylinderGeometry(.125,.125,.3,16),new THREE.MeshLambertMaterial({color:0xcfe0e0,transparent:true,opacity:.12,depthWrite:false}));gl.position.set(X,Y+.15,jz);scene.add(gl);
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(.115,.13,.07,16),new THREE.MeshPhongMaterial({color:0x9a9a96,shininess:40}));lid.position.set(X,Y+.335,jz);scene.add(lid);
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.x-4.2)<.01&&Math.abs(o.position.y-1.19)<.01&&Math.abs(o.position.z-1.3)<.01)o.visible=false;
      if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.x-4.2)<.01&&Math.abs(o.position.y-1.02)<.01&&Math.abs(o.geometry.parameters.depth-3.04)<.01&&!Array.isArray(o.material)){o.material=o.material.clone();if(ce){o.material.map=tx(ce);o.material.color.set(0xb8a898)}else o.material.color.set(0x4f3822);o.material.needsUpdate=true}});n.props=1}
   /* kitchen stove (tiled splashback, wok, ladles) on the cooker cabinet; marble table tops; scuffed dirt on the stool seats */
   if(stv&&sfr){const SX=3.2,Y0=.9,tmx=i=>{const t=tx(i);return t},
     steel=new THREE.MeshLambertMaterial({color:0x8a8a88}),dk=new THREE.MeshLambertMaterial({color:0x222020}),
     frontM=new THREE.MeshLambertMaterial({map:tmx(sfr)}),
     body=new THREE.Mesh(new THREE.BoxGeometry(.5,.152,1.2),[steel,steel,steel,steel,steel,steel]);
    body.rotation.y=Math.PI/2;body.position.set(SX,Y0+.076,-8.66);scene.add(body);
    const fr=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.152),frontM);fr.position.set(SX,Y0+.076,-8.66+.251);scene.add(fr);
    const top=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.5),new THREE.MeshLambertMaterial({map:(()=>{const t=tx(stl,1);t.repeat.set(2,2);return t})(),color:0x909090}));top.rotation.x=-Math.PI/2;top.position.set(SX,Y0+.153,-8.66);scene.add(top);
    const TY=Y0+.155,SZ=-8.7;
    /* splashback: flat on the wall behind the cooker, with rack and ladles */
    const SW=1.063,SH=SW*stv.height/stv.width,sp=new THREE.Mesh(new THREE.PlaneGeometry(SW,SH),new THREE.MeshLambertMaterial({map:tx(stv),transparent:true,alphaTest:.4}));sp.position.set(SX,TY-.01+SH/2,-8.985);scene.add(sp);
    /* burners */
    const ring=new THREE.MeshLambertMaterial({color:0x2b2521});
    const b2=new THREE.Mesh(new THREE.TorusGeometry(.085,.022,6,16),ring);b2.rotation.x=Math.PI/2;b2.position.set(SX+.306,TY+.012,SZ);scene.add(b2);
    for(let k=0;k<3;k++){const g=new THREE.Mesh(new THREE.BoxGeometry(.24,.014,.014),ring);g.rotation.y=k*Math.PI/3;g.position.set(SX+.306,TY+.05,SZ);scene.add(g)}
    const b1=new THREE.Mesh(new THREE.CircleGeometry(.13,18),dk);b1.rotation.x=-Math.PI/2;b1.position.set(SX-.317,TY+.002,SZ);scene.add(b1);
    /* wok */
    const wk=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.06,.004],[.13,.03],[.2,.078],[.235,.115],[.243,.12],[.236,.122],[.2,.085],[.13,.04],[.05,.012],[0,.01]].map(p=>new THREE.Vector2(p[0],p[1])),24),new THREE.MeshPhongMaterial({color:0x1b1918,shininess:35,side:THREE.DoubleSide}));
    wk.position.set(SX-.317,TY+.045,SZ);scene.add(wk);
    for(const sd of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.035,.008,6,10,Math.PI),new THREE.MeshPhongMaterial({color:0x1b1918}));h.rotation.set(0,sd>0?0:Math.PI,0);h.position.set(SX-.317+sd*.245,TY+.045+.115,SZ);scene.add(h)}
    scene.traverse(o=>{if(!o.isMesh)return;const p=o.position;
     if(Math.abs(p.y-.92)<.02&&Math.abs(p.z+8.65)<.02&&(Math.abs(p.x-2.9)<.02||Math.abs(p.x-3.5)<.02))o.visible=false;
     if(Math.abs(p.x-2.9)<.2&&p.y>.9&&p.y<1.3&&Math.abs(p.z+8.65)<.3&&o.geometry.type!=='BoxGeometry')o.visible=false;
     if(stl&&o.geometry.type==='BoxGeometry'&&Math.abs(p.x-3.2)<.01&&Math.abs(p.y-.45)<.01&&Math.abs(p.z+8.65)<.01&&!Array.isArray(o.material)){const m=o.material.clone(),st2=tx(stl,1);st2.repeat.set(1,3.5);m.map=st2;m.color.set(0xb8b8b8);m.needsUpdate=true;o.material=m}});n.stove=1}
   if(mrb){const topM=[new THREE.MeshLambertMaterial({color:0xcbc6ba}),new THREE.MeshLambertMaterial({map:tx(mrb)}),new THREE.MeshLambertMaterial({color:0xcbc6ba})];
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.radiusTop-.45)<.001&&Math.abs(o.geometry.parameters.height-.04)<.001)o.material=topM});n.marble=1}
   if(sdt){const dm=new THREE.MeshLambertMaterial({map:tx(sdt),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),dg=new THREE.CircleGeometry(.2,20);
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='BufferGeometry'&&o.geometry.attributes.position.count>300&&Math.abs(o.position.y-.23)<.001&&!o.userData.__sd){const d=new THREE.Mesh(dg,dm);d.rotation.x=-Math.PI/2;d.position.y=.2265;o.add(d);o.userData.__sd=1;n.stoolDirt=(n.stoolDirt||0)+1}})}
   {const [f1,f2,f3]=await Promise.all([load('tex/fridge_front.jpg'),load('tex/fridge_side.jpg'),load('tex/fridge_steel.jpg')]);
    if(f1&&f2&&f3){const T=i=>{const t=new THREE.Texture(i);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return t},tf=T(f1),ts=T(f2),tt=T(f3),ts2=T(f2);ts2.wrapS=THREE.RepeatWrapping;ts2.repeat.x=-1;ts2.offset.x=1;
     const L=t=>new THREE.MeshLambertMaterial({map:t}),st=L(tt),W=.66,D=.64,H=W*f1.height/f1.width,fr=new THREE.Mesh(new THREE.BoxGeometry(D,H,W),[L(tf),st,st,st,L(ts),L(ts2)]);
     fr.position.set(-5+D/2+.01,H/2+.03,-2.4);fr.userData.noSoot=1;scene.add(fr);if(ZS.AABB)ZS.AABB.push([-5,-5+D+.02,-2.4-W/2,-2.4+W/2]);n.fridge=1}}
   {const cc=document.createElement('canvas');cc.width=cc.height=256;const cg=cc.getContext('2d');cg.fillStyle='#8a8d8e';cg.fillRect(0,0,256,256);
    let q=31;const r=()=>(q=(q*16807)%2147483647)/2147483647;
    for(let i=0;i<1400;i++){cg.fillStyle='rgba('+(r()<.5?'55,58,60':'175,178,176')+','+(.04+r()*.1)+')';cg.fillRect(r()*256,r()*256,1+r()*5,1+r()*5)}
    for(let i=0;i<14;i++){const x=r()*256,y=r()*256,rad=14+r()*36,gr=cg.createRadialGradient(x,y,2,x,y,rad);gr.addColorStop(0,'rgba(50,48,40,'+(.14+r()*.16)+')');gr.addColorStop(1,'rgba(50,48,40,0)');cg.fillStyle=gr;cg.fillRect(x-rad,y-rad,rad*2,rad*2)}
    cg.strokeStyle='rgba(30,30,30,.28)';cg.lineWidth=1;for(let i=0;i<5;i++){cg.beginPath();let x=r()*256,y=r()*256;cg.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*50;y+=(r()-.5)*50;cg.lineTo(x,y)}cg.stroke()}
    cg.fillStyle='#35383a';cg.beginPath();cg.arc(150,130,13,0,7);cg.fill();cg.strokeStyle='#5d6264';cg.lineWidth=2;cg.stroke();cg.strokeStyle='#202223';cg.lineWidth=2;for(let k=-8;k<=8;k+=5){cg.beginPath();cg.moveTo(150+k,120);cg.lineTo(150+k,140);cg.stroke()}
    const ct=new THREE.CanvasTexture(cc);ct.colorSpace=THREE.SRGBColorSpace;ct.anisotropy=aniso;
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&!Array.isArray(o.material)&&Math.abs(o.position.x+8.25)<.05&&Math.abs(o.position.z-2.5)<.05&&o.position.y<.1&&Math.abs(o.geometry.parameters.width-2.5)<.05){const m=o.material.clone();m.map=ct;m.color.set(0xd0d0d0);m.needsUpdate=true;o.material=m;n.bathFloor=1}})}
   if(mb){const mw=1.2,mh=mw*mb.height/mb.width;scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.x-2)<.05&&Math.abs(o.position.z+3.97)<.05&&Math.abs(o.geometry.parameters.width-.9)<.01){
     o.geometry=new THREE.PlaneGeometry(mw,mh);o.material=new THREE.MeshLambertMaterial({map:tx(mb),color:0xe8e8e8});o.position.y=1.85;n.menu2=1}})}}

   { /* street: photo shop lots, road + drain, rain trees, street lamps, five-foot-way mosaic */
    const [sup,sgr,srd,str,slp,ska]=await Promise.all([load('tex/st_shop_up.png'),load('tex/st_shop_gr.jpg'),load('tex/st_road.jpg'),load('tex/st_tree.png'),load('tex/st_lamp.png'),load('tex/st_kaki.jpg')]);
    const mk=(img,mir)=>{if(!img)return null;const t=new THREE.Texture(img);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;if(mir)t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;return t};
    const tU=mk(sup),tG=mk(sgr),tR=mk(srd,1),tT=mk(str),tL=mk(slp),tK=mk(ska,1);
    /* the shophouse picture has see-through margins (cut-out): measure the opaque part so each plane can show only that, edge to edge */
    let UX0=0,UX1=1;if(sup){try{const c=document.createElement('canvas');c.width=sup.width;c.height=sup.height;const g=c.getContext('2d');g.drawImage(sup,0,0);const d=g.getImageData(0,0,c.width,c.height).data;const LL=[],RR=[];for(let y=0;y<c.height;y+=3){let a=-1,b=-1;for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>128){if(a<0)a=x;b=x}if(a>=0){LL.push(a);RR.push(b)}}LL.sort((p,q)=>p-q);RR.sort((p,q)=>p-q);if(LL.length>5){UX0=Math.min(.045,LL[Math.floor(LL.length*.85)]/c.width);UX1=Math.max(.955,(RR[Math.floor(RR.length*.15)]+1)/c.width)}}catch(_){}}
    const lam=(map,c)=>new THREE.MeshLambertMaterial({map,transparent:true,alphaTest:.5,color:c||0xd8d8d8});
    const all=[];scene.traverse(o=>all.push(o));const hide=o=>{o.visible=false;n.stHide=(n.stHide||0)+1};
    const flip=(t,i)=>{t.wrapS=THREE.RepeatWrapping;if(i%2){t.repeat.x=-(UX1-UX0);t.offset.x=UX1}else{t.repeat.x=UX1-UX0;t.offset.x=UX0}};
    all.forEach(o=>{
      if(!o.isMesh||Array.isArray(o.material))return;
      const g=o.geometry,p=g.parameters||{},x=o.position.x,y=o.position.y,z=o.position.z;
      if(g.type==='PlaneGeometry'){
        if(Math.abs(o.rotation.x)<.01&&Math.abs(x)>5){
          const i=Math.round((x+65)/10);
          if(tU&&Math.abs(p.width-10)<.01&&Math.abs(p.height-3.7)<.01&&Math.abs(z-6.56)<.05){o.geometry=new THREE.PlaneGeometry(10,4.4);o.position.y=5.2;const t=tU.clone();t.needsUpdate=true;flip(t,i);o.material=lam(t);n.stUp=(n.stUp||0)+1}
          else if(tG&&Math.abs(p.width-10)<.01&&Math.abs(p.height-3)<.01&&Math.abs(z-4.03)<.05){const t=tG.clone();t.needsUpdate=true;if(i%2){t.repeat.x=-1;t.offset.x=1;t.wrapS=THREE.RepeatWrapping}o.material=lam(t);o.position.z=4.05;n.stGr=(n.stGr||0)+1}
          else if(tG&&((Math.abs(p.width-4.2)<.01&&Math.abs(p.height-2.4)<.01&&Math.abs(z-4.04)<.05)||(Math.abs(p.width-3.4)<.01&&Math.abs(p.height-.55)<.01&&Math.abs(z-4.06)<.05)))hide(o);
        }
        if(Math.abs(o.rotation.x+Math.PI/2)<.01&&y<.05){
          if(tR&&p.width===120&&Math.abs(p.height-6.5)<.01){const t=tR.clone();t.needsUpdate=true;t.repeat.set(120/3.5,1);o.material=new THREE.MeshLambertMaterial({map:t});n.stRoad=1}
          else if(tR&&p.width===120&&Math.abs(p.height-.3)<.01)hide(o);
          else if(tK&&(p.width===52||p.width===40)&&Math.abs(p.height-2.5)<.1&&o.material.map){const t=tK.clone();t.needsUpdate=true;t.repeat.set(p.width/2.2,p.height/1.5);o.material=new THREE.MeshLambertMaterial({map:t,color:0xd8d8d8});n.stKaki=(n.stKaki||0)+1}
        }
      }
      if(tU&&(g.type==='BoxGeometry'||g.type==='CylinderGeometry')&&Math.abs(x)>5&&z>5.4&&z<7&&y>3.2&&y<9&&o.visible)hide(o);
    });
    const SP=[]; /* trees + lamps: flat pictures crossed in an X and fixed in place (billboards swung round and vanished when you looked up) */
    const cross=(map,w,h,cx,cnt,px,pz,rot)=>{const grp=new THREE.Group();grp.position.set(px,0,pz);const m=new THREE.MeshBasicMaterial({map,alphaTest:.4,side:THREE.DoubleSide});
      for(let i=0;i<cnt;i++){const g=new THREE.PlaneGeometry(w,h);g.translate((.5-cx)*w,h/2,0);const q=new THREE.Mesh(g,m);q.rotation.y=i*Math.PI/cnt+rot;q.userData.noSoot=1;grp.add(q)}
      scene.add(grp);SP.push({material:m})};
    all.forEach(o=>{
      if(!o.isMesh||Array.isArray(o.material))return;const g=o.geometry,p=g.parameters||{};
      if(tT&&g.type==='CylinderGeometry'&&Math.abs(p.height-2.4)<.01&&Math.abs(p.radiusTop-.14)<.01){
        const tx=o.position.x,tz=o.position.z;hide(o);
        all.forEach(q=>{if(q.isMesh&&q.geometry.type==='SphereGeometry'&&Math.abs(q.position.x-tx)<1.2&&Math.abs(q.position.z-tz)<1.2&&q.position.y>2.4&&q.geometry.parameters.radius>.5)hide(q)});
        if(tz>13.5){cross(tT,7.07,6.2,.5,3,tx,tz,.3);n.stTree=(n.stTree||0)+1}}   /* the tree at x=14 stood at z 12.9 and its crown poked through the front wall into the bedroom: dropped */
      if(tL&&g.type==='BoxGeometry'&&Math.abs(p.width-.12)<.01&&Math.abs(p.height-3.6)<.01&&Math.abs(o.position.z-13.6)<.05){
        const lx=o.position.x;hide(o);
        all.forEach(q=>{if(q.isMesh&&q.geometry.type==='BoxGeometry'&&Math.abs(q.position.x-lx)<.01&&q.position.z>13.2&&q.position.z<13.5&&q.position.y>3.4&&q.position.y<3.7)hide(q)});
        cross(tL,2.23,5.0,.42,2,lx,13.6,0);n.stLamp=(n.stLamp||0)+1}
    });
    if(SP.length){ /* sprites are unlit: dim them with the time of day */
      let last='';const tint=()=>{const T=ZS.TIME||'day';if(T===last)return;last=T;const c=T==='night'?.38:T==='dusk'?.65:1;SP.forEach(s=>s.material.color.setRGB(c,c,c))};
      tint();setInterval(tint,700);
    }
   }

   { /* kitchen fill: exhaust hood + duct over the stove, pan rail over the counter, steel pot rack on the west wall (clear of the store-room door and the bin corner), one gas cylinder beside the stove */
    const stt=await load('tex/steel.jpg');
    const mkS=(rx,ry,c)=>{const m=new THREE.MeshLambertMaterial({color:c||0xcfcfcf});if(stt){const t=new THREE.Texture(stt);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);m.map=t}return m};
    const L=c=>new THREE.MeshLambertMaterial({color:c});
    const add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.userData.noSoot=1;scene.add(o);return o};
    const bx=(w,h,d,m,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z),cy=(r1,r2,h,m,x,y,z,sg)=>add(new THREE.CylinderGeometry(r1,r2,h,sg||14),m,x,y,z);
    /* hood + duct */
    bx(1.05,.3,.62,mkS(1,.4,0xb8b8b8),3.2,1.95,-8.69);
    const hd=add(new THREE.CylinderGeometry(.2,.46,.28,4,1,true),mkS(1,1,0xa8a8a8),3.2,2.2,-8.69);hd.rotation.y=Math.PI/4;hd.scale.set(1,1,.62);hd.material.side=THREE.DoubleSide;
    cy(.11,.11,.7,mkS(1,2,0xa0a0a0),3.2,2.65,-8.75);bx(.4,.04,.4,L(0x55575a),3.2,2.99,-8.75);bx(.5,.02,.1,new THREE.MeshBasicMaterial({color:0xfff1c8}),3.2,1.795,-8.45);
    /* pan rail over the counter */
    bx(1.5,.03,.03,L(0x777a7d),.95,2.28,-8.9);
    [[-1,0x2b2b2e,.13],[-.55,0x2b2b2e,.11],[-.1,0x9a9ea3,.09],[.4,0x9a9ea3,.08],[.8,0x2b2b2e,.12]].forEach(([dx,c,r])=>{cy(r,r,.03,L(c),.95+dx*.7,1.83,-8.88,16).rotation.x=Math.PI/2;bx(.02,.45,.02,L(0x777a7d),.95+dx*.7,2.05,-8.9)});
    /* pot rack on the west wall, facing east */
    {const rx=-2.28,rz=-7.15,al=L(0xaab0b4),dk=L(0x2b2b2e),tin=L(0xb8892f),bl=L(0x2f5d8a),cr=L(0xc9c2a8);
     for(const sz of[-.42,.42])for(const sx of[-.15,.15])bx(.04,1.75,.04,mkS(.2,3,0xb0b0b0),rx+sx,.875,rz+sz);
     [.45,.85,1.25,1.65].forEach(y=>bx(.38,.03,.95,mkS(1,1,0xbdbdbd),rx,y,rz));
     [[-.28,.2,al],[.12,.17,dk],[.34,.12,al]].forEach(([dz,r,m])=>cy(r,r,.4*(r/.2)+.1,m,rx,.5+.1,rz+dz,16));
     [[-.3,.15,tin],[-.02,.15,tin],[.3,.17,bl]].forEach(([dz,r,m])=>cy(r,r,.3,m,rx,.9+.15,rz+dz,14));
     [[-.26,.22],[.2,.19]].forEach(([dz,r])=>cy(r,r*.9,.22,al,rx,1.3+.11,rz+dz,16));
     [-.33,-.1,.13,.36].forEach(dz=>cy(.09,.09,.2,cr,rx,1.7+.1,rz+dz,12));
     if(ZS.AABB)ZS.AABB.push([-2.5,-2.02,-7.65,-6.65])}
    /* one gas cylinder in the gap between counter and stove */
    {const gx=2.3,c=0x6f7d78;cy(.17,.17,.5,L(c),gx,.25,-8.65,16);add(new THREE.SphereGeometry(.17,12,8,0,6.283,0,1.57),L(c),gx,.5,-8.65);cy(.05,.05,.1,L(0x333333),gx,.7,-8.65,8);cy(.19,.19,.04,L(0x333333),gx,.02,-8.65,16)}
    n.kfill=1;
   }
  /* house floors: cream ceramic tiles in the living room + back hall, old dark wood planks in the bedroom (Atuk's room keeps the old pattern) */
  {const [ft,fw]=await Promise.all([load('tex/floor_tile.jpg'),load('tex/floor_wood.jpg')]);
   if(ft&&fw){const mk=i=>{const t=new THREE.Texture(i);t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return t};
    const fp=(img,x0,x1,z0,z1,rep)=>{const t=mk(img);t.repeat.set((x1-x0)/rep,(z1-z0)/rep);const p=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));p.rotation.x=-Math.PI/2;p.position.set((x0+x1)/2,.006,(z0+z1)/2);scene.add(p)};
    fp(ft,3,7.2,15,19.4,.9);fp(ft,3,15,19.4,23,.9);fp(fw,11.2,15,15,19.4,1);n.hfloor=1}}
  /* house dressing: living-room ceiling fan (turns slowly), shoe rack by the front door, bedroom wardrobe, food cover + thermos on the dining table */
  {const T=THREE,Lm=c=>new T.MeshLambertMaterial({color:c});
   const bx=(w,h,d,c,x,y,z,p)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),Lm(c));m.position.set(x,y,z);(p||scene).add(m);return m};
   const cy=(rt,rb,h,c,x,y,z,p,seg)=>{const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg||14),Lm(c));m.position.set(x,y,z);(p||scene).add(m);return m};
   {const g=new T.Group();g.position.set(5.1,2.97,17.0);scene.add(g);cy(.02,.02,.28,0x777777,0,-.14,0,g,8);cy(.09,.11,.12,0x8a7a62,0,-.34,0,g,14);cy(.05,.05,.05,0xb9b2a2,0,-.43,0,g,10);
    const r=new T.Group();r.position.y=-.34;g.add(r);for(let i=0;i<3;i++){const h=new T.Group();h.rotation.y=i*Math.PI*2/3;const b=bx(.62,.012,.16,0x6a4a30,.42,0,0,h);b.rotation.z=.07;r.add(h)}
    (ZS.G||ZS).tick.push(dt=>{r.rotation.y+=Math.min(dt||.016,.1)*2.4})}
   {const g=new T.Group();g.position.set(4.05,0,15.2);scene.add(g);const W=0x6a4a30;bx(1,.03,.3,W,0,.5,0,g);bx(1,.03,.3,W,0,.27,0,g);bx(1,.03,.3,W,0,.05,0,g);bx(.03,.5,.3,0x5a3c26,-.49,.27,0,g);bx(.03,.5,.3,0x5a3c26,.49,.27,0,g);bx(1,.5,.02,0x4a3220,0,.27,-.14,g);
    const sl=(x,y,c,r)=>{const m=bx(.1,.025,.26,c,x,y,0,g);m.rotation.y=r||0;bx(.1,.02,.1,c,x,y+.02,-.07,g)};
    sl(-.3,.545,0x2a5fa8);sl(-.15,.545,0x2a5fa8);sl(.15,.3,0xc0392b);sl(.3,.3,0xc0392b,.15);sl(-.25,.08,0x333333);sl(-.1,.08,0x333333,-.1);sl(.25,.08,0x9a8a60);
    if(ZS.AABB)ZS.AABB.push([3.5,4.6,15,15.4])}
   {const g=new T.Group();g.position.set(14.72,0,18.5);scene.add(g);bx(.56,1.9,1.1,0x6b4a30,0,.95,0,g);bx(.02,1.8,.52,0x7a5538,-.285,.95,-.27,g);bx(.02,1.8,.52,0x7a5538,-.285,.95,.27,g);bx(.03,.15,.03,0xc9a24a,-.3,.95,-.04,g);bx(.03,.15,.03,0xc9a24a,-.3,.95,.04,g);bx(.5,.04,1.04,0x573b26,0,1.92,0,g);
    if(ZS.AABB)ZS.AABB.push([14.4,15,17.9,19.1])}
   {const y=.8;cy(.2,.2,.015,0xeeeeee,10.8,y+.01,21.3,scene,18);const d=new T.Mesh(new T.SphereGeometry(.24,16,10,0,6.283,0,1.45),new T.MeshLambertMaterial({color:0x3f8f7a,side:T.DoubleSide}));d.position.set(10.8,y+.02,21.3);d.scale.set(1,.8,1);scene.add(d);cy(.02,.02,.04,0xd9b84a,10.8,y+.2,21.3,scene,8);
    cy(.065,.065,.3,0xd4506a,11.3,y+.15,21.15,scene,14);cy(.05,.06,.06,0x999999,11.3,y+.33,21.15,scene,14);cy(.065,.065,.02,0xf4e4a0,11.3,y+.07,21.15,scene,14);
    cy(.04,.035,.07,0xffffff,11,y+.035,21.62,scene,10);cy(.04,.035,.07,0xffffff,11.12,y+.035,21.62,scene,10)}
   n.hdress=1}
  /* night sky: deep blue-black dome with town glow, clouds, stars and a crescent moon (only shown at night; day/dusk keep the plain colours) */
  {const sk=await load('tex/sky_night.jpg');
   if(sk&&ZS.camera){const t=new THREE.Texture(sk);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;
    const m=new THREE.Mesh(new THREE.SphereGeometry(140,48,24),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-10;m.rotation.y=2.2;m.frustumCulled=false;m.userData.noSoot=1;scene.add(m);
    (ZS.G||ZS).tick.push(()=>{m.visible=ZS.TIME==='night';if(m.visible){m.position.copy(ZS.camera.position);if(ZS.STARS)ZS.STARS.visible=false;if(ZS.MOON)ZS.MOON.visible=false}});n.sky=1}
   /* the flat pale rectangle painted as the lit upstairs window read as a glowing square sticker: hidden */
   scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.geometry.parameters.width-.8)<.01&&Math.abs(o.geometry.parameters.height-.65)<.01&&Math.abs(o.position.z-14.93)<.02)o.visible=false})}
  /* street limit: you can walk 14 m each way, and the ends of the street fade into thick dark mist so stopping there feels natural.
     Indoors (shop, kitchen, house) the same fog goes near-black, so the far corners sink into the dark and light up again as you walk toward them;
     ?nodark turns the indoor part off. */
  {const fg=scene.fog;if(fg&&fg.isFogExp2){let base=fg.density,last=fg.density;const nd=/[?&]nodark/.test(location.search);
    const TH=THREE,BOX=[[-6.2,6.2,-6.6,5.2],[-3.7,6.2,-10.2,-1.4],[1.8,16.2,13.8,24.2]],ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
        const gc=new TH.Color(),bk=new TH.Color(0x050505);let lastC=-1,ind=0;
    (ZS.G||ZS).tick.push(dt=>{const P=ZS.P;if(fg.density!==last)base=fg.density;
     const e=(P.z>4.2&&P.z<14.8)?Math.min(1,Math.max(0,(Math.abs(P.x)-7)/6)):0,k=e*e*(3-2*e);
     let t=0;if(!nd&&!/^d[45]_/.test(ZS.state||'')){for(const [x0,x1,z0,z1] of BOX){const d=Math.min(P.x-x0,x1-P.x,P.z-z0,z1-P.z);t=Math.max(t,ss(0,.9,d))}}
     ind+=(t-ind)*Math.min(1,(dt||.016)*4);const M=base>.02?2.1:1.6;
     last=fg.density=base*(1+k*2.4+ind*(M-1));
     const c=fg.color.getHex();if(c!==lastC){gc.setHex(c)}fg.color.copy(gc).lerp(bk,ind*.5);lastC=fg.color.getHex();
     ZS.dkInd=ind});n.streetEnd=1;n.dark=1}}
  /* kitchen: wooden cabinet doors with handles, white counter top and a proper fridge (replaces the plain grey blocks) */
  {const TH=THREE,rn=(a,b)=>a+Math.random()*(b-a),grp=new TH.Group();grp.name='KITCHEN_FURN';scene.add(grp);
   const wc=document.createElement('canvas');wc.width=wc.height=256;const wx=wc.getContext('2d');wx.fillStyle='#5b432d';wx.fillRect(0,0,256,256);
   for(let i=0;i<260;i++){const x=rn(0,256);wx.strokeStyle=`rgba(${Math.random()<.5?'30,20,10':'110,82,52'},${rn(.05,.22)})`;wx.lineWidth=rn(.6,2.2);wx.beginPath();wx.moveTo(x,0);wx.bezierCurveTo(x+rn(-8,8),80,x+rn(-8,8),170,x+rn(-5,5),256);wx.stroke()}
   for(let i=0;i<30;i++){wx.fillStyle=`rgba(20,12,6,${rn(.04,.12)})`;wx.beginPath();wx.ellipse(rn(0,256),rn(0,256),rn(6,30),rn(1,3),0,0,7);wx.fill()}
   wx.strokeStyle='rgba(15,9,4,.8)';wx.lineWidth=10;wx.strokeRect(0,0,256,256);wx.strokeStyle='rgba(150,115,75,.25)';wx.lineWidth=3;wx.strokeRect(14,14,228,228);
   const wt=new TH.CanvasTexture(wc);wt.colorSpace=TH.SRGBColorSpace;wt.anisotropy=aniso||4;
   const woodM=new TH.MeshLambertMaterial({map:wt}),metal=new TH.MeshLambertMaterial({color:0xb7bcc2}),dark=new TH.MeshLambertMaterial({color:0x151515});
   const door=(x,y,z,w,h)=>{const m=new TH.Mesh(new TH.BoxGeometry(w,h,.03),woodM);m.position.set(x,y,z);grp.add(m);const hd=new TH.Mesh(new TH.BoxGeometry(.012,.13,.018),metal);hd.position.set(x+w/2-.05,y+h/2-.12,z+.02);grp.add(hd)};
   const FZ=-8.65+.3+.016;
   for(let i=0;i<8;i++)door(-2.4+.275+i*.55,.5,FZ,.52,.76);
   const kick=new TH.Mesh(new TH.BoxGeometry(4.4,.09,.02),dark);kick.position.set(-.2,.045,FZ-.002);grp.add(kick);
   const top=new TH.Mesh(new TH.BoxGeometry(4.56,.045,.68),new TH.MeshLambertMaterial({color:0xe6e4de}));top.position.set(-.2,.95,-8.62);grp.add(top);
   const lip=new TH.Mesh(new TH.BoxGeometry(4.56,.012,.012),new TH.MeshLambertMaterial({color:0xc9c6bd}));lip.position.set(-.2,.93,-8.28);grp.add(lip);
   door(2.9,.5,FZ,.56,.76);door(3.5,.5,FZ,.56,.76);
   const kick2=new TH.Mesh(new TH.BoxGeometry(1.2,.09,.02),dark);kick2.position.set(3.2,.045,FZ-.002);grp.add(kick2);
   const wp=new TH.Vector3();scene.traverse(o=>{if(o.parent===grp||!o.isMesh||!o.geometry||o.geometry.type!=='BoxGeometry')return;o.getWorldPosition(wp);
     if(Math.abs(wp.x-4.5)<.05&&wp.z<-8.5&&wp.y<1.2&&wp.y>.3)o.visible=false;if(Math.abs(wp.x-4.5)<.05&&Math.abs(wp.z+8.9)<.05)o.visible=false});
   const fr=new TH.Mesh(new TH.BoxGeometry(.86,1.78,.66),new TH.MeshLambertMaterial({color:0xe7e6e1}));fr.position.set(4.5,.89,-8.65);grp.add(fr);
   const seam=new TH.Mesh(new TH.BoxGeometry(.8,.012,.02),dark);seam.position.set(4.5,1.18,-8.31);grp.add(seam);
   const hm=new TH.MeshLambertMaterial({color:0x8a8e92});for(const y of [1.28,.86]){const h=new TH.Mesh(new TH.BoxGeometry(.018,.34,.03),hm);h.position.set(4.17,y,-8.29);grp.add(h)}
   const fk=new TH.Mesh(new TH.BoxGeometry(.86,.06,.02),dark);fk.position.set(4.5,.03,-8.31);grp.add(fk);n.kfurn=1}

  /* FAR_SHOPLOTS (Build 275): the shoplots across the road get a real shape: a front wall with arched/square windows set back into it, pillars, floor bands, a cornice, a balcony that sticks out and a framed roller shutter.
     Surfaces are pieces of four photographed Ipoh shophouses. Each building is merged into 5 meshes (phone fps). Off with ?nofz. */
  if(!/[?&]nofz\b/.test(location.search)){
   const NM=['sh0','sh1','sh2','sh3','cor0','cor1','cor2','cor3','bal0','bal2','bal3','roller'];
   const FI=await Promise.all(NM.map(k=>load('tex/fz_'+k.replace(/^(sh|cor|bal)(\d)$/,'$1$2')+'.jpg')));const IM={};NM.forEach((k,i)=>IM[k]=FI[i]);
   const tx=(img,mir)=>{if(!img)return null;const t=new THREE.Texture(img);t.needsUpdate=true;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;if(mir)t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;return t};
   const PLT=tx(wo,true);
   const TYPES=[{arch:1,tint:0xb7d0b0,sh:'sh0',cor:'cor0',bal:'bal0',body:'#b7c4ad'},{arch:0,tint:0xf0e8d4,sh:'sh1',cor:'cor1',bal:null,body:'#d8cfb8'},{arch:0,tint:0xaebfdc,sh:'sh2',cor:'cor2',bal:'bal2',body:'#b4bccb'},{arch:1,tint:0xe8c878,sh:'sh3',cor:'cor3',bal:'bal3',body:'#d0bb80'}];
   const LM=(o)=>new THREE.MeshLambertMaterial(Object.assign({flatShading:true},o));
   TYPES.forEach(T=>{T.mPL=LM({map:PLT,color:T.tint});T.mCOR=LM({map:tx(IM[T.cor])});T.mSH=LM({map:tx(IM[T.sh])});T.mBAL=T.bal?LM({map:tx(IM[T.bal])}):null});
   const mDK=LM({color:0x1c1b1a}),mRL=LM({map:tx(IM.roller,true)});
   const bx=(w,h,d,x,y,z,u)=>{const g=new THREE.BoxGeometry(w,h,d);if(u){const uv=g.attributes.uv,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){const k=Math.floor(i/4);uv.setXY(i,uv.getX(i)*f[k][0]/u,.5+uv.getY(i)*f[k][1]/u*.5)}}g.translate(x,y,z);return g};
   const merge=list=>{if(!list.length)return null;const gs=list.map(g=>g.index?g.toNonIndexed():g);let c=0;for(const g of gs)c+=g.attributes.position.count;
     const P=new Float32Array(c*3),N=new Float32Array(c*3),U=new Float32Array(c*2);let o=0;for(const g of gs){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count}
     const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.setAttribute('uv',new THREE.BufferAttribute(U,2));return m};
   const bodies=[];scene.traverse(o=>{if(o.isMesh&&o.userData.fc&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.z-19)<.1&&o.geometry.parameters.depth>7&&o.material&&o.material.map)bodies.push(o)});
   bodies.sort((a,b)=>a.position.x-b.position.x);
   const shutters=[];scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.z-14.97)<.02&&Math.abs(o.position.y-1.15)<.05&&Math.abs(o.geometry.parameters.height-2.3)<.05)shutters.push(o)});
   const Z0=14.7,G0=2.9;
   bodies.forEach((o,k)=>{
    const T=TYPES[[2,0,3,1][k%4]],w=o.geometry.parameters.width*o.scale.x,h=o.geometry.parameters.height,cx=o.position.x;
    /* plain wall colour under the new front (sides and gaps stay quiet) */
    {const cv=document.createElement('canvas');cv.width=cv.height=8;const g=cv.getContext('2d');g.fillStyle=T.body;g.fillRect(0,0,8,8);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;o.material.map=t;o.material.needsUpdate=true}
    const nf=Math.max(1,Math.round((h-G0)/2.3)),fh=(h-G0)/nf,nb=Math.max(2,Math.round(w/2.3)),bw=w/nb,ww=Math.min(1,bw*.46),wh=Math.min(1.75,fh-.95);
    const PL=[],COR=[],SHl=[],DK=[],BAL=[];
    /* front wall with window holes */
    const sh=new THREE.Shape();sh.moveTo(-w/2,G0);sh.lineTo(w/2,G0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h);sh.lineTo(-w/2,G0);
    const wins=[];for(let f=0;f<nf;f++)for(let i=0;i<nb;i++){const x=-w/2+bw*(i+.5),yb=G0+fh*f+.65;wins.push([x,yb]);
      const p=new THREE.Path(),hw=ww/2;if(T.arch){const hr=wh-hw;p.moveTo(x-hw,yb);p.lineTo(x+hw,yb);p.lineTo(x+hw,yb+hr);p.absarc(x,yb+hr,hw,0,Math.PI,false);p.lineTo(x-hw,yb)}else{p.moveTo(x-hw,yb);p.lineTo(x+hw,yb);p.lineTo(x+hw,yb+wh);p.lineTo(x-hw,yb+wh);p.lineTo(x-hw,yb)}
      sh.holes.push(p)}
    const eg=new THREE.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false});{const uv=eg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4.5,.5+uv.getY(i)/9)}eg.translate(cx,0,Z0);PL.push(eg);
    /* pilasters, ground pillars, beam, floor bands, sills */
    for(let i=0;i<=nb;i++)PL.push(bx(.5,h-G0,.3,cx-w/2+.25+(w-.5)*i/nb,G0+(h-G0)/2,Z0,4.5));
    const sf=w*.35+.25;for(const x of[-(w/2-.25),w/2-.25,-sf,sf])if(Math.abs(x)<w/2-.2)PL.push(bx(.5,G0,.5,cx+x,G0/2,Z0+.05,4.5));
    PL.push(bx(w,.6,.6,cx,2.6,Z0+.05,4.5));
    for(let f=1;f<nf;f++)PL.push(bx(w+.4,.16,.4,cx,G0+fh*f,Z0-.05,4.5));
    for(const [x,yb] of wins){PL.push(bx(ww+.35,.12,.35,cx+x,yb-.06,Z0-.08,4.5));
      SHl.push(bx(ww-.04,wh-.04,.06,cx+x,yb+wh/2,Z0+.18));DK.push(bx(ww+.12,wh+.12,.02,cx+x,yb+wh/2,Z0+.295))}
    /* balcony on the first upper floor */
    if(T.bal&&nb>=2){const bw2=Math.min(bw*2-.3,w-1.3);PL.push(bx(bw2,.16,.8,cx,G0+.55,Z0-.4,4.5));for(const x of[-.4,0,.4])PL.push(bx(.28,.3,.55,cx+x*bw2,G0+.32,Z0-.28,4.5));
      PL.push(bx(bw2,.08,.12,cx,G0+1.55,Z0-.75,4.5));for(const x of[-1,1])PL.push(bx(.1,1.0,.12,cx+x*(bw2/2-.05),G0+1.08,Z0-.75,4.5));
      BAL.push(bx(bw2-.1,.95,.1,cx,G0+1.08,Z0-.75))}
    /* cornice, parapet, stepped top */
    COR.push(bx(w+.7,.38,.8,cx,h+.12,Z0-.25),bx(w+.7,.5,.18,cx,h+.56,Z0-.45));if(w>6)COR.push(bx(w*.35,.5,.18,cx,h+1.05,Z0-.45),bx(w*.15,.35,.18,cx,h+1.47,Z0-.45));
    const add=(list,mat)=>{const g=merge(list);if(!g)return;const m=new THREE.Mesh(g,mat);m.userData.fz=1;scene.add(m)};
    add(PL,T.mPL);add(COR,T.mCOR);add(SHl,T.mSH);add(DK,mDK);if(T.mBAL)add(BAL,T.mBAL);
    /* roller shutter: the old flat brick-look panel gets a ribbed steel picture */
    for(const s of shutters)if(Math.abs(s.position.x-cx)<.2){const m=mRL.clone();m.map=mRL.map.clone();m.map.needsUpdate=true;m.map.repeat.set(s.geometry.parameters.width/3,2.3/1.1);s.material=m}
   });
   n.fz=bodies.length}

  /* house ceiling slab sat exactly in the outer wall plane (grey dotted flicker along the wall top, seen from the street): shrink it a hair */
  scene.traverse(o=>{if(!o.isMesh||o.geometry.type!=='BufferGeometry'||Array.isArray(o.material))return;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,wp=new THREE.Vector3();bb.getCenter(wp);wp.applyMatrix4(o.matrixWorld);
    const sz=new THREE.Vector3();bb.getSize(sz);if(Math.abs(wp.x-9)<.1&&Math.abs(wp.y-2.92)<.08&&Math.abs(wp.z-19)<.1&&sz.x>11&&sz.x<13&&sz.y<.3){const c=new THREE.Vector3();bb.getCenter(c);o.geometry.translate(-c.x,-c.y,-c.z);o.geometry.scale(.992,1,.988);o.geometry.translate(c.x,c.y,c.z);n.slab=1}});
  /* dusk sky: calm slate-blue sky with a warm haze at the horizon and soft clouds (replaces the pink/purple blob sky); fog and ambient colours are in fx.js SKY.dusk */
  try{const TH=THREE;let sd=7;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
   const W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
   const g=x.createLinearGradient(0,0,0,H);
   g.addColorStop(0,'#2f3a58');g.addColorStop(.22,'#4d5877');g.addColorStop(.38,'#80849a');g.addColorStop(.46,'#b79c98');g.addColorStop(.5,'#dcae84');g.addColorStop(.53,'#c99a78');g.addColorStop(.6,'#8a6a58');g.addColorStop(1,'#4a3a32');
   x.fillStyle=g;x.fillRect(0,0,W,H);
   const N=64,gr=[];for(let i=0;i<N*N;i++)gr.push(R());
   const vn=(px,py)=>{const ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy,a=(ix%N+N)%N,b=((ix+1)%N+N)%N,c0=(iy%N+N)%N,d=((iy+1)%N+N)%N;
    const sm=t=>t*t*(3-2*t),u=sm(fx),v=sm(fy);const p=gr[c0*N+a],q=gr[c0*N+b],r=gr[d*N+a],w=gr[d*N+b];return p+(q-p)*u+(r-p)*v+(p-q-r+w)*u*v};
   const fbm=(px,py)=>{let a=.5,f=1,t=0;for(let o=0;o<5;o++){t+=a*vn(px*f,py*f);f*=2.1;a*=.5}return t};
   const id=x.getImageData(0,0,W,H),dd=id.data;
   for(let j=0;j<256;j++){const hz=j/256;
    for(let i=0;i<W;i++){let nn=fbm(i/W*7,j/256*2.2+3);nn=Math.max(0,(nn-.46)*2.4);
     const band=Math.sin(Math.min(1,hz*1.05)*3.14159)*.9+.1;let a=Math.min(.85,nn*band);if(hz>.9)a*=(1-(hz-.9)*6);
     const k=(j*W+i)*4,warm=Math.pow(hz,1.6),cr=95+warm*135,cg=95+warm*75,cb=118-warm*10;
     dd[k]=dd[k]*(1-a)+cr*a;dd[k+1]=dd[k+1]*(1-a)+cg*a;dd[k+2]=dd[k+2]*(1-a)+cb*a}}
   x.putImageData(id,0,0);
   const t=new TH.CanvasTexture(c);t.colorSpace=TH.SRGBColorSpace;t.wrapS=TH.RepeatWrapping;t.anisotropy=aniso;
   if(ZS.SKYT){ZS.SKYT.dusk=t;if(ZS.TIME==='dusk'&&ZS.DOME){ZS.DOME.material.map=t;ZS.DOME.material.needsUpdate=true}n.duskSky=1}}catch(e){console.warn('dusk sky',e)}
  /* grey overcast day sky (replaces the bright blue sky with the flat white circle); fog/ambient colours are in fx.js SKY.day */
  try{const TH=THREE;let sd=11;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
   const W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
   const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6f777b');g.addColorStop(.35,'#929a9c');g.addColorStop(.5,'#b5b8b3');g.addColorStop(.52,'#a8aba6');g.addColorStop(1,'#6a6d6a');x.fillStyle=g;x.fillRect(0,0,W,H);
   const N=64,gr=[];for(let i=0;i<N*N;i++)gr.push(R());
   const vn=(px,py)=>{const ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy,a=(ix%N+N)%N,b=((ix+1)%N+N)%N,c0=(iy%N+N)%N,d=((iy+1)%N+N)%N;const sm=t=>t*t*(3-2*t),u=sm(fx),v=sm(fy);const p=gr[c0*N+a],q=gr[c0*N+b],r=gr[d*N+a],w=gr[d*N+b];return p+(q-p)*u+(r-p)*v+(p-q-r+w)*u*v};
   const fbm=(px,py)=>{let a=.5,f=1,t=0;for(let o=0;o<5;o++){t+=a*vn(px*f,py*f);f*=2.1;a*=.5}return t};
   const id=x.getImageData(0,0,W,H),dd=id.data;
   for(let j=0;j<256;j++){for(let i=0;i<W;i++){const nn=fbm(i/W*6,j/256*2.5+5),k=(j*W+i)*4,m=(nn-.5)*70;dd[k]+=m;dd[k+1]+=m;dd[k+2]+=m}}
   x.putImageData(id,0,0);const t=new TH.CanvasTexture(c);t.colorSpace=TH.SRGBColorSpace;t.wrapS=TH.RepeatWrapping;t.anisotropy=aniso;
   if(ZS.SKYT){ZS.SKYT.day=t;if(ZS.TIME==='day'&&ZS.DOME){ZS.DOME.material.map=t;ZS.DOME.material.needsUpdate=true}n.daySky=1}}catch(e){console.warn('day sky',e)}
  /* grade: film-style tone mapping, dirty whites, and a lower ambient light indoors so the corners of the shop, kitchen and house fall into shadow. ?nograde turns all of it off. */
  try{if(!/[?&]nograde/.test(location.search)){const TH=THREE,rd=ZS.renderer;
   if(rd){rd.toneMapping=TH.ACESFilmicToneMapping;rd.toneMappingExposure=.9}
   scene.traverse(o=>{if(!o.isMesh)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(!m||!m.color||m.map||m.__w||!/^Mesh(Lambert|Standard|Phong)Material$/.test(m.type))return;const c=m.color;if(c.r>.78&&c.g>.78&&c.b>.74){m.__w=1;m.color.setRGB(c.r*.8,c.g*.77,c.b*.68)}})});
   const am=ZS.amb;if(am){let base=am.intensity,mine=am.intensity;(ZS.G||ZS).tick.push(()=>{if(Math.abs(am.intensity-mine)>1e-4)base=am.intensity;const ind=ZS.dkInd||0,cap=Math.min(base,.55);mine=am.intensity=base+(cap-base)*ind})}
   n.grade=1}}catch(e){console.warn('grade',e)}
}catch(e){console.warn('tex',e)}
ZS.TEXN=n;
}
