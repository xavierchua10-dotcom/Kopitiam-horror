/* places.js: the shop and the home are two separate places.
   Only one place is drawn at a time (so the phone has less to draw), and the shop is never seen from the home or the other way round.
   How: every static piece of the shop side and of the house gets a "layer", and the camera only looks at the layer of the place you are in.
   Lights, the road, the sky, the people on screen and anything built later stay on the shared layer 0, so every story script keeps working as before.
   In Day 1, Day 2 and free explore you walk to the end of the shop street (or the end of the home lane), the screen fades, and you stand in the other place.
   Everywhere else (cutscenes, Days 3-5) the street is still continuous and the place just swaps at the middle of the road. */
export default function install(ZS){
const {THREE,scene,camera,P,CINE,ZONES,NPCS,sleep,G}=ZS;
const LS=1,LH=2,MID=10.5;
let place=P.z<MID?'shop':'home',ready=false,jumping=false;
const bb=new THREE.Box3(),bit=n=>1<<n;
const fade=document.createElement('div');
fade.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:50;transition:opacity .2s ease';
document.body.appendChild(fade);
/* walkable street: in the jump mode the middle of the road is cut out, and the two ends are the doors between the places */
const street=ZONES.find(z=>z[0]===-14&&z[1]===14&&z[2]===4.4);
const STREET_Z1=street?street[3]:14.3;
if(street)ZONES.push([0,14,11.9,STREET_Z1]);
const jumpMode=()=>/^d[12]_|^free$/.test(ZS.state||'');
function setLayer(o,l){o.traverse(q=>{if(q.isLight)return;q.layers.set(l)})}
function kind(o){
  if(o===camera||o.isLight||o.isCamera||o.isPoints||o.isSkinnedMesh)return 0;
  const u=o.userData||{};if(u.L||u.f0||u.footShadow)return 0;
  if(o===ZS.FIG||o===ZS.fig)return 0;
  bb.setFromObject(o);if(bb.isEmpty())return 0;
  if(bb.max.z<9||((bb.min.z+bb.max.z)/2<9.5&&bb.max.z<11.2))return 1;   /* on the shop side of the road */
  if(bb.min.x>=1.5&&bb.max.x<=16.5&&bb.min.z>=12&&!(o.geometry&&/Sphere|Cylinder/.test(o.geometry.type)&&bb.max.x>=12.2))return 2;   /* the house, its porch, roof and plant pots (the tree on the right stays shared) */
  return 0}
function apply(){camera.layers.mask=bit(0)|bit(place==='shop'?LS:LH);if(ZS.ray)ZS.ray.layers.mask=camera.layers.mask}
function setPlace(p){if(p===place&&ready)return;place=p;apply();ZS.place=p}
function peopleTick(){for(const g of NPCS){const l=g.position.z<MID?LS:LH;if(g.userData.__pl!==l){g.userData.__pl=l;setLayer(g,l)}}}
/* the merged "thick wall" meshes (look.js) cover both the shop and the house in one piece: cut each one in two so each half can live in its own place */
function splitMerged(){
  for(const m of scene.children.slice()){
    if(!m.isMesh||!m.name||m.name.indexOf('thick_')!==0)continue;
    const g=m.geometry,ix=g.index,pos=g.attributes.position;if(!ix||!pos)continue;
    const a=[],b=[];for(let i=0;i<ix.count;i+=3){const i0=ix.getX(i),i1=ix.getX(i+1),i2=ix.getX(i+2);
      ((pos.getZ(i0)+pos.getZ(i1)+pos.getZ(i2))/3<9.5?a:b).push(i0,i1,i2)}
    if(!a.length||!b.length)continue;
    const g2=new THREE.BufferGeometry();for(const k in g.attributes)g2.setAttribute(k,g.attributes[k]);g2.setIndex(b);g.setIndex(a);
    g.computeBoundingBox();g.computeBoundingSphere();g2.computeBoundingBox();g2.computeBoundingSphere();
    const m2=new THREE.Mesh(g2,m.material);m2.name=m.name+'_home';m2.userData=Object.assign({},m.userData);
    m2.position.copy(m.position);m2.rotation.copy(m.rotation);m2.scale.copy(m.scale);m2.castShadow=m.castShadow;m2.receiveShadow=m.receiveShadow;m2.renderOrder=m.renderOrder;
    scene.add(m2);setLayer(m,LS);setLayer(m2,LH);m.userData.__pl0=1;m2.userData.__pl0=1}}
function init(){
  splitMerged();
  for(const o of scene.children.slice()){if(o.userData&&o.userData.__pl0)continue;const k=kind(o);if(k)setLayer(o,k)}
  ready=true;place=P.z<MID?'shop':'home';apply();ZS.place=place}
async function jump(to){
  jumping=true;fade.style.transition='opacity .2s ease';fade.style.opacity=1;await sleep(230);
  if(to==='home'){P.z=12.7;P.x=Math.max(.4,Math.min(13.6,P.x))}else{P.z=7.2;P.x=Math.max(-13,Math.min(13,P.x))}
  P.tx=null;P.tz=null;setPlace(to);
  await sleep(80);fade.style.transition='opacity .5s ease';fade.style.opacity=0;await sleep(320);jumping=false}
G.tick.push(dt=>{
  if(!ready)init();
  const jm=jumpMode();if(street)street[3]=jm?9.6:STREET_Z1;
  peopleTick();
  const free=!CINE.on&&!ZS.busy&&!CINE.noclip&&!jumping;
  if(jm&&free){
    /* only the road itself is a door: anywhere else (inside the house, deep in the shop) the place simply follows where you are */
    if(place==='shop'&&P.z>9.5&&P.z<=11.5)jump('home');
    else if(place==='home'&&P.z<12.0&&P.z>=9.6)jump('shop');
    else{const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}}
  else if(!jumping){const want=P.z<MID?'shop':'home';if(want!==place)setPlace(want)}});
Object.assign(ZS,{setPlace});
}
