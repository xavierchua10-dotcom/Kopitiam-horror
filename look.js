/* look.js — part of the game (installed by game.js, shares one object S with the other parts) */
export default function install(ZS){
const {THREE,cv,scene,M,ctex,TABLES,AABB,L1,L2,LZ,applyLights,P,CINE,d1Lorry,G}=ZS;
/* ---- look pass: soft real shadows in the shop + a colour grade with a little film grain ---- */
{
  const T=THREE;let SH=null,shT=0;
  try{
    ZS.renderer.shadowMap.enabled=true;ZS.renderer.shadowMap.type=T.PCFShadowMap;ZS.renderer.shadowMap.autoUpdate=false;
    SH=new T.SpotLight(0xffe2b0,0,14,1.25,.7,1.2);SH.position.set(-1.2,2.85,.4);SH.target.position.set(-1.2,0,.4);
    SH.castShadow=true;SH.shadow.mapSize.set(512,512);SH.shadow.bias=-.0006;SH.shadow.camera.near=.3;SH.shadow.camera.far=10;
    scene.add(SH,SH.target);
  }catch(e){SH=null}
  const flag=()=>{if(!SH)return;scene.traverse(o=>{if(!o.isMesh||o.userData.__sh)return;o.userData.__sh=1;const m=o.material;if(!m||m.transparent||Array.isArray(m))return;
    const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,w=new T.Vector3();o.getWorldPosition(w);
    if(w.x<-9.5||w.x>6.5||w.z<-4.6||w.z>4.3||w.y>2.4)return;
    const sx=(b.max.x-b.min.x)*Math.abs(o.scale.x),sy=(b.max.y-b.min.y)*Math.abs(o.scale.y),sz=(b.max.z-b.min.z)*Math.abs(o.scale.z);
    o.receiveShadow=true;if(sy<2.1&&sx<2.8&&sz<2.8&&sy>.05)o.castShadow=true;m.needsUpdate=true})};
  G.tick.push(dt=>{if(!SH)return;shT-=dt;if(shT<=0){shT=3.5;flag()}
    const cs=ZS.FXM!=='off'&&ZS.SHAD&&!(window.__lite&&ZS.FXM==='auto')&&!/^d4_/.test(ZS.state);if(SH.castShadow!==cs)SH.castShadow=cs;const near=cs&&P.x>-10&&P.x<7&&P.z>-5&&P.z<16?1:0;SH.userData.z=(SH.userData.z||0)+(near-(SH.userData.z||0))*Math.min(1,dt*2.5);SH.intensity=SH.userData.z*Math.min(1,ZS.lightF)*({day:16,dusk:28,night:52})[ZS.TIME||'night']});
  /* ---- sun / moon through the shop door: one directional light that casts real shadows (same light as fx.js MOONL) ---- */
  try{const SU=ZS.MOONL;if(SU){const c=SU.shadow.camera;SU.shadow.mapSize.set(1024,1024);c.left=-9;c.right=9;c.top=9;c.bottom=-9;c.near=1;c.far=40;SU.shadow.bias=-.0005;SU.shadow.normalBias=.03;SU.target.position.set(0,0,0);
    const SK={day:[0xffe3b0,4.5,4.2,14,2.6,1.1],dusk:[0xff9a50,7,2.6,14,1.8,.8],night:[0x7f98dc,-3,6,14,1.7,1.1]};let sT=0,sOn=false;
    const flagS=()=>{scene.traverse(o=>{if(!o.isMesh||o.userData.__su)return;o.userData.__su=1;const m=o.material;if(!m||m.transparent||Array.isArray(m))return;if(o.isSkinnedMesh||o.isInstancedMesh)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;if(b.max.distanceTo(b.min)>40)return;const w=new T.Vector3();o.getWorldPosition(w);if(w.x<-10||w.x>9||w.z<-6||w.z>9)return;o.castShadow=true;o.receiveShadow=true;m.needsUpdate=true})};
    G.tick.push(dt=>{sT-=dt;if(sT<=0){sT=3.5;flagS()}
      const t=ZS.TIME||'night',k=SK[t]||SK.night,dk=/^d4_(find|atuk|driver)$/.test(ZS.state)?.3:1;
      const cs=ZS.FXM!=='off'&&ZS.SHAD&&!(window.__lite&&ZS.FXM==='auto')&&!/^d4_/.test(ZS.state);
      if(SU.castShadow!==cs){SU.castShadow=cs;scene.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material))o.material.needsUpdate=true})}
      SU.color.setHex(k[0]);SU.position.set(k[1],k[2],k[3]);SU.intensity=(cs?k[4]:k[5])*dk;
      if(!cs){SU.position.set(0,9,15);SU.target.position.set(0,0,-3)}else SU.target.position.set(0,0,0)})}}catch(e){}
  /* ---- room lamps: kitchen, hall and bathroom get a real fixture + one light that follows the room you are in (these rooms have no windows) ---- */
  try{const RL=new T.PointLight(0xffdca8,0,8,1.6);RL.position.set(1.2,2.6,-6.3);scene.add(RL);
    const fm=new T.MeshBasicMaterial({color:0x3a3a3a,fog:false}),dk=new T.MeshLambertMaterial({color:0x777777});
    const tube=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);const b=new T.Mesh(new T.BoxGeometry(1.25,.04,.2),dk);g.add(b);const t=new T.Mesh(new T.BoxGeometry(1.15,.03,.12),fm);t.position.y=-.03;g.add(t);scene.add(g)};
    tube(1.2,2.97,-6.3);
    {const g=new T.Group();g.position.set(-6,2.99,2.5);g.add(new T.Mesh(new T.CylinderGeometry(.06,.06,.02,10),dk));const b=new T.Mesh(new T.SphereGeometry(.08,8,6,0,6.2832,0,1.7),fm);b.position.y=-.02;g.add(b);scene.add(g)}
    const zone=()=>{const x=P.x,z=P.z;if(x>-2.7&&x<5.2&&z<-3.8&&z>-9.2)return[1.2,2.55,-6.3,6];if(x>-7.2&&x<-4.8&&z>1.8&&z<3.2)return[-6,2.55,2.5,5];if(x<-6.8&&x>-9.7&&z>.8&&z<4.2)return[-8.25,2.55,2.5,5];return null};
    G.tick.push(dt=>{const zn=zone(),on=Math.min(1,ZS.lightF||0);if(zn){RL.position.set(zn[0],zn[1],zn[2])}const tg=zn?zn[3]*on:0;RL.intensity+=(tg-RL.intensity)*Math.min(1,dt*6);fm.color.setRGB(.2+.8*on,.2+.8*on,.18+.7*on)})}catch(e){}
  document.head.insertAdjacentHTML('beforeend','<style>#grade{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 52%,rgba(0,4,8,.5) 100%),linear-gradient(180deg,rgba(20,50,80,.10),rgba(70,35,5,.08))}#grain{position:fixed;inset:0;pointer-events:none;opacity:.025;background-size:96px 96px}</style>');
  try{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);
    cv.insertAdjacentHTML('afterend','<div id="grade"></div><div id="grain"></div>');document.getElementById('grain').style.backgroundImage='url('+c.toDataURL()+')'}catch(e){}
}
/* ---- lived-in pass: glossy floor, table props, damp wall streaks, calendar, slow dust ---- */
{
  const T=THREE,rnd=(a,b)=>a+Math.random()*(b-a);
  const L=(c)=>new T.MeshLambertMaterial({color:c});
  const mk=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'),W,H);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  try{
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===10&&o.geometry.parameters.height===8&&o.material&&o.material.map){const old=o.material;o.material=new T.MeshStandardMaterial({map:old.map,roughness:.55,metalness:.05});o.receiveShadow=true}});
  }catch(e){}
  try{
    const sug=new T.MeshStandardMaterial({color:0xb9b9b0,roughness:.3,metalness:.4}),paper=L(0xd8d2c0),napk=L(0xbb3b2e),soy=L(0x2a1a10),cap=L(0xcc3322);
    TABLES.forEach(([x,z],i)=>{const y=.78,add=(m,px,py,pz,ry)=>{m.position.set(px,py,pz);if(ry)m.rotation.y=ry;scene.add(m);return m};
      add(new T.Mesh(new T.CylinderGeometry(.04,.04,.1,10),sug),x+.25,y+.05,z-.15);
      add(new T.Mesh(new T.BoxGeometry(.05,.05,.12),napk),x+.35,y+.025,z+.2);
      if(i===1){add(new T.Mesh(new T.CylinderGeometry(.025,.025,.12,8),soy),x-.3,y+.06,z+.18);add(new T.Mesh(new T.CylinderGeometry(.012,.012,.03,6),cap),x-.3,y+.135,z+.18)}
      if(i===3)add(new T.Mesh(new T.BoxGeometry(.28,.006,.2),paper),x+.1,y+.004,z+.15,.3)});
    const stain=mk(256,256,(x,W,H)=>{for(let i=0;i<9;i++){const px=rnd(20,W-20),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(30,22,10,.5)');g.addColorStop(1,'rgba(30,22,10,0)');x.fillStyle=g;x.fillRect(px,0,rnd(3,16),rnd(70,230))}
      const r=x.createRadialGradient(W/2,0,4,W/2,0,H*.9);r.addColorStop(0,'rgba(20,16,8,.45)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,W,H)});
    for(const [x,w] of [[-4.4,3],[-1.2,3.4],[2.2,3]]){const m=new T.Mesh(new T.PlaneGeometry(w,1.9),new T.MeshBasicMaterial({map:stain,transparent:true,depthWrite:false,opacity:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(x,2.05,-3.93);scene.add(m)}
    const cal=new T.Mesh(new T.PlaneGeometry(.38,.52),new T.MeshBasicMaterial({map:mk(76,104,(x,W,H)=>{x.fillStyle='#e8dfc6';x.fillRect(0,0,W,H);x.fillStyle='#a02a20';x.fillRect(0,0,W,24);x.fillStyle='#fff';x.font='bold 14px sans-serif';x.fillText('JUN',22,17);x.fillStyle='#222';x.font='9px sans-serif';for(let r=0;r<5;r++)for(let c=0;c<7;c++)x.fillText(String(r*7+c+1).padStart(2),5+c*10,40+r*12)})}));cal.position.set(2.6,1.55,-3.92);cal.userData.noSoot=1;scene.add(cal);
    const n=28,pa=new Float32Array(n*3),pg=new T.BufferGeometry();for(let i=0;i<n;i++){pa[i*3]=-1.2+rnd(-2,2);pa[i*3+1]=rnd(.3,2.7);pa[i*3+2]=.4+rnd(-2,2)}pg.setAttribute('position',new T.BufferAttribute(pa,3));
    const dust=new T.Points(pg,new T.PointsMaterial({color:0xffe9c0,size:.018,transparent:true,opacity:.26,depthWrite:false,blending:T.AdditiveBlending}));/* floating dust removed (looked bad) */
    G.tick.push(dt=>{dust.visible=ZS.FXM!=='off'&&P.x>-10&&P.x<7&&P.z>-5&&P.z<9;if(!dust.visible)return;const a=pg.attributes.position.array;for(let i=0;i<n;i++){a[i*3+1]+=dt*.012;a[i*3]+=Math.sin(performance.now()/4000+i)*dt*.01;if(a[i*3+1]>2.8)a[i*3+1]=.3}pg.attributes.position.needsUpdate=true})
  }catch(e){}
}
/* ---- street pass: puddles that catch the lamps at dusk/night, bin bags, crates, cardboard, bottles along the five-foot way ---- */
{
  const T=THREE,rnd=(a,b)=>a+Math.random()*(b-a);
  try{
    const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');
    let g=x.createRadialGradient(64,32,2,64,32,60);g.addColorStop(0,'rgba(8,12,22,.85)');g.addColorStop(.7,'rgba(8,12,22,.6)');g.addColorStop(1,'rgba(8,12,22,0)');x.save();x.scale(1,.5);x.translate(0,32);x.fillStyle=g;x.fillRect(0,0,128,128);x.restore();
    g=x.createLinearGradient(30,0,100,0);g.addColorStop(0,'rgba(255,220,160,0)');g.addColorStop(.5,'rgba(255,225,170,.55)');g.addColorStop(1,'rgba(255,220,160,0)');x.fillStyle=g;x.fillRect(28,28,74,5);
    const pt=new T.CanvasTexture(c);pt.colorSpace=T.SRGBColorSpace;const pm=new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,fog:true});
    const PUD=new T.Group();scene.add(PUD);
    for(let i=0;i<16;i++){const p=new T.Mesh(new T.PlaneGeometry(rnd(1.4,2.8),rnd(.8,1.4)),pm);p.rotation.x=-Math.PI/2;p.rotation.z=rnd(-.4,.4);p.position.set(-26+i*3.4+rnd(-.8,.8),.016,rnd(7.6,12));PUD.add(p)}
    const bagM=new T.MeshLambertMaterial({color:0x0d0d10}),bagM2=new T.MeshLambertMaterial({color:0x2a3a2e}),crM=new T.MeshLambertMaterial({color:0x6a4a28}),cbM=new T.MeshLambertMaterial({color:0x8a6a44}),btM=new T.MeshLambertMaterial({color:0x3a7a5a});
    const put=(m,px,py,pz,ry)=>{m.position.set(px,py,pz);if(ry)m.rotation.y=ry;scene.add(m);return m};
    const bag=(px,pz,m)=>{const b=put(new T.Mesh(new T.SphereGeometry(.28,8,6),m),px,.2,pz);b.scale.set(1,.85,.9);put(new T.Mesh(new T.ConeGeometry(.06,.12,5),m),px,.46,pz)};
    const spots=[]; /* bags, crates and boxes on the walkway removed: street kept clean */
    spots.forEach((px,i)=>{const z=4.82+rnd(0,.25);
      if(i%3===0){bag(px,z,bagM);bag(px+.45,z+.1,bagM2)}
      else if(i%3===1){const k=put(new T.Mesh(new T.BoxGeometry(.5,.32,.38),crM),px,.16,z,rnd(-.3,.3));put(new T.Mesh(new T.BoxGeometry(.48,.3,.36),crM),px+.05,.48,z+.02,rnd(-.3,.3));put(new T.Mesh(new T.CylinderGeometry(.03,.03,.22,6),btM),px+.5,.11,z+.15)}
      else{put(new T.Mesh(new T.BoxGeometry(.6,.4,.45),cbM),px,.2,z,rnd(-.4,.4));put(new T.Mesh(new T.BoxGeometry(.5,.05,.4),cbM),px+.1,.43,z+.03,rnd(-.4,.4))}});
    G.tick.push(()=>{PUD.visible=ZS.TIME!=='day'&&ZS.FXM!=='off'})
  }catch(e){console.warn('street',e)}
}
/* ---- Malaysian street details: junction name plates, utility poles + wires, a gutter drain along the kerb, notices on the shop wall ---- */
try{const T=THREE,cv2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  /* street name plates at the corner poles: JALAN BESAR, readable along the road and from it */
  const pl=cv2(256,64,(x,w,h)=>{x.fillStyle='#14409a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#fff';x.font='bold 30px Arial,sans-serif';x.textAlign='center';x.fillText('JALAN BESAR',w/2,42)});
  const plm=new T.MeshBasicMaterial({map:pl,side:T.DoubleSide});
  for(const px of[-25,25]){const a=new T.Mesh(new T.PlaneGeometry(1.5,.375),plm);a.position.set(px,2.75,6.4);a.rotation.y=Math.PI/2;scene.add(a);
    const b=new T.Mesh(new T.PlaneGeometry(1.5,.375),plm);b.position.set(px,2.3,6.4);scene.add(b)}
  /* utility poles on the far kerb, three wires between them */
  const pm=M(0x4a4036),poles=[-24,-8,8,24];
  for(const px of poles){const p=new T.Mesh(new T.CylinderGeometry(.09,.12,7,6),pm);p.position.set(px,3.5,13.4);scene.add(p);
    const a=new T.Mesh(new T.BoxGeometry(.1,.08,2),pm);a.position.set(px,6.6,13.4);scene.add(a);AABB.push([px-.22,px+.22,13.2,13.6])}
  const wm=new T.LineBasicMaterial({color:0x8a8c92});
  for(let i=0;i<poles.length-1;i++)for(const dz of[-.8,0,.8]){const p0=new T.Vector3(poles[i],6.6,13.4+dz),p1=new T.Vector3(poles[i+1],6.6,13.4+dz),m=p0.clone().lerp(p1,.5);m.y-=.9;
    scene.add(new T.Line(new T.BufferGeometry().setFromPoints(new T.QuadraticBezierCurve3(p0,m,p1).getPoints(24)),wm))}
  /* open drain with a grate along the kerb of the five-foot way */
  const dt=cv2(32,16,(x,w,h)=>{x.fillStyle='#07080a';x.fillRect(0,0,w,h);x.fillStyle='#5a5d62';for(let i=0;i<w;i+=4)x.fillRect(i,0,2,h)});dt.wrapS=dt.wrapT=T.RepeatWrapping;dt.repeat.set(160,1);
  const dr=new T.Mesh(new T.PlaneGeometry(52,.4),new T.MeshBasicMaterial({map:dt,polygonOffset:true,polygonOffsetFactor:-2}));dr.rotation.x=-Math.PI/2;dr.position.set(0,.02,6.7);scene.add(dr);
  /* notices on the shop's west wall */
  const wp=(w,h,y,z,f)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv2(160,Math.round(160*h/w),f),fog:true}));m.position.set(-4.93,y,z);m.rotation.y=Math.PI/2;scene.add(m)};
}catch(e){console.warn('street details',e)}
/* ---- kopitiam tables on the five-foot way (three round tables with plastic stools; instanced so it is only a handful of draw calls) ---- */
try{const T=THREE,TB=[-6.2,-4.7,-3.2,5.3,6.8,8.3],Z=5.2,L=new T.MeshLambertMaterial({color:0xffffff});
 const mk=(geo,col,n)=>{const m=new T.InstancedMesh(geo,col?new T.MeshLambertMaterial({color:col}):L,n);m.userData.noSoot=1;scene.add(m);return m};
 const top=mk(new T.CylinderGeometry(.42,.42,.04,18),0xe8e4da,6),pole=mk(new T.CylinderGeometry(.04,.05,.7,6),0x2a2a2e,6),base=mk(new T.CylinderGeometry(.24,.28,.03,10),0x2a2a2e,6);
 const seat=mk(new T.CylinderGeometry(.19,.17,.05,12),0,18),leg=mk(new T.CylinderGeometry(.018,.022,.45,4),0,72),cup=mk(new T.CylinderGeometry(.045,.037,.08,8),0xf2efe6,12),plate=mk(new T.CylinderGeometry(.11,.1,.015,10),0xf4f0e4,6);
 const d=new T.Object3D(),col=new T.Color();let si=0,li=0,ci=0;
 const put=(m,i,x,y,z)=>{d.position.set(x,y,z);d.rotation.set(0,0,0);d.updateMatrix();m.setMatrixAt(i,d.matrix)};
 TB.forEach((x,i)=>{put(top,i,x,.74,Z);put(pole,i,x,.36,Z);put(base,i,x,.015,Z);put(plate,i,x,.765,Z-.22);put(cup,ci++,x+.1,.8,Z+.05);put(cup,ci++,x-.15,.8,Z-.1);
  for(const [sx,sz,c] of[[-.6,0,0xc8321e],[.6,.05,0xc8321e],[0,.62,0x2a5aa0]]){put(seat,si,x+sx,.45,Z+sz);col.setHex(c);seat.setColorAt(si,col);si++;
   for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;put(leg,li,x+sx+Math.cos(a)*.13,.22,Z+sz+Math.sin(a)*.13);leg.setColorAt(li,col);li++}}
  AABB.push([x-.85,x+.85,Z-.55,Z+.95])});
 for(const m of[top,pole,base,seat,leg,cup,plate])m.instanceMatrix.needsUpdate=true;seat.instanceColor.needsUpdate=true;leg.instanceColor.needsUpdate=true;
}catch(e){console.warn('five-foot tables',e)}
/* ---- Malaysian shophouse row: pediment crests with year plaques, clay-tile lip, vertical Chinese signboards ---- */
try{const T=THREE,Mt=c=>new T.MeshLambertMaterial({color:c}),ad=(geo,m,x,y,z)=>{const k=new T.Mesh(geo,m);k.position.set(x,y,z);k.userData.noSoot=1;scene.add(k);return k};
 for(const cx of[-15,-5,5,15]){
  ad(new T.BoxGeometry(9.2,.22,.5),Mt(0xfff0cc),cx,7.16,6.55);ad(new T.BoxGeometry(6.2,.5,.46),Mt(0xf4e4bc),cx,7.52,6.55);
  ad(new T.BoxGeometry(3.4,.55,.42),Mt(0xfff0cc),cx,8.04,6.55);ad(new T.BoxGeometry(1.4,.45,.38),Mt(0xf4e4bc),cx,8.55,6.55);
  const yr=cx===-15?'1938':cx===15?'1962':'1957';
  ad(new T.PlaneGeometry(1.5,.62),new T.MeshLambertMaterial({map:ctex(120,50,g=>{g.fillStyle='#3a5a8a';g.fillRect(0,0,120,50);g.strokeStyle='#e9dfc4';g.lineWidth=3;g.strokeRect(3,3,114,44);g.fillStyle='#f4efe0';g.font='bold 30px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(yr,60,27)})}),cx,7.95,6.86);
  ad(new T.BoxGeometry(9.6,.1,.7),Mt(0xa4472c),cx,7.02,6.62)}
 const vs=(txt,x,y,col)=>{ad(new T.PlaneGeometry(.5,1.5),new T.MeshLambertMaterial({side:T.DoubleSide,map:ctex(64,256,g=>{g.fillStyle=col;g.fillRect(0,0,64,256);g.strokeStyle='#e0b84a';g.lineWidth=3;g.strokeRect(3,3,58,250);g.fillStyle='#f4e08a';g.font='900 40px "Noto Serif CJK SC","Noto Sans CJK SC","Microsoft YaHei",serif';g.textAlign='center';g.textBaseline='middle';[...txt].forEach((c,i)=>g.fillText(c,32,34+i*50))})}),x,y,6.2);
  ad(new T.BoxGeometry(.04,.05,.5),Mt(0x222222),x,y+.78,6.35)};
 vs('阿叔茶室',-2.9,2.2,'#a81c16');vs('药房',-6.9,2.2,'#1f7a58');vs('金行',4.6,2.2,'#a81c16');
}catch(e){console.warn('shophouse row',e)}
/* ---- full-force pass: glossy house floor, soft light shafts in the shop, auto-lite safety if the phone struggles ---- */
{
  const T=THREE;
  try{
    scene.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.map&&o.material.isMeshLambertMaterial&&o.position.y<.1&&Math.abs(o.rotation.x+Math.PI/2)<.01){const p=o.geometry.parameters;if(p.width>=1.8&&p.width<=15&&p.height>=1.8&&p.height<=10){o.material=new T.MeshStandardMaterial({map:o.material.map,roughness:.55,metalness:.05});o.receiveShadow=true}}});
  }catch(e){}
  let SHF=null;
  try{
    const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');
    const gh=x.createLinearGradient(0,0,64,0);gh.addColorStop(0,'rgba(255,225,170,0)');gh.addColorStop(.5,'rgba(255,225,170,1)');gh.addColorStop(1,'rgba(255,225,170,0)');x.fillStyle=gh;x.fillRect(0,0,64,128);
    x.globalCompositeOperation='destination-in';const gv=x.createLinearGradient(0,0,0,128);gv.addColorStop(0,'rgba(0,0,0,.9)');gv.addColorStop(.5,'rgba(0,0,0,.35)');gv.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gv;x.fillRect(0,0,64,128);
    const tx=new T.CanvasTexture(c);const sm=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,side:T.DoubleSide,fog:false});
    SHF=new T.Group();SHF.position.set(-1.2,1.45,.4);scene.add(SHF);
    for(let i=0;i<3;i++){const q=new T.Mesh(new T.PlaneGeometry(2.4,2.8),sm);q.rotation.y=i*Math.PI/3;SHF.add(q)}
    SHF.userData.m=sm;
  }catch(e){SHF=null}
  let slow=0;
  G.tick.push(dt=>{
    if(SHF){const inShop=P.x>-10&&P.x<7&&P.z>-5&&P.z<16;const want=(ZS.FXM!=='off'&&inShop&&ZS.TIME==='night'&&!(window.__lite&&ZS.FXM==='auto'))?Math.min(1,ZS.lightF)*.1:0;SHF.userData.m.opacity+=(want-SHF.userData.m.opacity)*Math.min(1,dt*3);SHF.visible=SHF.userData.m.opacity>.004}
    if(ZS.FXM==='auto'&&ZS.ema>52&&ZS.RES<=.6){slow+=dt;if(slow>5&&!window.__lite){window.__lite=1;try{scene.traverse(o=>{if(o.isSpotLight&&o.castShadow){o.castShadow=false}});if(SHF)SHF.visible=false;console.warn('lite mode')}catch(e){}}}else slow=Math.max(0,slow-dt*.5)})
}
/* ---- last pass: bathroom details, real-looking lamp glow ---- */
{
  const T=THREE,rnd=(a,b)=>a+Math.random()*(b-a);
  const L=c=>new T.MeshLambertMaterial({color:c});
  try{
    const put=(m,x,y,z)=>{m.position.set(x,y,z);scene.add(m);return m};
    put(new T.Mesh(new T.CylinderGeometry(.16,.13,.28,12),L(0x3a6aa8)),-8.85,.14,3.35);
    put(new T.Mesh(new T.TorusGeometry(.15,.012,5,14),L(0x777777)),-8.85,.28,3.35).rotation.x=Math.PI/2;
    put(new T.Mesh(new T.CylinderGeometry(.03,.03,.4,8),L(0xd8d8d0)),-7.35,.2,1.5);
    put(new T.Mesh(new T.CylinderGeometry(.06,.05,.1,8),L(0xe8e8e8)),-7.35,.04,1.5);
    put(new T.Mesh(new T.CylinderGeometry(.06,.06,.1,10),L(0xf3efe0)),-7.45,.9,1.4);
    const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(64,32,2,64,32,60);g.addColorStop(0,'rgba(10,18,30,.8)');g.addColorStop(.75,'rgba(10,18,30,.5)');g.addColorStop(1,'rgba(10,18,30,0)');x.save();x.scale(1,.5);x.translate(0,32);x.fillStyle=g;x.fillRect(0,0,128,128);x.restore();
    const pt=new T.CanvasTexture(c);const pm=new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    const pu=put(new T.Mesh(new T.PlaneGeometry(1.3,.8),pm),-8.2,.02,2.6);pu.rotation.x=-Math.PI/2;
  }catch(e){}
  try{
    const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,205,.9)');g.addColorStop(.18,'rgba(255,226,170,.45)');g.addColorStop(.5,'rgba(255,210,140,.14)');g.addColorStop(1,'rgba(255,210,140,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
    const tx=new T.CanvasTexture(c);const hs=[];
    for(const p of [L1.position,L2.position,LZ.position]){const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:0}));sp.position.copy(p);sp.scale.set(2.6,2.6,1);scene.add(sp);hs.push(sp)}
    G.tick.push(()=>{const v=ZS.FXM==='off'?0:Math.min(1,ZS.lightF)*({day:.05,dusk:.45,night:.75})[ZS.TIME||'night'];hs.forEach(s=>{s.material.opacity=v;s.visible=v>.01})})
  }catch(e){}
}
/* ---- scary night: dimmer, colder, foggier on the night days, plus a figure that is sometimes just standing there ---- */
{
  const T=THREE;let amb=0,ambT=0,seenT=0,spawnAt=0,nextAmb=performance.now()/1000+40,lookT=0,lastScript=-100;
  const SP=[[-6.3,2.5,'a'],[3.8,-3.0,'b'],[-4.2,-3.0,'c'],[1.2,-5.6,'kitchen'],[-0.6,5.8,'window'],[-7.9,2.3,'hall']];let lastSp='',dayK=0;
  const scaryNow=()=>ZS.TIME==='night'&&/^d[23]_/.test(ZS.state)||ZS.TIME==='night'&&/^d4_/.test(ZS.state)&&!/^d4_(find|driver|atuk)/.test(ZS.state);
  window.__ambNow=()=>{nextAmb=0};
  G.tick.push(dt=>{
    const sc=scaryNow();
    /* the side rooms at night: the kitchen / zone light gets weak and cold, and the general glow drops while you are in the kitchen, store room, lane or bathroom */
    {const side=P.z<-3.8||P.x<-6.8,zt=sc?.3:1,at=sc&&side?.2:1,st=sc&&side?.4:1;   /* side rooms at night: one small warm pocket of light, black corners, the shop tubes barely reach in */
     if(Math.abs(ZS.ZD-zt)>.004||Math.abs(ZS.AD-at)>.004||Math.abs(ZS.SD-st)>.004){const k=Math.min(1,dt*1.8);ZS.ZD+=(zt-ZS.ZD)*k;ZS.AD+=(at-ZS.AD)*k;ZS.SD+=(st-ZS.SD)*k;applyLights(ZS.lightF)}}
    const tg=sc?.55:1;if(Math.abs(ZS.DIM-tg)>.005){ZS.DIM+=(tg-ZS.DIM)*Math.min(1,dt*1.5);applyLights(ZS.lightF)}
    if(sc){scene.fog.color.lerp(new T.Color(0x0b1218),Math.min(1,dt*1.2));if(scene.fog.density<.04)scene.fog.density=Math.min(.04,scene.fog.density+dt*.02)}
    const F=G.FIG;if(!F)return;const now=performance.now()/1000;
    {const dk=+((/^d([1-5])_/.exec(ZS.state)||[])[1]||0);if(dk!==dayK){dayK=dk;nextAmb=Math.max(nextAmb,now+60)}}   /* never in the first minute of a day */
    if(F.visible&&!amb)lastScript=now;
    if(amb){
      if(!F.visible||Math.abs(F.position.x-amb[0])>.05||Math.abs(F.position.z-amb[1])>.05){amb=0;return}
      const a=Math.atan2(-(amb[0]-P.x),-(amb[1]-P.z)),d=Math.abs(Math.atan2(Math.sin(a-P.yaw),Math.cos(a-P.yaw)));
      F.rotation.y=Math.atan2(P.x-F.position.x,P.z-F.position.z);
      if(d<.5)lookT+=dt;else lookT=Math.max(0,lookT-dt);
      if(lookT>.55||now-spawnAt>28||CINE.on||ZS.busy){F.visible=false;amb=0;nextAmb=now+55+Math.random()*50;
        if(lookT>.55&&!CINE.on){const l=ZS.lightF;applyLights(.08);setTimeout(()=>{if(Math.abs(ZS.lightF-.08)<.001)applyLights(l)},260)}lookT=0}
      return}
    if(window.__noAmb||!sc||!/^d[23]_/.test(ZS.state)||CINE.on||ZS.busy||F.visible||now<nextAmb||now-lastScript<25)return;
    const inShop=P.x>-4.5&&P.x<5&&P.z>-3.5&&P.z<3.8;if(!inShop)return;
    const bx=P.x+Math.sin(P.yaw)*3,bz=P.z+Math.cos(P.yaw)*3,behind=bx>-4.3&&bx<4.3&&bz>-3.2&&bz<3.4?[[bx,bz,'behind']]:[];
    const cand=SP.concat(behind).filter(p=>p[2]!==lastSp).filter(p=>{const dd=Math.hypot(p[0]-P.x,p[1]-P.z);if(dd<(p[2]==='behind'?2.8:3.6))return false;const a=Math.atan2(-(p[0]-P.x),-(p[1]-P.z)),d=Math.abs(Math.atan2(Math.sin(a-P.yaw),Math.cos(a-P.yaw)));return d>1.05});
    if(!cand.length){nextAmb=now+6;return}
    const p=cand[Math.random()*cand.length|0];lastSp=p[2];F.userData.hunch=0;F.userData.up=0;F.userData.sit=0;F.position.set(p[0],0,p[1]);F.rotation.y=Math.atan2(P.x-p[0],P.z-p[1]);F.visible=true;amb=[p[0],p[1]];spawnAt=now;lookT=0})
}
/* ---- wall thickness pass: visual only (no collision change). trim goes OUTWARD on the street and INTO the wall line indoors ---- */
{const TRIM=M(0xe6dcc0),DARK=M(0x9d9078),WIN=M(0xf3eee2),INT=M(0x8d7f66);
 const L={trim:[],dark:[],win:[],int:[]};
 const tb=(k,w,h,d,x,y,z)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);L[k].push(g)};
 /* street shopfronts: Atuk + near neighbours + extended row */
 const fronts=[-65,-55,-45,-35,-20,-10,0,10,20,35,45,55,65],pil=new Set();
 for(const cx of fronts){const op=cx===0?2.0:2.1;
   for(const sd of[-1,1]){tb('trim',.22,2.4,.2,cx+sd*(op+.11),1.2,4.13)}      /* jamb posts */
   tb('trim',op*2+.66,.1,.22,cx,2.45,4.14);                                    /* lintel strip */
   tb('trim',10.3,.1,.17,cx,2.99,4.145);                                       /* cornice */
   tb('trim',10.3,.05,.24,cx,3.06,4.17);
   for(const sd of[-1,1])tb('dark',2.7,.2,.1,cx+sd*3.75,.1,4.1);                                            /* plinth */
   pil.add(cx-5);pil.add(cx+5)}
 for(const x of pil)tb('trim',.3,3,.2,x,1.5,4.13);                              /* pilasters between shops */
 /* upper floors: raised window frames + sills (facade plane z 6.56, windows at cx-2.75 and cx+2.75) */
 for(let cx=-65;cx<=65;cx+=10){for(const wx of[cx-2.75,cx+2.75]){
   for(const sd of[-1,1])tb('win',.13,1.97,.1,wx+sd*1.06,4.85,6.61);
   tb('win',2.25,.13,.1,wx,5.84,6.61);
   tb('win',2.45,.09,.2,wx,3.88,6.66)}}
 /* interior doorways: a lining inside the opening (gives the wall depth) + a flat architrave on both faces */
 const lin=(ax,c,a0,a1,h,T,nl)=>{const w=a1-a0,m=(a0+a1)/2,P=(along,y,nor,sa,sy,sn)=>ax==='x'?tb('int',sn,sy,sa,c+nor,y,along):tb('int',sa,sy,sn,along,y,c+nor);
   if(!nl){P(a0+.03,h/2,0,.06,h,T);P(a1-.03,h/2,0,.06,h,T);P(m,h-.03,0,w,.06,T)}                  /* lining */
   for(const f of[-1,1]){const o=f*(T/2+.0);P(a0-.05,h/2+.05,o,.1,h+.1,.04);P(a1+.05,h/2+.05,o,.1,h+.1,.04);P(m,h+.05,o,w+.2,.1,.04)}}; /* architrave */
 lin('x',-5,2,3,2.4,.2);lin('x',-7,2,3,2.4,.2);lin('z',-4,3.3,4.3,2.4,.2);
 /* your house: doorways + hatches (doors keep their own jambs, so architrave only) */
 lin('x',7.2,19.9,21.1,2.2,.2);lin('z',19.4,8.6,9.6,2.2,.16,1);lin('z',19.4,12.6,13.6,2.2,.16,1);lin('z',15,5.5,6.7,2.2,.2,1);
 /* serving hatch frame */
 {const a=-1.2,b=1.2;tb('int',.07,1.0,.2,a+.035,1.5,-4);tb('int',.07,1.0,.2,b-.035,1.5,-4);tb('int',2.6,.07,.2,0,1.035,-4);tb('int',2.6,.06,.2,0,1.965,-4)}
 /* inside face of the shop entrance (outside walkable range) */
 for(const sd of[-1,1]){tb('int',.1,2.4,.16,sd*2.05,1.2,3.92)}tb('int',4.3,.1,.16,0,2.45,3.92);
 const merge=gs=>{const p=[],n=[],u=[],ix=[];let o=0;for(const g of gs){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);u.push(...g.attributes.uv.array);for(const i of g.index.array)ix.push(i+o);o+=g.attributes.position.count}
   const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(p,3));r.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));r.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));r.setIndex(ix);return r};
 const MATS={trim:TRIM,dark:DARK,win:WIN,int:INT};
 for(const k in L){if(!L[k].length)continue;const m=new THREE.Mesh(merge(L[k]),MATS[k]);m.userData.noSoot=true;m.name='thick_'+k;scene.add(m)}}
/* ---- shop wall clock: shows the shop time on Day 1; from Day 2 on it is stuck at 5:48 (the minute of the crash) ---- */
{const gp=scene.getObjectByName('shopClock'),lr=scene.getObjectByName('lrClock'),el=document.getElementById('clk');let lastTxt='',lastLr='';
 G.tick.push(()=>{if(!lr)return;const m=/(\d+):(\d+)\s*(AM|PM)?/i.exec(el?el.textContent:'');if(!m)return;const H=+m[1]%12,Mn=+m[2],k=H+':'+Mn;if(k===lastLr)return;lastLr=k;
   lr.userData.hh.rotation.z=-(H+Mn/60)*Math.PI/6;lr.userData.mh.rotation.z=-Mn*Math.PI/30});
 G.tick.push(()=>{if(!gp)return;const d=(/^d([1-5])_/.exec(ZS.state)||[])[1]|0;let H=5,Mn=48;
   if(d<2||d>4){const m=/(\d+):(\d+)\s*(AM|PM)?/i.exec(el?el.textContent:'');if(m){H=+m[1]%12;Mn=+m[2]}else return}
   const k=d+'|'+H+':'+Mn;if(k===lastTxt)return;lastTxt=k;
   gp.userData.hh.rotation.z=-((H%12)+Mn/60)*Math.PI/6;gp.userData.mh.rotation.z=-Mn*Math.PI/30})}
const V=new URL(import.meta.url).search,BUILD=ZS.BUILD;{const b=document.getElementById('bld');if(b)b.textContent='build '+BUILD}
import('./day2.js'+V).then(m=>m.default(G)).catch(e=>console.warn('day2 not loaded',e));
import('./day3.js'+V).then(m=>m.default(G)).catch(e=>console.warn('day3 not loaded',e));
import('./day4.js'+V).then(m=>m.default(G)).catch(e=>console.warn('day4 not loaded',e));
import('./day5.js'+V).then(m=>m.default(G)).catch(e=>console.warn('day5 not loaded',e));
import('./hall.js'+V).then(m=>m.default(G)).catch(e=>console.warn('hall not loaded',e));
G.d1Lorry=d1Lorry;
import('./store.js'+V).then(m=>m.default(G)).catch(e=>console.warn('store not loaded',e));
import('./close.js'+V).then(m=>m.default(G)).catch(e=>console.warn('close not loaded',e));
import('./sfx.js'+V).then(m=>m.default(G)).catch(e=>console.warn('sfx not loaded',e));
import('./watch.js'+V).then(m=>m.default(G)).catch(e=>console.warn('watch not loaded',e));
import('./dread.js'+V).then(m=>m.default(G)).catch(e=>console.warn('dread not loaded',e));
import('./shrine.js'+V).then(m=>m.default(G)).catch(e=>console.warn('shrine not loaded',e));
import('./pc.js'+V).then(m=>m.default(ZS)).catch(e=>console.warn('pc not loaded',e));
import('./dressing.js'+V).then(m=>m.default(G)).catch(e=>console.warn('dressing not loaded',e));
import('./fps.js'+V).then(m=>m.default(G)).catch(e=>console.warn('fps not loaded',e));
}
