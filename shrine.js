/* shrine.js: the little red shrine on the back wall (福 plaque, incense, red electric candles, oranges).
   The red glow and the plaque follow the shop's power, so in a blackout only the incense tips still glow. */
export default function install(G){
const T=G.THREE,S=G.scene;
const g=new T.Group();g.position.set(-2.2,0,-3.92);
const M=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0x000000});
const add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};
add(new T.BoxGeometry(1.0,.06,.66),M(0x5a1a12),0,.95,.24);
add(new T.BoxGeometry(.08,.95,.6),M(0x4a1510),-.42,.47,.24);add(new T.BoxGeometry(.08,.95,.6),M(0x4a1510),.42,.47,.24);
add(new T.BoxGeometry(.78,.82,.34),M(0x8a1c14),0,1.4,.1);
add(new T.BoxGeometry(.84,.06,.4),M(0xc8962e),0,1.84,.1);
add(new T.BoxGeometry(.64,.64,.04),M(0x1a0604,0x2a0805),0,1.4,.29);
const c=document.createElement('canvas');c.width=128;c.height=160;const x2=c.getContext('2d');
x2.fillStyle='#2a0805';x2.fillRect(0,0,128,160);x2.fillStyle='#d9a93a';x2.font='bold 96px serif';x2.textAlign='center';x2.fillText('福',64,108);
x2.strokeStyle='#d9a93a';x2.lineWidth=4;x2.strokeRect(6,6,116,148);
const plaque=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});add(new T.PlaneGeometry(.44,.55),plaque,0,1.4,.32);
const candle=[];
for(const s of [-.3,.3]){add(new T.CylinderGeometry(.03,.03,.16,10),M(0xaa1008,0xff2010),s,1.06,.46);candle.push(add(new T.SphereGeometry(.03,8,8),new T.MeshBasicMaterial({color:0xffb040}),s,1.17,.46))}
add(new T.CylinderGeometry(.09,.07,.1,14),M(0xb08a2e),0,1.03,.48);
for(const s of [-.03,0,.03]){add(new T.CylinderGeometry(.004,.004,.22,5),M(0x6a2a10),s,1.2,.48);add(new T.SphereGeometry(.009,6,6),new T.MeshBasicMaterial({color:0xff5a20}),s,1.31,.48)}
add(new T.CylinderGeometry(.12,.1,.03,16),M(0xe8e0d0),.32,.99,.46);
for(const [a,b] of [[.27,.29],[.33,.27]])add(new T.SphereGeometry(.045,10,10),M(0xe87812,0x331000),a+.02,1.04,b+.18);
const gl=new T.PointLight(0xff2a10,2.2,3.6);gl.position.set(0,1.35,.9);g.add(gl);
S.add(g);
G.tick.push(dt=>{const f=Math.min(1,G.lightF||0);gl.intensity=2.2*f;plaque.color.setScalar(.2+.8*f);candle.forEach(m=>{m.visible=f>.15})});
}
